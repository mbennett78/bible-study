-- Family games in Bible Spin, and the alerts for games. Run once in Supabase:
-- SQL Editor -> New query -> paste -> Run. Safe to run again.
--
-- What's inside:
--   1. The tables, closed to everyone: the app reaches them only through the functions below
--   2. Playing: start a game, join with its code, answer, see the scoreboard
--   3. Alerts: which phones and tablets asked to be told about games
--
-- A family game: one person starts it and gets a four-digit code. Anyone signed in to the family
-- who types the code plays the same questions on their own device, at their own pace. A game
-- closes after 24 hours, or when the person who started it ends it. Only the people in a game
-- can see its names and scores.

-- ---------------------------------------------------------------------------
-- 1. Tables
-- ---------------------------------------------------------------------------

create table if not exists public.family_games (
  id uuid primary key default gen_random_uuid(),
  code text not null check (code ~ '^[0-9]{4}$'),
  host_id uuid not null references auth.users (id) on delete cascade,
  questions text[] not null check (cardinality(questions) between 1 and 20),
  created_at timestamptz not null default now(),
  started_at timestamptz,                                          -- a few seconds after the starter taps Start
  closes_at timestamptz not null default now() + interval '24 hours'  -- brought forward when it's ended early
);
create index if not exists family_games_code on public.family_games (code, closes_at);

-- One row for each person in a game. marks holds a 1 (right) or 0 (missed) for each answer so far.
create table if not exists public.family_game_players (
  game_id uuid not null references public.family_games (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  marks text not null default '' check (marks ~ '^[01]{0,20}$'),
  score int not null default 0 check (score between 0 and 400),
  joined_at timestamptz not null default now(),
  primary key (game_id, user_id)
);
create index if not exists family_game_players_user on public.family_game_players (user_id);

-- Wrong codes typed, so nobody can try every number.
create table if not exists public.family_game_tries (
  user_id uuid not null references auth.users (id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists family_game_tries_user on public.family_game_tries (user_id, at);

-- The phones and tablets that asked for alerts. Each one has its own address with Apple, Google,
-- Mozilla or Microsoft, whose servers deliver the alert.
create table if not exists public.alert_devices (
  endpoint text primary key check (char_length(endpoint) <= 1000),
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null check (p256dh ~ '^[A-Za-z0-9_-]{80,100}$'),
  auth text not null check (auth ~ '^[A-Za-z0-9_-]{16,40}$'),
  created_at timestamptz not null default now()
);
create index if not exists alert_devices_user on public.alert_devices (user_id);

-- The key that proves alerts come from this app. The game-alerts function makes it the first time.
create table if not exists public.alert_keys (
  id int primary key default 1 check (id = 1),
  public_key text not null,
  private_key jsonb not null
);

-- Alerts already sent, so each one goes out only once.
create table if not exists public.alerts_sent (
  what text primary key,
  at timestamptz not null default now()
);

-- Closed to the app. The game-alerts function (service_role) can use the alert tables.
alter table public.family_games enable row level security;
alter table public.family_game_players enable row level security;
alter table public.family_game_tries enable row level security;
alter table public.alert_devices enable row level security;
alter table public.alert_keys enable row level security;
alter table public.alerts_sent enable row level security;
revoke all on public.family_games, public.family_game_players, public.family_game_tries,
  public.alert_devices, public.alert_keys, public.alerts_sent from public, anon, authenticated;
grant all on public.family_games, public.family_game_players, public.family_game_tries,
  public.alert_devices, public.alert_keys, public.alerts_sent to service_role;

-- ---------------------------------------------------------------------------
-- 2. Playing
-- ---------------------------------------------------------------------------

-- Each of these answers with the game as it stands, or { "error": "..." } with a short word that
-- the app turns into a friendly sentence.

-- One game as its players see it: the code, the questions, and everyone's progress. Anyone who
-- isn't in the game gets "gone". starts_in is how many milliseconds are left before question 1
-- (below zero once it has begun), so a device with the wrong time still starts with the others.
create or replace function public.game_state(game uuid)
returns json language sql stable security definer set search_path = '' as $$
  select coalesce((
    select json_build_object(
      'id', g.id, 'code', g.code, 'questions', g.questions, 'closes_at', g.closes_at,
      'host', g.host_id = auth.uid(), 'open', g.closes_at > now(),
      'starts_in', round(extract(epoch from g.started_at - now()) * 1000),
      'players', (
        select json_agg(json_build_object(
          'name', p.name, 'marks', p.marks, 'score', p.score,
          'me', p.user_id = auth.uid(), 'host', p.user_id = g.host_id) order by p.joined_at)
        from public.family_game_players p where p.game_id = g.id))
    from public.family_games g
    where g.id = game and exists (
      select 1 from public.family_game_players p where p.game_id = g.id and p.user_id = auth.uid())
  ), json_build_object('error', 'gone'))
$$;

-- The games I'm in, newest first: the open ones and those from the last week.
create or replace function public.game_list()
returns json language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(public.game_state(x.id)), '[]'::json) from (
    select g.id from public.family_games g
    join public.family_game_players p on p.game_id = g.id and p.user_id = auth.uid()
    where g.created_at > now() - interval '7 days'
    order by g.created_at desc limit 8) x
$$;

-- Starts a game and puts the person who started it in it.
--   1. Clear out games more than a month old.
--   2. No more than 10 open games each.
--   3. Pick a code no open game is using.
create or replace function public.game_new(my_name text, questions text[])
returns json language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  new_code text;
  new_id uuid;
begin
  if me is null then return json_build_object('error', 'signin'); end if;
  perform pg_advisory_xact_lock(7318); -- one at a time, so two games can't pick the same code
  delete from public.family_games where created_at < now() - interval '30 days';
  if (select count(*) from public.family_games g where g.host_id = me and g.closes_at > now()) >= 10 then
    return json_build_object('error', 'many');
  end if;
  loop
    new_code := lpad(floor(random() * 10000)::int::text, 4, '0');
    exit when not exists (
      select 1 from public.family_games g where g.code = new_code and g.closes_at > now());
  end loop;
  insert into public.family_games (code, host_id, questions) values (new_code, me, questions) returning id into new_id;
  insert into public.family_game_players (game_id, user_id, name) values (new_id, me, left(trim(my_name), 40));
  return public.game_state(new_id);
end $$;

-- Joins the open game with this code. After 20 wrong codes in an hour, that person waits.
create or replace function public.game_join(typed text, my_name text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  found_id uuid;
begin
  if me is null then return json_build_object('error', 'signin'); end if;
  delete from public.family_game_tries where at < now() - interval '1 day';
  if (select count(*) from public.family_game_tries t
      where t.user_id = me and t.at > now() - interval '1 hour') >= 20 then
    return json_build_object('error', 'wait');
  end if;
  select g.id into found_id from public.family_games g where g.code = typed and g.closes_at > now();
  if found_id is null then
    insert into public.family_game_tries (user_id) values (me);
    return json_build_object('error', 'code');
  end if;
  insert into public.family_game_players (game_id, user_id, name) values (found_id, me, left(trim(my_name), 40))
    on conflict (game_id, user_id) do update set name = excluded.name;
  return public.game_state(found_id);
end $$;

-- The person who started the game taps Start: question 1 comes up for everyone 5 seconds later.
create or replace function public.game_begin(game uuid)
returns json language plpgsql security definer set search_path = '' as $$
begin
  update public.family_games g set started_at = now() + interval '5 seconds'
    where g.id = game and g.host_id = auth.uid() and g.started_at is null and g.closes_at > now();
  return public.game_state(game);
end $$;

-- Adds my newest answers. Answers can only be added to, never changed, and only in a game that's
-- open and has begun. Each right answer is worth 10 to 20 points, so the score has to fit.
create or replace function public.game_answer(game uuid, my_marks text, my_score int)
returns json language plpgsql security definer set search_path = '' as $$
declare
  rights int := length(replace(my_marks, '0', ''));
begin
  update public.family_game_players p set marks = my_marks, score = my_score
    from public.family_games g
    where g.id = game and p.game_id = g.id and p.user_id = auth.uid()
      and g.closes_at > now() and g.started_at <= now()
      and length(my_marks) > length(p.marks) and left(my_marks, length(p.marks)) = p.marks
      and length(my_marks) <= cardinality(g.questions)
      and my_score between rights * 10 and rights * 20;
  return public.game_state(game);
end $$;

-- The person who started the game closes it early.
create or replace function public.game_end(game uuid)
returns json language plpgsql security definer set search_path = '' as $$
begin
  update public.family_games g set closes_at = now()
    where g.id = game and g.host_id = auth.uid() and g.closes_at > now();
  return public.game_state(game);
end $$;

-- ---------------------------------------------------------------------------
-- 3. Alerts
-- ---------------------------------------------------------------------------

-- Turns alerts on for this phone or tablet. On a shared one, they go to whoever turned them on
-- last. Only the real alert services are allowed, so nothing can be sent anywhere else.
create or replace function public.alerts_on(device text, device_key text, device_auth text)
returns json language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  if device !~ '^https://([a-z0-9-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)/' then
    return json_build_object('error', 'device');
  end if;
  insert into public.alert_devices (endpoint, user_id, p256dh, auth)
    values (device, auth.uid(), device_key, device_auth)
    on conflict (endpoint) do update
      set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, created_at = now();
  -- Keep the ten newest devices for each person.
  delete from public.alert_devices d where d.user_id = auth.uid() and d.endpoint not in (
    select n.endpoint from public.alert_devices n where n.user_id = auth.uid() order by n.created_at desc limit 10);
  return json_build_object('ok', true);
end $$;

-- Turns them off for this phone or tablet, or for all of mine when no device is named.
create or replace function public.alerts_off(device text)
returns json language plpgsql security definer set search_path = '' as $$
begin
  delete from public.alert_devices d where d.user_id = auth.uid() and (device is null or d.endpoint = device);
  return json_build_object('ok', true);
end $$;

-- Only people signed in to the family can use any of these.
revoke all on function public.game_state(uuid), public.game_list(), public.game_new(text, text[]),
  public.game_join(text, text), public.game_begin(uuid), public.game_answer(uuid, text, int),
  public.game_end(uuid), public.alerts_on(text, text, text), public.alerts_off(text) from public, anon;
grant execute on function public.game_state(uuid), public.game_list(), public.game_new(text, text[]),
  public.game_join(text, text), public.game_begin(uuid), public.game_answer(uuid, text, int),
  public.game_end(uuid), public.alerts_on(text, text, text), public.alerts_off(text) to authenticated;

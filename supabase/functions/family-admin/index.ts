// The family organizer's panel: a Supabase Edge Function named "family-admin".
//
// Lets the organizer (the one account marked { "role": "organizer" } in app_metadata, see
// supabase/sql/organizer.sql) manage the family from inside the app:
//   - see everyone in the family, when they last signed in, and their Bible helper use
//   - see how much of this month's Bible helper allowance the family has left
//   - add a family member with a temporary password (they choose their own at first sign-in)
//   - give someone a new temporary password if they forget theirs
//   - remove someone from the family
//   - see or change the family code
//   - make someone an admin, or stop it
//   - see how many people use each part of the app, as family totals with no names
//
// An admin ({ "role": "admin" } in app_metadata) can do a smaller part of that: see the family and the
// family code, add someone, and give an ordinary member a new temporary password or email.
//
// It also does four things for people who aren't the organizer:
//   - join: someone new types the family code and makes their own account (email + password)
//   - bible: a signed-in family member's app gets Bible text through here, so the family's
//     API.Bible and ESV keys stay in Supabase and are never sent to anyone's device
//   - delete_me: a signed-in person deletes their own account, after typing their password again
//   - gone: a phone or tablet asks whether an account saved on it was deleted by its owner, so it
//     can clear that person's writing there too
//
// Safety:
//   - Every organizer request is checked: the caller must be signed in AND be the organizer (or an
//     admin, for the few things in ADMIN_MAY). Anyone else gets "not allowed", whatever they send.
//   - Only the organizer can make or stop an admin. An admin can't change the organizer's account,
//     another admin's or their own from here, can't remove anyone, and never reaches the Bible keys.
//   - "join" works without a sign-in, so it needs "Verify JWT" off for this function. Wrong
//     codes are counted and limited in the database (family_join_check), and joining can only
//     make a new, ordinary account: it never changes or signs in to one that exists.
//   - "bible" needs a sign-in and only passes along a short list of read-only requests.
//   - "delete_me" can only delete the account that is asking, and only with its password. A
//     sign-in alone isn't enough, so a borrowed, unlocked phone can't erase anything.
//   - "gone" works without a sign-in, because the account asking about has none any more. It says yes
//     only for an account its owner deleted. One the organizer removed, or that only signed out,
//     never counts, so nobody loses their writing by surprise.
//   - The admin key (SUPABASE_SERVICE_ROLE_KEY) is provided to Edge Functions by Supabase
//     itself. It never leaves Supabase and is never in the app.
//   - The organizer can't remove their own account or strip their own organizer mark here.
//
// How this file is laid out:
//   1. Settings and small helpers
//   2. Actions for people who aren't the organizer: join, bible, delete_me, gone
//   3. Actions for running the family: code, list, add, password, email, looks, used, remove, role
//   4. The front door, which checks who is asking and then picks the action
// It stays in one file so it can be pasted into the Supabase dashboard as it is.

import { createClient, type SupabaseClient, type User } from "npm:@supabase/supabase-js@2";

type Admin = SupabaseClient; // the database, with full access
type Body = Record<string, unknown>;

/* ---------- 1. Settings and small helpers ---------- */

// Reads a number from the Supabase secrets, or uses the fallback when it's missing or not
// above zero.
const num = (name: string, fallback: number) => {
  const v = Number(Deno.env.get(name));
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : fallback;
};

// The same limits the Bible helper uses (study-partner); Supabase secrets are shared.
const MONTHLY_LIMIT = num("MONTHLY_LIMIT", 12000);
const MONTHLY_CENTS = num("MONTHLY_CENTS", 900);
const PER_PERSON = num("PER_PERSON", 100);

const MAX_FAMILY = num("MAX_FAMILY", 60); // the most accounts the family code will make room for

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Sends an answer back to the app as JSON. Errors are short words, such as "email", which the
// app turns into a friendly sentence.
const reply = (status: number, body: Body) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

// Supabase's errors are plain objects, not Error, so pull out whatever message they carry.
const says = (e: unknown) => {
  if (e instanceof Error) return e.message;
  const o = e as Record<string, unknown> | null;
  return String(o?.message || o?.msg || o?.error_description || o?.code || JSON.stringify(e));
};

// Raised with each change to this file, so it's easy to check which one Supabase is running.
const VERSION = 3;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USER_ID = /^[0-9a-f-]{36}$/i;
const goodPassword = (p: unknown) => typeof p === "string" && p.length >= 6 && p.length <= 72;

// Tidies what someone typed: emails in small letters, names no longer than 40 letters.
const plainEmail = (e: unknown) =>
  String(e || "")
    .trim()
    .toLowerCase();
const plainName = (n: unknown) =>
  String(n || "")
    .trim()
    .slice(0, 40);

// The family code, however it's typed: capitals, spaces and dashes don't matter.
const plainCode = (c: unknown) =>
  String(c || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 40);

/* ---------- 2. Actions for people who aren't the organizer ---------- */

// Someone new, with the family code: makes their account and nothing else.
//   1. Check the email and password look right.
//   2. Ask the database whether the code is right (it also counts wrong tries).
//   3. Make the account, with the password they chose.
async function join(admin: Admin, req: Request, body: Body) {
  const email = plainEmail(body.email);
  const name = plainName(body.name);
  if (!EMAIL.test(email)) return reply(400, { error: "email" });
  if (!goodPassword(body.password)) return reply(400, { error: "password" });

  const where = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const { data: verdict, error: codeError } = await admin.rpc("family_join_check", {
    typed: plainCode(body.code),
    from_where: where,
    max_people: MAX_FAMILY,
  });
  if (codeError) {
    console.error("family-admin join", says(codeError));
    return reply(503, { error: "joinsetup" });
  }
  if (verdict !== "ok") return reply(verdict === "wait" ? 429 : 403, { error: `code_${verdict}` });

  const { error } = await admin.auth.admin.createUser({
    email,
    password: String(body.password),
    email_confirm: true,
    user_metadata: { name, own_password: true, temp_password: false },
  });
  if (!error) return reply(200, { ok: true });
  if (/already|exists|registered/i.test(error.message)) return reply(400, { error: "joined" });
  return reply(400, { error: /password/i.test(error.message) ? "password" : "add" });
}

// The only things the app asks the Bible services for. Anything else is refused.
const BIBLE_HOSTS = ["https://rest.api.bible", "https://api.scripture.api.bible"];
const BIBLE_PATHS =
  /^\/v1\/bibles(\/[\w-]+\/(chapters\/[A-Z0-9]{3}\.\d{1,3}|verses\/[A-Z0-9]{3}\.\d{1,3}\.\d{1,3}|search))?$/;

// Gets Bible text for a signed-in family member, using the family's keys.
//   1. Read the keys from the database. They are used here and never sent back.
//   2. For the ESV, ask api.esv.org.
//   3. For every other version, ask API.Bible: the newer address first, then the older one.
// The answer carries the Bible service's own status, so the app can tell "no key" (401) from
// "couldn't reach it" (0).
async function bible(admin: Admin, body: Body) {
  const { data: keys, error } = await admin
    .from("family_settings")
    .select("api_bible_key, esv_key")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw error;
  const asked = String(body.path || "").slice(0, 600);
  const passOn = async (res: Response) =>
    reply(200, { status: res.status, data: res.ok ? await res.json() : null });

  if (body.source === "esv") {
    if (!keys?.esv_key) return reply(200, { status: 401, data: null });
    const url = `https://api.esv.org/v3/passage/html/?${new URLSearchParams(asked)}`;
    return await passOn(await fetch(url, { headers: { Authorization: `Token ${keys.esv_key}` } }));
  }

  if (!keys?.api_bible_key) return reply(200, { status: 401, data: null });
  let last: Response | null = null;
  for (const host of BIBLE_HOSTS) {
    const url = new URL(`${host}/v1${asked}`);
    if (url.origin !== host || !BIBLE_PATHS.test(url.pathname)) return reply(400, { error: "bad" });
    try {
      last = await fetch(url, { headers: { "api-key": keys.api_bible_key } });
      // A clear yes or no is final. Anything else is worth trying at the other address.
      if (last.ok || [401, 403, 429].includes(last.status)) return await passOn(last);
    } catch {
      /* try the older address */
    }
  }
  return last ? await passOn(last) : reply(200, { status: 0, data: null });
}

// Someone deletes their own account, and everything saved to it goes too (every table with a
// person's things is set to "on delete cascade").
//   1. The organizer's account can't be deleted here: the whole family depends on it.
//   2. Check their password, on a separate connection so the admin one stays the admin.
//   3. Leave a note that this account was deleted by its owner, for "gone" below.
//   4. Delete the account that asked. No id is read from the request.
// "everywhere" tells the app whether the note was kept, so it promises only what will happen.
async function deleteMe(admin: Admin, req: Request, body: Body, me: User) {
  if (me.app_metadata?.role === "organizer") return reply(403, { error: "organizer" });
  const password = String(body.password || "");
  if (!password || !me.email) return reply(403, { error: "wrong" });

  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") || req.headers.get("apikey") || "";
  const door = createClient(Deno.env.get("SUPABASE_URL")!, publicKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await door.auth.signInWithPassword({ email: me.email, password });
  if (error?.status === 429) return reply(429, { error: "wait" });
  if (error && error.code !== "invalid_credentials") throw error;
  if (error || data.user?.id !== me.id) return reply(403, { error: "wrong" });

  const everywhere = await noteDeleted(admin, me.id);
  const { error: deleteError } = await admin.auth.admin.deleteUser(me.id);
  if (deleteError) throw deleteError;
  return reply(200, { ok: true, everywhere });
}

// The notes are tiny files in a private storage folder, each named by an account's id and nothing
// else: no name, no email. The folder is made the first time it's needed.
const DELETED = "deleted-accounts";

async function noteDeleted(admin: Admin, id: string) {
  await admin.storage.createBucket(DELETED, { public: false }); // already there? That's fine
  const { error } = await admin.storage.from(DELETED).upload(id, "deleted", { upsert: true });
  if (error) console.error("family-admin note", says(error));
  return !error;
}

// Which of these accounts did their owners delete? It takes both signs: the note, and Supabase
// saying clearly that there is no such account. Any doubt counts as no.
async function gone(admin: Admin, body: Body) {
  const ids = (Array.isArray(body.ids) ? body.ids : [])
    .map(String)
    .filter((id) => USER_ID.test(id))
    .slice(0, 10);
  const deleted: string[] = [];
  for (const id of ids) {
    const { data: note } = await admin.storage.from(DELETED).download(id);
    if (!note) continue;
    const { error } = await admin.auth.admin.getUserById(id);
    if (error?.code === "user_not_found") deleted.push(id);
  }
  return reply(200, { gone: deleted, version: VERSION });
}

/* ---------- 3. Actions for running the family ---------- */

// What an admin may do. The organizer may do everything.
const ADMIN_MAY = ["list", "code", "add", "password", "email"];

// The mark on an account: "organizer", "admin", or "" for everyone else. Only this function and
// Supabase itself can set it, so nobody can give it to themselves.
const roleOf = (u: User | null | undefined) => {
  const role = u?.app_metadata?.role;
  return role === "organizer" || role === "admin" ? role : "";
};

// The family code: see it, set a new one, or turn it off (an empty code).
async function familyCode(admin: Admin, body: Body) {
  const notSetUp = (error: unknown) => {
    console.error("family-admin code", says(error));
    return reply(503, { error: "joinsetup" });
  };

  if (body.code !== undefined) {
    const code = plainCode(body.code);
    if (code && code.length < 8) return reply(400, { error: "code_short" });
    const { error } = await admin
      .from("family_join")
      .upsert({ id: 1, code, updated_at: new Date().toISOString() });
    if (error) return notSetUp(error);
    // A new code starts the count of wrong tries over.
    await admin.from("family_join_tries").delete().gte("id", 0);
  }

  const { data, error } = await admin.from("family_join").select("code").eq("id", 1).maybeSingle();
  if (error) return notSetUp(error);
  return reply(200, { code: data?.code || "" });
}

type Usage = { user_id: string; input_tokens: number; output_tokens: number }[];

// How many questions have been asked since the start of the month. Supabase hands over at most
// 1,000 rows at a time, so a busy month is read a page at a time. This is a nice extra: if it can't
// be read (say the ai_usage table was never made), the family is still listed, with usage unknown.
const PAGE = 1000;
async function usageSince(
  admin: Admin,
  monthStart: string,
): Promise<{ usage: Usage | null; problem: string }> {
  try {
    const usage: Usage = [];
    while (true) {
      const { data, error } = await admin
        .from("ai_usage")
        .select("user_id, input_tokens, output_tokens")
        .gte("created_at", monthStart)
        .order("id")
        .range(usage.length, usage.length + PAGE - 1);
      if (error) return { usage: null, problem: error.message || "ai_usage" };
      const rows = (data || []) as Usage;
      usage.push(...rows);
      if (rows.length < PAGE) return { usage, problem: "" };
    }
  } catch (e) {
    return { usage: null, problem: says(e) };
  }
}

// Everyone in the family, and how much of this month's Bible helper allowance is left.
//   1. Get the accounts, and this month's questions.
//   2. Count each person's questions, and add up the estimated cost.
//   3. Send back the people (organizer first, then by email) and the month's totals.
async function listFamily(admin: Admin, isOrganizer: boolean) {
  const { data: page, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
  if (error) throw error;
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const resets = new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();
  const { usage, problem } = await usageSince(admin, monthStart);

  const asked: Record<string, number> = {};
  let cents = 0;
  for (const u of usage || []) {
    asked[u.user_id] = (asked[u.user_id] || 0) + 1;
    // $0.10 per million tokens read and $0.50 per million written, in cents.
    cents += (u.input_tokens * 0.1 + u.output_tokens * 0.5) / 10000;
  }

  const people = page.users
    .map((u) => ({
      id: u.id,
      email: u.email,
      name: u.user_metadata?.name || "",
      organizer: roleOf(u) === "organizer",
      admin: roleOf(u) === "admin",
      lastSignIn: u.last_sign_in_at || null,
      tempPassword: Boolean(u.user_metadata?.temp_password),
      asked: usage ? asked[u.id] || 0 : null,
    }))
    .sort(
      (a, b) => Number(b.organizer) - Number(a.organizer) || String(a.email).localeCompare(String(b.email)),
    );

  if (!isOrganizer) return reply(200, { people, helper: null }); // what Buddy costs is the organizer's

  const used = (usage || []).length;
  const helper = {
    used,
    limit: MONTHLY_LIMIT,
    left: Math.max(0, MONTHLY_LIMIT - used),
    cents: Math.round(cents),
    centsLimit: MONTHLY_CENTS,
    pct: Math.round(Math.min(100, Math.max(used / MONTHLY_LIMIT, cents / MONTHLY_CENTS) * 100)),
    perPerson: PER_PERSON,
    resets,
  };
  return reply(200, { people, usageProblem: problem || undefined, helper: usage === null ? null : helper });
}

// Adds a family member with a temporary password. They choose their own at first sign-in.
async function addPerson(admin: Admin, body: Body) {
  const email = plainEmail(body.email);
  const name = plainName(body.name);
  if (!EMAIL.test(email)) return reply(400, { error: "email" });
  if (!goodPassword(body.password)) return reply(400, { error: "password" });
  const { error } = await admin.auth.admin.createUser({
    email,
    password: String(body.password),
    email_confirm: true,
    user_metadata: { name, temp_password: true },
  });
  if (error) return reply(400, { error: /already/i.test(error.message) ? "exists" : "add" });
  return reply(200, { ok: true });
}

// A new password for someone who forgot theirs. It's temporary, so the app asks them to choose
// their own, unless the organizer is changing their own password.
async function newPassword(admin: Admin, body: Body, id: string, me: string) {
  if (!goodPassword(body.password)) return reply(400, { error: "password" });
  const { data: person, error: findError } = await admin.auth.admin.getUserById(id);
  if (findError || !person.user) return reply(404, { error: "who" });
  const { error } = await admin.auth.admin.updateUserById(id, {
    password: String(body.password),
    user_metadata: {
      ...(person.user.user_metadata || {}),
      temp_password: id !== me,
      own_password: id === me,
    },
  });
  if (error) throw error;
  return reply(200, { ok: true });
}

// A new email for someone (say Mom gets a new address). Same account, so their notes, journal
// and reading place stay with them; they sign in with the new email from now on.
async function newEmail(admin: Admin, body: Body, id: string) {
  const email = plainEmail(body.email);
  if (!EMAIL.test(email)) return reply(400, { error: "email" });
  const { error } = await admin.auth.admin.updateUserById(id, { email, email_confirm: true });
  if (error)
    return reply(400, { error: /already|exists|registered/i.test(error.message) ? "exists" : "email" });
  return reply(200, { ok: true });
}

// Which looks the family uses, as counts only (for choosing which looks to improve). It never
// says who uses which look: no names, emails or ids leave this function.
async function countLooks(admin: Admin) {
  const { data, error } = await admin
    .from("user_backups")
    .select("style:data->>style, graphics:data->>graphics");
  if (error) throw error;
  const looks: Record<string, number> = {};
  let simple = 0;
  for (const row of (data || []) as { style: string | null; graphics: string | null }[]) {
    const look = row.style || "classic";
    looks[look] = (looks[look] || 0) + 1;
    if (row.graphics === "simple") simple++;
  }
  return reply(200, { looks, counted: (data || []).length, simple });
}

type Saved = {
  user_id: string;
  updated_at: string | null;
  style: string | null;
  visits: Body | null;
  read: Body | null;
  studies: Record<string, Body> | null;
  games: string | null;
  spins: string | null;
  asked: unknown[] | null;
};

const WEEK = 7 * 24 * 60 * 60 * 1000;
const size = (o: object | null | undefined) => Object.keys(o || {}).length;

// Whether the parts of the app are being used, as family totals only.
//   1. Get what's needed from each backup, leaving out the organizer's own. The journal, notes and
//      prayers are never asked for.
//   2. Count the people for each part. The app opens a first chapter by itself, so reading means a
//      second chapter, or one marked as read.
//   3. Send back only the counts. One or two people come back as "few", so in a small family a
//      number doesn't point to someone.
async function countUsed(admin: Admin, me: string) {
  const { data, error } = await admin
    .from("user_backups")
    .select(
      "user_id, updated_at, style:data->>style, visits:data->visits, read:data->read, " +
        "studies:data->pathRead, games:data->game->mine->>games, spins:data->quest->>played, " +
        "asked:data->trivia->recent",
    );
  if (error) throw error;
  const saved = ((data || []) as unknown as Saved[]).filter((s) => s.user_id !== me);
  const { usage } = await usageSince(admin, new Date(0).toISOString());
  const talked = new Set((usage || []).map((u) => u.user_id).filter((id) => id !== me));

  const total = (n: number) => (n === 1 || n === 2 ? "few" : n);
  const count = (used: (s: Saved) => boolean) => total(saved.filter(used).length);
  return reply(200, {
    used: {
      week: count((s) => Date.now() - Date.parse(s.updated_at || "") < WEEK),
      read: count((s) => size(s.visits) > 1 || size(s.read) > 0),
      studies: count((s) => Object.values(s.studies || {}).some((chapters) => size(chapters) > 0)),
      check: count((s) => size(s.asked) > 0),
      games: count((s) => Number(s.games) > 0 || Number(s.spins) > 0),
      buddy: usage ? total(talked.size) : null,
      kids: count((s) => s.style === "animated"),
    },
  });
}

// Removes someone and everything saved to their account. The organizer can't remove themselves.
async function removePerson(admin: Admin, id: string, me: string) {
  if (id === me) return reply(400, { error: "self" });
  const { error } = await admin.auth.admin.deleteUser(id);
  if (error) throw error;
  return reply(200, { ok: true });
}

// Makes someone an admin, or stops it. The organizer's own mark can't be changed here.
async function setAdmin(admin: Admin, body: Body, id: string) {
  const { data, error: findError } = await admin.auth.admin.getUserById(id);
  if (findError || !data.user) return reply(404, { error: "who" });
  if (roleOf(data.user) === "organizer") return reply(403, { error: "protected" });
  const { error } = await admin.auth.admin.updateUserById(id, {
    app_metadata: { role: body.admin === true ? "admin" : null },
  });
  if (error) throw error;
  return reply(200, { ok: true });
}

// Picks the action. Those after the id check need to know which person it's about.
//   1. An admin gets only what's in ADMIN_MAY, and can see the family code but not change it.
//   2. An admin can only help ordinary members: not the organizer, another admin or themselves.
async function familyAction(admin: Admin, action: string, body: Body, me: string, isOrganizer: boolean) {
  if (!isOrganizer && (!ADMIN_MAY.includes(action) || (action === "code" && body.code !== undefined)))
    return reply(403, { error: "not_allowed" });
  if (action === "code") return await familyCode(admin, body);
  if (action === "list") return await listFamily(admin, isOrganizer);
  if (action === "add") return await addPerson(admin, body);
  if (action === "looks") return await countLooks(admin);
  if (action === "used") return await countUsed(admin, me);

  const id = String(body.id || "");
  if (!USER_ID.test(id)) return reply(400, { error: "who" });
  if (!isOrganizer) {
    const { data, error } = await admin.auth.admin.getUserById(id);
    if (error || !data.user) return reply(404, { error: "who" });
    if (id === me || roleOf(data.user)) return reply(403, { error: "protected" });
  }
  if (action === "password") return await newPassword(admin, body, id, me);
  if (action === "email") return await newEmail(admin, body, id);
  if (action === "remove") return await removePerson(admin, id, me);
  if (action === "role") return await setAdmin(admin, body, id);
  return reply(400, { error: "action" });
}

/* ---------- 4. The front door ---------- */

// Every request comes in here.
//   1. Answer the browser's own "may I?" check, and refuse anything that isn't a POST.
//   2. "join" and "gone" are the only actions that work without a sign-in.
//   3. Everything else needs a sign-in. "bible" and "delete_me" are open to the whole family.
//   4. The rest is only for the organizer, and a small part of it for admins.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  let body: Body = {};
  try {
    body = (await req.json()) || {};
  } catch {
    /* an empty request means "list" */
  }
  const action = String(body.action || "list");

  // Runs one action. If something unexpected goes wrong, it's logged in Supabase and the app
  // is told to try again.
  const run = async (work: () => Promise<Response>, detail = false) => {
    try {
      return await work();
    } catch (e) {
      console.error("family-admin", action, says(e));
      return reply(
        500,
        detail ? { error: "busy", detail: `${action}: ${says(e)}`.slice(0, 200) } : { error: "busy" },
      );
    }
  };

  if (action === "join") return await run(() => join(admin, req, body));
  if (action === "gone") return await run(() => gone(admin, body));

  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: who, error: whoError } = await admin.auth.getUser(token);
  if (whoError || !who.user) return reply(401, { error: "signin" });
  if (action === "bible") return await run(() => bible(admin, body));
  if (action === "delete_me") return await run(() => deleteMe(admin, req, body, who.user));

  const role = roleOf(who.user); // fresh from Supabase, so stopping an admin works at once
  if (!role) return reply(403, { error: "not_allowed" });
  // Only the organizer sees the details of a problem.
  const me = who.user.id;
  return await run(() => familyAction(admin, action, body, me, role === "organizer"), role === "organizer");
});

# Security model

The app is a static site with an optional Supabase back end. The aim is that a mistake in
the client can never expose another person's journal or run up a bill, because every rule
that matters is enforced on the server.

## What is public and what is secret

| Item | Where it lives | Notes |
| --- | --- | --- |
| Supabase URL and publishable (anon) key | `js/config.js`, public | Grants nothing on its own; row-level security decides access |
| Supabase `service_role` key | Nowhere in this repository | Never needed by the app. Never paste it into `config.js` |
| `ANTHROPIC_API_KEY` | Supabase Edge Function secrets only | The client never sees it; it calls the Edge Function instead |
| API.Bible and ESV keys | Typed into Settings by the organizer | Stored on the organizer's own devices and, if shared, in `family_settings`. Family members' devices never receive them |
| Family code | Supabase (`family_join`) | Chosen by the organizer in the app; checked only inside the `family-admin` function. Wrong tries are limited (15 an hour from one place, 60 altogether) and it can only create a new, ordinary account |
| Starter password | Not kept here any more | An optional setting in `js/config.js`, best left empty because the file is public. Anyone who signs in with one is asked to replace it, and it is refused as a new password |
| SMTP password | Supabase, Authentication, SMTP settings | Use an app password, never an account password |

## Accounts

- **Coordinators.** The organizer can make someone a coordinator (`app_metadata.role = "admin"`, so
  the code says admin). A coordinator can
  list the family, see the family code, add someone, and give an ordinary member a new temporary
  password or email, which would let them into that member's account, so the app says to choose
  someone trusted. `family-admin` checks the mark on every request: a coordinator can't change the
  organizer, another coordinator or themselves, remove anyone, change the code, choose coordinators or reach the
  Bible keys. `tests/unit/familyadmin.test.js` holds it to that.
- **Invite-only.** People join with the family code, or the organizer adds them. **Public
  sign-ups must stay off** (Authentication, Providers, Email, "Allow new users to sign up"),
  because every signed-in person can use the family's Bible reads and the helper's budget.
  The code is checked inside the `family-admin` function, which needs "Verify JWT" off so a
  person without an account can reach it. A joined account's email isn't confirmed by an
  email first, so a mistyped address can't receive a reset; the organizer can correct it.
  The app also passes `shouldCreateUser: false` when sending sign-in codes.
- **Passwords.** At least 6 characters (Supabase's default minimum), and not the starter password. A person
  still on the starter password, or arriving from a reset email, is asked for a new one
  before anything else. `own_password` in the user's metadata records that it was changed,
  so other devices don't ask again.
- **Resets.** "Forgot your password?" sends a one-time code and link (Supabase's OTP email).
  Expired or reused links are recognised from the URL fragment and explained in plain words.
- **Changing the password or email** asks for the current password first, so an unlocked phone isn't
  enough. That check is in the app. A new email takes effect only when a link sent to the new address
  is tapped, and then every other device is signed out. The old address isn't asked ("Secure email
  change" is off), because the usual reason to change is that the old inbox was hacked or closed.
- **Deleting an account** happens inside the `family-admin` function (`delete_me`), which checks the
  password itself and can only delete the account that is asking. Everything saved to the account goes
  with it. The organizer's account is refused.
- **Clearing their other devices.** The function leaves a note holding only the account's id in a
  private storage folder (`deleted-accounts`). When a device has a person's things but they aren't
  signed in, or their backup is refused, it asks the function (`gone`) and clears that person only on a
  clear yes. A sign-out, an error, no connection, or removal by the organizer clears nothing.
- **Sessions.** The Supabase session is kept in `localStorage` so the app works offline and
  across restarts. Everyone stays signed in until they sign out. Only Supabase saying
  the sign-in is over ends it; a busy server, a paused project or a Wi-Fi page doesn't.
  Signing out uses `scope: "local"`, so signing out on a shared tablet doesn't sign that
  person out of their own phone. "Sign out on all devices" in Settings ends every session, and is
  offered after a password change. An open app asks whether its sign-in still stands when it's opened
  or brought back, so other devices notice then, or within the hour. Signing out elsewhere is picked up and returns to the gate.
- **Shared devices.** Each signed-in person's data is kept under its own key
  (`store.switchPerson()`); switching people stashes one and loads the other. Bible keys and
  the device's look stay with the device.

## Database (row-level security)

Defined in [`supabase/sql/supabase-setup.sql`](../supabase/sql/supabase-setup.sql). RLS is enabled on
every table.

| Table | Who can read | Who can write |
| --- | --- | --- |
| `family_settings` (one row) | Only the organizer; members see just the version names, through `family_text()` | Only the organizer (`app_metadata.role = "organizer"`, row `id = 1` only) |
| `family_churches` (one row) | Anyone signed in to the family | Only the organizer |
| `user_backups` | Only the owner (`user_id = auth.uid()`) | Only the owner |
| `duel_players` | Anyone signed in to the family (first names only) | Each person adds, renames or removes only themselves |
| `duels` | Only the two players | The challenger creates it; each player fills in only their own score, once (`duel_guard()` trigger) |
| `family_games`, `family_game_players`, `family_game_tries` | Nobody directly. The `game_…()` functions show a game's first names and scores only to the people in it | Only those functions: a player adds to their own answers, and only the person who started a game can begin or end it |
| `alert_devices`, `alert_keys`, `alerts_sent` | Nobody; only the `game-alerts` function | A person adds or removes their own device through `alerts_on()` and `alerts_off()` |
| `family_join`, `family_join_tries` | Nobody; only the `family-admin` function | Nobody; only the `family-admin` function |
| `ai_usage` | Only the owner's own rows | Nobody directly; only through the two functions below |

`ai_month()` and `ai_record_turn()` are `security definer` functions with a fixed
`search_path`, executable only by the `authenticated` role. `ai_month()` takes an advisory
lock so two people asking at once can't both slip past the monthly limit, and lowers any limit it is
sent to the family's own, so calling it directly with bigger numbers gains nothing.
`ai_record_turn()` can only fill in a row that belongs to the caller and hasn't been filled.

**Bible keys.** Family members' devices never receive the keys. Their app asks the
`family-admin` function for text (action `bible`); the function checks their sign-in, adds the
key and passes along only a short list of read-only requests. This also keeps to API.Bible's
terms, which don't allow giving a key to anyone else.

## Family games and alerts

- A game code only joins a game, for someone already signed in. It closes after 24 hours, and
  after 20 wrong codes in a while a person has to wait. The tables are in
  [`supabase/sql/family-games.sql`](../supabase/sql/family-games.sql).
- Alerts are off until a person turns them on, on each device. The app says only which game
  something happened in; [`supabase/functions/game-alerts`](../supabase/functions/game-alerts/index.ts)
  checks that the caller is in it, writes the words (a first name at most), and sends each alert once.
- Alerts are encrypted for the one device they go to. Addresses are accepted only from Apple,
  Google, Mozilla and Microsoft's alert services.

## The built-in helper (Edge Function)

[`supabase/functions/study-partner`](../supabase/functions/study-partner/index.ts):

- Verifies the caller's JWT with `auth.getUser()` and rejects anyone not signed in.
- Acts as the caller (their JWT is forwarded), so RLS and the budget functions apply.
- Validates input: only `user`/`assistant` turns, last 8 turns, 2,000 characters each, must
  alternate and end with the person's question. Other fields are length-capped or enumerated.
- Spending limits: a per-person guaranteed share, a family monthly question cap and a
  monthly cost cap (all configurable as secrets), plus a spend limit set in the Anthropic
  Console as a backstop.
- Errors are mapped to a few plain codes; no upstream error text reaches the client.

## In the browser

- **Content Security Policy** (meta tag in `index.html`): scripts only from the app's own
  origin, no inline scripts or event handlers, network access only to Supabase, API.Bible
  and the ESV API, no plugins, and no frames except YouTube's own player for Sermons
  (`www.youtube-nocookie.com`, YouTube's privacy-enhanced address). `base-uri` and `form-action` locked to self.
  Inline styles are allowed (`'unsafe-inline'` for `style-src`) because the illustrations
  and theme swatches set colours inline; no user input reaches a style attribute.
- **Scripture HTML** from the publishers is sanitised before display: scripts, styles,
  media, forms, links and embeds are removed, and only `class`, `data-number`, `data-sid`
  and `data-vid` attributes are kept.
- **Everything else** that includes user or stored text is built with `esc()` (HTML
  escaping) or `textContent`.
- **Invites** (a link that sets up a name, a look and Bible versions) never carry a Bible key. They
  sit in the URL fragment (after `#`), which browsers never send to a server, and the fragment is
  cleared from the address bar once read.
- **Exports and backups** never include Bible keys (`snapshot()` and `exportJSON()` in `store.js` blank them).
- **The passcode** (for the journal, the notes or both) keeps a shared tablet private; it is not encryption. The code itself is
  saved with the person's own data, so they can look it up in Settings, and it is part of their
  account backup and export.
- **The sermon player** loads only when someone taps a church or a video. The app listens to messages only from
  that frame and that address, and sends it nothing about the person.
- **No third-party scripts, analytics or trackers in the app itself.** supabase-js is vendored at a pinned
  version. Cross-origin requests send only the origin as the referrer.

## Reporting a problem

Please open a private security advisory on the GitHub repository rather than a public issue.

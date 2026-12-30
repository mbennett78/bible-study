# Setting up your own family's copy

About an hour, start to finish. You need a GitHub account, and for the optional parts a
Supabase account (free plan is enough), an API.Bible key, an ESV key and an Anthropic key.

The app works without Supabase: skip steps 3 to 6 and everyone uses it on their own
device, with no sign-in, backup or built-in helper.

## 1. Copy the repository

1. Fork or copy this repository to your own GitHub account.
2. Remove `CNAME` (it holds this family's domain), or replace its contents with your own.
3. Copy `js/config.example.js` over `js/config.js`. Leave the Supabase values empty for now.

## 2. Publish on GitHub Pages

1. Repository Settings, Pages: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
2. Optional custom domain: put it in `CNAME`, add a `CNAME` DNS record pointing to
   `<your-user>.github.io`, then tick "Enforce HTTPS".
3. Put your site's address in `js/content/guide.js` as `SITE` (for example `"bible.example.com"`).
   The user guide in Settings and the printed setup page both show it. Left empty, they
   say "your family's Bible Study web address" and the printed page has a line to write it on.
4. Open the site. It should load and ask for a Bible key in Settings.

## 3. Create the Supabase project

1. Create a project at supabase.com. Note the region closest to your family.
2. SQL Editor, New query: paste all of [`supabase/sql/supabase-setup.sql`](../supabase/sql/supabase-setup.sql)
   and Run. It is safe to run again after updates.
3. Project Settings, API: copy the **Project URL** and the **publishable (anon) key** into
   `js/config.js` as `supabaseUrl` and `supabaseAnonKey`. Never use the `service_role` key.
4. Optional: choose a `starterPassword` in `js/config.js`. Each person replaces it at first sign-in, but
   the file is public, so the family code (step 4) is safer.

## 4. Lock down sign-in

1. Authentication, Providers, Email: turn **off** "Allow new users to sign up". This is
   required; see [SECURITY.md](SECURITY.md).
2. Authentication, URL Configuration: set **Site URL** to your site's address and add the
   same address under **Redirect URLs**.
3. Authentication, Users, "Add user": add each family member with their email and the
   starter password, and tick "Auto confirm". Or skip this and use the family code: run
   `supabase/sql/supabase-setup.sql`, deploy `family-admin` (with "Verify JWT" off), then sign in as
   the organizer and save a code in Settings, Account, Family tools, Family code.

## 5. Email (so password resets reach everyone)

Supabase's built-in email only sends to the project's own team and its templates can't be
edited. To send to family members:

1. Create an app password for the sending mailbox (for Gmail: Google Account, Security,
   2-Step Verification, App passwords). Never use the mailbox's real password.
2. Authentication, Emails, SMTP Settings: turn on custom SMTP. For Gmail or a Google
   Workspace address on your own domain: host `smtp.gmail.com`, port `465`, the full address
   as username and sender email, `Bible Study` as sender name, and the app password.
3. Authentication, Emails, Templates, **Magic Link**: subject `Your Bible Study sign-in code`,
   body:

   ```html
   <h2>Sign in to Bible Study</h2>
   <p>Your code is: <strong>{{ .Token }}</strong></p>
   <p>Type it in the app, or tap here: <a href="{{ .ConfirmationURL }}">Sign in</a></p>
   <p>If you didn't ask for this, you can ignore this email.</p>
   ```

4. Test it: on the sign-in screen tap "Forgot your password?" with a family member's email.

5. Authentication, Providers, Email: turn **off** "Secure email change". People change their own
   email in Settings by typing their password and tapping a link sent to the new address. With the
   switch on, the old inbox has to agree too, so someone whose old email was hacked or closed
   couldn't change it.

If the app (or the Supabase dashboard) says "Error sending recovery email" or "Error sending
magic link email", Supabase reached the mailbox but the mailbox refused. For Gmail that almost
always means the app password stopped working: Google deletes every app password when the
Google account's password is changed, or when 2-Step Verification is turned off. Make a new
app password (step 1) and paste it into SMTP Settings (step 2). Supabase, Authentication,
Logs shows the exact reason.

Free Supabase projects pause after a week with too little database activity. The `keep-awake`
workflow in `.github/workflows` asks the database a few small questions three times a day to
prevent that. Supabase calls a few requests a day "usually enough", not a guarantee; it emails the
owner about a week before a pause, and opening the project in the dashboard also counts as use.
GitHub turns scheduled workflows off after 60 days with no changes to the repository and
emails the owner first; one click on that email (or "Enable workflow" in the Actions tab)
turns it back on.

## 6. The built-in Bible helper (optional)

This is Buddy's chat. He answers any question in full, Bible or everyday (homework,
recipes, how to use a phone), and keeps every answer family-safe.

1. In the Anthropic Console, create an API key and set a **monthly spend limit** (Settings,
   Limits) as the final backstop.
2. Install the Supabase CLI, then from the repository root:

   ```sh
   supabase login
   supabase link --project-ref <your-project-ref>
   supabase functions deploy study-partner
   supabase secrets set ANTHROPIC_API_KEY=<paste here, in your own terminal>
   ```

3. Optional limits (defaults shown): `MONTHLY_LIMIT=12000` questions, `MONTHLY_CENTS=900`,
   `PER_PERSON=100`, `WARN_PCT=70`. To go above the first three, also raise them at the top of
   `ai_month()` in `supabase/sql/supabase-setup.sql`, which holds the family's ceiling. Set them with `supabase secrets set` or in the dashboard
   under Edge Functions, Secrets.

Nobody is held back while the family is well under its limits. `PER_PERSON` is a promise, not a
cap: people can ask more than that until what's left is needed for everyone else's share. When the
limits are reached, Buddy says so and answers from the app's own notes until the 1st.

## 6b. The family panel (optional)

The organizer's "My family" panel (Settings, Account, Family tools) lists everyone, shows
the Bible helper allowance left this month, and can add a family member, give someone a new
temporary password, give someone a new email (New email: it keeps the same account, so their
notes, journal and reading place stay with them), or remove someone. It runs as a second Edge Function, which only the organizer can
use (it checks the organizer mark from `supabase/sql/organizer.sql` on every request):

```sh
supabase functions deploy family-admin --no-verify-jwt
```

The same function lets people delete their own account, after it checks their password. The
organizer's account can't be deleted that way.

To let someone help run the family, tap "Make a coordinator" beside their name in My family. They get a smaller
"Family tools" (see docs/SECURITY.md), and you can stop it any time.

(`--no-verify-jwt` lets someone who has no account yet join with the family code. The function checks
the sign-in or the code itself on every request.) If you haven't yet, put your own sign-in email in
`supabase/sql/organizer.sql` and run it once in the Supabase SQL Editor, so the app knows who the organizer
is.

Or in the dashboard: Edge Functions, Deploy a new function, Via Editor, name it exactly
`family-admin`, paste `supabase/functions/family-admin/index.ts`, Deploy. It needs no new
secrets: Supabase gives Edge Functions their own admin access, which never leaves Supabase.

## 6c. Sermons (optional)

Run `supabase/sql/family-churches.sql` once in the Supabase SQL Editor. Then, signed in as the
organizer, open Sermons on the main bar, and add each church under "Add or remove a church". The
list is private: only people signed in to the family can see it.

A church plays inside the app when its link is a channel ID (`youtube.com/channel/UC…`, or just the
ID). It starts with the newest live or full service. Add `"first": "sermons"` to a church in the
table to start with its newest sermon instead.

## 6d. The family game and game alerts (optional)

1. Run `supabase/sql/family-games.sql` once in the Supabase SQL Editor. That turns on the family
   game with a code in Bible Spin.
2. For alerts, deploy one more function. It makes its own keys, so there are no secrets to add:

```sh
supabase functions deploy game-alerts --no-verify-jwt
```

Or in the dashboard: Edge Functions, Deploy a new function, Via Editor, name it exactly
`game-alerts`, paste `supabase/functions/game-alerts/index.ts`, Deploy, then turn "Verify JWT" off
in its settings. The function checks the sign-in itself on every request.

On iPhone and iPad, alerts only work in the app opened from its Home Screen icon.

## 7. Bible versions

1. **API.Bible** (NASB and others): sign up at scripture.api.bible, create an app and copy
   its key. Licensed versions such as the NASB need to be requested on your plan.
2. **ESV** (optional): request a non-commercial key at api.esv.org.
3. In the app: sign in as the organizer, open Settings, Account, "Family tools", paste the
   keys, choose versions and tap Save. Each change is saved to your family account
   automatically, and everyone else picks it up the next time they open the app. Keys are
   typed into the app only; never commit them.
4. **Every family uses its own key.** API.Bible's terms don't allow sharing a key, so an
   invite link from another family's app ("Invite a brother or sister" in Family organizer
   tools) sets up a name and a look only; it never carries a key. Getting your own free key
   takes about 5 minutes, and the app shows the steps. Within your own family, members read
   through your Supabase, so the key is never given to them.

## 8. Releasing changes

1. Run `npm run check` (lint and unit tests) and `npm run test:e2e`.
2. Bump `VERSION` in `sw.js` so installed apps fetch the new files.
3. If you change the shape of saved data, follow [DATA-SAFETY.md](DATA-SAFETY.md).
4. Push to `main`. Pages redeploys in a minute or two, and open apps reload onto the new
   version the next time they're opened.

// The family organizer's panel: a Supabase Edge Function named "family-admin".
//
// Lets the organizer (the one account marked { "role": "organizer" } in app_metadata, see
// tools/organizer.sql) manage the family from inside the app:
//   - see everyone in the family, when they last signed in, and their Bible helper use
//   - see how much of this month's Bible helper allowance the family has left
//   - add a family member with a temporary password (they choose their own at first sign-in)
//   - give someone a new temporary password if they forget theirs
//   - remove someone from the family
//   - see or change the family code
//
// It also does two things for people who aren't the organizer:
//   - join: someone new types the family code and makes their own account (email + password)
//   - bible: a signed-in family member's app gets Bible text through here, so the family's
//     API.Bible and ESV keys stay in Supabase and are never sent to anyone's device
//
// Safety:
//   - Every organizer request is checked: the caller must be signed in AND be the organizer.
//     Anyone else gets "not allowed", whatever they send.
//   - "join" works without a sign-in, so it needs "Verify JWT" off for this function. Wrong
//     codes are counted and limited in the database (family_join_check), and joining can only
//     make a new, ordinary account: it never changes or signs in to one that exists.
//   - "bible" needs a sign-in and only passes along a short list of read-only requests.
//   - The admin key (SUPABASE_SERVICE_ROLE_KEY) is provided to Edge Functions by Supabase
//     itself. It never leaves Supabase and is never in the app.
//   - The organizer can't remove their own account or strip their own organizer mark here.

import { createClient } from "npm:@supabase/supabase-js@2";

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
const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

// Supabase's errors are plain objects, not Error, so pull out whatever message they carry.
const says = (e: unknown) => {
  if (e instanceof Error) return e.message;
  const o = e as Record<string, unknown> | null;
  return String(o?.message || o?.msg || o?.error_description || o?.code || JSON.stringify(e));
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const goodPassword = (p: unknown) => typeof p === "string" && p.length >= 6 && p.length <= 72;

// The family code, however it's typed: capitals, spaces and dashes don't matter.
const plainCode = (c: unknown) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 40);

// The only things the app asks the Bible services for. Anything else is refused.
const BIBLE_HOSTS = ["https://rest.api.bible", "https://api.scripture.api.bible"];
const BIBLE_PATHS = /^\/v1\/bibles(\/[\w-]+\/(chapters\/[A-Z0-9]{3}\.\d{1,3}|verses\/[A-Z0-9]{3}\.\d{1,3}\.\d{1,3}|search))?$/;
async function bibleText(admin: ReturnType<typeof createClient>, body: Record<string, unknown>) {
  const { data: keys, error } = await admin.from("family_settings").select("api_bible_key, esv_key").eq("id", 1).maybeSingle();
  if (error) throw error;
  const asked = String(body.path || "").slice(0, 600);
  const answer = async (res: Response) => reply(200, { status: res.status, data: res.ok ? await res.json() : null });
  if (body.source === "esv") {
    if (!keys?.esv_key) return reply(200, { status: 401, data: null });
    return await answer(await fetch(`https://api.esv.org/v3/passage/html/?${new URLSearchParams(asked)}`, { headers: { Authorization: `Token ${keys.esv_key}` } }));
  }
  if (!keys?.api_bible_key) return reply(200, { status: 401, data: null });
  let last: Response | null = null;
  for (const host of BIBLE_HOSTS) {
    const url = new URL(`${host}/v1${asked}`);
    if (url.origin !== host || !BIBLE_PATHS.test(url.pathname)) return reply(400, { error: "bad" });
    try {
      last = await fetch(url, { headers: { "api-key": keys.api_bible_key } });
      if (last.ok || [401, 403, 429].includes(last.status)) return await answer(last);
    } catch { /* try the older address */ }
  }
  return last ? await answer(last) : reply(200, { status: 0, data: null });
}

// Someone new, with the family code: makes their account and nothing else.
async function join(admin: ReturnType<typeof createClient>, req: Request, body: Record<string, unknown>) {
  const email = String(body.email || "").trim().toLowerCase();
  const name = String(body.name || "").trim().slice(0, 40);
  if (!EMAIL.test(email)) return reply(400, { error: "email" });
  if (!goodPassword(body.password)) return reply(400, { error: "password" });
  const where = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const { data: verdict, error: cErr } = await admin.rpc("family_join_check", { typed: plainCode(body.code), from_where: where, max_people: MAX_FAMILY });
  if (cErr) { console.error("family-admin join", says(cErr)); return reply(503, { error: "joinsetup" }); }
  if (verdict !== "ok") return reply(verdict === "wait" ? 429 : 403, { error: `code_${verdict}` });
  const { error } = await admin.auth.admin.createUser({
    email, password: String(body.password), email_confirm: true,
    user_metadata: { name, own_password: true, temp_password: false },
  });
  if (error) return reply(400, { error: /already|exists|registered/i.test(error.message) ? "joined" : /password/i.test(error.message) ? "password" : "add" });
  return reply(200, { ok: true });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  let body: Record<string, unknown> = {};
  try { body = (await req.json()) || {}; } catch { /* empty */ }
  const action = String(body.action || "list");

  if (action === "join") {
    try { return await join(admin, req, body); } catch (e) { console.error("family-admin join", says(e)); return reply(500, { error: "busy" }); }
  }

  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  if (whoErr || !who.user) return reply(401, { error: "signin" });
  if (action === "bible") {
    try { return await bibleText(admin, body); } catch (e) { console.error("family-admin bible", says(e)); return reply(500, { error: "busy" }); }
  }
  if (who.user.app_metadata?.role !== "organizer") return reply(403, { error: "not_allowed" });
  const me = who.user.id;

  try {
    // The family code: see it, set a new one, or turn it off (an empty code).
    if (action === "code") {
      if (body.code !== undefined) {
        const code = plainCode(body.code);
        if (code && code.length < 8) return reply(400, { error: "code_short" });
        const { error } = await admin.from("family_join").upsert({ id: 1, code, updated_at: new Date().toISOString() });
        if (error) { console.error("family-admin code", says(error)); return reply(503, { error: "joinsetup" }); }
        // A new code starts the count of wrong tries over.
        await admin.from("family_join_tries").delete().gte("id", 0);
      }
      const { data, error } = await admin.from("family_join").select("code").eq("id", 1).maybeSingle();
      if (error) { console.error("family-admin code", says(error)); return reply(503, { error: "joinsetup" }); }
      return reply(200, { code: data?.code || "" });
    }

    if (action === "list") {
      const { data: page, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
      if (error) throw error;
      const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();
      // The helper's usage is a nice extra: if it can't be read (say the ai_usage table was never
      // made), still list the family, with usage unknown.
      let usage: { user_id: string; input_tokens: number; output_tokens: number }[] | null = null;
      let usageProblem = "";
      try {
        const { data, error: uErr } = await admin.from("ai_usage").select("user_id, input_tokens, output_tokens").gte("created_at", monthStart);
        if (uErr) usageProblem = uErr.message || "ai_usage"; else usage = data;
      } catch (e) { usageProblem = says(e); }
      const asked: Record<string, number> = {};
      let cents = 0;
      for (const u of usage || []) {
        asked[u.user_id] = (asked[u.user_id] || 0) + 1;
        cents += (u.input_tokens * 0.10 + u.output_tokens * 0.50) / 10000;
      }
      const people = page.users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.user_metadata?.name || "",
        organizer: u.app_metadata?.role === "organizer",
        lastSignIn: u.last_sign_in_at || null,
        tempPassword: Boolean(u.user_metadata?.temp_password),
        asked: usage ? asked[u.id] || 0 : null,
      })).sort((a, b) => Number(b.organizer) - Number(a.organizer) || String(a.email).localeCompare(String(b.email)));
      const used = (usage || []).length;
      const resets = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toISOString();
      return reply(200, {
        people,
        usageProblem: usageProblem || undefined,
        helper: usage === null ? null : {
          used, limit: MONTHLY_LIMIT, left: Math.max(0, MONTHLY_LIMIT - used),
          cents: Math.round(cents), centsLimit: MONTHLY_CENTS,
          pct: Math.round(Math.min(100, Math.max(used / MONTHLY_LIMIT, cents / MONTHLY_CENTS) * 100)),
          perPerson: PER_PERSON, resets,
        },
      });
    }

    if (action === "add") {
      const email = String(body.email || "").trim().toLowerCase();
      const name = String(body.name || "").trim().slice(0, 40);
      if (!EMAIL.test(email)) return reply(400, { error: "email" });
      if (!goodPassword(body.password)) return reply(400, { error: "password" });
      const { error } = await admin.auth.admin.createUser({
        email, password: String(body.password), email_confirm: true,
        user_metadata: { name, temp_password: true },
      });
      if (error) return reply(400, { error: /already/i.test(error.message) ? "exists" : "add" });
      return reply(200, { ok: true });
    }

    const id = String(body.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) return reply(400, { error: "who" });

    if (action === "password") {
      if (!goodPassword(body.password)) return reply(400, { error: "password" });
      const { data: u, error: gErr } = await admin.auth.admin.getUserById(id);
      if (gErr || !u.user) return reply(404, { error: "who" });
      const { error } = await admin.auth.admin.updateUserById(id, {
        password: String(body.password),
        user_metadata: { ...(u.user.user_metadata || {}), temp_password: id !== me, own_password: id === me },
      });
      if (error) throw error;
      return reply(200, { ok: true });
    }

    // A new email for someone (say Mom gets a new address). Same account, so their notes,
    // journal and reading place stay with them; they sign in with the new email from now on.
    if (action === "email") {
      const email = String(body.email || "").trim().toLowerCase();
      if (!EMAIL.test(email)) return reply(400, { error: "email" });
      const { error } = await admin.auth.admin.updateUserById(id, { email, email_confirm: true });
      if (error) return reply(400, { error: /already|exists|registered/i.test(error.message) ? "exists" : "email" });
      return reply(200, { ok: true });
    }

    // Which looks the family uses, as counts only (for choosing which looks to improve). It
    // never says who uses which look: no names, emails or ids leave this function.
    if (action === "looks") {
      const { data, error } = await admin.from("user_backups").select("style:data->>style, graphics:data->>graphics");
      if (error) throw error;
      const looks: Record<string, number> = {};
      let simple = 0;
      for (const r of (data || []) as { style: string | null; graphics: string | null }[]) {
        const k = r.style || "classic";
        looks[k] = (looks[k] || 0) + 1;
        if (r.graphics === "simple") simple++;
      }
      return reply(200, { looks, counted: (data || []).length, simple });
    }

    if (action === "remove") {
      if (id === me) return reply(400, { error: "self" });
      const { error } = await admin.auth.admin.deleteUser(id);
      if (error) throw error;
      return reply(200, { ok: true });
    }

    return reply(400, { error: "action" });
  } catch (e) {
    console.error("family-admin", action, says(e));
    return reply(500, { error: "busy", detail: `${action}: ${says(e)}`.slice(0, 200) });
  }
});

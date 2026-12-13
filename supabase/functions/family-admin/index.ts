// The family organizer's panel: a Supabase Edge Function named "family-admin".
//
// Lets the organizer (the one account marked { "role": "organizer" } in app_metadata, see
// tools/organizer.sql) manage the family from inside the app:
//   - see everyone in the family, when they last signed in, and their Bible helper use
//   - see how much of this month's Bible helper allowance the family has left
//   - add a family member with a temporary password (they choose their own at first sign-in)
//   - give someone a new temporary password if they forget theirs
//   - remove someone from the family
//   - make a recovery code for someone (to write down or print for them)
//
// It also lets each family member get back in on their own, with no email needed:
//   - "my-code" (signed in): make my own recovery code, shown once, to write down or print
//   - "recover" (signed out): my email + my recovery code + a new password
// Only a fingerprint (hash) of the code is kept, in app_metadata, which people can't change
// from the app. After 5 wrong codes that account waits 15 minutes before trying again.
//
// Safety:
//   - Every request is checked: the caller must be signed in AND be the organizer. Anyone
//     else gets "not allowed", whatever they send.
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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { /* empty */ }
  const action = String(body.action || "list");

  // Forgot my password, and email isn't working: sign-in isn't needed for this one.
  if (action === "recover") {
    try { return await recover(admin, body); } catch (e) {
      console.error("family-admin recover", says(e));
      return reply(500, { error: "busy" });
    }
  }

  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  if (whoErr || !who.user) return reply(401, { error: "signin" });
  const me = who.user.id;

  // Any family member can make their own recovery code.
  if (action === "my-code") {
    try { return reply(200, { ok: true, code: await newCode(admin, me) }); } catch (e) {
      console.error("family-admin my-code", says(e));
      return reply(500, { error: "busy" });
    }
  }

  if (who.user.app_metadata?.role !== "organizer") return reply(403, { error: "not_allowed" });

  try {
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
        hasCode: Boolean(u.app_metadata?.recovery?.hash),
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

    // A recovery code for someone, so the organizer can write it down or print it for them.
    if (action === "code-for") return reply(200, { ok: true, code: await newCode(admin, id) });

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

// ---------- Recovery codes ----------
// 12 letters and numbers, easy to read aloud and copy by hand (no 0/O, 1/I/L): about 59 bits.
const CODE_ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const cleanCode = (v: unknown) => String(v || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
async function fingerprint(salt: string, code: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${code}`));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
// deno-lint-ignore no-explicit-any
type Admin = any;
async function newCode(admin: Admin, id: string) {
  const pick = crypto.getRandomValues(new Uint8Array(12));
  const code = [...pick].map((b) => CODE_ABC[b % CODE_ABC.length]).join("");
  const salt = crypto.randomUUID();
  const { data: u, error: gErr } = await admin.auth.admin.getUserById(id);
  if (gErr || !u.user) throw gErr || new Error("who");
  const { error } = await admin.auth.admin.updateUserById(id, {
    app_metadata: { ...(u.user.app_metadata || {}), recovery: { salt, hash: await fingerprint(salt, code), made: new Date().toISOString(), fails: 0 } },
  });
  if (error) throw error;
  return `${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8)}`;
}
async function recover(admin: Admin, body: Record<string, unknown>) {
  const email = String(body.email || "").trim().toLowerCase();
  const code = cleanCode(body.code);
  if (!EMAIL.test(email)) return reply(400, { error: "email" });
  if (code.length !== 12) return reply(400, { error: "nomatch" });
  if (!goodPassword(body.password)) return reply(400, { error: "password" });
  let user = null;
  for (let page = 1; page <= 10 && !user; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    user = data.users.find((u: { email?: string }) => (u.email || "").toLowerCase() === email) || null;
    if (data.users.length < 200) break;
  }
  const rec = user?.app_metadata?.recovery;
  // The same answer whether the email or the code is wrong, so nobody can test emails.
  if (!user || !rec?.hash) return reply(400, { error: "nomatch" });
  if (rec.lockUntil && Date.parse(rec.lockUntil) > Date.now()) return reply(429, { error: "locked" });
  if (!sameText(await fingerprint(rec.salt, code), rec.hash)) {
    const fails = (Number(rec.fails) || 0) + 1;
    const lock = fails >= 5 ? { fails: 0, lockUntil: new Date(Date.now() + 15 * 60 * 1000).toISOString() } : { fails };
    await admin.auth.admin.updateUserById(user.id, { app_metadata: { ...user.app_metadata, recovery: { ...rec, ...lock } } });
    return reply(fails >= 5 ? 429 : 400, { error: fails >= 5 ? "locked" : "nomatch" });
  }
  // The code keeps working (like a spare key) until they make a new one.
  const { error } = await admin.auth.admin.updateUserById(user.id, {
    password: String(body.password),
    user_metadata: { ...(user.user_metadata || {}), temp_password: false, own_password: true },
    app_metadata: { ...user.app_metadata, recovery: { ...rec, fails: 0, lockUntil: null, used: new Date().toISOString() } },
  });
  if (error) throw error;
  return reply(200, { ok: true });
}

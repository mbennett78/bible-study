// Alerts for games between family members: a Supabase Edge Function named "game-alerts".
//
// The app asks it for two things:
//   - key: the public key a phone or tablet needs before it can ask its alert service for an address
//   - tell: something happened in a game ("duel", "duel-done" or "game"), so tell the right people
//
// Safety:
//   - Every request needs a sign-in, and "tell" only works for someone who is in that game.
//   - The app only says which game. This function reads the game itself, decides who should hear, and
//     writes the words, so nobody can send a message of their own through it.
//   - Each alert goes out once (table alerts_sent), however many times the app asks.
//   - The words are encrypted for the one device they go to, the way browsers require (RFC 8291), so
//     Apple's or Google's servers pass them along without being able to read them.
//   - The signing key is made here the first time and stays in Supabase (table alert_keys).
//
// How this file is laid out:
//   1. Small helpers
//   2. The signing key
//   3. Encrypting and sending one alert
//   4. Who hears about what
//   5. The front door
// It stays in one file so it can be pasted into the Supabase dashboard as it is.

import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2";

type Admin = SupabaseClient; // the database, with full access
type Device = { endpoint: string; p256dh: string; auth: string };
type Alert = { to: string[]; once: string; body: string };

/* ---------- 1. Small helpers ---------- */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const text = (s: string) => new TextEncoder().encode(s);

// Joins several pieces of bytes into one.
function join(...parts: Uint8Array[]) {
  const all = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    all.set(p, at);
    at += p.length;
  }
  return all;
}

// Bytes to the web's own base64 (no +, / or =), and back.
const toBase64 = (b: Uint8Array) =>
  btoa(String.fromCharCode(...b))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const fromBase64 = (s: string) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

/* ---------- 2. The signing key ---------- */

// The key pair that proves alerts come from this app. If two requests make one at the same moment,
// the first to be saved is the one both use.
async function signingKey(admin: Admin) {
  const read = () => admin.from("alert_keys").select("public_key, private_key").eq("id", 1).maybeSingle();
  const { data, error } = await read();
  if (error) throw error;
  if (data) return data;
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, [
    "sign",
    "verify",
  ]);
  await admin.from("alert_keys").insert({
    id: 1,
    public_key: toBase64(new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey))),
    private_key: await crypto.subtle.exportKey("jwk", pair.privateKey),
  });
  return (await read()).data!;
}

// The signed note every alert service asks for (RFC 8292): who it's for, until when, and who we are.
async function signedNote(endpoint: string, key: { public_key: string; private_key: JsonWebKey }) {
  const part = (o: unknown) => toBase64(text(JSON.stringify(o)));
  const note = `${part({ typ: "JWT", alg: "ES256" })}.${part({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: Deno.env.get("SUPABASE_URL"),
  })}`;
  const signer = await crypto.subtle.importKey(
    "jwk", key.private_key, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"],
  ); // prettier-ignore
  const signed = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, signer, text(note));
  return `vapid t=${note}.${toBase64(new Uint8Array(signed))}, k=${key.public_key}`;
}

/* ---------- 3. Encrypting and sending one alert ---------- */

// Mixes a secret into `length` bytes for one purpose (HKDF).
async function derive(secret: Uint8Array, salt: Uint8Array, info: Uint8Array, length: number) {
  const key = await crypto.subtle.importKey("raw", secret, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(
    await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, length * 8),
  );
}

// Encrypts words so that only one device can read them (RFC 8291 and 8188).
//   1. Make a key pair for this one message, and work out a secret shared with the device's key.
//   2. Mix in the device's own secret and some salt to get the message key and nonce.
//   3. Encrypt, and put the salt and our public key in front so the device can do the same sums.
// `fixed` gives the test the example values from the standard.
export async function encrypt(
  words: string,
  device: Device,
  fixed?: { pair: CryptoKeyPair; salt: Uint8Array },
) {
  const curve = { name: "ECDH", namedCurve: "P-256" };
  const theirs = fromBase64(device.p256dh);
  const pair =
    fixed?.pair ?? ((await crypto.subtle.generateKey(curve, true, ["deriveBits"])) as CryptoKeyPair);
  const salt = fixed?.salt ?? crypto.getRandomValues(new Uint8Array(16));
  const ours = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const theirKey = await crypto.subtle.importKey("raw", theirs, curve, false, []);
  const shared = new Uint8Array(
    await crypto.subtle.deriveBits({ name: "ECDH", public: theirKey }, pair.privateKey, 256),
  );

  const secret = await derive(
    shared,
    fromBase64(device.auth),
    join(text("WebPush: info\0"), theirs, ours),
    32,
  );
  const messageKey = await derive(secret, salt, text("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await derive(secret, salt, text("Content-Encoding: nonce\0"), 12);

  const key = await crypto.subtle.importKey("raw", messageKey, "AES-GCM", false, ["encrypt"]);
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    join(text(words), new Uint8Array([2])),
  );
  const recordSize = new Uint8Array([0, 0, 16, 0]); // 4096
  return join(salt, recordSize, new Uint8Array([ours.length]), ours, new Uint8Array(sealed));
}

// Sends one alert to one device. A device that no longer exists is taken off the list.
async function send(
  admin: Admin,
  device: Device,
  words: string,
  key: Awaited<ReturnType<typeof signingKey>>,
) {
  const answer = await fetch(device.endpoint, {
    method: "POST",
    headers: {
      Authorization: await signedNote(device.endpoint, key),
      "Content-Encoding": "aes128gcm",
      "Content-Type": "application/octet-stream",
      TTL: "86400", // keep trying for a day if the phone is off
      Urgency: "normal",
    },
    body: await encrypt(words, device),
  });
  if (answer.status === 404 || answer.status === 410)
    await admin.from("alert_devices").delete().eq("endpoint", device.endpoint);
  else if (!answer.ok) console.error("game-alerts send", answer.status, (await answer.text()).slice(0, 200));
}

/* ---------- 4. Who hears about what ---------- */

// "duel": someone finished their half of a new duel, so the person they challenged hears.
// "duel-done": the second person finished, so the challenger hears.
async function duelAlert(admin: Admin, kind: string, id: string, me: string): Promise<Alert | null> {
  const { data: duel } = await admin.from("duels").select("*").eq("id", id).maybeSingle();
  if (!duel) return null;
  if (kind === "duel" && duel.from_id === me && duel.to_score === null)
    return {
      to: [duel.to_id],
      once: `duel ${id}`,
      body: `${duel.from_name} challenged you to a Family duel.`,
    };
  if (kind === "duel-done" && duel.to_id === me && duel.to_score !== null)
    return {
      to: [duel.from_id],
      once: `duel-done ${id}`,
      body: `${duel.to_name} finished your Family duel. See who won!`,
    };
  return null;
}

// "game": everyone else in a family game hears when it's over: closed, or everyone has finished.
async function gameAlert(admin: Admin, id: string, me: string): Promise<Alert | null> {
  const { data: game } = await admin
    .from("family_games")
    .select("questions, closes_at, family_game_players(user_id, marks)")
    .eq("id", id)
    .maybeSingle();
  const players = (game?.family_game_players || []) as { user_id: string; marks: string }[];
  if (!game || !players.some((p) => p.user_id === me)) return null;
  const finished = players.every((p) => p.marks.length >= game.questions.length);
  const closed = new Date(game.closes_at) <= new Date();
  if (players.length < 2 || !players.some((p) => p.marks) || !(finished || closed)) return null;
  return {
    to: players.map((p) => p.user_id).filter((p) => p !== me),
    once: `game ${id}`,
    body: "Your family game is over. See who won!",
  };
}

// Sends an alert to every device of everyone who should hear it, unless it has been sent before.
async function tell(admin: Admin, kind: string, id: string, me: string) {
  const alert = kind === "game" ? await gameAlert(admin, id, me) : await duelAlert(admin, kind, id, me);
  if (!alert) return reply(200, { sent: 0 });
  const { error: before } = await admin.from("alerts_sent").insert({ what: alert.once });
  if (before) return reply(200, { sent: 0 });
  const { data: devices } = await admin
    .from("alert_devices")
    .select("endpoint, p256dh, auth")
    .in("user_id", alert.to);
  if (!devices?.length) return reply(200, { sent: 0 });
  const key = await signingKey(admin);
  const words = JSON.stringify({ body: alert.body, tag: alert.once });
  await Promise.allSettled(devices.map((d) => send(admin, d as Device, words, key)));
  return reply(200, { sent: devices.length });
}

/* ---------- 5. The front door ---------- */

const GAME_ID = /^[0-9a-f-]{36}$/i;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });
  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
      auth: { persistSession: false },
    });
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: who, error } = await admin.auth.getUser(token);
    if (error || !who.user) return reply(401, { error: "signin" });

    const body = await req.json().catch(() => ({}));
    if (body.action === "key") return reply(200, { key: (await signingKey(admin)).public_key });
    const known = ["duel", "duel-done", "game"].includes(body.kind) && GAME_ID.test(String(body.id));
    if (body.action === "tell" && known) return await tell(admin, body.kind, body.id, who.user.id);
    return reply(400, { error: "action" });
  } catch (e) {
    console.error("game-alerts", e instanceof Error ? e.message : JSON.stringify(e));
    return reply(500, { error: "busy" });
  }
});

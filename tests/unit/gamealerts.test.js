// The game-alerts function: who hears about a game, that each alert goes out once, and that the words
// are encrypted the way the standard says. It runs the real function with a pretend Supabase.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const id = (n) => `0000000${n}-0000-4000-8000-000000000000`;
const [DAD, MARY, BEN, RUTH] = [1, 2, 3, 4].map(id);
const DUEL = id(8),
  GAME = id(9);
const bytes = (s) => new Uint8Array(Buffer.from(s, "base64url"));

// The example in RFC 8291, section 5.
const EXAMPLE = {
  words: "When I grow up, I want to be a watermelon",
  device: {
    p256dh: "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4",
    auth: "BTBZMqHH6r4Tts7J_aSIgg",
  },
  ours: "BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8",
  private: "yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw",
  salt: "DGv6ra1nlYgDCS1FRnbzlw",
  sealed:
    "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN",
};

let tables, posts, handler, encrypt, gone;
function fresh() {
  posts = [];
  gone = false;
  tables = {
    alert_keys: [],
    alerts_sent: [],
    alert_devices: [DAD, MARY, BEN, RUTH].map((user_id) => ({
      user_id,
      endpoint: `https://web.push.apple.com/${user_id}`,
      p256dh: EXAMPLE.device.p256dh,
      auth: EXAMPLE.device.auth,
    })),
    duels: [
      {
        id: DUEL,
        from_id: DAD,
        to_id: MARY,
        from_name: "Dad",
        to_name: "Mary",
        from_score: 100,
        to_score: null,
      },
    ],
    family_games: [
      {
        id: GAME,
        questions: ["a", "b"],
        closes_at: new Date(Date.now() + 60000).toISOString(),
        family_game_players: [
          { user_id: DAD, marks: "11" },
          { user_id: MARY, marks: "1" },
        ],
      },
    ],
  };
}

// Just enough of the Supabase library: select, filter, insert and delete.
const table = (name) => {
  const tests = [];
  let removing = false;
  const rows = () => tables[name].filter((r) => tests.every((t) => t(r)));
  const query = {
    select: () => query,
    eq: (k, v) => (tests.push((r) => r[k] === v), query),
    in: (k, list) => (tests.push((r) => list.includes(r[k])), query),
    delete: () => ((removing = true), query),
    maybeSingle: async () => ({ data: rows()[0] || null, error: null }),
    insert: async (row) => {
      if (tables[name].some((r) => (row.what ? r.what === row.what : r.id === row.id)))
        return { error: "exists" };
      tables[name].push(row);
      return { error: null };
    },
    then: (done) => {
      const found = rows();
      if (removing) tables[name] = tables[name].filter((r) => !found.includes(r));
      done({ data: found, error: null });
    },
  };
  return query;
};

async function load() {
  const file = new URL("../../supabase/functions/game-alerts/index.ts", import.meta.url);
  const source = readFileSync(file, "utf8");
  const swapped = source.replace(
    /^import \{.*supabase-js@2";$/m,
    "const { createClient } = globalThis.pretend;",
  );
  assert.notEqual(swapped, source);
  globalThis.pretend = {
    createClient: () => ({
      from: table,
      auth: { getUser: async (who) => ({ data: { user: who ? { id: who } : null }, error: who ? null : 1 }) },
    }),
  };
  globalThis.Deno = { env: { get: () => "https://example.supabase.co" }, serve: (f) => (handler = f) };
  globalThis.fetch = async (url, options) => {
    posts.push({ url, ...options });
    return new Response(null, { status: gone ? 410 : 201 });
  };
  const copy = join(mkdtempSync(join(tmpdir(), "game-alerts-")), "index.mjs");
  writeFileSync(copy, stripTypeScriptTypes(swapped));
  ({ encrypt } = await import(pathToFileURL(copy)));
}
await load();

async function ask(who, body) {
  const answer = await handler(
    new Request("https://x", {
      method: "POST",
      headers: who ? { Authorization: `Bearer ${who}` } : {},
      body: JSON.stringify(body),
    }),
  );
  return { status: answer.status, ...(await answer.json()) };
}
const tell = (who, kind, which) => ask(who, { action: "tell", kind, id: which });
const heard = () => posts.map((p) => p.url.split("/").pop());

test("the words are encrypted exactly as in the standard's example", async () => {
  const curve = { name: "ECDH", namedCurve: "P-256" };
  const ours = bytes(EXAMPLE.ours);
  const part = (from, to) => Buffer.from(ours.slice(from, to)).toString("base64url");
  const jwk = { kty: "EC", crv: "P-256", x: part(1, 33), y: part(33, 65) };
  const pair = {
    publicKey: await crypto.subtle.importKey("jwk", jwk, curve, true, []),
    privateKey: await crypto.subtle.importKey("jwk", { ...jwk, d: EXAMPLE.private }, curve, true, [
      "deriveBits",
    ]),
  };
  const sealed = await encrypt(EXAMPLE.words, EXAMPLE.device, { pair, salt: bytes(EXAMPLE.salt) });
  assert.equal(Buffer.from(sealed).toString("base64url"), EXAMPLE.sealed);
});

test("a challenge reaches only the person challenged, and only once", async () => {
  fresh();
  assert.equal((await tell(DAD, "duel", DUEL)).sent, 1);
  assert.deepEqual(heard(), [MARY]);
  assert.equal((await tell(DAD, "duel", DUEL)).sent, 0);
  assert.equal(posts.length, 1);
});

test("the alert is signed by the key the app gives to devices", async () => {
  fresh();
  const { key } = await ask(MARY, { action: "key" });
  assert.equal((await ask(DAD, { action: "key" })).key, key, "one key for everyone");
  await tell(DAD, "duel", DUEL);
  const [, note, signature, shown] = posts[0].headers.Authorization.match(/^vapid t=(.+)\.([^.]+), k=(.+)$/);
  assert.equal(shown, key);
  const algorithm = { name: "ECDSA", namedCurve: "P-256" };
  const check = await crypto.subtle.importKey("raw", bytes(key), algorithm, false, ["verify"]);
  assert.ok(
    await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      check,
      bytes(signature),
      new TextEncoder().encode(note),
    ),
  );
  assert.equal(JSON.parse(Buffer.from(note.split(".")[1], "base64url")).aud, "https://web.push.apple.com");
});

test("the result of a duel goes to the challenger once the other person has played", async () => {
  fresh();
  assert.equal((await tell(MARY, "duel-done", DUEL)).sent, 0, "not finished yet");
  tables.duels[0].to_score = 90;
  assert.equal((await tell(MARY, "duel-done", DUEL)).sent, 1);
  assert.deepEqual(heard(), [DAD]);
});

test("a family game's players hear when it's over, and nobody else does", async () => {
  fresh();
  assert.equal((await tell(DAD, "game", GAME)).sent, 0, "Mary is still playing");
  tables.family_games[0].family_game_players[1].marks = "10";
  assert.equal((await tell(RUTH, "game", GAME)).sent, 0, "Ruth isn't in it");
  assert.equal((await tell(MARY, "game", GAME)).sent, 1);
  assert.deepEqual(heard(), [DAD]);
});

test("strangers and odd requests get nothing", async () => {
  fresh();
  assert.equal((await tell(null, "duel", DUEL)).status, 401);
  assert.equal((await tell(BEN, "duel", DUEL)).sent, 0);
  assert.equal((await tell(DAD, "anything", DUEL)).status, 400);
  assert.equal((await tell(DAD, "duel", "1 or 1=1")).status, 400);
  assert.equal(posts.length, 0);
});

test("a device that no longer exists is taken off the list", async () => {
  fresh();
  gone = true;
  await tell(DAD, "duel", DUEL);
  assert.ok(!tables.alert_devices.some((d) => d.user_id === MARY));
  assert.equal(tables.alert_devices.length, 3);
});

test("the app shows the alert, and tapping it goes to the games", async () => {
  const on = {},
    shown = [],
    did = [];
  let windows = [];
  const self = {
    addEventListener: (name, f) => (on[name] = f),
    registration: { showNotification: async (title, o) => shown.push([title, o.body, o.tag]) },
    clients: { matchAll: async () => windows, openWindow: async (url) => did.push(url) },
  };
  new Function("self", readFileSync(new URL("../../sw.js", import.meta.url), "utf8"))(self);
  const run = async (name, event) => {
    let work;
    on[name]({ ...event, waitUntil: (p) => (work = p) });
    await work;
  };
  await run("push", {
    data: { json: () => ({ body: "Dad challenged you to a Family duel.", tag: "duel 1" }) },
  });
  await run("push", { data: null });
  assert.deepEqual(shown[0], ["Bible Study", "Dad challenged you to a Family duel.", "duel 1"]);
  assert.equal(shown.length, 2, "an alert with no words still shows something");
  const notification = { close() {} };
  await run("notificationclick", { notification });
  windows = [{ postMessage: (m) => did.push(m.open), focus: () => did.push("focus") }];
  await run("notificationclick", { notification });
  assert.deepEqual(did, ["./#games", "games", "focus"]);
});

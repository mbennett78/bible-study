// Who may do what in the family-admin function: the organizer everything, an admin a few things for
// ordinary members only, and everyone else nothing. It runs the real function with a pretend
// Supabase in place of the real one.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { stripTypeScriptTypes } from "node:module";
import { pathToFileURL } from "node:url";

const id = (n) => `0000000${n}-0000-4000-8000-000000000000`;
const [OWNER, ADMIN, ADMIN2, MEMBER] = [1, 2, 3, 4].map(id);

// A fresh family, and a list of every change the function makes to an account.
let people, changes, handler;
let backups = [],
  questions = [];
function newFamily() {
  changes = [];
  people = {
    [OWNER]: { id: OWNER, email: "owner@example.com", app_metadata: { role: "organizer" } },
    [ADMIN]: { id: ADMIN, email: "admin@example.com", app_metadata: { role: "admin" } },
    [ADMIN2]: { id: ADMIN2, email: "admin2@example.com", app_metadata: { role: "admin" } },
    [MEMBER]: { id: MEMBER, email: "member@example.com", app_metadata: {} },
  };
}
const pretendSupabase = () => {
  const rows = { data: { code: "LAMP0423RIVER" }, error: null };
  const table = (name) => ({
    select: () => table(name),
    eq: () => table(name),
    gte: () => table(name),
    order: () => table(name),
    range: async () => ({ data: name === "ai_usage" ? questions : [], error: null }),
    then: (done) => done({ data: name === "user_backups" ? backups : [], error: null }),
    delete: () => table(name),
    maybeSingle: async () => rows,
    upsert: async (row) => (changes.push(["save", name, row]), { error: null }),
  });
  return {
    from: table,
    auth: {
      getUser: async (token) => ({ data: { user: people[token] || null }, error: people[token] ? null : 1 }),
      admin: {
        listUsers: async () => ({ data: { users: Object.values(people) }, error: null }),
        getUserById: async (who) => ({ data: { user: people[who] || null }, error: people[who] ? null : 1 }),
        updateUserById: async (who, what) => (changes.push(["update", who, what]), { error: null }),
        deleteUser: async (who) => (changes.push(["delete", who]), { error: null }),
        createUser: async (what) => (changes.push(["create", what]), { error: null }),
      },
    },
  };
};

// Loads the function: its types removed, and the Supabase library swapped for the pretend one.
async function load() {
  const source = readFileSync(
    new URL("../../supabase/functions/family-admin/index.ts", import.meta.url),
    "utf8",
  );
  const swapped = source.replace(
    /^import \{.*supabase-js@2";$/m,
    "const { createClient } = globalThis.pretend;",
  );
  assert.notEqual(swapped, source);
  globalThis.pretend = { createClient: pretendSupabase };
  globalThis.Deno = { env: { get: () => "x" }, serve: (f) => (handler = f) };
  const file = join(mkdtempSync(join(tmpdir(), "family-admin-")), "index.mjs");
  writeFileSync(file, stripTypeScriptTypes(swapped));
  await import(pathToFileURL(file));
}

// Asks the function for something as one person. Answers with the status and what came back.
async function ask(who, action, more = {}) {
  if (!handler) await load();
  const res = await handler(
    new Request("http://x", {
      method: "POST",
      headers: { Authorization: `Bearer ${who}` },
      body: JSON.stringify({ action, ...more }),
    }),
  );
  return { status: res.status, ...(await res.json()) };
}

test("an admin can see the family and the code, add someone, and help an ordinary member", async () => {
  newFamily();
  const list = await ask(ADMIN, "list");
  assert.equal(list.people.length, 4);
  assert.equal(list.helper, null); // no costs
  assert.equal((await ask(ADMIN, "code")).code, "LAMP0423RIVER");
  assert.equal((await ask(ADMIN, "add", { email: "new@example.com", password: "secret-1" })).status, 200);
  assert.equal((await ask(ADMIN, "password", { id: MEMBER, password: "secret-1" })).status, 200);
  assert.equal((await ask(ADMIN, "email", { id: MEMBER, email: "m2@example.com" })).status, 200);
  assert.equal(changes.length, 3);
  assert.equal(changes[0][1].app_metadata, undefined); // someone new is never an admin
});

test("an admin can't touch the organizer, another admin or their own account", async () => {
  newFamily();
  for (const target of [OWNER, ADMIN2, ADMIN, OWNER.toUpperCase()])
    for (const [action, more] of [
      ["password", { password: "secret-1" }],
      ["email", { email: "x@example.com" }],
    ]) {
      const res = await ask(ADMIN, action, { id: target, ...more });
      assert.ok(res.status === 403 || res.status === 404, `${action} ${target}: ${res.status}`);
    }
  assert.deepEqual(changes, []);
});

test("an admin can't remove anyone, make admins, change the code or count the looks", async () => {
  newFamily();
  for (const [action, more] of [
    ["remove", { id: MEMBER }],
    ["role", { id: MEMBER, admin: true }],
    ["role", { id: ADMIN2, admin: false }],
    ["code", { code: "" }],
    ["code", { code: "NEWCODE12345" }],
    ["looks", {}],
    ["used", {}],
  ])
    assert.equal((await ask(ADMIN, action, more)).error, "not_allowed", action);
  assert.deepEqual(changes, []);
});

test("only the organizer makes and stops admins, and their own mark can't be changed", async () => {
  newFamily();
  assert.equal((await ask(OWNER, "role", { id: MEMBER, admin: true })).status, 200);
  assert.equal((await ask(OWNER, "role", { id: ADMIN, admin: false })).status, 200);
  assert.deepEqual(changes, [
    ["update", MEMBER, { app_metadata: { role: "admin" } }],
    ["update", ADMIN, { app_metadata: { role: null } }],
  ]);
  assert.equal((await ask(OWNER, "role", { id: OWNER, admin: false })).error, "protected");
  assert.equal(changes.length, 2);
});

test("everyone else, and anyone with a made-up mark, gets nothing", async () => {
  newFamily();
  people[MEMBER].user_metadata = { role: "organizer" }; // the part people can change themselves
  for (const action of ["list", "code", "add", "password", "email", "looks", "used", "remove", "role"]) {
    assert.equal((await ask(MEMBER, action, { id: ADMIN, admin: true })).error, "not_allowed", action);
    assert.equal((await ask("nobody", action, { id: ADMIN })).error, "signin", action);
  }
  people[MEMBER].app_metadata.role = "boss";
  assert.equal((await ask(MEMBER, "list")).error, "not_allowed");
  assert.deepEqual(changes, []);
});

test("the totals of who uses what leave out the organizer, and never say who", async () => {
  newFamily();
  const now = new Date().toISOString();
  const row = (n, more) => ({ user_id: id(n), updated_at: now, visits: { "JHN.1": {} }, ...more });
  const busy = { visits: { "JHN.1": {}, "GEN.1": {} }, games: "2" };
  backups = [
    row(1, { ...busy, style: "animated", asked: ["q1"], studies: { themes: { "GEN.1": now } } }),
    row(2, busy),
    row(3, { ...busy, studies: { themes: {} } }),
    row(4, { ...busy, games: null, spins: "1", updated_at: "2026-01-01T00:00:00Z" }),
    row(5, {}),
  ];
  questions = [{ user_id: OWNER }, { user_id: ADMIN }, { user_id: ADMIN }];
  const { used } = await ask(OWNER, "used");
  assert.deepEqual(used, { week: 3, read: 3, studies: 0, check: 0, games: 3, buddy: "few", kids: 0 });
  assert.deepEqual(changes, []);
});

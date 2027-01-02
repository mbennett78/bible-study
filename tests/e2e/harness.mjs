// Shared pieces for the browser tests: a small static server for the app, a pretend
// Supabase (so sign-in can be tested without a real account), and a tiny check helper.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const pw = createRequire(import.meta.url)("playwright");
// Buddy's mood changes with the day and hour; tests keep him in a happy mood so they don't
// depend on today's date (buddydays.mjs tests the moods themselves). For the same reason the
// Christmas week look and greeting see an ordinary day (christmas.mjs tests those).
export const chromium = {
  ...pw.chromium,
  launch: async (...a) => {
    const browser = await pw.chromium.launch(...a);
    const newContext = browser.newContext.bind(browser);
    browser.newContext = async (...o) => {
      const ctx = await newContext(...o);
      await ctx.addInitScript(() => {
        window.__buddyMood ??= "happy";
        window.__today ??= "2026-11-30T12:00:00";
      });
      return ctx;
    };
    return browser;
  },
};
const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
  ".webmanifest": "application/manifest+json",
};

// A path added to `down` answers 503, like a website having a bad moment.
export function serve() {
  const down = new Set();
  const server = createServer(async (req, res) => {
    if (down.has(req.url)) {
      res.writeHead(503).end();
      return;
    }
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(
      /^(\.\.[/\\])+/,
      "",
    );
    const file = join(ROOT, path.endsWith("/") ? `${path}index.html` : path);
    try {
      const body = await readFile(file);
      res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((ok) =>
    server.listen(0, "127.0.0.1", () =>
      ok({ url: `http://127.0.0.1:${server.address().port}/`, down, close: () => server.close() }),
    ),
  );
}

// Clicks something in the middle of the screen, clear of the headings that stay at the top while the page scrolls.
export async function clickClear(locator) {
  await locator.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await locator.click();
}

let failures = 0,
  checks = 0;
export function check(name, ok, detail = "") {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok || !detail ? "" : `  (${detail})`}`);
  checks++;
  if (!ok) failures++;
}
export function finish(error) {
  if (error) {
    // The browser's own account of the step says what was in the way; a stuck click repeats it many times.
    const steps = error.message.split("\n");
    console.log(`FAIL the test stopped early: ${steps.slice(0, 20).join("\n     ")}`);
    console.log(`     ${error.stack.split("\n").find((line) => /tests\/e2e\/.*\.mjs/.test(line)) || ""}`);
    failures++;
  }
  console.log(failures ? `\n${failures} of ${checks} check(s) failed` : `\nAll ${checks} checks passed`);
  process.exitCode = failures ? 1 : 0;
}

// A pretend Supabase that keeps a list of family members and records what the app asked for.
export const SUPA = "https://family-test.supabase.co"; // matches the app's content security policy
// A public key like the one the game-alerts function makes.
const ALERT_KEY = "BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8";

// The functions in supabase/sql/family-games.sql, pretending: the same answers, kept in memory.
function fakeFamilyGames() {
  const list = [];
  const state = (g, me) =>
    g?.players.some((p) => p.id === me)
      ? {
          id: g.id,
          code: g.code,
          questions: g.questions,
          closes_at: new Date(g.closes).toISOString(),
          host: g.host === me,
          open: g.closes > Date.now(),
          starts_in: g.starts ? g.starts - Date.now() : null,
          players: g.players.map((p) => ({ ...p, id: undefined, me: p.id === me, host: p.id === g.host })),
        }
      : { error: "gone" };
  const join = (g, id, name) =>
    g.players.some((p) => p.id === id) || g.players.push({ id, name, marks: "", score: 0 });
  function call(name, me, b) {
    const g = list.find((x) => x.id === b.game);
    if (name === "game_new") {
      const n = list.length + 1;
      const made = { id: `game-${n}`, code: String(4826 + n), host: me, questions: b.questions, closes: Date.now() + 864e5, players: [] }; // prettier-ignore
      list.push(made);
      join(made, me, b.my_name);
      return state(made, me);
    }
    if (name === "game_join") {
      const found = list.find((x) => x.code === b.typed && x.closes > Date.now());
      if (!found) return { error: "code" };
      join(found, me, b.my_name);
      return state(found, me);
    }
    if (name === "game_list") return list.map((x) => state(x, me)).filter((x) => !x.error);
    if (name === "game_begin" && g.host === me) g.starts ||= Date.now() + 1500;
    if (name === "game_end" && g.host === me) g.closes = Date.now();
    if (name === "game_answer") {
      const p = g.players.find((x) => x.id === me);
      if (b.my_marks.length > p.marks.length && b.my_marks.startsWith(p.marks))
        Object.assign(p, { marks: b.my_marks, score: b.my_score });
    }
    if (name.startsWith("alerts_")) return { ok: true };
    return state(g, me);
  }
  return { list, call };
}

// family: { code, ready } turns on the family code and the shared Bible text; { refresh } answers
// when the app renews a sign-in; { helper } answers for the AI helper.
export function fakeSupabase(people, family = {}) {
  const calls = [];
  const backups = {};
  const gone = []; // accounts deleted by their owners
  const duelPlayers = [],
    duelRows = []; // family duels
  const games = fakeFamilyGames(); // family games with a code
  const session = (u) => ({
    access_token: `tok-${u.id}`,
    token_type: "bearer",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: `ref-${u.id}`,
    user: user(u),
  });
  const user = (u) => ({
    id: u.id,
    email: u.email,
    aud: "authenticated",
    role: "authenticated",
    user_metadata: u.meta || {},
    app_metadata: u.app || {},
  });
  const cors = {
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "*",
    "access-control-allow-methods": "*",
  };
  const bearer = (req) => (req.headers().authorization || "").replace("Bearer tok-", "");
  async function handle(route) {
    const req = route.request(),
      url = new URL(req.url()),
      m = req.method();
    if (m === "OPTIONS") return route.fulfill({ status: 200, headers: cors, body: "ok" });
    const body = req.postData() ? JSON.parse(req.postData()) : {};
    calls.push({ method: m, path: url.pathname, query: url.search, body });
    const json = (status, data) => route.fulfill({ status, headers: cors, json: data });
    if (url.pathname === "/auth/v1/token" && url.searchParams.get("grant_type") === "password") {
      const p = people.find((x) => x.email === body.email);
      if (!p || p.password !== body.password)
        return json(400, { error_code: "invalid_credentials", msg: "Invalid login credentials" });
      return json(200, session(p));
    }
    if (url.pathname === "/auth/v1/token")
      return family.refresh
        ? family.refresh(route, { json, body, session, people })
        : route.abort("internetdisconnected"); // renewing a sign-in: offline, unless a test says otherwise
    if (url.pathname === "/auth/v1/otp") {
      if (!people.some((x) => x.email === body.email))
        return json(422, { error_code: "otp_disabled", msg: "Signups not allowed for otp" });
      return json(200, {});
    }
    if (url.pathname === "/auth/v1/verify") {
      const p = people.find((x) => x.email === body.email);
      if (!p || body.token !== "123456")
        return json(403, { error_code: "otp_expired", msg: "Token has expired or is invalid" });
      return json(200, session(p));
    }
    if (url.pathname === "/auth/v1/user") {
      const p = people.find((x) => x.id === bearer(req));
      if (!p) return json(401, { msg: "invalid JWT" });
      if (family.ended?.includes(p.id))
        return json(403, {
          error_code: "session_not_found",
          msg: "Session from session_id claim does not exist",
        });
      if (m === "PUT") {
        if (body.password === p.password)
          return json(422, {
            error_code: "same_password",
            msg: "New password should be different from the old password.",
          });
        if (body.password) p.password = body.password;
        if (body.email) p.newEmail = body.email; // waits for its link, as Supabase does
        p.meta = { ...(p.meta || {}), ...(body.data || {}) };
      }
      return json(200, user(p));
    }
    if (url.pathname === "/auth/v1/logout" && family.logoutDown) return route.abort("internetdisconnected");
    if (url.pathname === "/auth/v1/logout") return route.fulfill({ status: 204, headers: cors });
    if (url.pathname === "/rest/v1/user_backups") {
      const id = bearer(req);
      if (m === "POST") {
        if (!people.some((x) => x.id === id)) return json(409, { code: "23503", message: "no such person" });
        backups[id] = body;
        return json(201, []);
      }
      return json(200, backups[id] ? backups[id] : null);
    }
    if (url.pathname === "/rest/v1/family_settings") return json(200, null);
    if (url.pathname === "/rest/v1/family_churches") {
      if (family.noChurches)
        return json(404, { code: "PGRST205", message: "Could not find the table in the schema cache" });
      if (m === "POST") family.churches = body.list;
      return json(200, family.churches ? { list: family.churches } : null);
    }
    if (/\/rpc\/(game|alerts)_/.test(url.pathname) && !family.old)
      return json(200, games.call(url.pathname.split("/").pop(), bearer(req), body));
    if (url.pathname === "/rest/v1/duel_players") {
      const id = bearer(req);
      if (m === "POST") {
        const i = duelPlayers.findIndex((x) => x.user_id === id);
        const row = { ...body, user_id: id };
        if (i >= 0) duelPlayers[i] = row;
        else duelPlayers.push(row);
        return json(201, []);
      }
      if (m === "DELETE") {
        const i = duelPlayers.findIndex((x) => x.user_id === id);
        if (i >= 0) duelPlayers.splice(i, 1);
        return json(200, []);
      }
      return json(
        200,
        [...duelPlayers].sort((a, b) => a.name.localeCompare(b.name)),
      );
    }
    if (url.pathname === "/rest/v1/duels") {
      const id = bearer(req),
        rowId = (url.searchParams.get("id") || "").replace("eq.", "");
      const d = duelRows.find((x) => x.id === rowId);
      if (m === "POST") {
        const row = {
          id: `duel-${duelRows.length + 1}`,
          to_score: null,
          to_marks: null,
          finished_at: null,
          created_at: new Date(Date.now() + duelRows.length).toISOString(),
          ...body,
        };
        duelRows.push(row);
        return json(201, row);
      }
      if (m === "PATCH") {
        if (!d || ![d.from_id, d.to_id].includes(id)) return json(200, []);
        const theirs = d.from_id === id ? ["to_score", "to_marks"] : ["from_score", "from_marks"];
        if (theirs.some((k) => k in body))
          return json(400, { code: "P0001", message: "Only the person can add their own score" });
        Object.assign(d, body);
        return json(200, []);
      }
      if (m === "DELETE") {
        if (d && [d.from_id, d.to_id].includes(id)) duelRows.splice(duelRows.indexOf(d), 1);
        return json(200, []);
      }
      return json(
        200,
        duelRows
          .filter((x) => [x.from_id, x.to_id].includes(id))
          .sort((a, b) => b.created_at.localeCompare(a.created_at)),
      );
    }
    if (url.pathname === "/rest/v1/rpc/family_text")
      return json(
        200,
        family.ready
          ? {
              ready: true,
              esv: false,
              nasb_bible_id: "nasb-1",
              nasb_label: "NASB 2020",
              extra_bibles: [{ id: "kjv-1", label: "KJV" }],
              updated_at: "2026-12-24T00:00:00Z",
            }
          : {},
      );
    if (url.pathname === "/functions/v1/family-admin" && body.action === "join") {
      if (family.old) return json(401, { error: "signin" }); // the function from before the family code
      if (
        String(body.code)
          .toUpperCase()
          .replace(/[^A-Z0-9]/g, "") !== family.code
      )
        return json(403, { error: "code_wrong" });
      if (people.some((x) => x.email === body.email)) return json(400, { error: "joined" });
      people.push({
        id: body.name.toLowerCase(),
        email: body.email,
        password: body.password,
        meta: { name: body.name, own_password: true, temp_password: false },
      });
      return json(200, { ok: true });
    }
    if (url.pathname === "/functions/v1/family-admin" && body.action === "bible") {
      if (!people.some((x) => x.id === bearer(req))) return json(401, { error: "signin" });
      return json(200, {
        status: 200,
        data: {
          data: { content: '<p><span class="v">1</span>In the beginning was the Word, from the family.</p>' },
        },
      });
    }
    if (url.pathname === "/functions/v1/family-admin" && body.action === "delete_me" && !family.old) {
      const i = people.findIndex((x) => x.id === bearer(req));
      if (i < 0) return json(401, { error: "signin" });
      if (people[i].app?.role === "organizer") return json(403, { error: "organizer" });
      if (people[i].password !== body.password) return json(403, { error: "wrong" });
      delete backups[people[i].id];
      gone.push(people[i].id);
      people.splice(i, 1);
      return json(200, { ok: true, everywhere: true });
    }
    if (url.pathname === "/functions/v1/family-admin" && body.action === "gone" && !family.old)
      return json(200, { gone: body.ids.filter((id) => gone.includes(id)) });
    if (url.pathname === "/functions/v1/family-admin") {
      const p = people.find((x) => x.id === bearer(req));
      const role = p?.app?.role;
      const mayDo = role === "organizer" || (role === "admin" && ["list", "code"].includes(body.action));
      if (!mayDo) return json(403, { error: "not_allowed" });
      if (body.action === "list")
        return json(200, {
          people: people.map((x) => ({
            id: `0000000${x.id}`.padEnd(36, "0"),
            email: x.email,
            name: x.meta?.name || "",
            organizer: x.app?.role === "organizer",
            admin: x.app?.role === "admin",
            lastSignIn: null,
            tempPassword: false,
            asked: 3,
          })),
          helper: role === "organizer" && {
            used: 40,
            limit: 12000,
            left: 11960,
            cents: 12,
            centsLimit: 900,
            pct: 1,
            perPerson: 100,
            resets: "2026-12-01T00:00:00Z",
          },
        });
      if (body.action === "role") {
        const x = people.find((x) => `0000000${x.id}`.padEnd(36, "0") === body.id);
        x.app = body.admin ? { role: "admin" } : {};
        return json(200, { ok: true });
      }
      if (body.action === "used")
        return json(200, {
          used: { week: 9, read: 7, studies: 3, check: "few", games: 4, buddy: "few", kids: 0 },
        });
      if (body.action === "looks")
        return json(200, { looks: { christmas: 3, classic: 1, chapel: 1 }, counted: 5, simple: 1 });
      if (body.action === "code") {
        if (body.code !== undefined)
          family.code = String(body.code)
            .toUpperCase()
            .replace(/[^A-Z0-9]/g, "");
        return json(200, { code: family.code || "" });
      }
      return json(200, { ok: true });
    }
    if (url.pathname === "/functions/v1/game-alerts")
      return json(200, body.action === "key" ? { key: ALERT_KEY } : { sent: 1 });
    if (url.pathname === "/functions/v1/study-partner" && family.helper)
      return family.helper(route, { json, body });
    if (url.pathname.startsWith("/functions/v1/"))
      return json(200, { status: { ok: true, warn: false, pct: 5, mine: 0, per_person: 100 } });
    return json(200, {});
  }
  return { calls, backups, duelPlayers, duelRows, games, handle };
}

// A browser page with sign-in turned on and pretend Bible text.
export async function signInPage(
  browser,
  base,
  fake,
  { seed, viewport = { width: 390, height: 900 }, state, scale = 1 } = {},
) {
  const ctx = await browser.newContext({ viewport, storageState: state, deviceScaleFactor: scale });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({
      contentType: "text/javascript",
      body: `window.BIBLE_CONFIG={supabaseUrl:"${SUPA}",supabaseAnonKey:"anon",starterPassword:"first-one-1"};document.documentElement.classList.add("auth-wait");`,
    }),
  );
  await ctx.route(/api\.bible|api\.esv\.org/, (r) =>
    r.fulfill({
      json: { data: { content: '<p><span class="v">1</span>In the beginning was the Word.</p>' } },
    }),
  );
  await ctx.route((u) => u.href.startsWith(SUPA), fake.handle);
  if (seed)
    await ctx.addInitScript((s) => {
      if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(s));
    }, seed);
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  return { ctx, page };
}

// Four seconds of quiet, as a sound file.
const quiet = () => {
  const size = 32000;
  const wav = Buffer.alloc(44 + size, 128);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + size, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(8000, 28);
  wav.writeUInt16LE(1, 32);
  wav.writeUInt16LE(8, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(size, 40);
  return wav;
};

// Pretend recordings of the Bible's chapters: four quiet seconds each, with verses 1, 2 and 3 starting at
// 0.4, 1.2 and 2.4. "asked" lists what the app asked for; set "broken" and the website answers 404.
export async function fakeRecordings(ctx) {
  const site = { asked: [], broken: false };
  await ctx.route(/\/audio\/a[mf]_\w+\//, (r) => {
    const url = r.request().url();
    site.asked.push(url.split("/audio/")[1]);
    const headers = { "access-control-allow-origin": "*" };
    if (site.broken) return r.fulfill({ status: 404, headers });
    if (url.endsWith("json")) return r.fulfill({ headers, json: { 1: 0.4, 2: 1.2, 3: 2.4 } });
    // In parts, the way the real website sends it, so the player can jump ahead.
    const sound = quiet();
    const from = Number(/bytes=(\d+)/.exec(r.request().headers().range || "")?.[1] || 0);
    return r.fulfill({
      status: 206,
      headers: {
        ...headers,
        "accept-ranges": "bytes",
        "content-range": `bytes ${from}-${sound.length - 1}/${sound.length}`,
      },
      contentType: "audio/wav",
      body: sound.subarray(from),
    });
  });
  return site;
}

// For tests about something else: someone who has already seen the welcome to all four Bible studies.
export const WELCOMED = Object.fromEntries(
  ["general", "chronological", "themes", "audience"].map((id) => [id, "2099-01-01T00:00:00.000Z"]),
);

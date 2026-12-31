// The saved data: migrations never lose anything, and backups restore and merge safely.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};

beforeEach(() => mem.clear());

test("old saved data is migrated without losing progress", async () => {
  mem.set(
    "bible-study:v1",
    JSON.stringify({
      style: "feminine",
      read: { "JHN.3": "2026-01-01T00:00:00.000Z" },
      journal: { "JHN.3": { text: "Born again" } },
    }),
  );
  const { store } = await import(`../../js/core/store.js?m=${Date.now()}`);
  assert.equal(store.get("style"), "classic");
  assert.ok(store.isRead("JHN", 3));
  assert.equal(store.journalFor("JHN", 3), "Born again");
  assert.equal(store.get("dataVersion"), 3);
});

test("someone on the retired Spring Garden lands on Crosses, even in Christmas week", async () => {
  globalThis.__today = "2026-12-28T12:00:00";
  mem.set(
    "bible-study:v1",
    JSON.stringify({ dataVersion: 2, style: "sage", graphics: "simple", name: "Ann" }),
  );
  const { store } = await import(`../../js/core/store.js?retired=${Date.now()}`);
  assert.equal(store.get("style"), "classic");
  assert.equal(store.get("graphics"), "simple");
  assert.equal(store.get("name"), "Ann");
  // An older copy from another device can't bring it back.
  mem.clear();
  const { store: fresh } = await import(`../../js/core/store.js?retired2=${Date.now()}`);
  fresh.mergeFrom({ style: "sage", lookPicked: true }, { settings: true });
  assert.equal(fresh.get("style"), "classic");
});

test("a new person starts with the Classic look and the defaults", async () => {
  globalThis.__today = "2026-11-30T12:00:00"; // an ordinary day
  const { store } = await import(`../../js/core/store.js?n=${Date.now()}`);
  assert.equal(store.get("style"), "classic");
  assert.equal(store.get("wordTap"), true);
  assert.ok(store.isEmpty());
});

test("Christmas week shows Nativity until someone picks a look, and saves nothing", async () => {
  globalThis.__today = "2026-12-28T12:00:00";
  const { store } = await import(`../../js/core/store.js?xmas=${Date.now()}`);
  globalThis.__today = "2026-11-30T12:00:00";
  assert.equal(store.get("style"), "nativity");
  assert.equal(store.snapshot().style, "classic");
  store.set("style", "classic");
  assert.equal(store.get("style"), "classic");
});

test("a backup snapshot never includes Bible keys and restores cleanly", async () => {
  const { store } = await import(`../../js/core/store.js?s=${Date.now()}`);
  store.set("apiBibleKey", "SECRET");
  store.set("esvKey", "SECRET2");
  store.setRead("GEN", 1, true);
  const snap = store.snapshot();
  assert.ok(!JSON.stringify(snap).includes("SECRET"));
  store.setRead("GEN", 1, false);
  store.restore(snap);
  assert.ok(store.isRead("GEN", 1));
  assert.equal(store.get("apiBibleKey"), "SECRET", "restoring keeps this device's keys");
});

test("devices stay in step: un-marking sticks, highlights and bookmarks sync, newest wins", async () => {
  const { store } = await import(`../../js/core/store.js?sync=${Date.now()}`);
  store.setRead("JHN", 3, true);
  store.toggleFavorite("JHN", 3);
  const other = store.snapshot(); // the other device still has both marks
  store.setRead("JHN", 3, false); // un-marked here, later
  store.toggleFavorite("JHN", 3);
  store.setVerseMark("JHN", 3, 16, { color: "yellow" });
  assert.equal(store.mergeFrom(other), false, "nothing new came in");
  assert.ok(!store.isRead("JHN", 3), "an un-marked chapter isn't brought back");
  assert.ok(!store.isFavorite("JHN", 3));
  assert.equal(store.verseMark("JHN", 3, 16).color, "yellow");
  // The other device highlights a verse and bookmarks another: both arrive.
  const theirs = {
    ...store.snapshot(),
    highlights: { "PSA.23.1": { color: "green", bookmark: true, updated: "2099-01-01T00:00:00.000Z" } },
  };
  assert.equal(store.mergeFrom(theirs), true);
  assert.equal(store.verseMark("PSA", 23, 1).color, "green");
  assert.ok(store.verseMark("PSA", 23, 1).bookmark);
  assert.equal(store.allVerseMarks().length, 2);
  // Marking it read again later wins over the older un-mark.
  store.setRead("JHN", 3, true);
  store.mergeFrom(other);
  assert.ok(store.isRead("JHN", 3));
});

test("starting a study over, clearing the knowledge record and emptying a note stay done after a backup", async () => {
  const { store } = await import(`../../js/core/store.js?over=${Date.now()}`);
  store.setPathRead("chronological", "GEN", 1, true);
  store.recordTrivia([{ right: true }], "Genesis");
  store.setJournalField("GEN", 1, "text", "In the beginning");
  const account = store.snapshot(); // what the account still holds
  await new Promise((r) => setTimeout(r, 5));
  store.archivePath("chronological");
  store.clearKnowledge();
  store.setJournalField("GEN", 1, "text", "");
  store.mergeFrom(account);
  assert.equal(store.pathReadCount("chronological"), 0);
  assert.equal(store.get("trivia").answered, 0);
  assert.equal(store.journalEntry("GEN", 1), null);
  // Reading it again in the new walk counts, and so does a new record.
  await new Promise((r) => setTimeout(r, 5));
  store.setPathRead("chronological", "GEN", 1, true);
  store.recordTrivia([{ right: true }], "Genesis");
  store.mergeFrom(account);
  assert.equal(store.pathReadCount("chronological"), 1);
  assert.equal(store.get("trivia").answered, 1);
});

test("starting a study over moves its answers to the saved study, and no backup brings them back", async () => {
  const { store } = await import(`../../js/core/store.js?walk=${Date.now()}`);
  store.saveEntry("dv-GEN.1-a", { kind: "devotion", ref: "GEN.1", title: "Why?", text: "Because" });
  store.saveEntry("dv-GEN.1-marks", { kind: "devotion", ref: "GEN.1", skipped: ["x"], done: true });
  store.saveEntry("dv-GEN.2-b", { kind: "devotion", ref: "GEN.2", title: "Who?", text: "Another study's" });
  const account = store.snapshot();
  await new Promise((r) => setTimeout(r, 5));
  const saved = store.archivePath("general", ["dv-GEN.1-a", "dv-GEN.1-marks", "gone"]);
  store.mergeFrom(account);
  assert.equal(store.entry("dv-GEN.1-a"), null);
  assert.equal(store.entry("dv-GEN.1-marks"), null);
  assert.equal(store.entry("dv-GEN.2-b").text, "Another study's");
  const kept = store.allEntries().filter((e) => e.walk === saved.id);
  assert.deepEqual(
    kept.map((e) => [e.title, e.text]),
    [["Why?", "Because"]],
  );
  // Changed on another device before the study was saved here: the saved study has the later words.
  const edited = structuredClone(account);
  const before = edited.entries["dv-GEN.1-a"];
  edited.entries["dv-GEN.1-a"] = {
    ...before,
    text: "Because He is good",
    updated: new Date(Date.parse(before.updated) + 1).toISOString(),
  };
  store.mergeFrom(edited);
  assert.equal(store.entry(`dv-GEN.1-a-${saved.id}`).text, "Because He is good");
  assert.equal(store.entry("dv-GEN.1-a"), null);
  // The same question answered again is a second answer. The saved one stays as it was.
  store.saveEntry("dv-GEN.1-a", { kind: "devotion", ref: "GEN.1", title: "Why?", text: "Now I think" });
  assert.equal(store.entry("dv-GEN.1-a").walk, undefined);
  assert.equal(store.allEntries().filter((e) => e.title === "Why?").length, 2);
  // A sync after that leaves both alone, and a late change still finds the saved one.
  const savedText = () => store.entry(`dv-GEN.1-a-${saved.id}`).text;
  store.mergeFrom(account);
  store.mergeFrom(store.snapshot());
  assert.equal(savedText(), "Because He is good");
  edited.entries["dv-GEN.1-a"].text = "Because He is kind";
  edited.entries["dv-GEN.1-a"].updated = new Date(Date.parse(before.updated) + 2).toISOString();
  store.mergeFrom(edited);
  assert.equal(savedText(), "Because He is kind");
  assert.equal(store.entry("dv-GEN.1-a").text, "Now I think");
});

test("a backup that comes late brings back choices, without undoing ones just made here", async () => {
  const { store } = await import(`../../js/core/store.js?late=${Date.now()}`);
  store.set("textSize", 30); // chosen here a moment ago
  const account = { ...store.snapshot(), name: "Ann", textSize: 22, contrast: true };
  store.mergeFrom(account);
  assert.equal(store.get("name"), "", "an ordinary sync leaves settings alone");
  assert.equal(store.mergeFrom(account, { settings: true }), true);
  assert.equal(store.get("name"), "Ann");
  assert.equal(store.get("contrast"), true);
  assert.equal(store.get("textSize"), 30);
});

test("when the device is full, the safety copy makes way, then the person is told", async () => {
  const { store, onStorageFull } = await import(`../../js/core/store.js?full=${Date.now()}`);
  const setItem = globalThis.localStorage.setItem;
  const room = 60000;
  globalThis.localStorage.setItem = (k, v) => {
    const others = [...mem].reduce((n, [key, x]) => n + (key === k ? 0 : x.length), 0);
    if (others + String(v).length > room) throw new Error("QuotaExceededError");
    mem.set(k, String(v));
  };
  let told = 0;
  onStorageFull(() => told++);
  try {
    store.saveEntry("a", { text: "x".repeat(25000) });
    assert.ok(mem.has("bible-study:v1:safety"));
    store.saveEntry("b", { text: "y".repeat(20000) });
    assert.ok(JSON.parse(mem.get("bible-study:v1")).entries.b, "saved in the safety copy's room");
    assert.equal(told, 0);
    store.saveEntry("c", { text: "z".repeat(20000) });
    assert.equal(told, 1);
    assert.ok(JSON.parse(mem.get("bible-study:v1")).entries.a, "what was saved before is still there");
  } finally {
    globalThis.localStorage.setItem = setItem;
  }
});

test("the look chosen last wins, whichever device or backup it came from", async () => {
  globalThis.__today = "2026-12-28T12:00:00";
  mem.clear();
  const { store } = await import(`../../js/core/store.js?newest=${Date.now()}`);
  store.set("style", "chapel");
  store.mergeFrom({ style: "nativity", lookPicked: true, lookPickedAt: "2026-01-01T00:00:00.000Z" });
  assert.equal(store.get("style"), "chapel");
  store.mergeFrom({ style: "nativity", lookPicked: true }); // from before the time was kept
  assert.equal(store.get("style"), "chapel");
  store.restore({ dataVersion: 3, style: "nativity", lookPicked: true });
  assert.equal(store.get("style"), "chapel");
  store.mergeFrom({ style: "summit", lookPicked: true, lookPickedAt: "2999-01-01T00:00:00.000Z" });
  assert.equal(store.get("style"), "summit");
});

test("favorite songs follow someone to their other devices, and stay off once taken off", async () => {
  const { store } = await import(`../../js/core/store.js?songs=${Date.now()}`);
  store.toggleSong("amazing");
  store.mergeFrom({ songs: { abide: "2026-01-01T00:00:00.000Z" } });
  assert.deepEqual(store.allSongs(), ["amazing", "abide"]);
  store.toggleSong("abide");
  store.mergeFrom({ songs: { abide: "2026-01-01T00:00:00.000Z" } });
  assert.deepEqual(store.allSongs(), ["amazing"]);
});

test("an answer written by hand survives two devices, and a study saved on the other one", async () => {
  const { store } = await import(`../../js/core/store.js?hand=${Date.now()}`);
  const wait = () => new Promise((r) => setTimeout(r, 5));
  const id = "dv-GEN.1-hand",
    ink = (n) => ({ t: "ink", n, s: [{ c: "#000", z: 4, d: "1,1,5" }] });
  store.saveEntry(id, { kind: "devotion", ref: "GEN.1", study: "themes", title: "Why?", text: "Typed" });
  store.saveEntry("dv-GEN.1-other", { kind: "devotion", ref: "GEN.1", title: "Who?", text: "Mine" });
  const older = store.snapshot(); // the other device, before the drawing
  await wait();
  store.saveEntry(id, { pics: [ink(1)] });
  const drawn = store.snapshot();
  store.mergeFrom(older);
  assert.deepEqual(
    [store.entry(id).text, store.entry(id).pics.length],
    ["Typed", 1],
    "the later one wins, whole",
  );
  assert.equal(store.entry("dv-GEN.1-other").text, "Mine");

  // This device saves the study. The other one, not knowing, had added a second drawing a moment before.
  await wait();
  const updated = new Date().toISOString();
  await wait();
  store.archivePath("themes", [id]);
  const late = structuredClone(drawn);
  Object.assign(late.entries[id], {
    pics: [ink(1), ink(2)],
    updated,
  });
  store.mergeFrom(late);
  const kept = store.allEntries().find((e) => e.walk);
  assert.deepEqual([kept.text, kept.pics.length], ["Typed", 2]);
});

// Which parts of a Bible study stay open when the journal has a passcode, also with two devices.
import { test } from "node:test";
import assert from "node:assert/strict";

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};
const { store } = await import("../../js/core/store.js");
const sets = await import("../../js/core/study-sets.js");

const answer = (ref, more = {}) => ({
  kind: "devotion",
  study: "themes",
  title: "Q?",
  text: "words",
  ref,
  ...more,
});
const write = (id, e) => {
  sets.beginSet(sets.setOf(e));
  store.saveEntry(id, e);
};

test("each answer belongs to a part", () => {
  assert.deepEqual(sets.setOf(answer("GEN.2")), { study: "themes", at: "GEN.4" });
  assert.deepEqual(sets.setOf(answer("GEN.3", { part: "part:new-creation" })), {
    study: "themes",
    at: "GEN.4",
  });
  assert.deepEqual(sets.setOf(answer("PSA.1", { part: "study:mindset.1" })), {
    study: "short",
    at: "study:mindset.1",
  });
  assert.deepEqual(sets.setOf(answer("GEN.2", { study: undefined })), { study: "other", at: "GEN.2" });
});

test("nothing is kept for someone who hasn't answered anything", () => {
  sets.findFirstSet();
  assert.ok(store.isEmpty());
});

test("the part they're on stays open, and an earlier one doesn't open again by writing in it", () => {
  write("a", answer("GEN.2"));
  assert.ok(sets.answerStaysOpen(store.entry("a")));
  write("b", answer("GEN.6"));
  write("c", answer("GEN.3"));
  assert.ok(sets.answerStaysOpen(store.entry("b")));
  assert.ok(!sets.answerStaysOpen(store.entry("a")));
  sets.choose(sets.setOf(store.entry("a")), "open");
  assert.ok(sets.answerStaysOpen(store.entry("a")));
  assert.ok(!sets.answerStaysOpen({ ...store.entry("a"), walk: "themes-1" }), "a saved round always locks");
});

test("a choice reaches another device, and an older copy or a first launch there can't undo it", () => {
  const older = store.snapshot(),
    set = sets.setOf(store.entry("a"));
  older.entries["dv-now-themes"] = {
    kind: "devotion",
    at: "GEN.4",
    created: "2026-12-31T00:00:00.000Z",
    updated: "2026-12-31T00:00:00.000Z",
  };
  store.saveEntry("dv-lock-themes-GEN.4", { choice: "locked", updated: "" });
  store.set("entries", {
    ...store.get("entries"),
    "dv-lock-themes-GEN.4": {
      ...store.get("entries")["dv-lock-themes-GEN.4"],
      updated: "2099-01-01T00:00:00.000Z",
    },
  });
  store.mergeFrom(older);
  assert.equal(sets.choiceFor(set), "locked");
  assert.ok(sets.isNow({ study: "themes", at: "GEN.9" }));
  assert.ok(!sets.staysOpen(set));
  assert.ok(
    store.allEntries().every((e) => e.text),
    "the choices never show in a list",
  );
});

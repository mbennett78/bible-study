// What a study written to be followed from top to bottom must have, wherever it lives: in a part of a study path
// (part-devotionals.js) or after a group of chapters (group-voices.js).
import assert from "node:assert/strict";
import { BOOK_BY_ID } from "../../js/core/books.js";

const words = (text) => text.split(/\s+/).length;

export function checkGuide(g, name) {
  assert.ok(g.heading && g.title && g.quote && /^\d+-\d+$/.test(g.verses), `${name}: heading, title, quote`);
  assert.ok(words(g.read) <= 210, `${name}: the reading is ${words(g.read)} words`);
  assert.ok(g.asks.length >= 4 && g.asks.length <= 8, `${name}: ${g.asks.length} questions`);
  assert.equal(new Set(g.asks.map(([, ask]) => ask)).size, g.asks.length, `${name}: the same question twice`);
  for (const [about, ask, lead = ""] of g.asks) {
    assert.ok(about && ask, name);
    assert.ok(words(ask) <= 40 && words(lead) <= 45, `${name}: too long: ${ask}`);
    // One question at a time.
    assert.equal(ask.split("?").length, 2, `${name}: one question at a time: ${ask}`);
  }
  assert.ok(g.live.try && g.live.pray, `${name}: one thing to try, one to pray`);
  const { outside: o, connect: c, side: s } = g;
  for (const x of [o, c, s])
    assert.ok(x.title && x.before >= 1 && x.before <= g.asks.length, `${name}: where it goes`);
  assert.ok(words(o.read) <= 95 && words(o.more) <= 220, `${name}: ${words(o.read)}, ${words(o.more)} words`);
  assert.ok(words(o.by || "") <= 25, `${name}: who they are`);
  for (const { who, url } of o.from)
    assert.ok(/\d{4}/.test(who) && url.startsWith("https://"), `${name}: source`);
  const [book, chapter] = c.at.split(".");
  assert.ok(Number(chapter) <= BOOK_BY_ID[book].chapters && /^\d+-\d+$/.test(c.verses), `${name}: ${c.at}`);
  assert.ok(words(c.read) <= 130, `${name}: the passage to compare is ${words(c.read)} words`);
  assert.ok(s.before > c.before && words(s.read) <= 150, `${name}: side by side, ${words(s.read)} words`);
}

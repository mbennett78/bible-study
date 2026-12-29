// Every page of a story book with a speaker has a recording of exactly its words.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { storyBooks } from "../../js/art/story-books.js";
import { hasRecording, storyRecording } from "../../js/core/recordings.js";

const said = new Set(
  storyBooks()
    .filter((book) => hasRecording(book.id))
    .flatMap((book) => [`${book.title}.`, ...book.pages.map((page) => page.words)])
    .concat("The End."),
);

test("every page's words are recorded (how to record new ones: tools/voices/README.md)", () => {
  assert.deepEqual(
    [...said].filter((words) => !existsSync(storyRecording(words))),
    [],
  );
});

test("no recordings are left over from words that changed", () => {
  const needed = new Set([...said].map(storyRecording));
  assert.deepEqual(
    readdirSync("voices/stories").filter(
      (file) => file.endsWith(".m4a") && !needed.has(`voices/stories/${file}`),
    ),
    [],
  );
});

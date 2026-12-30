// Every page of the story books has a recording of exactly its words, in both voices.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { storyBooks } from "../../js/art/story-books.js";
import { storyRecording } from "../../js/core/recordings.js";

const said = new Set(
  storyBooks()
    .flatMap((book) => [`${book.title}.`, ...book.pages.map((page) => page.words)])
    .concat("The End."),
);

for (const [voice, folder] of [
  ["female", "voices/stories"],
  ["male", "voices/stories-male"],
]) {
  test(`every page's words are recorded, ${voice} (how to record new ones: tools/voices/README.md)`, () => {
    assert.deepEqual(
      [...said].filter((words) => !existsSync(storyRecording(words, voice))),
      [],
    );
  });

  test(`no recordings are left over from words that changed, ${voice}`, () => {
    const needed = new Set([...said].map((words) => storyRecording(words, voice)));
    assert.deepEqual(
      readdirSync(folder).filter((file) => file.endsWith(".m4a") && !needed.has(`${folder}/${file}`)),
      [],
    );
  });
}

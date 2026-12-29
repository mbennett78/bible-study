// Lists what the kids' story books say out loud: each book's name, each page's words, and The End.
// Run: node tools/voices/story-words.mjs
import { writeFileSync } from "node:fs";
import { storyBooks } from "../../js/art/story-books.js";
import { recordingName } from "../../js/core/recordings.js";

const said = new Set(["The End."]);
for (const book of storyBooks()) {
  said.add(`${book.title}.`);
  for (const page of book.pages) said.add(page.words);
}
const list = Object.fromEntries([...said].map((words) => [recordingName(words), words]));
if (Object.keys(list).length !== said.size) throw new Error("Two pages share a file name");
writeFileSync(new URL("story-words.json", import.meta.url), `${JSON.stringify(list, null, 2)}\n`);
console.log(said.size, "recordings");

// Buddy's saved answers, for when the AI helper can't be reached: the family's monthly questions
// are used up, or there's no internet. He looks things up in the app's own checked notes and never
// makes anything up. When nothing fits, bankAnswer gives null and he says so plainly.
import { GLOSSARY, glossFor, stem } from "../content/glossary.js";
import { INTROS } from "../content/intros.js";
import { sourceText } from "../content/notes.js";
import { STORIES, TOPICS } from "../content/topics.js";
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { gameQuestions, loadGameQuestions } from "../games/question-pool.js";
import { COMMON_QUESTIONS } from "./common-questions.js";

// The month's questions start fresh at midnight UTC on the 1st (ai_month in supabase-setup.sql).
// Answers in words, such as "January 1".
export function freshStart(now = new Date()) {
  const first = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  return first.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
}

/* ---------- Comparing words ---------- */

const SMALL_WORDS = new Set(
  "a an the and or of in on at to for from by with about as is are was were be been do does did has have had can could would should will i me my we our you your he she his her him they them their it its this that these those there who whom whose what which when where why how many much long old tell say says said mean means meaning please bible verse verses scripture passage passages chapter book name named called word words story find show know explain".split(
    " ",
  ),
);

const plainWords = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/’/g, "'")
    .match(/[\p{L}\p{N}']+/gu) || [];

// The words that carry a question's meaning, each in its simplest form.
const keyWords = (text) => [
  ...new Set(
    plainWords(text)
      .map((w) => w.replace(/'s?$/, ""))
      .filter((w) => w && !SMALL_WORDS.has(w))
      .map(stem),
  ),
];

// "who", "where" and so on, so "Who was Bethlehem's king?" never gets a "Where" answer.
const ASKS = { whom: "who", whose: "who", "how many": "number", "how long": "length", "how old": "age" };
const askingWord = (text) => {
  const found = String(text)
    .toLowerCase()
    .match(/\b(how (?:many|long|old)|who|whom|whose|where|when|why|which|what|how)\b/)?.[1];
  return ASKS[found] || found || "";
};

// Study notes sometimes name the churches that hold a view. Buddy never does, so he skips those.
const NAMES_CHURCHES =
  /\b(churches of christ|church of christ|baptists?|(?:roman )?catholics?|methodists?|lutherans?|presbyterians?|pentecostals?|mormons?|latter-day|jehovah's witness\w*|(?:eastern )?orthodox)\b/i;
const fair = (item) => item?.text && !NAMES_CHURCHES.test(`${item.head || ""} ${item.text}`);

/* ---------- When someone is hurting ---------- */

const IN_DANGER =
  /\b(suicid\w*|kill(ing)? my ?self|end(ing)? my life|(want|wish|going) to die|wish i (was|were) dead|better off dead|don'?t want to (live|be alive)|hurt(ing)? my ?self|self.?harm|(hits|hitting|hurts|hurting|abus(es|ing|ed)|touch(es|ed|ing)) me|(not|don'?t feel) safe at home)\b/i;

const DANGER_SAYS =
  "I'm so glad you told me, and I'm sorry it hurts this much. You matter so much. Please tell someone you trust right now, like a parent, grandparent or minister. In the US you can call or text 988 any time, day or night, and call 911 if you're in danger. \"The LORD is near to the brokenhearted\" (Psalm 34:18).";

// What he says to someone in danger, whatever else isn't working. Otherwise null.
export const careFirst = (q) => (IN_DANGER.test(q) ? DANGER_SAYS : null);

// Questions people really ask, with passages to read. No side is taken: the Bible answers.
const BIG_ASKS = [
  [/\b(baptiz\w*|baptis\w*)\b.*\b(sav\w+|heaven|have to|need|must|necessary)\b|\b(have to|need to|must)\b.*\bbapti[sz]/i, "Baptism"], // prettier-ignore
  [/\b(be|get|am i|being) saved\b|\b(go|get) to heaven\b|\bbecome a christian\b/i, "Salvation"],
  [/\b(jesus|he)\b.*\b(die|crucified)\b/i, "The cross"],
  [/\bforgiv\w+\b/i, "Forgiveness"],
  [/\bwho (is|was) jesus\b|\bis jesus god\b/i, "Jesus is God's Son"],
  [/\b(rise|rose|come back) (from the dead|again)\b/i, "Resurrection"],
  [
    /\bwhy\b.*\b(suffer\w*|bad things|evil)\b/i,
    [
      ["JHN.16.33", "Trouble in this world, and peace in Jesus"],
      ["ROM.8.18-28", "Creation groans, and God works for good"],
      ["2CO.4.16-18", "Troubles now, and glory that lasts"],
      ["REV.21.1-4", "No more death, mourning, crying or pain"],
    ],
  ],
  [
    /\bhell\b|\blake of fire\b/i,
    [
      ["MAT.25.31-46", "Jesus tells of the sheep and the goats"],
      ["LUK.16.19-31", "The rich man and Lazarus"],
      ["REV.20.11-15", "The great white throne"],
      ["2PE.3.9", "The Lord is patient, not wanting anyone to perish"],
    ],
  ],
];

const ABOUT_ME = /\b(i|i'm|im|i've|me|my|we|we're|our)\b/i;
const FEELINGS = [
  [/\b(died|passed away|funeral|grie\w+|mourn\w*|miss (him|her|them|my)|sad|heartbroken|lonely|alone|hopeless|depress\w*|cry\w*)\b/i, "Comfort and grief"], // prettier-ignore
  [/\b(worr\w+|anxi\w+|stress\w*|nervous)\b/i, "Trust and worry"],
  [/\b(afraid|scared|frightened|fear)\b/i, "Strength and courage"],
  [/\b(sick|ill|cancer|hospital|surgery|in pain)\b/i, "Healing"],
  [/\b(ashamed|guilty|forgive me)\b/i, "Forgiveness"],
];

/* ---------- Ready-made lookups ---------- */

// "JHN.3.16-18" becomes what a passage button needs.
function passage([key, about]) {
  const [book, ch, verses = ""] = key.split(".");
  const [verse, end] = verses.split("-");
  const name = book === "PSA" ? "Psalm" : BOOK_BY_ID[book].name;
  return {
    book,
    chapter: Number(ch),
    verse: Number(verse || 0),
    end: Number(end || 0),
    name: `${name} ${ch}${verses ? `:${verses}` : ""}`,
    about,
  };
}

// Up to four passages, from a topic's name or from a list.
const readThese = (list, say = "Here are some passages on this, so you can read it for yourself:") => ({
  say,
  refs: (Array.isArray(list) ? list : TOPICS[list].refs).slice(0, 4).map(passage),
});

// Names in so many titles that sharing one doesn't mean two things are about the same subject.
const EVERYWHERE = new Set(["jesus", "god", "lord", "christ"].map(stem));
const subjectWords = (text) => keyWords(text).filter((w) => !EVERYWHERE.has(w));

// Bible passages on a subject, such as "What does the Bible say about worry?". A question that only
// happens to share a word with a subject ("my phone doesn't work") is left alone.
function subjectAnswer(q) {
  const asked = subjectWords(q);
  if (!asked.length) return null;
  const hitsIn = (text) => {
    const has = new Set(subjectWords(text));
    return asked.filter((w) => has.has(w)).length;
  };
  // A well-known story, when the question holds more than half of its title
  const [story] = STORIES.map(([name, ref]) => ({
    name,
    ref,
    hits: hitsIn(name),
    part: hitsIn(name) / subjectWords(name).length,
  }))
    .filter((x) => x.part > 0.5 && x.hits >= asked.length / 2)
    .sort((a, b) => b.hits - a.hits || b.part - a.part);
  if (story) return readThese([story.ref], `You can read about that here (${story.name}):`);
  // A list of passages isn't an answer to "who", "where" or "when"
  if (/^(who|where|when|number|length|age)$/.test(askingWord(q))) return null;
  const bibleAsk = /\b(bible|scriptures?|verses?|passages?|god|jesus|lord|christians?)\b/i.test(q);
  const topic = Object.entries(TOPICS)
    .map(([name, t]) => ({ name, hits: hitsIn(`${name} ${t.also.join(" ")}`) }))
    .filter((x) => x.hits && (x.hits === asked.length || (bibleAsk && x.hits >= asked.length / 2)))
    .sort((a, b) => b.hits - a.hits)[0];
  return topic ? readThese(topic.name) : null;
}

// The questions people ask most (common-questions.js), when the words that matter are the same.
function commonAnswer(q) {
  // Here "shortest verse" and "shortest chapter" are different questions, so those words count too
  const words = (text) =>
    [...keyWords(text), ...(text.match(/\b(verse|chapter)\b/gi) || [])].join(" ").toLowerCase();
  const asked = words(q),
    kind = askingWord(q);
  // "Tell me about Moses" asks the same as "Who was Moses?", so no asking word fits any.
  const same = (way) => words(way) === asked && (!kind || askingWord(way) === kind);
  const found = asked && COMMON_QUESTIONS.find(([ways]) => ways.some(same));
  return found ? { say: found[1], refs: (found[2] || []).map((key) => passage([key])) } : null;
}

// The app's own quiz questions, already checked against their verses. One is used only when it asks
// the same thing: every word that matters is in it, in the same order, with little left over.
async function quizAnswer(q) {
  const asked = keyWords(q),
    kind = askingWord(q);
  if (asked.length < 2 || !kind) return null;
  await loadGameQuestions();
  let best = null;
  for (const item of gameQuestions()) {
    if (askingWord(item.q) !== kind) continue;
    const theirs = keyWords(item.q);
    const shared = theirs.filter((w) => asked.includes(w));
    if (shared.length < asked.length || shared.some((w, i) => w !== asked[i])) continue;
    const match = shared.length / theirs.length;
    if (match >= 0.6 && match > (best?.match || 0)) best = { match, item };
  }
  if (!best) return null;
  const { q: question, choices, a, why } = best.item;
  return { say: `${best.match < 1 ? `${question}\n` : ""}${choices[a]} (${why})` };
}

// "What does covenant mean?", "Who are the Pharisees?"
function wordAnswer(q) {
  const m = q.match(
    /^\W*(?:what(?:'s| is| are| was| were| does| do| did)?|who(?:'s| is| are| was| were)|define|meaning of|explain)\s+(?:(?:the|a|an|word|meaning|of)\s+)*["“']?([\p{L}'-]+)["”']?(?:\s+mean(?:s|ing)?)?(?:\s+in the bible)?\W*$/iu,
  );
  const hit = m && glossFor(m[1]);
  if (!hit || NAMES_CHURCHES.test(GLOSSARY[hit.term])) return null;
  return { say: `${hit.term[0].toUpperCase()}${hit.term.slice(1)}: ${hit.text}` };
}

// "Where is Capernaum?" `places` is the list in data/places.json.
function placeAnswer(q, places) {
  const asked = q
    .match(
      /\bwhere(?:'s| is| was| are| were)\s+(?:the\s+)?(?:(?:city|town|land|river) of\s+)?([\p{L}' -]+)/iu,
    )?.[1]
    .replace(/\b(today|now|located|in the bible|on a map|at)\b/gi, "")
    .trim()
    .toLowerCase();
  if (!asked) return null;
  const found = (places || []).filter(
    ([name, , , , modern]) =>
      name.replace(/ \d+$/, "").toLowerCase() === asked && !/^another name/.test(modern),
  );
  if (!found.length) return null;
  const lines = found.slice(0, 3).map(([name, , , sure, modern, , , , country]) => {
    const plain = name.replace(/ \d+$/, "");
    const spot = modern && modern !== plain ? modern : "";
    const at = [spot, country && country !== plain && country].filter(Boolean).join(", ");
    if (!at) return "";
    const how = { 3: "Its place is known", 2: "This is the likely place" }[sure] || "This is a best guess";
    return `${plain}, on today's map: ${at}. ${how}.`;
  });
  return lines.every(Boolean)
    ? { say: `${found.length > 1 ? "The Bible has more than one:\n" : ""}${lines.join("\n")}` }
    : null;
}

// "Who wrote Romans?", "When was Ruth written?", "What is the book of Job about?"
function bookAnswer(q, book) {
  const t = q.toLowerCase();
  const names = BOOKS.filter((b) => t.includes(b.name.toLowerCase()));
  const named = names.sort((a, b) => b.name.length - a.name.length)[0];
  const id = named?.id || (/\bthis (book|letter|gospel)\b/.test(t) && book);
  const x = INTROS[id];
  if (!x) return null;
  const { name } = BOOK_BY_ID[id];
  const views = x.views && !NAMES_CHURCHES.test(x.views) ? `\nWhere views differ: ${x.views}` : "";
  if (/\bwho (wrote|is the author|was the author|authored)\b|\bauthor of\b/.test(t))
    return { say: `Who wrote ${name}: ${x.who}${views}` };
  if (/\bwhen was\b.*\bwritten\b|\bhow old is\b/.test(t)) return { say: `When: ${x.when}${views}` };
  if (/\bwritten (to|for)\b|\baudience\b/.test(t)) return { say: `${name} was written to: ${x.to}` };
  if (/\bbook of\b.*\babout\b|\bwhat(?:'s| is)\s+[\w ]+\s+about\b/.test(t) && !/\d/.test(t))
    return { say: `${name}: ${x.about}` };
  return null;
}

/* ---------- Questions about a chapter ---------- */

// Up to two notes with the works behind them.
function notesSay(items, sources, heading) {
  if (!items.length) return null;
  const from = [...new Set(items.flatMap((x) => x.src || []))]
    .map((id) => sources?.[id])
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => sourceText(x).replace(/\.$/, ""));
  const lines = items.map((x) => `${x.head ? `${x.head}: ` : ""}${x.text}`).join("\n\n");
  return { say: `${heading}\n${lines}${from.length ? `\n\nFrom: ${from.join("; ")}.` : ""}` };
}

// Does a note marked "3:14-18" (or "3:16") cover this verse?
function covers(ref, verse) {
  const [, from, to] = String(ref || "").match(/:(\d+)(?:\s?[-–]\s?(\d+))?/) || [];
  return Boolean(from) && verse >= Number(from) && verse <= Number(to || from);
}

// Looks through one chapter's study notes for the part that fits the question.
function chapterAnswer(q, at, notes) {
  if (!notes) return null;
  const t = q.toLowerCase();
  const name = `${at.book === "PSA" ? "Psalm" : BOOK_BY_ID[at.book].name} ${at.chapter}`;
  const part = (id) => (notes.sections || []).find((s) => s.id === id)?.items || [];
  const say = (items, heading) => notesSay(items.slice(0, 2), notes.sources, heading);

  if (/\b(greek|hebrew|aramaic|original language|key word)\b/.test(t))
    return notesSay(
      part("words")
        .filter(fair)
        .slice(0, 2)
        .map((w) => ({ ...w, head: `${w.word} (${w.say}), "${w.means}"` })),
      notes.sources,
      `A word to know in ${name}:`,
    );
  if (/\b(scholars?|views?|differ\w*|disagree\w*|debate\w*|interpret\w*)\b/.test(t)) {
    // Every view is named and none is told more fully than another. The panel gives each one in full.
    const items = part("views");
    const heads = items
      .filter((x) => !x.part && !x.extra && !x.voice && x.head && !NAMES_CHURCHES.test(x.head))
      .map((x) => `• ${x.head}`);
    // No views that differ: up to three verses, each with how most Christians read it
    const shared = items
      .filter((x) => x.agree && !NAMES_CHURCHES.test(x.agree))
      .slice(0, 3)
      .map((x) => `• ${x.ref}, ${x.head}: ${x.agree}`);
    if (!heads.length)
      return shared.length
        ? {
            say: `Where most Christians agree on ${name}:\n${shared.join("\n")}\n\nThe writers and teachers are under Scholars and views, in Reference & Resources.`,
          }
        : null;
    // Then what the views share and where they part ways, when the notes say
    const sums = items.filter((x) => x.part && fair(x)).map((x) => `${x.head}: ${x.text}`);
    return {
      say: [
        `On ${name}, the notes take up:\n${heads.join("\n")}`,
        ...sums,
        "Each one is laid out with its sources under Scholars and views, in Reference & Resources.",
      ].join("\n\n"),
    };
  }
  if (/\b(history|historical|background|culture|customs?|happening|times?|written)\b/.test(t)) {
    const setting = INTROS[at.book] && `The setting of the book: ${INTROS[at.book].setting}`;
    const found = say(part("history").filter(fair), `Behind ${name}:`);
    return found ? { say: `${setting ? `${setting}\n\n` : ""}${found.say}` } : setting && { say: setting };
  }
  if (/\bpoint to (jesus|christ)\b|\bwhere is (jesus|christ)\b/.test(t))
    return say(
      part("verses").filter((x) => fair(x) && /\b(Jesus|Christ|Messiah)\b/.test(x.text)),
      `From the notes on ${name}:`,
    );
  if (at.verse) {
    const found = say(
      part("verses").filter((x) => fair(x) && covers(x.ref, at.verse)),
      `On ${name}:${at.verse}:`,
    );
    if (found) return found;
  }
  if (/\b(live (this|it) out|apply|application)\b/.test(t))
    return {
      say: `Here's something to think over with ${name}: is there a promise to hold on to, a command to obey or an example to follow? Pick one thing to do this week.`,
    };
  if (
    !at.verse &&
    notes.intro &&
    /\b(about|main|point|summar\w*|happens?|overview|explain|mean\w*|help)\b/.test(t)
  )
    return { say: `${notes.intro.startsWith(name) ? "" : `${name}: `}${notes.intro}` };
  return null;
}

// Finds a saved answer. Step by step, the first that fits wins:
//   1. Someone in danger or hurting is cared for first.
//   2. A question about a chapter or verse, from its study notes.
//   3. A question people often ask, or a big question of faith with passages to read.
//   4. A question about a whole book, a place, or a Bible word.
//   5. The app's checked quiz answers, then passages on the subject.
// `here` is the chapter being read and `refs` the passages named in the question. `notesFor` loads a
// chapter's notes and `loadPlaces` the list of places; either may give null.
// Answers { say, refs? }, or null when there is nothing saved that fits.
export async function bankAnswer(q, { here, refs = [], notesFor, loadPlaces }) {
  const care = careFirst(q);
  if (care) return { say: care };
  if (ABOUT_ME.test(q) && !/\b(can|should|may) i\b/i.test(q)) {
    const feeling = FEELINGS.find(([words]) => words.test(q));
    if (feeling)
      return readThese(
        feeling[1],
        "I'm sorry, friend. I'm right here with you. These verses have helped many people, and it helps to talk with someone you trust, too.",
      );
  }
  const verse = Number(q.match(/\bverse (\d{1,3})\b/i)?.[1] || 0);
  const at =
    refs[0] ||
    (verse || /\b(this|the) (chapter|passage|psalm)\b/i.test(q) || CHAPTER_ASKS.test(q)
      ? { ...here, verse }
      : null);
  if (at) {
    const found = chapterAnswer(q, at, await notesFor(at.book, at.chapter));
    if (found) return found;
    if (!refs.length) return null;
  }
  const common = commonAnswer(q);
  if (common) return common;
  const big = refs.length ? null : BIG_ASKS.find(([words]) => words.test(q));
  if (big) return readThese(big[1]);
  return (
    bookAnswer(q, here.book) ||
    (/\bwhere\b/i.test(q) && placeAnswer(q, await loadPlaces())) ||
    wordAnswer(q) ||
    (await quizAnswer(q)) ||
    (refs.length ? null : subjectAnswer(q))
  );
}

// The chat's own suggested questions say "this" and mean the chapter on the screen.
const CHAPTER_ASKS =
  /\bwhen this was written\b|\bdoes this (point|mean)\b|\blive this out\b|\bexplain this\b|\bkey word\b/i;

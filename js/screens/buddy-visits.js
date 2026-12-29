// The study buddy on the page: his visits, greetings and small talk.
import { createBuddy } from "../buddy/buddy.js";
import { isScary, propFor, recallLine } from "../buddy/buddygrow.js";
import { sessionNudge } from "../buddy/buddyguide.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, pick } from "../core/dom.js";
import { canSpeak, sayAloud } from "../core/speech.js";
import { store } from "../core/store.js";
import { openBuddyChat, setScaredAt, setScaredOf } from "./buddy-chat.js";
import { openEntry } from "./entry-editor.js";
import { quest } from "./games.js";
import { showView } from "./navigation.js";
import { reader, syncPlayBtn } from "./read-aloud.js";
import { seasonOffer, setStyle } from "./seasonal-prayers.js";
import { setupState } from "./setup.js";

let pendingMood = null; // Buddy's feeling about the chapter, shown once they're reading it
export let buddy; // the study buddy himself, made in initBuddyVisits()

/* ---------- His manners ---------- */

// He says his little lines out loud too, when the family turns that on (Settings, Study buddy).
// Never over the Bible reading, and off by default so he's never a surprise in church.
function buddyOutLoud(text) {
  if ((store.get("show") || {}).buddyvoice !== true || !canSpeak || reader.playing) return;
  const plain = String(text)
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "")
    .trim();
  if (plain)
    sayAloud(plain, {
      voiceName: store.get("voiceName") || "",
      rate: Math.min(1.15, (store.get("voiceRate") || 1) * 1.05),
      pitch: 1.35,
      unasked: true,
    });
}

// He never speaks until someone taps him. Hellos, check-ins and holiday surprises are for people
// who turn on "says hi now and then". What he does without a word (fishing, reading) is his quiet
// life, on unless someone turns it off.
function buddyChatty() {
  return (store.get("show") || {}).buddyvisits === true;
}

const buddyLively = () => (store.get("show") || {}).buddylife !== false;

// Scholarly things (Strong's, Greek and Hebrew, the scholars, sources): on go his nerd glasses,
// now and then, never more than once every couple of minutes.
let nerdAt = 0;

export function buddyNerd() {
  if (Date.now() - nerdAt < 120e3 || Math.random() < 0.4) return;
  if (buddy.nerd()) nerdAt = Date.now();
}

// Each person names their own study buddy (first setup, or Settings); "Buddy" until they do.
export function buddyName() {
  return (store.get("buddyName") || "").trim() || "Buddy";
}

/* ---------- Things he says ---------- */

// Offers to help. Each one is given the person's name and the chapter they're on.
const BUDDY_LINES = [
  (n) => `Hi${n ? ` ${n}` : ""}! 👋 Wondering anything? Ask me!`,
  // Now and then he just checks on them, because he's their friend.
  (n) =>
    `I hope you're doing okay today${n ? `, ${n}` : ""}. I care about you and think about you. You can ask me anything you're wondering.`,
  (n) => `Just checking on you${n ? `, ${n}` : ""}. 💛 I'm glad you're here. Anything on your mind?`,
  () => "I was thinking about you! Hope your day is going well. Want to ask me anything?",
  (n) => `You matter so much${n ? `, ${n}` : ""}. If you're wondering about anything at all, I'm right here.`,
  // Just being a friend: everyday things, and learning the Bible together.
  (n) => `Hey${n ? ` ${n}` : ""}! How's your day going? I'd love to hear about it.`,
  () => "What's the best thing that happened to you today? 😊",
  () => "Have you had some water today? 💧 Even study buddies need reminders!",
  () => "I love learning the Bible with you. Want to find something new together?",
  () => "Did you know you can ask me about anything? Animals, history, how things work... I'll look it up!",
  () => `I'm ${buddyName()}, your study buddy! I'm so glad we get to do this together.`,
  () => "Curious what life was like back then? Tap me and ask!",
  (n, ref) => `Any questions about ${ref}? I'd love to help.`,
  (n, ref) => `Want help with ${ref}? Tap me!`,
  () => "Get to know me! Tap me and ask me anything about me. 😊",
  () => 'Psst! Tap me and tell me to "jump rope" or "dance." I\'ve been practicing! 🪢',
  () => "Ask me about anything! I mean it. 😄",
  () => "Want to know what a word means in Hebrew or Greek? Ask me!",
  () => "I know lots about Bible people and places. Try me!",
  (n) => `Can I look anything up for you${n ? `, ${n}` : ""}? I'm happy to help.`,
];

// Little things he just says, like a friend sitting nearby. No answer needed.
const BUDDY_CHAT = [
  "I just read about Noah's ark. That's a LOT of animals! 🐘🦒",
  "Fun fact: a mustard seed is teeny tiny, but it grows into a big plant. 🌱",
  "I love quiet time with my Bible. ☕",
  "Psalm 118:24 is one of my favorites: this is the day the Lord has made! ☀️",
  "I've been practicing my trivia. Watch out! 😄",
  "Sometimes I just like sitting here with you. 💛",
  "Did you know the Bible has 66 books? I'm reading them one by one too! 📖",
  'I tried to read all the "begats" in one go. I fell asleep. 😴',
  "Don't tell anyone, but I peeked at the end of Revelation. Spoiler: Jesus wins! 🎉",
  "I tried a cartwheel earlier and landed on my head. I'm fine! 😅",
  "Shh... I'm hiding. Okay, I'm bad at hiding. 🙈",
  "If I had a camel I'd name it Humphrey. 🐪",
];

// Now and then (every few days at most) he says he loves them, the casual way a kid would.
const BUDDY_LOVE = [
  (n) => `Hey${n ? ` ${n}` : ""}... love ya! 💛 Okay, back to being cool. 😎`,
  () => "Just so you know, you're my favorite. Don't tell the others. 💛",
  (n) => `Love you${n ? `, ${n}` : ""}! That's all. Carry on! 😊`,
];

// Gentle check-ins, with his own answers.
const BUDDY_CHECKINS = [
  () => [
    "Have you gotten out of the house today? ☀️",
    { label: "Yes, I did!", line: "Wonderful! Fresh air is a gift from God. 🌤️" },
    { label: "Not yet", line: "Maybe a little walk later? Even the porch counts! 😊" },
  ],
  () => [
    "Have you talked with someone you love today? 📞",
    { label: "Yes!", line: "That makes my heart happy! 💕" },
    { label: "Not yet", line: "Maybe give someone a call? I bet they'd love it." },
  ],
  () => [
    "Want to write a little in your journal today? ✏️",
    { label: "Sure!", line: "Yay! I'll open it for you.", go: () => openMyJourney() },
    { label: "Not now", line: "Okie! It'll be right there when you want it." },
  ],
];

// Opens today's journal page, for the check-in above.
function openMyJourney() {
  showView("books");
  document.querySelector('[data-seg="journal"]')?.click();
  openEntry({ kind: "day" }); // right away, so the keyboard comes up on iPad and iPhone
}

/* ---------- How a chapter makes him feel ---------- */

// Run something once no window (like the game) is open over the page.
export function buddyAfterDialogs(fn, tries = 600) {
  if (!document.querySelector("dialog[open]")) {
    setTimeout(fn, 400);
    return;
  }
  if (tries > 0) setTimeout(() => buddyAfterDialogs(fn, tries - 1), 1000);
}

// A cloud over his head for a sad chapter, hearts for a happy one, lightning for a dramatic one.
const MOOD_WORDS = {
  sad: /\b(wept|weep\w*|mourn\w*|sorrow\w*|grie(f|ve\w*)|lament\w*|sackcloth|tears|famine|afflict\w*|captiv\w*|desolat\w*|died|death|slain|forsaken|anguish)\b/gi,
  happy:
    /\b(love\w*|joy\w*|rejoic\w*|prais\w*|bless\w*|peace|hope|grace|merc\w*|glad\w*|sing|song|thank\w*|comfort\w*|delight\w*|shepherd)\b/gi,
  dramatic:
    /\b(fire|storm|thunder\w*|lightning\w*|sword\w*|battle\w*|earthquake|war|plague\w*|flood|smote|struck|chariots?|hail|fought|destroy\w*)\b/gi,
};
let lastMoodRef = "";

// Decides how he feels about the chapter that just opened.
//   1. A scary story (the lions' den): he looks scared.
//   2. Otherwise, count the sad, happy and dramatic words, and go with the most.
//   3. If there are few of those, he may bring something from the story, such as a boat.
// It shows once they're looking at the chapter.
export function buddyFeelsPassage(text, ref) {
  if (ref === lastMoodRef || (store.get("show") || {}).buddy === false) return;
  lastMoodRef = ref;
  const counts = Object.fromEntries(
    Object.entries(MOOD_WORDS).map(([k, re]) => [k, (text.match(re) || []).length]),
  );
  const [kind, n] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const scary = isScary(ref, text);
  if (scary) {
    pendingMood = { kind: "scared", ref, of: scary };
    if (document.body.dataset.view === "read") showPassageMood();
    return;
  }
  if (n < 3) {
    const p = propFor(ref, store.get("buddyTogether") || 0);
    if (p) {
      pendingMood = { kind: p.icon, ref, prop: p };
      if (document.body.dataset.view === "read") showPassageMood();
    }
    return;
  }
  pendingMood = { kind, ref };
  if (document.body.dataset.view === "read") showPassageMood();
}

// Shown once they're actually looking at the chapter.
export function showPassageMood() {
  const m = pendingMood;
  if (!m) return;
  pendingMood = null;
  const here = () => {
    const l = store.get("last");
    return l && `${l.book}.${l.chapter}` === m.ref && document.body.dataset.view === "read";
  };
  setTimeout(() => {
    if (!here()) return;
    if (buddy.mood(m.kind, 7000) && m.kind === "scared") {
      setScaredOf(m.of);
      setScaredAt(Date.now());
    }
    // His story prop (a boat for the storm, a tree for Zacchaeus), once the mood has passed.
    const p = m.prop ? null : propFor(m.ref, store.get("buddyTogether") || 0);
    if (p)
      setTimeout(() => {
        if (here()) buddy.mood(p.icon, 6000);
      }, 8000);
  }, 2500);
}

/* ---------- Hellos and visits ---------- */

// A little sun in the morning or moon at night over his head, once each. No words: nobody is
// greeted by name every time they open the app.
function timeOfDay(h = new Date().getHours()) {
  return h >= 5 && h < 11 ? "morning" : h >= 17 && h < 21 ? "evening" : h >= 21 || h < 5 ? "late" : "";
}

// Shows the sun or moon, unless he already did at this time today.
function buddyTimeHello() {
  const when = timeOfDay();
  if (!when) return false;
  const today = new Date().toDateString(),
    log = store.get("buddyHello") || {};
  const said = log.day === today ? log.said || [] : [];
  if (said.includes(when) || !buddy.mood(when === "morning" ? "morning" : "night", 5000)) return false;
  store.set("buddyHello", { day: today, said: [...said, when] });
  return true;
}

// The first time someone lands on Home, he waves and says who he is. Once ever, and never a
// window in the way: just his bubble, which goes away by itself.
function buddyMeet() {
  if (
    store.get("buddyMet") ||
    setupState() !== "done" ||
    document.body.dataset.view !== "home" ||
    !$("#gate").hidden
  )
    return false;
  if (document.querySelector("dialog[open]") || document.documentElement.classList.contains("touring"))
    return false;
  if (
    !buddy.visit(
      `Hi! I'm ${buddyName()}, your study buddy. 👋 Tap me to ask anything. You can drag me anywhere you like.`,
      11000,
      false,
    )
  )
    return false;
  store.set("buddyMet", true);
  return true;
}

const minutes = (least, more) => (least + Math.random() * more) * 60e3; // a time that varies a little
let buddyVisitAt = Date.now() + minutes(4, 3); // when he may next come over
const buddyStartedAt = Date.now();
// How long they've been here this time (only while the app is on screen).
export let studyMs = 0,
  studyTick = Date.now();
const nudgesSaid = [];

// After a long stretch: "We've been studying for 30 minutes! Maybe stretch?" Not over the Bible.
function buddyStudyNudge() {
  const n = sessionNudge(studyMs, nudgesSaid);
  if (!n || document.body.dataset.view === "read") return false;
  if (buddy.visit(n.line, 8000, false)) {
    nudgesSaid.push(n.mark);
    if (n.mark === 90) nudgesSaid.push(30);
    return true;
  }
  return false;
}

let writeAt = Date.now(); // when he last wrote along with them
let buddyWaveAt = Date.now() + minutes(1.5, 1.5); // when he may next wave

// When "read answers aloud" is on, the buddy says the answer (stopping the Bible reading first).
export function buddySpeak(text) {
  if (!store.get("helperSpeak") || !canSpeak) return;
  if (reader.playing) {
    reader.pause();
    syncPlayBtn(false);
  }
  buddy.talking(true);
  sayAloud(text, {
    voiceName: store.get("voiceName") || "",
    rate: store.get("voiceRate") || 1,
    onDone: () => buddy.talking(false),
  });
}

// Remembers that he came over, and waits 12 to 22 minutes before he may again.
function visited() {
  const today = new Date().toDateString(),
    log = store.get("buddyVisitLog") || {};
  store.set("buddyVisitLog", { day: today, n: log.day === today ? log.n + 1 : 1 });
  buddyVisitAt = Date.now() + minutes(12, 10);
}

// Looks, every 20 seconds, whether this is a good moment for a hello, a wave or a visit.
//   1. Never when he's hidden or quiet, during read aloud, a window or the tour.
//   2. A small sun or moon, a stretch reminder, or a wave.
//   3. A visit with words: not over the Bible, not while typing, and at most twice a day.
function maybeVisit() {
  if (document.hidden || (store.get("show") || {}).buddy === false || !buddyChatty()) return;
  if (
    reader.playing ||
    document.querySelector("dialog[open]") ||
    document.documentElement.classList.contains("touring")
  )
    return;
  // Now and then a little wave from where he sits (no walking, no words).
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
  if (!typing && Date.now() - buddyStartedAt > 15e3 && buddyTimeHello()) return;
  if (!typing && buddyStudyNudge()) return;
  if (Date.now() >= buddyWaveAt && Date.now() < buddyVisitAt - 60e3) {
    if (buddy.wave()) buddyWaveAt = Date.now() + minutes(5, 5);
    return;
  }
  if (Date.now() < buddyVisitAt) return;
  // While someone is reading, he never pops up with words over the Bible: he saves his
  // visit for Home or another screen (a wave or a trick from the edge is still fine).
  if (document.body.dataset.view === "read") return;
  const a = document.activeElement;
  if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
  const today = new Date().toDateString(),
    log = store.get("buddyVisitLog") || {};
  if (log.day === today && log.n >= 2) return; // quiet by default: at most twice a day
  chooseVisit();
}

// Picks what he says when he comes over. The first one that fits is used:
//   1. Near a holiday: would they like the Bible to look like the season?
//   2. The day's own greeting, such as Christmas Eve.
//   3. Every few days, that he loves them.
//   4. Something they taught him.
//   5. A round of Bible Spin.
//   6. A check-in, a little chat, or an offer to help.
function chooseVisit() {
  const name = store.get("name")?.trim() || "";

  // Near Christmas, Easter or Thanksgiving: would they like the Bible to look like the season?
  const season = seasonOffer();
  if (season) {
    const yesLine = {
      label: "Yes, please!",
      go: () => {
        setStyle(season.look);
        setTimeout(() => buddy.celebrate(`Ta-da! ${season.icon} So pretty!`), 600);
      },
    };
    if (buddy.ask(season.ask, yesLine, { label: "No thanks", line: "Okie! Maybe another time. 😊" })) {
      store.set("seasonAsked", { ...(store.get("seasonAsked") || {}), [season.key]: true });
      visited();
    }
    return;
  }
  // The day's greeting: the Christmas countdown, Christmas Eve, New Year's Eve.
  const greet = buddy.greeting();
  if (greet && buddy.visit(greet.line, 8000, false)) {
    greet.said();
    visited();
    return;
  }
  if (Date.now() - (store.get("buddyLoveAt") || 0) > 3 * 864e5 && Math.random() > 0.88) {
    if (buddy.visit(pick(BUDDY_LOVE)(name), 7000, false)) {
      store.set("buddyLoveAt", Date.now());
      visited();
    }
    return;
  }
  // Now and then he brings up something they taught him.
  const mem = store.get("buddyMemory") || [];
  if (mem.length && Math.random() < 0.15) {
    if (buddy.visit(recallLine(mem, name), 8000, false)) {
      visited();
    }
    return;
  }
  // About one visit in four, he asks them to play Bible Spin with him (if games are on).
  if ((store.get("show") || {}).games !== false && Math.random() < 0.25) {
    const ask = [
      `Hey${name ? ` ${name}` : ""}! Want to play a round of Bible Spin with me? 🎲`,
      "I've been practicing my Bible trivia... bet you can't beat me! Want to play?",
      "Spin the wheel with me? I'll play fair, promise! 😄",
    ];
    if (buddy.invite(ask[Math.floor(Math.random() * ask.length)], "Let's play!", () => quest.challenge())) {
      visited();
    }
    return;
  }
  // Otherwise: a check-in, a little chat, or an offer to help.
  const { book, chapter } = store.get("last");
  const roll = Math.random();
  let went;
  if (roll < 0.3) {
    const [q, yes, no] = pick(BUDDY_CHECKINS)();
    went = buddy.ask(q, yes, no);
  } else if (roll < 0.55) went = buddy.visit(pick(BUDDY_CHAT), 8000, false);
  else went = buddy.visit(pick(BUDDY_LINES)(name, `${BOOK_BY_ID[book].name} ${chapter}`));
  if (went) {
    visited();
  }
}

// Makes the study buddy and starts his small habits.
export function initBuddyVisits() {
  buddy = createBuddy({
    onTap: openBuddyChat,
    // On short screens (a closed iPhone Duo, a phone held sideways) the pull-out tabs need the right side.
    defaultSide: () =>
      ($("#mascot") && !$("#mascot").hidden) || window.innerHeight < 620 ? "left" : "right",
    sayOutLoud: (t) => buddyOutLoud(t),
    sleepy: () => (store.get("show") || {}).buddysleepy === true,
    chatty: buddyChatty,
    lively: buddyLively,
    userName: () => store.get("name") || "",
  });

  // When they write, sometimes he pulls out his own paper and pencil. Not every time.
  document.addEventListener("input", (e) => {
    if (!e.target.closest?.("#entryEditor, #notesEditor, #chapterEntryHost, .np-edit")) return;
    if (Date.now() - writeAt < 180e3) return;
    writeAt = Date.now();
    if (Math.random() < 0.5) buddy.writing();
  });

  // The first hello, as soon as Home is showing.
  setInterval(() => {
    if (!document.hidden && !store.get("buddyMet") && (store.get("show") || {}).buddy !== false) buddyMeet();
  }, 2000);

  // Count how long they've been here.
  setInterval(() => {
    const t = Date.now();
    if (!document.hidden && t - studyTick < 60e3) studyMs += t - studyTick;
    studyTick = t;
  }, 10e3);

  setInterval(maybeVisit, 20000);
}

// The chat with the study buddy: questions, answers and his mood while talking.
import { BUDDY_ACTIONS, BUDDY_SVG, buddyCommand, seat } from "../buddy/buddy.js";
import { bankAnswer, careFirst, freshStart } from "../buddy/buddybank.js";
import {
  ASK_MEMORY,
  FORGET_ALL,
  FORGET_LAST,
  checkingOn,
  comfortLine,
  learnFrom,
  learnedLine,
  memoryLine,
  newProp,
  remember,
  warmthLevel,
} from "../buddy/buddygrow.js";
import { guideAnswer, seasonNow, timeAnswer } from "../buddy/buddyguide.js";
import { askHelper, helperStatus } from "../core/auth.js";
import { PLACES } from "../content/app-places.js";
import { fetchNotes, loadBookNotes } from "../content/notes.js";
import { loadVerseNotes } from "../content/verse-notes.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc, pick } from "../core/dom.js";
import { MIC, SPEAKER, SPEAKER_ON, TALK_ICON } from "../core/icons.js";
import { canListen, canSpeak, dictateInto, readyVoice, stopSaying } from "../core/speech.js";
import { store } from "../core/store.js";
import { openPlace, placeFits } from "./app-places.js";
import { versionList } from "./bible-versions.js";
import { buddy, buddyName, buddySpeak, studyMs } from "./buddy-visits.js";
import { quest } from "./games.js";
import { revealSetting } from "./settings-layout.js";
import { isOff } from "./toolbar.js";
import { explainMic, hush, micTrouble } from "./microphone.js";
import { railMode, showView } from "./navigation.js";
import { goToPlace } from "./place.js";
import { loadPlaces } from "./places.js";
import { notesFor, openChapter } from "./reader.js";
import { refButton, scanRefs } from "./scripture-links.js";
import { easterOf } from "./seasonal-prayers.js";

// A place whose toolbar button was taken off: he says how to put it back, not to tap it.
const noteIfOff = (place) => {
  const id = place.go.includes("data-open-games") ? "games" : place.go;
  if (!isOff(id)) return place;
  const say = `${place.where} isn't on your toolbar right now. You can put it back in Settings, under Appearance, Toolbar buttons.`;
  return { ...place, say: `${say} Or I can take you there.` };
};

// The chat uses only the family's shared Bible helper, paid for by the family's prepaid AI credits
// with a monthly limit (supabase/functions/study-partner). Nobody is sent off to other AI sites.

// A couple of playful ones too, so people find out he can really do things.
const BUDDY_FUN = [
  "Do a trick!",
  "Can you jump rope?",
  "Dance for me!",
  "Tell me about yourself",
  "Do a cartwheel!",
  "Play catch with me!",
];

// Two different items from a list, in a random order.
const pickTwo = (list) => {
  const a = [...list].sort(() => Math.random() - 0.5);
  return a.slice(0, 2);
};

const CHAT_IDEAS = [
  "What's the main point of this chapter?",
  "What was happening when this was written?",
  "How does this point to Jesus?",
  "What does a key word mean in the original language?",
  "How can I live this out this week?",
  "How would I explain this to a friend who isn't a believer?",
];

// The line of help under the chat's heading.
function renderPartnerPicks() {
  if ($("#partnerHint")) $("#partnerHint").textContent = "Ask questions and get answers right here";
}

// Adds one speech bubble to the chat: "me" for the person, "them" for Buddy.
function chatBubble(who, text, extra = "") {
  const row = Object.assign(document.createElement("div"), { className: `chat-row ${who} ${extra}`.trim() });
  row.innerHTML =
    who === "me"
      ? `<div class="chat-bubble">${esc(text)}</div><span class="chat-face" aria-hidden="true">🙂</span>`
      : `<span class="chat-face" aria-hidden="true">${TALK_ICON}</span><div class="chat-bubble">${esc(text)}</div>`;
  $("#chatLog").append(row);
  row.scrollIntoView({ block: "nearest" });
  return row;
}

let chatTurns = []; // this chapter's conversation with the built-in helper
let chatBusy = false;

const HELPER_SAYS = {
  signin: "Please sign in first (Settings, then Account) so I can answer you here.",
  setup: "The built-in helper isn't turned on yet. Whoever set up the app can switch it on.",
  refused:
    "I'm not able to help with that one. Try asking another way, or talk it over with someone you trust.",
  busy: "I'm a little busy right now. Please try again in a minute.",
};

// Why he is answering from his saved answers, for the times the AI helper can't. Used-up credits
// have no date, because they come back only when the family adds more.
const BANK_SAYS = {
  monthly: () =>
    `I've used up this month's questions, so my answers are limited until ${freshStart()}. Until then I'll use my saved ones.`,
  shared: () =>
    `What's left of this month's questions is saved for the rest of the family. Until ${freshStart()}, I'll use my saved answers with you.`,
  credits: () => "The family's questions are used up for now, so I'll use my saved answers.",
  offline: () => "I can't connect to the internet, so I'll use my saved answers.",
};
let bankTold = ""; // the reason he gave last, so he says each one only once

// Says why his answers are limited, once.
function tellLimited(why) {
  if (bankTold === why) return;
  bankTold = why;
  chatBubble("them", BANK_SAYS[why](), "notice");
}

// Looks for an answer in the app's own notes and checked questions. Null when nothing fits.
const findSaved = (q) =>
  bankAnswer(q, {
    here: store.get("last"),
    refs: scanRefs(q),
    notesFor: async (book, chapter) => {
      await Promise.all([loadBookNotes(book), loadVerseNotes(book, fetchNotes)]);
      return notesFor(book, chapter);
    },
    loadPlaces: async () => (await loadPlaces())?.places,
  }).catch(() => null);

// Shows a saved answer, with buttons to its passages. When there is none, he says so instead of
// guessing.
function showSaved(found, why) {
  tellLimited(why);
  const later = why === "monthly" || why === "shared" ? `on ${freshStart()}` : "later";
  const say =
    found?.say ||
    `I don't have a saved answer for that one, and I don't want to guess. Please ask me again ${later}.`;
  const row = chatBubble("them", say);
  if (found?.refs?.length) {
    const list = Object.assign(document.createElement("div"), { className: "chat-refs" });
    list.innerHTML = found.refs
      .map((r) => `<div>${refButton(r)}${r.about ? ` ${esc(r.about)}` : ""}</div>`)
      .join("");
    row.querySelector(".chat-bubble").append(list);
    row.scrollIntoView({ block: "nearest" });
  }
  buddySpeak(say);
}

// Sends a question to the AI helper and shows the answer. Step by step:
//   1. Show the question's "thinking" bubble and have Buddy look something up.
//   2. Send the conversation, along with the chapter being read.
//   3. Show the answer. If the month's questions are used up or there's no internet, look in his
//      saved answers. Otherwise explain kindly.
async function askBuiltIn(q) {
  const { book, chapter } = store.get("last");
  const ver = (versionList().find(([v]) => v === store.get("version")) || ["", "NASB"])[1];
  chatTurns.push({ role: "user", content: q });
  chatBusy = true;
  $("#partnerGo").disabled = true;
  const wait = chatBubble("them", pick(sadAsk(q) ? CARE_WAIT : HAPPY_WAIT), "typing");
  buddy.thinking(true);
  clearTimeout(lookT);
  document.querySelectorAll(".buddy.lookup").forEach((x) => x.classList.remove("lookup"));
  chatPose("look", 60000);
  if (
    /\b(greek|hebrew|aramaic|scholar|commentar|historian|archaeolog|manuscript|translat|original language|strong'?s)\w*/i.test(
      q,
    )
  )
    buddy.nerd(9000);
  // Ask, sending only what the helper needs to answer well
  const r = await askHelper({
    messages: chatTurns,
    ref: `${BOOK_BY_ID[book].name} ${chapter}`,
    version: ver,
    name: store.get("name") || "",
    style: store.get("helperStyle") || "",
    buddy: buddyName(),
    mood: buddy.feeling(),
    day: buddy.today(),
  });
  const limited = Boolean(BANK_SAYS[r?.error]);
  const saved = limited ? await findSaved(q) : null;
  wait.remove();
  buddy.thinking(false);
  chatAnswered();
  chatBusy = false;
  $("#partnerGo").disabled = false;
  // It answered: tidy the text and show it
  if (r && r.text) {
    bankTold = "";
    // The helper can ask him to act something out: [[do:dance]] at the end of its answer.
    let doIt = null;
    const text = String(r.text)
      .replace(/\[\[do:([a-z]+)\]\]/gi, (m, a) => {
        doIt ||= a.toLowerCase();
        return "";
      })
      .trim()
      .replace(/\*\*|__/g, "")
      .replace(/^#+\s*/gm, "");
    if (doIt && BUDDY_ACTIONS[doIt]) setTimeout(() => buddyAct(doIt), 300);
    chatTurns.push({ role: "assistant", content: text });
    chatBubble("them", text);
    buddySpeak(text);
    if (r.warn) helperWarning(r);
    return;
  }
  // It didn't answer: take the question back out, and say why in plain words
  chatTurns.pop();
  if (limited) showSaved(saved, r.error);
  else chatBubble("them", careFirst(q) || HELPER_SAYS[r?.error] || HELPER_SAYS.busy);
}

// Once a session, when the family has used 70% of the month's helper budget.
let helperWarned = false;

// Says once that the family's questions for this month are running low, or used up.
function helperWarning(s) {
  if (helperWarned || !s) return;
  if (s.ok === false && BANK_SAYS[s.why]) {
    helperWarned = true;
    tellLimited(s.why);
    return;
  }
  if (!s.warn) return;
  helperWarned = true;
  chatBubble(
    "them",
    `Heads up: we're getting close to this month's question limit. It starts fresh on ${freshStart()}.`,
    "notice",
  );
}

let helperChecked = false;

// Looks up how many questions are left, the first time the chat is opened.
async function checkHelperStanding() {
  if (helperChecked || helperWarned) return;
  helperChecked = true;
  helperWarning(await helperStatus().catch(() => null));
}

// Starts a fresh conversation for the chapter now open.
export function resetChat() {
  if (!$("#chatLog")) return;
  const { book, chapter } = store.get("last");
  $("#chatLog").innerHTML = "";
  chatTurns = [];
  const hi = `Hi${store.get("name") ? ` ${store.get("name")}` : ""}!`,
    ref = `${BOOK_BY_ID[book].name} ${chapter}`;
  chatBubble(
    "them",
    pick([
      `${hi} Ask me about anything! 😊`,
      `${hi} Want help with ${ref}? I'd love to dig in with you.`,
      `${hi} Get to know me! Ask me anything about me, or about ${ref}.`,
      `${hi} Ask me about ${ref}, Bible people and places, or anything you're wondering.`,
      `${hi} Want help with ${ref}? Or just tell me to do something fun, like "jump rope"! 🪢`,
    ]),
  );
  $("#chatSuggest").innerHTML = [...CHAT_IDEAS, ...pickTwo(BUDDY_FUN)]
    .map((q) => `<button type="button" class="chat-idea">${esc(q)}</button>`)
    .join("");
  $("#chatSuggest")
    .querySelectorAll(".chat-idea")
    .forEach((b) =>
      b.addEventListener("click", () => {
        $("#partnerQ").value = b.textContent;
        sendChat();
      }),
    );
}

// Buddy's heart: excited to help, and gentle when the question is about something sad.
const SAD_WORDS =
  /\b(died|dies|dying|death|dead|passed away|funeral|grie(f|ving)|mourn\w*|sad|sadness|cry|crying|lonely|alone|depress\w*|anxious|anxiety|afraid|scared|fear|worried|worry|sick|cancer|hospital|illness|divorce|hurt\w*|pain|suffer\w*|lost (my|a|our)|miss (my|him|her|them)|heartbroken|broken|hopeless|ashamed|guilt\w*|forgive me)\b/i;

// Does this question sound sad or worried?
const sadAsk = (q) => SAD_WORDS.test(q);

const HAPPY_WAIT = [
  "Oh yeah, I can find something",
  "Ooh, good question! Let me look",
  "Ooh, I love this one! Finding it now",
  "Oh! I know where to look",
];

const CARE_WAIT = [
  "I'm so sorry. Let me find something that might help",
  "That sounds hard. I'm right here with you. Let me look",
  "Oh, friend. Let me find some comfort in God's Word for you",
];

// Buddy's face follows the question: gentle when it's sad, excited when it isn't.
function buddyFeels(q) {
  const sad = sadAsk(q),
    face = chatSheet.querySelector(".buddy-inline");
  buddy.caring(sad);
  face.classList.toggle("caring", sad);
  if (!sad) {
    buddy.excite();
    face.classList.remove("excited");
    void face.offsetWidth;
    face.classList.add("excited");
    setTimeout(() => face.classList.remove("excited"), 1400);
  }
}

// In the chat he keeps busy like a real friend: while he looks up an answer he sits down to read
// his Bible or write at his desk; then he looks up and talks. Between questions he now and then
// reads in his chair, swings his feet or waves. Nothing moves when motion is turned down.
const chatFace = () => chatSheet.querySelector(".buddy-inline");

// True when Buddy should keep still, because of the person's settings.
const calmChat = () =>
  store.get("graphics") === "simple" || matchMedia("(prefers-reduced-motion: reduce)").matches;

const POSES = ["reading", "writing", "waving", "swing", "flowering"];

// Puts Buddy in a pose for a little while, like reading in his chair.
function chatPose(kind, ms) {
  const f = chatFace();
  if (!f || calmChat()) return;
  f.classList.remove(...POSES, "talking");
  if (kind === "look") {
    seat(f, pick(["chair", "desk", "ground"]), ms);
    f.classList.add(f.classList.contains("desk") ? "writing" : "reading");
  } else if (kind === "read") {
    seat(f, "chair", ms);
    f.classList.add("reading");
  } else if (kind === "swing") {
    seat(f, "ground", ms);
    f.classList.add("swing");
  } else f.classList.add(kind);
  // Not always the big grin: sometimes a softer smile, sometimes a serious, thinking look.
  f.classList.remove("mood-soft", "mood-focus");
  if (kind === "swing" && Math.random() < 0.5) f.classList.add(pick(["mood-soft", "mood-focus"]));
  clearTimeout(f._poseT);
  f._poseT = setTimeout(() => {
    f.classList.remove(...POSES, "mood-soft", "mood-focus");
  }, ms);
}

// When someone starts talking to him (typing in the chat), he looks up at them from his book or desk.
let lookT = 0;

// Buddy glances up while someone is typing to him.
function lookUp() {
  const both = [chatFace(), document.querySelector(".buddy:not(.buddy-inline)")].filter(Boolean);
  both.forEach((x) => x.classList.add("lookup"));
  clearTimeout(lookT);
  lookT = setTimeout(() => both.forEach((x) => x.classList.remove("lookup")), 5000);
}

// The answer is here: Buddy stops looking things up and talks.
function chatAnswered() {
  const f = chatFace();
  if (!f) return;
  clearTimeout(f._poseT);
  clearTimeout(f._seatT);
  f.classList.remove(...POSES, "chair", "desk", "sitting", "mood-soft", "mood-focus");
  if (calmChat()) return;
  f.classList.add("talking");
  setTimeout(() => f.classList.remove("talking"), 2600);
}

// Does an action on the screen, and in the chat's own little picture of him when it's open.
function buddyAct(name) {
  const face = chatSheet.open ? chatSheet.querySelector(".buddy-inline") : null;
  const did = buddy.act(name, face);
  if (did && did !== "nap" && did !== "wake") {
    // A private, per-person tally of what they've asked him to do (for his growing later).
    const c = store.get("buddyDid") || {};
    c[did] = (c[did] || 0) + 1;
    store.set("buddyDid", c);
  }
  return did;
}

// Time together: each chat, game or thing they teach him. Now and then it unlocks a prop.
let propNews = null;

// Counts the time spent with Buddy. Now and then it earns him a new story prop.
export function buddyTogether() {
  const n = (store.get("buddyTogether") || 0) + 1;
  store.set("buddyTogether", n);
  const p = newProp(n);
  if (p) propNews = p;
}

let scaredOf = "",
  scaredAt = 0;

let partnerDictation = null; // Buddy's microphone, where the device has one

// Decides what to do with what someone typed. The first match wins:
//   1. A thank-you gets hearts.
//   2. "Can you dance?" and he does it.
//   3. "Are you okay?" and he feels better.
//   4. "Remember that..." or "Forget that" changes what he has been taught.
//   5. Questions about the day, or about where things are in the app, he answers himself.
//   6. Everything else goes to the AI helper.
export async function sendChat() {
  const q = $("#partnerQ").value.trim();
  if (!q) {
    $("#partnerQ").focus();
    return;
  }
  if (chatBusy) return;
  partnerDictation?.cancel(); // sent: stop listening, and don't let late words refill the box
  if (store.get("helperSpeak")) readyVoice();
  chatBubble("me", q);
  $("#partnerQ").value = "";
  // A simple thank-you: hearts from him, and a warm reply right away (no need to look anything up).
  if (
    /^[\s\p{P}]*(thank(s| you)( so much| very much)?|thx|ty|love you)([\s,]+\p{L}+){0,3}[\s\p{P}\p{Extended_Pictographic}]*$/iu.test(
      q,
    )
  ) {
    buddy.love();
    chatBubble(
      "them",
      pick(["You're so welcome! 💕", "Anytime, friend! 😊", "Aww, you're welcome! I love helping you. 💕"]),
    );
    return;
  }
  // Asking how he's doing, or saying something kind, lifts his mood if he was grumpy or tired.
  if (
    /how (are|r) (you|u)|how('re| are) you doing|how ya doing|how's (it going|your day)|you('re| are) (the best|awesome|so (sweet|nice|kind)|my (best )?friend)|good job|i like you|you're sweet/i.test(
      q,
    )
  )
    buddy.cheerUp();
  // "Jump rope!", "Can you dance?": he just does it, right away (no need to look anything up).
  const cmd = buddyCommand(q, buddyName());
  if (cmd) {
    // On a phone or tablet the chat covers the screen, so it steps aside and he does it out
    // in the open, saying his line in his own bubble. Tap him to keep chatting.
    const hidden = buddy.el.hidden;
    if (!hidden && chatSheet.open && !chatSheet.classList.contains("side")) {
      chatSheet.close();
      await new Promise((r) => setTimeout(r, 350));
    }
    const did = buddyAct(cmd);
    const line = did
      ? pick(BUDDY_ACTIONS[did].say)
      : "I'd love to, but I'm turned off right now. You can turn me back on in Settings. 😊";
    chatBubble("them", line);
    if (did && !chatSheet.open) buddy.says(line, Math.max(4000, BUDDY_ACTIONS[did].ms + 1500));
    return;
  }
  const who = store.get("name")?.trim() || "";
  // Checking on him: "Are you okay?", "Don't be scared." He feels better, and says so.
  if (checkingOn(q)) {
    const of = Date.now() - scaredAt < 15 * 60e3 ? scaredOf : "";
    scaredOf = "";
    scaredAt = 0;
    buddy.love();
    buddyTogether();
    const line = comfortLine({ scaredOf: of, name: who, warmth: warmthLevel(store.get("buddyTogether")) });
    chatBubble("them", line);
    buddySpeak(line);
    return;
  }
  // Teaching him: "Remember that I love horses", "My favorite verse is John 3:16".
  if (ASK_MEMORY.test(q)) {
    const line = memoryLine(store.get("buddyMemory") || [], who);
    chatBubble("them", line);
    return;
  }
  if (FORGET_ALL.test(q)) {
    store.set("buddyMemory", []);
    chatBubble("them", "Okay, I've forgotten everything you taught me. We can start fresh any time. 😊");
    return;
  }
  if (FORGET_LAST.test(q) && (store.get("buddyMemory") || []).length) {
    const [gone, ...rest] = store.get("buddyMemory");
    store.set("buddyMemory", rest);
    chatBubble(
      "them",
      `Okay, I forgot that ${gone.key ? `your ${gone.key} is ${gone.text}` : gone.text}. 👍`,
    );
    return;
  }
  const fact = learnFrom(q);
  if (fact) {
    store.set("buddyMemory", remember(store.get("buddyMemory") || [], fact));
    buddy.love();
    buddyTogether();
    const line = learnedLine(fact, who);
    chatBubble("them", line);
    buddySpeak(line);
    buddyPropNews();
    return;
  }
  buddyTogether();
  // "What day is it?", "How long have I been studying?": he just knows.
  const when = timeAnswer(q, {
    sessionMs: studyMs,
    season: seasonNow(new Date(), easterOf(new Date().getFullYear())),
  });
  if (when) {
    chatBubble("them", when);
    buddySpeak(when);
    return;
  }
  // "Where do I change the text size?": he answers and offers to show them the spot.
  const how = guideAnswer(q, PLACES.filter(placeFits).map(noteIfOff));
  if (how) {
    const row = chatBubble("them", how.say);
    buddySpeak(how.say);
    if (how.go) {
      const b = Object.assign(document.createElement("button"), {
        type: "button",
        className: "small chat-show",
        textContent: how.label || "Show me",
      });
      b.addEventListener("click", () => buddyShowPlace(how.go));
      row.querySelector(".chat-bubble").append(document.createElement("br"), b);
      row.scrollIntoView({ block: "nearest" }); // the button too, not only the words
    }
    return;
  }
  buddyFeels(q);
  await askBuiltIn(q);
}

// A new prop unlocked: he says so in the chat ("I found a little boat!").
function buddyPropNews() {
  const p = propNews;
  if (!p) return;
  propNews = null;
  setTimeout(
    () =>
      chatBubble(
        "them",
        `Guess what? Spending time with you, I found ${p.name}! ${p.icon} I'll bring it out when we read that story.`,
      ),
    900,
  );
}

// Takes them to a place in the app and points it out with a soft glow (no tour, no popups).
function buddyShowPlace(go) {
  if (chatSheet.open) chatSheet.close();
  if (go === "games") return quest.open();
  if (go === "place") return goToPlace();
  if (typeof go === "string") return openPlace({ go }); // a place from the Find box's list
  const [view, sel] = go;
  if (view === "read" && !sel) return goToPlace();
  if (view === "read") {
    const { book, chapter } = store.get("last");
    showView("read");
    openChapter(book, chapter);
  } else showView(view);
  if (!sel) return;
  setTimeout(() => {
    const el = revealSetting(document.querySelector(sel));
    if (!el) return;
    const spot =
      el.closest(".field, .switch-row, .card") && !el.matches(".card, h2")
        ? el.closest(".field, .switch-row") || el
        : el;
    spot.scrollIntoView({ block: "center" });
    spot.classList.remove("buddy-point");
    void spot.offsetWidth;
    spot.classList.add("buddy-point");
    setTimeout(() => spot.classList.remove("buddy-point"), 3200);
  }, 250);
}

// Tapping him opens the chat right where you are, on any page, in a sheet over the page.
// It's the same chat as under each chapter (moved into the sheet while it's open).
export const chatSheet = document.createElement("dialog");
// A tap outside the sheet closes it (but not the tap that opened it).
let chatSheetOpenedAt = 0;

// Keeps the chat inside the part of the screen the keyboard leaves free.
function fitChatPanel() {
  if (!chatSheet.classList.contains("side") || !window.visualViewport) return;
  // Keep the panel inside what's visible, so the keyboard never covers the typing box.
  chatSheet.style.top = `${Math.max(0, visualViewport.offsetTop)}px`;
  chatSheet.style.height = `${visualViewport.height}px`;
}

// Opens the chat: a side panel on an iPad, a full sheet on a phone.
export function openBuddyChat() {
  const chat = $("#partnerBox .chat");
  if (chat) chatSheet.append(chat);
  if (!chatSheet.open) {
    chatSheetOpenedAt = Date.now();
    // iPad: a panel that slides in over the right side of the page, so the Bible text keeps
    // its full width underneath; tap outside it (or ×) to close. Phones: a sheet over the page.
    if (railMode()) chatSheet.classList.add("side");
    chatSheet.showModal();
    fitChatPanel();
  }
  buddy.chatting(true);
  if (!$("#chatLog").childElementCount) resetChat();
  checkHelperStanding();
  setTimeout(() => $("#partnerQ").focus({ preventScroll: true }), 80);
}

// A small note in the chat. Only the newest one stays, so they never pile up.
export let lastNotice = null;

// Shows a small notice in the chat, replacing the last one.
export function chatNotice(text) {
  lastNotice?.remove();
  lastNotice = chatBubble("them", text, "notice");
}

// The speaker button: on, he reads his newest message right away and every answer after it.
function readAnswersAloud(on) {
  store.set("helperSpeak", on);
  if (!on) {
    stopSaying();
    buddy.talking(false);
    chatNotice("Okay, I'll stop reading my answers out loud.");
    return;
  }
  partnerDictation?.stop();
  const newest = [
    ...document.querySelectorAll("#chatLog .chat-row.them:not(.notice):not(.typing) .chat-bubble"),
  ].pop();
  chatNotice(
    "I'll read my answers out loud. Tap the speaker again to stop. Can't hear me? Turn up the volume, and check that your phone isn't on silent.",
  );
  if (newest) buddySpeak(newest.textContent);
}

// Other screens can't change this file's own values, so they use these.
export const setScaredOf = (value) => {
  scaredOf = value;
};

export const setScaredAt = (value) => {
  scaredAt = value;
};

// Builds the chat window and connects its buttons. Runs once, when the app starts.
export function initBuddyChat() {
  document.addEventListener("input", (e) => {
    if (e.target?.id === "partnerQ") lookUp();
  });
  // Every so often, while the chat is open and quiet, he does something small
  setInterval(() => {
    if (!chatSheet.open || chatBusy || document.hidden || Math.random() < 0.5) return;
    chatPose(pick(["read", "read", "swing", "waving"]), 6000);
  }, 15000);
  chatSheet.className = "chat-sheet";
  chatSheet.id = "chatSheet";
  chatSheet.setAttribute("aria-label", "Ask my Bible helper");
  chatSheet.innerHTML = `<div class="chat-sheet-head"><span class="buddy buddy-inline" aria-hidden="true"></span><h2>Ask ${esc(buddyName())} anything!<small>Meaning, history, culture, people, places, words in Hebrew and Greek, or how to live it out. A gift for the family.</small></h2><button type="button" class="close-x" id="chatSheetClose" aria-label="Close">✕</button></div>`;
  document.body.append(chatSheet);
  chatSheet.querySelector(".buddy-inline").innerHTML = BUDDY_SVG;
  $("#chatSheetClose").addEventListener("click", () => chatSheet.close());
  // The tap that opened the chat must not "fall through" onto a button inside it (on iPad
  // the panel's microphone button sits right where Buddy was tapped).
  chatSheet.addEventListener(
    "click",
    (e) => {
      if (Date.now() - chatSheetOpenedAt < 450) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  chatSheet.addEventListener("click", (e) => {
    if (e.target !== chatSheet || Date.now() - chatSheetOpenedAt < 500) return;
    const r = chatSheet.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      chatSheet.close();
  });
  chatSheet.addEventListener("close", () => {
    const chat = chatSheet.querySelector(".chat");
    if (chat) $("#partnerBox").append(chat);
    chatSheet.classList.remove("side");
    partnerDictation?.stop();
    buddy.chatting(false);
    buddy.place();
  });
  // On iPad the chat slides in as a panel over the right side of the page (the reading keeps
  // its full width underneath). On phones it's a sheet over the page.
  chatSheet.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && chatSheet.classList.contains("side")) chatSheet.close();
  });
  window.visualViewport?.addEventListener("resize", fitChatPanel);
  window.visualViewport?.addEventListener("scroll", fitChatPanel);

  // The typing box, microphone, speaker and Send button
  if ($("#partnerBox")) {
    renderPartnerPicks();
    resetChat();
    $("#partnerMic").innerHTML = MIC;
    if (canListen) {
      $("#partnerMic").hidden = false;
      partnerDictation = dictateInto($("#partnerQ"), $("#partnerMic"), {
        before: explainMic,
        onStart: hush,
        onError: micTrouble,
        live: true,
      });
    }
    if (canSpeak) {
      const sp = $("#partnerSpeak");
      const sync = () => {
        const on = Boolean(store.get("helperSpeak"));
        sp.setAttribute("aria-pressed", String(on));
        sp.innerHTML = on ? SPEAKER_ON : SPEAKER;
        sp.setAttribute("aria-label", on ? "Reading answers aloud: on" : "Read answers aloud");
      };
      sp.hidden = false;
      sync();
      sp.addEventListener("click", () => {
        readAnswersAloud(!store.get("helperSpeak"));
        sync();
      });
    }
    $("#partnerGo").addEventListener("click", sendChat);
    $("#partnerBox").addEventListener("toggle", () => {
      if ($("#partnerBox").open) checkHelperStanding();
    });
    $("#partnerQ").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendChat();
      }
    });
  }
}

// The questions after a group of chapters. Someone on a study path reads, say, Genesis 1 to 4, and the
// Devotional card waits until chapter 4. Then it holds three to eight questions on what they've just read: the
// study written for that group, if it has one, and a question or two from each chapter's own devotional.
//
// Every answer is kept with the chapter or the study its question came from, just as it always was. So answers
// written before there were groups are still here, and starting a study over finds them all.
import {
  closerLooks,
  devotionalAt,
  devotionalFor,
  sceneFor,
  studyGuide,
  voiceFor,
} from "../content/devotionals.js";
import { CUT_FROM, CUT_ON, groupAt, hasCloserLook } from "../content/reading-groups.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import {
  drawDevotional,
  drawGuide,
  drawQuestions,
  isHandled,
  keepAnswers,
  openAnswersOn,
  outsideHtml,
  statusOf,
} from "./devotional.js";
import { hasAnswer } from "./answer-box.js";
import { drawLockPart } from "./lock-part.js";

// The group being read, or null when they aren't on a path, or the group is one chapter with no study of its own.
export function groupHere(book, chapter) {
  const path = store.get("activePath"),
    group = path && groupAt(path, book, chapter);
  if (!group || (group.chapters.length === 1 && !group.study)) return null;
  return group.study || pick(group).length ? group : null;
}

// Every chapter's devotional has a few questions. Each study starts from a different one, so someone doing all
// four at once isn't asked the same things four times.
const START = { themes: 0, audience: 1, chronological: 2, general: 3 };

// Which questions to ask from the chapters' own devotionals: one from each, then a second from each while
// there are fewer than four, and never more than eight. In the order of the chapters.
function pick({ path, book, chapters }) {
  const ready = chapters
    .map((chapter) => [chapter, devotionalFor(book, chapter)])
    .filter(([, d]) => d)
    .slice(0, 8)
    .map(([chapter, d]) => ({ chapter, pool: [...d.think, ...(d.extra || [])] }));
  let count = ready.length;
  return ready.map(({ chapter, pool }) => {
    const nth = (n) => pool[(START[path] + n) % pool.length];
    const second = count < 4 && pool.length > 1;
    if (second) count++;
    return { chapter, questions: second ? [nth(0), nth(1)] : [nth(0)] };
  });
}

// "I've finished" on a group is kept as an entry with no words in it, like the ones for a chapter.
// Each study has its own.
const markId = ({ path, book, last }) => `dv-group-${path}-${book}.${last}-marks`;
const setDone = (group, done) =>
  store.saveEntry(markId(group), {
    kind: "devotion",
    ref: `${group.book}.${group.last}`,
    study: group.path,
    done,
  });

// Whether they've tapped "I've finished" (true), or took that back (false). Half of a group that was cut in two
// goes by the mark for the whole, if that was made before the cut.
function markedDone(group) {
  const { done } = store.entry(markId(group)) || {};
  const whole = CUT_FROM[`${group.book}.${group.last}`];
  if (done !== undefined || !whole) return done;
  const mark = store.entry(markId({ ...group, last: whole }));
  return mark?.updated < CUT_ON ? mark.done : undefined;
}

// Where the answers to a group's outside voice are kept: with its last chapter, or the one the voice names.
const voiceRef = (group, voice) => voice.at || `${group.book}.${group.last}`;

// Whether they've answered or skipped a question about the outside voice. It starts a group, but is never needed
// to finish it.
const voiceStarted = (group) => {
  const voice = voiceFor(group);
  return !!asksOf(voice)?.some(([, ask]) => isHandled(voiceRef(group, voice), ask));
};

// A voice that has been written as a whole study to follow from top to bottom has a "guide".
const asksOf = (voice) => voice?.guide?.asks || voice?.asks;

// "done", "started" or "" for a group. A chapter finished on its own counts as handled here too.
export function groupStatus(group) {
  if (group.study) return statusOf(group.study);
  const done = markedDone(group),
    voice = voiceFor(group);
  if (done) return "done";
  if (done !== false && voice?.guide?.asks.every(([, ask]) => isHandled(voiceRef(group, voice), ask)))
    return "done";
  const handled = pick(group).flatMap(({ chapter, questions }) => {
    const ref = `${group.book}.${chapter}`;
    return questions.map((q) => statusOf(ref) === "done" || isHandled(ref, q.ask));
  });
  if (done !== false && handled.every(Boolean)) return "done";
  return handled.some(Boolean) || voiceStarted(group) ? "started" : "";
}

// The study to follow for this group, from its part or its voice, once it has been written that way.
export function guideFor(group) {
  const focus = group.study && devotionalAt(group.study)?.focus;
  return focus?.connect ? focus : voiceFor(group)?.guide;
}

// How many questions wait at the end of a group.
export const groupCount = (group) =>
  guideFor(group)?.asks.length ||
  Math.min(
    8,
    pick(group).reduce((n, p) => n + p.questions.length, 0) +
      (group.study ? 4 : voiceFor(group)?.asks.length || 0),
  );

// Draws the chapters' questions, each under its chapter's name.
function drawPicked(box, group, onChange) {
  const picked = guideFor(group) || group.study ? pick(group).slice(0, 4) : pick(group);
  for (const { chapter, questions } of picked) {
    const part = document.createElement("section");
    part.innerHTML = `<h3 class="dg-chapter">${esc(group.name.replace(/ [\d–]+$/, ""))} ${chapter}</h3><div></div>`;
    drawQuestions(part.lastElementChild, `${group.book}.${chapter}`, questions, onChange);
    box.append(part);
  }
}

// Draws the group's outside voice, the questions that build on it, and one thing to try. Those answers are kept
// with the group's last chapter, or the one it names. They aren't needed to finish: finishing goes by the chapters' own questions.
function drawVoice(box, group, onChange) {
  const voice = voiceFor(group);
  if (!voice) return;
  if (voice.guide) return drawGuide(box, voiceRef(group, voice), voice.guide, onChange);
  box.innerHTML = `${outsideHtml(voice.outside)}<div class="dg-asks"></div>
    <p class="dg-try"><b>One thing to try:</b> ${esc(voice.live)}</p>`;
  const asks = voice.asks.map(([about, ask]) => ({ about, ask }));
  drawQuestions(box.querySelector(".dg-asks"), voiceRef(group, voice), asks, onChange);
}

// What they answered on these chapters before the questions changed, with the words they were answering.
function drawEarlier(box, group, onChange) {
  if (!box) return;
  const voice = voiceFor(group),
    now = new Set([
      ...pick(group).flatMap((p) => p.questions.map((q) => q.ask)),
      ...asksOf(voice).map(([, ask]) => ask),
      ...group.chapters.flatMap((c) =>
        closerLooks(group.path, `${group.book}.${c}`).flatMap((look) => look.asks.map(([, ask]) => ask)),
      ),
    ]);
  for (const chapter of group.chapters) {
    const ref = `${group.book}.${chapter}`,
      old = openAnswersOn(ref).filter((e) => hasAnswer(e) && !now.has(e.title));
    if (!old.length) continue;
    if (!box.children.length) box.innerHTML = "<h3>Your earlier answers</h3>";
    const part = document.createElement("div");
    drawQuestions(
      part,
      ref,
      old.map((e) => ({ ask: e.title })),
      onChange,
    );
    box.append(part);
  }
}

/* ----- Short devotionals on one passage, under the chapter it's in ----- */

// The path someone is on, if this chapter has any there.
export function lookHere(book, chapter) {
  const path = store.get("activePath");
  return path && hasCloserLook(path, `${book}.${chapter}`) ? path : null;
}

// Each has its own mark, so it never finishes another one, the chapter's devotional or the group's.
const lookMark = (path, ref, look) => `dv-look-${path}-${ref}-${look.id}-marks`;

function lookStatus(path, ref, look) {
  const { done } = store.entry(lookMark(path, ref, look)) || {},
    handled = look.asks.map(([, ask]) => isHandled(ref, ask));
  if (done || (done !== false && handled.every(Boolean))) return "done";
  return handled.some(Boolean) ? "started" : "";
}

// All of a chapter's together: its status, and a line that says what is there.
export function looksLine(path, ref) {
  const looks = closerLooks(path, ref),
    states = looks.map((look) => lookStatus(path, ref, look)),
    done = states.filter((x) => x === "done").length,
    names = looks.map((look) => look.name).join(", ");
  if (looks.length && done === looks.length) return { status: "done", line: `${names} · Finished ✓` };
  const status = states.some(Boolean) ? "started" : "";
  if (looks.length > 1)
    return { status, line: `${looks.length} short ones: ${names}${done ? ` · ${done} finished` : ""}` };
  return {
    status,
    line: `${names} · ${status ? "Started" : `${looks[0]?.asks.length} questions to think about`}`,
  };
}

// Draws one, with a button to finish. Its answers are kept with the chapter.
function drawLook(host, path, ref, look, onChange) {
  host.innerHTML = `<div class="dv-study dv-focus"></div><div class="dv-end"></div>`;
  const end = host.lastElementChild;
  const showEnd = () => {
    const done = lookStatus(path, ref, look) === "done";
    end.innerHTML = done
      ? `<p class="dv-done" role="status"><b>✓ Finished</b><button type="button">↩ Undo</button></p>`
      : `<button type="button" class="dv-finish">✓ I've finished this one</button>`;
    end.querySelector("button").addEventListener("click", () => {
      keepAnswers();
      store.saveEntry(lookMark(path, ref, look), { kind: "devotion", ref, study: path, done: !done });
      changed();
    });
  };
  const changed = () => {
    showEnd();
    onChange();
  };
  drawGuide(host.firstElementChild, ref, look, changed);
  showEnd();
}

// Draws a chapter's short devotionals. One alone lies open. Several are folded to a line each, with a ✓ when finished.
export function drawLooks(host, path, ref, { onChange = () => {}, fold = false } = {}) {
  const looks = closerLooks(path, ref);
  host.innerHTML = "";
  for (const look of looks) {
    if (looks.length === 1 && !fold) return drawLook(host, path, ref, look, onChange);
    const row = document.createElement("details");
    row.className = "dv-extra";
    row.innerHTML = "<summary></summary><div></div>";
    const name = () => {
      const done = lookStatus(path, ref, look) === "done";
      row.firstElementChild.textContent = `Devotional: ${look.name}${done ? " ✓" : ""}`;
    };
    drawLook(row.lastElementChild, path, ref, look, () => {
      name();
      onChange();
    });
    name();
    host.append(row);
  }
}

// Where these chapters are in the story: who, when and why. It comes first, so nobody starts in the middle.
// A study to follow begins with that itself.
const sceneHtml = (group) => {
  const scene = !guideFor(group) && sceneFor(group)?.scene;
  return scene
    ? `<section class="dg-scene"><p class="dv-about">Where we are</p><p>${esc(scene)}</p></section>`
    : "";
};

// A true story, or a scene from a film, that fits these chapters. Folded, for whoever wants more to read.
// A guide about something else in the same chapters leaves it out (`story: false`).
const storyHtml = (group) => {
  const story = guideFor(group)?.story !== false && sceneFor(group)?.story;
  return story
    ? `<details class="dv-extra dg-story"><summary>A story to go with it: ${esc(story.title)}</summary>${outsideHtml(story)}
      <p class="dg-try"><b>Talk about it:</b> ${esc(story.talk)}</p></details>`
    : "";
};

// The places for a group's questions, in order. Next to a whole study, the chapters' own questions are folded away.
function bodyHtml(group) {
  const guide = guideFor(group),
    folded = `${storyHtml(group)}<details class="dv-extra"><summary>One more from each chapter</summary><div class="dg-picked"></div></details>`;
  if (group.study) return `<div class="dg-study"></div>${folded}`;
  if (guide) return `<div class="dg-voice dv-study dv-focus"></div>${folded}<div class="dg-earlier"></div>`;
  return `<p class="muted dv-say">You've read ${esc(group.name)}. Think it over, talk about it, or write. Skip any you like.</p>
    <div class="dg-picked"></div><div class="dg-voice"></div>${storyHtml(group)}`;
}

// Puts a group's questions in the card, or in the split screen ("card" false), which has a list and an ✕ of its
// own. "onChange" is told when something is answered, skipped or finished.
export function drawGroup(host, group, { card = true, onChange, onCheck, onClose }) {
  host.classList.add("devotional");
  host.innerHTML = `${
    card
      ? `<div class="dv-top"><div class="dv-pick" role="group" aria-label="What to do now">
      <button type="button" aria-pressed="true">Devotional</button><button type="button" aria-pressed="false" data-dg="check">Quick check</button></div>
      <button type="button" class="ws-close" data-dg="close" aria-label="Close the devotional">✕</button></div>`
      : ""
  }
    ${sceneHtml(group)}
    ${bodyHtml(group)}
    <div class="dg-look"></div>
    ${group.study ? "" : `<div class="dg-end"></div><div data-dg="lock"></div>`}`;
  host.querySelector("[data-dg=check]")?.addEventListener("click", onCheck);
  host.querySelector("[data-dg=close]")?.addEventListener("click", onClose);
  const changed = () => {
    showEnd();
    onChange();
  };
  // The end of a group without its own study: finishing, and a guide to go further with.
  const showEnd = () => {
    const end = host.querySelector(".dg-end");
    if (!end) return;
    const done = groupStatus(group) === "done",
      guide = studyGuide(group.book);
    end.innerHTML = `${done ? `<p class="dv-done" role="status"><b>✓ Finished</b><button type="button">↩ Undo</button></p>` : `<button type="button" class="dv-finish">✓ I've finished these</button>`}
      <p class="dv-more"><b>Go further:</b> <a href="${esc(guide.url)}" target="_blank" rel="noopener">${esc(guide.who)}: ${esc(guide.what)} ↗</a></p>`;
    end.querySelector("button").addEventListener("click", () => {
      keepAnswers();
      setDone(group, !done);
      changed();
    });
    drawLockPart(
      host.querySelector("[data-dg=lock]"),
      [{ study: group.path, at: `${group.book}.${group.last}` }],
      {
        finished: done,
        changed: () => {
          drawGroup(host, group, { card, onChange, onCheck, onClose });
          onChange();
        },
      },
    );
  };
  if (group.study) drawDevotional(host.querySelector(".dg-study"), group.study, { onChange });
  else drawVoice(host.querySelector(".dg-voice"), group, changed);
  drawPicked(host.querySelector(".dg-picked"), group, changed);
  drawEarlier(host.querySelector(".dg-earlier"), group, changed);
  // Passages in the last chapter with a devotional of their own wait folded, below the group's.
  drawLooks(host.querySelector(".dg-look"), group.path, `${group.book}.${group.last}`, { fold: true });
  showEnd();
}

// Which part of a Bible study each answer belongs to, and which parts stay open when the journal has a passcode.
//
// A part is what's read and answered together: a group of chapters, such as Genesis 1–4, a session of a short
// study, or one chapter for someone who isn't on a study. With a passcode set:
//   - The part they're on now stays open, so they can write and read it without the passcode.
//   - An earlier part needs the passcode, unless they chose to leave it open.
//   - A study that was saved and started over always needs it.
//
// Someone else holding the device can't open an earlier part by going back to it. A part becomes "the one
// they're on" only when its first answer is written, so there is never anything in it to uncover.
//
// Both facts are kept as entries with no words in them, so they sync but never show in a list.
import { GROUP_STUDIES, groupAt } from "../content/reading-groups.js";
import { PATH_BY_ID } from "./paths.js";
import { store } from "./store.js";

// The group of chapters an answer goes with, in one of the four studies.
export function groupOf(study, e) {
  const ends = GROUP_STUDIES[study],
    end = e.part && Object.keys(ends).find((x) => ends[x] === e.part);
  const [book, chapter] = (end || e.ref).split(".");
  return groupAt(study, book, Number(chapter));
}

// The part an answer belongs to: { study: "themes", at: "GEN.4" }, named by its last chapter.
export function setOf(e) {
  if (e.part?.startsWith("study:")) return { study: "short", at: e.part };
  const group = PATH_BY_ID[e.study] && groupOf(e.study, e);
  return group ? { study: e.study, at: `${group.book}.${group.last}` } : { study: "other", at: e.ref };
}

const nowId = ({ study }) => `dv-now-${study}`;
const choiceId = ({ study, at }) => `dv-lock-${study}-${at}`;

// Whether this is the part of its study they're on now.
export const isNow = (set) => store.entry(nowId(set))?.at === set.at;

// What they chose for a part: "open", "locked", or "" when they haven't yet.
export const choiceFor = (set) => store.entry(choiceId(set))?.choice || "";
export const choose = (set, choice) => store.saveEntry(choiceId(set), { kind: "devotion", choice });

// Whether a part can be read without the passcode.
export const staysOpen = (set) => (choiceFor(set) || (isNow(set) ? "open" : "locked")) === "open";

// The same for one answer.
export const answerStaysOpen = (e) => !e.walk && staysOpen(setOf(e));

const answers = () => store.allEntries().filter((e) => e.kind === "devotion" && !e.walk);

// Whether anything has been answered in a part, this time through.
export const hasAnswers = ({ study, at }) =>
  answers().some((e) => {
    const set = setOf(e);
    return set.study === study && set.at === at;
  });

// Called just before an answer is saved. The first one in a part makes it the part they're on.
export function beginSet(set) {
  if (hasAnswers(set)) return;
  if (choiceFor(set)) choose(set, "");
  if (!isNow(set)) store.saveEntry(nowId(set), { kind: "devotion", at: set.at });
}

// For answers from before parts could stay open: the part they were last reading is the one they're on.
// Runs when the app starts, and does something only once. It's dated early, so another device that already knows
// better wins.
export function findFirstSet() {
  const begun = Object.keys(store.get("entries") || {}).some((id) => id.startsWith("dv-now-"));
  if (begun || !answers().length) return;
  const { book, chapter } = store.get("last"),
    set = setOf({ ref: `${book}.${chapter}`, study: store.get("activePath") }),
    when = "2026-12-31T00:00:00.000Z";
  store.set("entries", {
    ...store.get("entries"),
    [nowId(set)]: { kind: "devotion", text: "", at: set.at, created: when, updated: when },
  });
}

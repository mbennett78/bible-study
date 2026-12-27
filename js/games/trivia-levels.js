// How hard each question in the bank is, for games between people on their own devices (Family duel
// and Family game), and how a round is put together from them. Even the challenging round has a few
// easier questions sprinkled in, so it stays fun.
import { TRIVIA5 } from "./trivia-bank5.js";

// The levels someone can pick, and the ten questions in each: how many are easy, medium and hard.
export const LEVELS = [
  { id: "easy", icon: "🐑", name: "Easy", about: "For kids and beginners", mix: { easy: 8, medium: 2, hard: 0 } },
  { id: "medium", icon: "⭐", name: "Medium", about: "For a mix of ages", mix: { easy: 3, medium: 5, hard: 2 } },
  { id: "hard", icon: "🔥", name: "Challenging", about: "For people who know the Bible well", mix: { easy: 1, medium: 3, hard: 6 } },
]; // prettier-ignore

// The ids of the questions most children who know the big Bible stories could answer.
const EASY = new Set(
  `
  gen1a gen1c gen2a gen2c gen3a gen4a gen7a gen8b gen9a gen11a gen19a gen22b gen37a gen37b jhn2a jhn6a jhn11a
  jhn13a law1 law2 law4 law7 law8 law10 law14 his1 his7 his8 his13 his14 his15 his18 his19 his24 poe1 poe11
  pro10 pro11 pro12 pro15 pro16 pro18 gos1 gos2 gos3 gos4 gos7 gos9 gos10 gos16 gos17 gos18 gos22 gos23 act31
  rev4 rev6 num1 num3 stem6 stem15 pp1 pp2 pp3 pp4 pp5 pp6 pp7 pp8 pp9 pp10 pp11 pp12 pp13 pp14 pp16 pp17 pp18
  pp20 pp28 pp30 pp33 pl1 pl2 pl3 pl4 pl5 pl6 pl7 pl8 pl9 pl12 pl13 pl15 pl31 bv2 bv3 bv4 bv16 bv17 bv23 hs30
  hs36 ar3 ar6 ar7 x-gen15 x-gen17 x-gen18 x-gen19 x-gen21 x-gen22 x-gen41 x-exo2 x-exo3 x-exo4 x-exo7 x-exo12
  x-exo13 x-exo32 x-num13 x-num13b x-jos2 x-jos4 x-jos6 x-jos24 x-jdg7 x-jdg14 x-rut1b x-rut2 x-rut4 x-1sa3
  x-1sa16b x-1sa17b x-1ki3 x-1ki10 x-1ki17 x-2ki4 x-psa46 x-psa51b x-pro6 x-ezk37 x-dan1 x-dan3 x-dan5 x-dan6
  x-mat2b x-mat2c x-mat7 x-mat14 x-mat14b x-mat28 x-mrk2 x-mrk4 x-mrk12 x-luk1 x-luk1c x-luk10 x-luk19 x-jhn2
  x-jhn6 x-jhn10 x-jhn13 x-jhn15 x-jhn20 x-jhn21b x-1jn4 x-rev3 y-exo5 y-exo8 y-deu8 y-jdg16 y-job38 y-psa34
  y-mat3 y-mat3b y-mat4 y-mat4b y-mat21 y-mat26 y-mrk10 y-luk12 y-luk15b y-luk15c y-jhn1 y-jhn8 y-jhn12 y-jhn20
  z-ar40 z-st7
  `.match(/\S+/g),
);

// The ids of the questions on lesser-known people, places and facts.
const HARD = new Set(
  `
  gen8g bk12 bk14 wh2 wh3 wh5 wh6 wh8 wh9 wh10 wh11 wh12 wh17 wh18 wh19 sci6 sci7 sci11 sci13 stem3 stem4 stem9
  stem10 stem11 stem12 pl21 pl32 pl33 pl36 pl37 pl38 hs16 hs20 hs28 hs33 ar1 ar2 ar9 ar12 ar20 ar21 ar25 ar30
  ar31 ar34 ar36 x-gen16 x-gen37b x-exo1 x-exo17 x-1sa9 x-1sa28 x-2sa9 x-2ki11 x-2ki20 x-2ki20b x-1ch4 x-psa119b
  x-sng2 x-oba1 x-zep1 x-hag2 x-act12 x-act20 x-1co15 x-tit1 x-3jn1 x-jud1 x-geo2 y-gen10 y-gen26 y-gen41
  y-gen43 y-exo31 y-num32 y-num35 y-jos5b y-jos14 y-jdg3 y-1sa2 y-1sa7 y-1sa10 y-1sa31 y-1ki1 y-1ki8 y-1ki12
  y-1ki12b y-1ki18 y-1ki19 y-2ch26 y-ezr6 y-psa90 y-jer36 y-ezk1 y-ezk3 y-dan2b y-zec14 y-act19 y-act26 y-rom16
  y-2co4 y-2co11 y-2pe1 y-rev4 y-geo1 y-geo4 y-geo6 y-his1 y-his3 y-his4 z-ar7 z-ar12 z-ar13 z-ar17 z-ar18
  z-ar30 z-ar31 z-ar34 z-ar39 z-hi3 z-hi6 z-hi8 z-hi10 z-hi13 z-hi14 z-hi18 z-hi19 z-hi20 z-hi24 z-hi25 z-hi26
  z-hi30 z-hi32 z-hi33 z-hi34 z-bk5 z-bk6 z-bk37 z-st2 z-st3 z-st5 z-st6 z-st13 z-st27 z-st29 z-st30 z-pl1 z-pl4
  z-pl6 z-pl10 z-pl14 z-pl15 z-pl16 z-pl17 z-pl20 z-pl22 z-pl23 z-pl26 z-pl28 z-pl29
  `.match(/\S+/g),
);
for (const q of TRIVIA5) HARD.add(q.id);

// "easy", "medium" or "hard". Anything not listed is medium.
export const levelOfQuestion = (id) => (EASY.has(id) ? "easy" : HARD.has(id) ? "hard" : "medium");

// Which level a round was, from its questions: null for a round that fits none of them.
export function levelOfRound(ids) {
  const count = { easy: 0, medium: 0, hard: 0 };
  for (const id of ids) count[levelOfQuestion(id)]++;
  return LEVELS.find(({ mix }) => Object.keys(mix).every((k) => mix[k] === count[k])) || null;
}

const shuffled = (list, rand) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

// Picks a round, as a list of question ids.
//   1. Decide the order: an easy one first, the rest shuffled.
//   2. For each place, take a question of that level from the category used least so far, so a round
//      covers the whole Bible. Questions with an answer already in the round are left out.
//   3. Questions not in `seen` come first; `reported` ones are never used.
export function pickRound({
  level = "medium",
  bank,
  categoryOf,
  seen = [],
  reported = [],
  rand = Math.random,
}) {
  const { mix } = LEVELS.find((l) => l.id === level) || LEVELS[1];
  const places = Object.entries(mix).flatMap(([kind, n]) => Array(n).fill(kind));
  const order = [places.shift(), ...shuffled(places, rand)];
  const old = new Set(seen);
  const used = {};
  const round = [];
  const answers = new Set();
  const answerOf = (q) => q.choices[q.a].toLowerCase();
  for (const kind of order) {
    const fits = shuffled(bank, rand).filter(
      (q) =>
        levelOfQuestion(q.id) === kind &&
        !reported.includes(q.id) &&
        !round.includes(q.id) &&
        !answers.has(answerOf(q)),
    );
    const inCategory = {};
    for (const q of fits) inCategory[categoryOf(q).id] = (inCategory[categoryOf(q).id] || 0) + 1;
    // Lower is better. A category with only a few questions at this level waits its turn, so the
    // same ones don't come up in every game.
    const score = (q) => {
      const id = categoryOf(q).id;
      return (used[id] || 0) * 2 + (old.has(q.id) ? 3 : 0) + (inCategory[id] < 10 ? 4 : 0);
    };
    const best = fits.reduce((a, b) => (score(b) < score(a) ? b : a));
    used[categoryOf(best).id] = (used[categoryOf(best).id] || 0) + 1;
    round.push(best.id);
    answers.add(answerOf(best));
  }
  return round;
}

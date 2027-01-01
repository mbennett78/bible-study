// Everything personal (progress, notes, journal, settings), saved on this device first. When someone
// is signed in, account.js also backs it up to their account, without the Bible keys.
const KEY = "bible-study:v1";

// Bump DATA_VERSION and add a step to MIGRATIONS whenever saved data changes shape.
// Steps only ever add or rename; they never drop anyone's progress, journal or notes.
const DATA_VERSION = 3;

// Looks that are gone, and the one that took their place. The Spring Garden ("sage") became Crosses,
// the closest to it: the same soft greens, olive branches and three crosses.
const RETIRED_LOOKS = { feminine: "classic", wood: "classic", sage: "classic" };

const MIGRATIONS = {
  // 2 → 3: retired looks. Someone who had picked one still counts as having picked.
  3: (s) => {
    if (!RETIRED_LOOKS[s.style]) return;
    s.style = RETIRED_LOOKS[s.style];
    s.lookPicked = true;
  },
};

// Brings older saved data up to date, one version at a time.
function migrate(s) {
  for (let v = (s.dataVersion || 1) + 1; v <= DATA_VERSION; v++) {
    try {
      MIGRATIONS[v]?.(s);
    } catch {
      /* keep going */
    }
  }
  s.dataVersion = DATA_VERSION;
  return s;
}

// Christmas week, when the app was given as a gift: December 25 to 31, 2026, by the clock on the
// person's own device. Tests set __today.
export function christmasWeek(now = new Date(globalThis.__today || Date.now())) {
  return now >= new Date(2026, 11, 25) && now < new Date(2027, 0, 1);
}

// Settled once per open, so the look can't change halfway through a visit.
const NATIVITY_WEEK = christmasWeek();

// What a brand-new person starts with. The notes say what each value holds.
const defaults = {
  dataVersion: DATA_VERSION,
  savedAt: "",
  version: "NASB", // "NASB" | "ESV" | "BSB" (Berean) | "B:<API.Bible id>" for an extra version
  bibleVoice: "male", // who reads the Bible aloud: "male" | "female"
  listenAs: "", // on the page while Read aloud reads the Berean: "mine" (their version) | "berean"
  listenOn: false, // they answered that question, and haven't turned Read aloud off since
  ownVersion: "", // their own version, while the page shows the Berean to go with the reading
  extraBibles: [],
  teachSize: 24, // how big the words are while teaching from a note, in pixels
  toolbarOff: ["teaching"], // toolbar buttons that are hidden (js/screens/toolbar.js)
  noteFont: "classic", // the lettering last chosen for a note, used for the next one
  voiceName: "",
  aiPartner: "", // no longer used (the Bible helper is built in); kept so older saved data loads
  apiBibleKey: "",
  esvKey: "",
  nasbBibleId: "", // API.Bible id for the chosen NASB edition
  nasbLabel: "",
  familySyncedAt: "", // when this device last took the family's shared versions
  textSize: 19,
  theme: "auto", // "auto" | "light" | "dark"
  last: { book: "JHN", chapter: 1 },
  passTabs: null, // { list: [{ book, chapter, v, used }], at }: the passages open on this device
  splitSize: null, // the split screen's notes, as shares of the screen: { tall, wide }
  splitSpots: null, // which side the split screen was moved to, for each kind of screen: { phone, duo, tall, wide, ... }: "side" or "below"
  splitVersion: "", // the version last read beside the main one, in Two versions
  refFolded: false, // Reference & Resources put away, giving the Bible text its room
  buddyMet: false, // Buddy has introduced himself (once ever)
  place: null, // { book, chapter, v, at }: the verse they were last reading, and when; the newest wins across devices
  read: {}, // { "JHN.3": "2026-11-22T16:00:00.000Z" }
  visits: {}, // { "JHN.3": { count: 4, last: iso, dates: [iso, ...] } }
  favorites: {}, // { "JHN.3": iso }
  songs: {}, // favorite songs, by their id in js/content/songs.js: { "amazing": iso }
  highlights: {}, // verse marks: { "JHN.3.16": { color: "yellow" | "" (cleared), bookmark: bool, updated: iso } }
  removed: {}, // when something was un-marked, so another device's copy doesn't bring it back: { "read:JHN.3": iso }
  modes: { drive: false, voiceCommands: true },
  voiceRate: 1,
  voiceVolume: 1,
  activePath: "", // "chronological" | "audience" | "themes"
  pathStarted: {}, // { chronological: iso }
  studyWelcomed: {}, // when each study's welcome was last shown: { chronological: iso }
  outsideNote: false, // has seen the one-time note that a chapter's own devotional isn't part of a Bible study
  pathRead: {}, // { chronological: { "GEN.1": iso } }: kept per study, so each has its own progress
  name: "", // shown in greetings
  myChurches: null, // the ids of the churches they starred on Sermons, up to four; null before the first tap
  myChurch: "", // the one church they could star before that; still counted until myChurches is set
  pageWidth: "medium", // narrow | medium | wide: how wide the Bible text runs on bigger screens
  uiScale: 100, // 100 | 112 | 125: bigger labels and buttons
  contrast: false, // high contrast words
  buddySize: "", // "small" | "" (regular) | "big": how big Buddy is
  buttonColor: "", // "" (the look's own) | "header" | a color name from BUTTON_COLORS in js/screens/appearance.js
  wordTap: true, // tap a word in the Bible text for its meaning
  helperSpeak: false, // the study buddy reads his answers aloud
  buddyDid: {}, // how often this person asked Buddy to do each action (stays on this device and in their own backup)
  micExplained: false, // the "why the microphone?" note has been shown
  helperStyle: "", // "" | "simple" | "deep": how the Bible helper answers
  daily: {}, // which parts of Today show on Home: { verse, readings, question, prayer } (only the verse by default)
  buddyTogether: 0, // how much time they've spent with Buddy (chats, games, teaching him); he grows warmer
  buddyMemory: [], // what this person taught him, [{ key, text, at }]: private, on this device and in their own backup
  style: "classic", // the default look for new people; every look is listed in js/screens/looks.js
  lookPicked: false, // they chose a look themselves, so the Christmas week look leaves it alone
  lookPickedAt: "", // when they chose it, so the newest choice wins on every device
  merryChristmas: false, // the one-time Merry Christmas has been shown
  welcomedBack: false, // answered the one-time "Welcome back!", or new since then and never asked
  margin: true, // learning path margin open
  yearPace: true, // suggest a daily reading to finish a path in a year
  journal: {}, // { "JHN.3": { text, prayer, gratitude, answered, created, updated } }
  entries: {}, // journal entries: { id: { kind, text, ref, answered, created, updated, deleted } }
  diary: {}, // daily life journal by date: { "2026-11-22": { text, prayer, gratitude, created, updated } }
  journalLock: "", // SHA-256 of the passcode, or ""
  lockJournal: true, // the passcode locks the journal
  lockNotes: false, // the passcode locks their notes too (off until they turn it on)
  journalCode: "", // the passcode itself, so its owner can look it up (Show)
  trivia: { answered: 0, correct: 0, sessions: [], recent: [] },
  setup: { done: false, skipped: false }, // first-time setup
  graphics: "", // Pictures: "" (nobody chose: For kids, Crosses and Fish Basket move, the rest are still) | "lively" | "simple" (still) | "none". An old "full" also means nobody chose.
  startedPlain: false, // reading opens on Bible only because they're new, not because they picked it
  storyVoice: "female", // who reads the story books: "male" | "female"
  storyVolume: 3, // how loud the story books read, 0 to 4; each device has its own
  gentleStories: false, // kids' storybooks: show the gentler picture on pages with blood or death
  show: {}, // features someone has switched off, e.g. { trivia: false }
  owner: "", // the signed-in account this saved data belongs to
  ownerEmail: "", // that account's email, so its writing can be found if the account is ever made again
  archives: [], // saved studies: { id, pathId, started, ended, reads, answersKept }
};

const REVISIT_GAP_MS = 30 * 60 * 1000; // reopening within 30 minutes counts as the same visit

let state = load();
let closed = false; // true once this person's things were taken off the device

/* ---------- The Kids' Bible for a while ---------- */
// Someone with a grown-up look can switch to the Kids' Bible and back (js/screens/kids-visit.js). It's
// saved on this device only, apart from everything else, so their own look, place and way of reading
// aren't touched and no other device changes. { owner, at, has: { style, last, ... } }: "has" stands in
// for the same names in the saved data, and "at" is when it was last used.
const VISIT_KEY = `${KEY}:kids-visit`;
const VISIT_ENDS_AFTER = 60 * 60e3; // left alone this long, the app opens on their own Bible again
let visit = loadVisit();

function loadVisit() {
  try {
    const v = JSON.parse(localStorage.getItem(VISIT_KEY));
    if (v?.has && v.owner === state.owner && Date.now() - Date.parse(v.at) < VISIT_ENDS_AFTER) return v;
    localStorage.removeItem(VISIT_KEY);
  } catch {
    /* storage blocked */
  }
  return null;
}

function saveVisit() {
  visit.at = new Date().toISOString();
  try {
    localStorage.setItem(VISIT_KEY, JSON.stringify(visit));
  } catch {
    /* no room: it lasts until the app closes */
  }
}

// Fills in any settings added since the data was saved (nested objects too), then upgrades
// it. Data saved before versioning has no dataVersion, so it starts at 1.
function fromSaved(saved, keep = {}) {
  const merged = { ...structuredClone(defaults), ...saved, ...keep };
  for (const [k, v] of Object.entries(defaults)) {
    if (v && typeof v === "object" && !Array.isArray(v) && saved[k] && typeof saved[k] === "object")
      merged[k] = { ...v, ...saved[k] };
  }
  merged.dataVersion = saved.dataVersion || 1;
  return migrate(merged);
}

// Updates to the app never touch this saved data: it lives under one fixed key, and
// new settings are filled in from the defaults without overwriting anything saved.
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? fromSaved(JSON.parse(raw)) : structuredClone(defaults);
  } catch {
    try {
      const safe = localStorage.getItem(`${KEY}:safety`);
      if (safe) return fromSaved(JSON.parse(safe));
    } catch {
      /* fall through */
    }
    return structuredClone(defaults);
  }
}

// Ask the browser not to clear this app's storage when the device is low on space.
try {
  navigator.storage?.persist?.();
} catch {
  /* not supported */
}

let saveListener = null;

// Tells the account backup whenever something is saved.
export function onSave(fn) {
  saveListener = fn;
}

// Called when the device has no room left for what was just written.
let fullListener = null;

// Tells the screen when this device has no room left.
export function onStorageFull(fn) {
  fullListener = fn;
}

// Writes the main copy. If there's no room, the safety copy makes way for it.
function write(text) {
  try {
    localStorage.setItem(KEY, text);
    return true;
  } catch {
    try {
      localStorage.removeItem(`${KEY}:safety`);
      localStorage.setItem(KEY, text);
      return true;
    } catch {
      return false; // storage full or blocked
    }
  }
}

// Writes everything to this device, and lets the account backup know there's something new.
function save() {
  if (closed) return;
  state.savedAt = new Date().toISOString();
  try {
    saveListener?.();
  } catch {
    /* backup is best effort */
  }
  const text = JSON.stringify(state);
  if (!write(text)) {
    fullListener?.();
    return;
  }
  try {
    // A second copy, refreshed at most once a day, as a safety net.
    const day = new Date().toDateString();
    if (localStorage.getItem(`${KEY}:safety-day`) !== day) {
      localStorage.setItem(`${KEY}:safety-day`, day);
      localStorage.setItem(`${KEY}:safety`, text);
    }
  } catch {
    /* no room for a second copy */
  }
}

// The app open in two tabs or windows: each takes in what the other saved, so neither writes over
// it. The passages open in this tab stay as they are.
function takeInOtherTab() {
  try {
    const theirs = JSON.parse(localStorage.getItem(KEY));
    if (!theirs || theirs.owner !== state.owner || !(theirs.savedAt > state.savedAt)) return;
    state = fromSaved(theirs, { last: state.last, passTabs: state.passTabs });
  } catch {
    /* keep what this tab has */
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) takeInOtherTab();
  });
  // A tab that was asleep may have missed the news.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") takeInOtherTab();
  });
}

// Whose device it is after an account was deleted: nobody's, until the next person signs in.
const NOBODY = "nobody";

// Copies set aside under an account the same person had before (same email) go too, or joining again
// would bring them back. Only copies older than the deleted one: a newer one is a fresh start they
// made afterwards, and is theirs to keep.
function forgetOlderAccounts(gone) {
  if (!gone?.ownerEmail) return;
  for (const k of Object.keys(localStorage)) {
    if (!k.startsWith(`${KEY}:person:`)) continue;
    const copy = JSON.parse(localStorage.getItem(k));
    if (copy?.ownerEmail === gone.ownerEmail && !(copy.savedAt > gone.savedAt)) localStorage.removeItem(k);
  }
}

// Settings that belong to the device, not the person: kept when someone else signs in.
const DEVICE_KEYS = [
  "apiBibleKey",
  "esvKey",
  "nasbBibleId",
  "nasbLabel",
  "extraBibles",
  "versionsDefaulted",
  "familySyncedAt",
  "voiceName",
  "storyVolume",
  "theme",
];

// What stays as it is when saved data is brought in: the Bible keys, and whose device this is.
const keptOnRestore = () => ({
  apiBibleKey: state.apiBibleKey,
  esvKey: state.esvKey,
  owner: state.owner,
  ownerEmail: state.ownerEmail,
});

// Combined piece by piece in mergeFrom, or true only of this device.
const SYNCED_APART = [
  "storyVolume",
  "welcomedBack",
  "studyWelcomed",
  "outsideNote",
  "dataVersion",
  "savedAt",
  "last",
  "passTabs",
  "style",
  "lookPicked",
  "lookPickedAt",
  "owner",
  "ownerEmail",
  "read",
  "favorites",
  "songs",
  "visits",
  "pathRead",
  "pathStarted",
  "journal",
  "diary",
  "entries",
  "highlights",
  "removed",
  "archives",
  "trivia",
  "place",
];

// Notes when something was un-marked, so another device's older copy doesn't bring it back.
const markRemoved = (k) => {
  state.removed = { ...(state.removed || {}), [k]: new Date().toISOString() };
};

// It was marked again, so forget that it was ever un-marked.
const unremove = (k) => {
  if (state.removed?.[k]) {
    const r = { ...state.removed };
    delete r[k];
    state.removed = r;
  }
};

// A look someone picked always wins. Picks from before lookPicked was kept show as any look but the usual one.
const pickedLook = (d) => Boolean(d.lookPicked || (d.style && d.style !== defaults.style));

// Whether another copy's look should replace the one here: the look chosen last wins everywhere.
// Choices from before the time was kept have none, so any choice made since then beats them.
const lookIsNewer = (theirs, mine) =>
  pickedLook(theirs) && (!pickedLook(mine) || (theirs.lookPickedAt || "") > (mine.lookPickedAt || ""));

// Takes the look, and when it was chosen, from another copy.
function takeLook(from) {
  state.style = RETIRED_LOOKS[from.style] || from.style || defaults.style;
  state.lookPicked = true;
  state.lookPickedAt = from.lookPickedAt || "";
}

// Brand new: not through first-time setup yet, or greeted with the Christmas card at their first sign-in.
// Accounts from before Christmas week are neither, so they stay on the look they had.
const startsOnNativity = () =>
  NATIVITY_WEEK &&
  !pickedLook(state) &&
  Boolean(state.merryChristmas || !(state.setup?.shown || state.setup?.done || state.setup?.skipped));

// Every entry, with the ones in "written" moved to a saved study: each answer to an entry of its own that names
// the study it was saved with ("walk"). A marker stays behind, so no other device brings the old one back.
function movedWith(walk, written, at) {
  const entries = { ...(state.entries || {}) };
  for (const id of written) {
    const e = entries[id];
    if (!e || e.deleted) continue;
    if (e.text) entries[`${id}-${walk}`] = { ...e, walk };
    entries[id] = { deleted: true, updated: at, movedTo: `${id}-${walk}` };
  }
  return entries;
}

export const store = {
  // A brand-new person starts on Nativity during Christmas week, until they pick a look. The
  // saved look isn't touched, so there is nothing to undo.
  get: (k) => {
    if (visit && k in visit.has) return visit.has[k];
    return k === "style" && startsOnNativity() ? "nativity" : state[k];
  },
  set(k, v) {
    if (visit && k in visit.has) {
      if (k !== "style") visit.has[k] = v; // a look is chosen from their own Bible, never from here
      saveVisit();
      return;
    }
    state[k] = v;
    if (k === "style") {
      state.lookPicked = true;
      state.lookPickedAt = new Date().toISOString();
    }
    save();
  },
  // On the Kids' Bible for a while, from a grown-up look?
  kidsVisit: () => Boolean(visit),
  // It opens at the chapter they're on, with its pictures moving, whatever their own look does.
  startKidsVisit() {
    const { last, place, passTabs, version } = structuredClone(state);
    const has = { style: "animated", graphics: "", readMode: "study", startedPlain: false };
    visit = { owner: state.owner, has: { ...has, last, place, passTabs, version } };
    saveVisit();
  },
  // Still in use: called as the app is put away.
  touchKidsVisit() {
    if (visit) saveVisit();
  },
  endKidsVisit() {
    visit = null;
    try {
      localStorage.removeItem(VISIT_KEY);
    } catch {
      /* storage blocked */
    }
  },
  // Chapters read, and how many times each was opened
  isRead: (book, ch) => Boolean(state.read[`${book}.${ch}`]),
  setRead(book, ch, on) {
    const k = `${book}.${ch}`;
    if (on) {
      state.read[k] = new Date().toISOString();
      unremove(`read:${k}`);
    } else {
      delete state.read[k];
      markRemoved(`read:${k}`);
    }
    save();
  },
  readCount(book) {
    const prefix = `${book}.`;
    return Object.keys(state.read).filter((k) => k.startsWith(prefix)).length;
  },
  totalRead: () => Object.keys(state.read).length,
  recordVisit(book, ch) {
    if (visit) return; // a child's wandering stays out of their history
    const k = `${book}.${ch}`;
    const now = new Date();
    const v = state.visits[k] || { count: 0, last: null, dates: [] };
    if (v.last && now - new Date(v.last) < REVISIT_GAP_MS) {
      v.last = now.toISOString();
    } else {
      v.count += 1;
      v.last = now.toISOString();
      v.dates = [now.toISOString(), ...v.dates].slice(0, 50);
    }
    state.visits[k] = v;
    save();
  },
  visit: (book, ch) => state.visits[`${book}.${ch}`] || null,
  allVisits: () =>
    Object.entries(state.visits)
      .map(([k, v]) => ({ key: k, ...v }))
      .sort((a, b) => b.last.localeCompare(a.last)),
  isFavorite: (book, ch) => Boolean(state.favorites[`${book}.${ch}`]),
  toggleFavorite(book, ch) {
    const k = `${book}.${ch}`;
    if (state.favorites[k]) {
      delete state.favorites[k];
      markRemoved(`fav:${k}`);
    } else {
      state.favorites[k] = new Date().toISOString();
      unremove(`fav:${k}`);
    }
    save();
    return Boolean(state.favorites[k]);
  },
  allFavorites: () =>
    Object.entries(state.favorites)
      .map(([k, at]) => ({ key: k, at }))
      .sort((a, b) => b.at.localeCompare(a.at)),
  isSong: (id) => Boolean(state.songs[id]),
  toggleSong(id) {
    if (state.songs[id]) {
      delete state.songs[id];
      markRemoved(`song:${id}`);
    } else {
      state.songs[id] = new Date().toISOString();
      unremove(`song:${id}`);
    }
    save();
    return Boolean(state.songs[id]);
  },
  // The ids of their favorite songs, newest first.
  allSongs: () => Object.keys(state.songs).sort((a, b) => state.songs[b].localeCompare(state.songs[a])),
  isPathRead: (pathId, book, ch) => Boolean(state.pathRead[pathId]?.[`${book}.${ch}`]),
  setPathRead(pathId, book, ch, on) {
    const k = `${book}.${ch}`;
    const m = { ...(state.pathRead[pathId] || {}) };
    if (on) {
      m[k] = new Date().toISOString();
      unremove(`path:${pathId}:${k}`);
    } else {
      delete m[k];
      markRemoved(`path:${pathId}:${k}`);
    }
    state.pathRead = { ...state.pathRead, [pathId]: m };
    save();
  },
  pathReadCount: (pathId) => Object.keys(state.pathRead[pathId] || {}).length,
  startPath(pathId) {
    state.activePath = pathId;
    if (!state.pathStarted[pathId])
      state.pathStarted = { ...state.pathStarted, [pathId]: new Date().toISOString() };
    save();
  },
  // Verse highlights and bookmarks. A cleared mark stays as a dated marker so it syncs.
  verseMark: (book, ch, v) => {
    const m = state.highlights?.[`${book}.${ch}.${v}`];
    return m && (m.color || m.bookmark) ? m : null;
  },
  chapterMarks(book, ch) {
    const pre = `${book}.${ch}.`,
      out = {};
    for (const [k, m] of Object.entries(state.highlights || {}))
      if (k.startsWith(pre) && (m.color || m.bookmark)) out[Number(k.slice(pre.length))] = m;
    return out;
  },
  setVerseMark(book, ch, v, fields) {
    const k = `${book}.${ch}.${v}`;
    state.highlights = {
      ...(state.highlights || {}),
      [k]: {
        color: "",
        bookmark: false,
        ...(state.highlights?.[k] || {}),
        ...fields,
        updated: new Date().toISOString(),
      },
    };
    save();
  },
  allVerseMarks: () =>
    Object.entries(state.highlights || {})
      .filter(([, m]) => m.color || m.bookmark)
      .map(([k, m]) => ({ key: k, ...m }))
      .sort((a, b) => b.updated.localeCompare(a.updated)),
  journalFor: (book, ch) => state.journal[`${book}.${ch}`]?.text || "",
  // Each chapter's journal has three boxes: thoughts (text), prayers and gratitude.
  journalEntry: (book, ch) => {
    const e = state.journal[`${book}.${ch}`];
    return e && !e.deleted ? e : null;
  },
  setJournalField(book, ch, field, value) {
    const k = `${book}.${ch}`;
    const now = new Date().toISOString();
    const e = {
      text: "",
      prayer: "",
      gratitude: "",
      created: now,
      ...(state.journal[k] || {}),
      [field]: value,
      deleted: false,
      updated: now,
    };
    const j = { ...state.journal };
    if ((e.text || "").trim() || (e.prayer || "").trim() || (e.gratitude || "").trim()) j[k] = e;
    else if (j[k]) j[k] = { deleted: true, updated: now }; // a marker, so another device doesn't bring it back
    state.journal = j;
    save();
  },
  diaryEntry: (day) => {
    const e = state.diary?.[day];
    return e && !e.deleted ? e : null;
  },
  // Journal entries, one per "Add entry": My day, Prayer, Gratitude or Bible thoughts.
  // A deleted entry is kept as a marker so another device's copy doesn't bring it back.
  entry: (id) => {
    const e = state.entries?.[id];
    return e && !e.deleted ? { id, ...e } : null;
  },
  saveEntry(id, fields) {
    const now = new Date().toISOString();
    const was = state.entries?.[id] || {};
    state.entries = {
      ...(state.entries || {}),
      [id]: { kind: "day", text: "", created: now, ...was, ...fields, deleted: false, updated: now },
    };
    save();
  },
  deleteEntry(id) {
    state.entries = { ...(state.entries || {}), [id]: { deleted: true, updated: new Date().toISOString() } };
    save();
  },
  // Deletes one thing they wrote, wherever it's kept ("entries", "diary" or "journal"), and
  // answers with a way to put it back exactly as it was.
  removeWritten(where, key) {
    const was = state[where]?.[key];
    if (!was || was.deleted) return () => {};
    const put = (v) => {
      state[where] = { ...(state[where] || {}), [key]: { ...v, updated: new Date().toISOString() } };
      save();
    };
    put({ deleted: true });
    return () => put(was);
  },
  allEntries: () =>
    Object.entries(state.entries || {})
      .filter(
        ([, v]) =>
          !v.deleted &&
          ((v.text || "").trim() ||
            (v.title || "").trim() ||
            (v.prayer || "").trim() ||
            (v.gratitude || "").trim() ||
            v.quotes?.length ||
            v.pics?.length),
      )
      .map(([id, v]) => ({ id, ...v }))
      .sort((a, b) => b.created.localeCompare(a.created)),
  allDiary: () =>
    Object.entries(state.diary || {})
      .filter(([, v]) => !v.deleted)
      .map(([day, v]) => ({ day, ...v }))
      .sort((a, b) => b.day.localeCompare(a.day)),
  allJournal: () =>
    Object.entries(state.journal)
      .filter(([, v]) => !v.deleted)
      .map(([k, v]) => ({ key: k, ...v }))
      .sort((a, b) => b.updated.localeCompare(a.updated)),
  // Which questions were asked is always kept, so rounds stay fresh. The score history (the
  // "Bible knowledge" record) is kept only when they've chosen to keep it.
  askedQuestion(id) {
    const t = state.trivia;
    state.trivia = {
      ...t,
      recent: [id, ...t.recent.filter((x) => x !== id)].slice(0, 150),
      seen: { ...(t.seen || {}), [id]: (t.seen?.[id] || 0) + 1 },
    };
    save();
  },
  recordTrivia(results, label, keepRecord = true) {
    const t = state.trivia;
    const correct = results.filter((r) => r.right).length;
    state.trivia = {
      ...t,
      answered: keepRecord ? t.answered + results.length : t.answered,
      correct: keepRecord ? t.correct + correct : t.correct,
      sessions: keepRecord
        ? [
            { at: new Date().toISOString(), score: correct, total: results.length, label },
            ...t.sessions,
          ].slice(0, 200)
        : t.sessions,
      recent: t.recent,
      seen: t.seen || {},
    };
    save();
  },
  clearKnowledge() {
    state.trivia = {
      ...state.trivia,
      answered: 0,
      correct: 0,
      sessions: [],
      cleared: new Date().toISOString(),
    };
    save();
  },
  // Saves this time through a study and starts it fresh. "written" lists the devotional entries that belong
  // to it (js/screens/study-devotionals.js works that out): each answer moves to an entry of its own that
  // names the saved study, so the new round starts blank and nothing written is ever lost.
  archivePath(pathId, written = []) {
    const reads = state.pathRead[pathId] || {};
    const entry = {
      id: `${pathId}-${Date.now()}`,
      pathId,
      started: state.pathStarted[pathId] || new Date().toISOString(),
      ended: new Date().toISOString(),
      reads,
      answersKept: true, // studies saved before Dec 30, 2026 don't have this
    };
    state.entries = movedWith(entry.id, written, entry.ended);
    state.archives = [entry, ...state.archives];
    state.pathRead = { ...state.pathRead, [pathId]: {} };
    // Un-marked everywhere, or the next backup would bring this walk back.
    const removed = Object.keys(reads).map((k) => [`path:${pathId}:${k}`, entry.ended]);
    state.removed = { ...(state.removed || {}), ...Object.fromEntries(removed) };
    state.pathStarted = { ...state.pathStarted, [pathId]: new Date().toISOString() };
    save();
    return entry;
  },
  // The same for a short Bible study, which has no chapters to check off: its answers are all there is to save.
  archiveAnswers(id, written) {
    const at = new Date();
    state.entries = movedWith(`${id}-${at.getTime()}`, written, at.toISOString());
    save();
  },
  setMode(name, on) {
    state.modes = { ...state.modes, [name]: on };
    save();
  },
  exportJSON: () => JSON.stringify({ ...state, apiBibleKey: "", esvKey: "", ownerEmail: "" }, null, 2),
  // Account backup: everything except Bible keys.
  snapshot: () => ({ ...structuredClone(state), apiBibleKey: "", esvKey: "" }),
  // No reading, notes or journal yet (in this device's data, or in a backup's).
  isEmpty: (d = state) =>
    !Object.keys(d.read || {}).length &&
    !Object.keys(d.journal || {}).length &&
    !Object.keys(d.diary || {}).length &&
    !Object.keys(d.entries || {}).length &&
    !Object.keys(d.visits || {}).length &&
    !Object.keys(d.favorites || {}).length &&
    !Object.keys(d.songs || {}).length &&
    !Object.values(d.pathRead || {}).some((m) => Object.keys(m || {}).length),
  restore(data) {
    const here = state;
    state = fromSaved(data, keptOnRestore());
    if (lookIsNewer(here, state)) takeLook(here); // chosen here since that copy was made
    save();
  },
  // Brings in progress from another device without losing anything here: read marks, favorites,
  // visits, path progress and archives are combined; for a journal entry the newer one is kept.
  // With settings: true (a new device whose backup came late), choices still at their
  // starting value here are taken from the backup too.
  mergeFrom(data, { settings = false } = {}) {
    if (!data) return false;
    let took = false;
    if (settings) {
      const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      for (const [k, start] of Object.entries(defaults)) {
        if (DEVICE_KEYS.includes(k) || SYNCED_APART.includes(k) || data[k] === undefined) continue;
        if (!same(state[k], start) || same(data[k], start)) continue;
        state[k] = structuredClone(data[k]);
        took = true;
      }
    }
    const before = JSON.stringify([
      state.read,
      state.favorites,
      state.songs,
      state.visits,
      state.pathRead,
      state.pathStarted,
      state.journal,
      state.diary,
      state.entries,
      state.highlights,
      state.removed,
      state.archives.length,
      state.trivia,
      state.activePath,
      state.place,
    ]);
    const newer = (a, b) => (!a ? b : !b ? a : (b.updated || "") > (a.updated || "") ? b : a);
    const byNewer = (mine = {}, theirs = {}) => {
      const out = { ...mine };
      for (const [k, v] of Object.entries(theirs)) out[k] = newer(out[k], v);
      return out;
    };
    state.read = { ...(data.read || {}), ...state.read };
    state.favorites = { ...(data.favorites || {}), ...state.favorites };
    state.songs = { ...(data.songs || {}), ...state.songs };
    const visits = { ...state.visits };
    for (const [k, v] of Object.entries(data.visits || {}))
      if (!visits[k] || (v.count || 0) > (visits[k].count || 0)) visits[k] = v;
    state.visits = visits;
    const pr = { ...state.pathRead };
    for (const [p, m] of Object.entries(data.pathRead || {})) pr[p] = { ...(m || {}), ...(pr[p] || {}) };
    state.pathRead = pr;
    state.pathStarted = { ...(data.pathStarted || {}), ...state.pathStarted };
    state.journal = byNewer(state.journal, data.journal);
    state.diary = byNewer(state.diary, data.diary);
    const mine = state.entries || {},
      theirs = data.entries || {};
    state.entries = byNewer(mine, theirs);
    // An answer changed on one device while another saved its study: the saved study gets the later words.
    // Only words from before that device knew it was saved (no movedTo): an answer from the new round isn't one.
    for (const [id, e] of Object.entries(state.entries)) {
      const kept = state.entries[e.movedTo];
      if (!kept?.walk || kept.deleted) continue;
      const late = [mine[id], theirs[id]].find(
        (x) => (x?.text || x?.pics?.length) && !x.deleted && !x.movedTo && x.updated > kept.updated,
      );
      if (late)
        state.entries[e.movedTo] = {
          ...kept,
          text: late.text,
          ...(late.pics || kept.pics ? { pics: late.pics || [] } : {}),
          updated: late.updated,
        };
    }
    const ids = new Set(state.archives.map((a) => a.id));
    state.archives = [...state.archives, ...(data.archives || []).filter((a) => !ids.has(a.id))];
    // The fuller knowledge record wins, unless it's from before one of them was cleared.
    const cleared = (t) => t?.cleared || "";
    if (
      cleared(data.trivia) > cleared(state.trivia) ||
      (cleared(data.trivia) === cleared(state.trivia) &&
        (data.trivia?.answered || 0) > (state.trivia?.answered || 0))
    )
      state.trivia = data.trivia;
    if (data.merryChristmas) state.merryChristmas = true;
    if (data.welcomedBack) state.welcomedBack = true;
    if (data.outsideNote) state.outsideNote = true;
    const welcomed = { ...state.studyWelcomed };
    for (const [id, at] of Object.entries(data.studyWelcomed || {}))
      if (at > (welcomed[id] || "")) welcomed[id] = at;
    state.studyWelcomed = welcomed;
    // Chose a look on another device since choosing one here? Use it here too.
    const newLook = lookIsNewer(data, state);
    if (newLook) takeLook(data);
    if (!state.activePath && data.activePath) state.activePath = data.activePath;
    state.highlights = byNewer(state.highlights, data.highlights);
    if (data.place && (data.place.at || "") > (state.place?.at || "")) state.place = data.place;
    // Un-marked on one device: stays un-marked everywhere, unless it was marked again later.
    const removed = { ...(data.removed || {}) };
    for (const [k, at] of Object.entries(state.removed || {}))
      if (!removed[k] || at > removed[k]) removed[k] = at;
    state.removed = removed;
    const drop = (obj, prefix) => {
      for (const k of Object.keys(obj)) {
        const at = removed[`${prefix}${k}`];
        if (at && at >= obj[k]) delete obj[k];
      }
    };
    drop(state.read, "read:");
    drop(state.favorites, "fav:");
    drop(state.songs, "song:");
    for (const [pid, m] of Object.entries(state.pathRead)) {
      const c = { ...m };
      drop(c, `path:${pid}:`);
      state.pathRead[pid] = c;
    }
    const changed =
      before !==
      JSON.stringify([
        state.read,
        state.favorites,
        state.songs,
        state.visits,
        state.pathRead,
        state.pathStarted,
        state.journal,
        state.diary,
        state.entries,
        state.highlights,
        state.removed,
        state.archives.length,
        state.trivia,
        state.activePath,
        state.place,
      ]);
    if (changed || newLook || took) save();
    return changed || newLook || took;
  },
  // Takes the Bible keys off this device completely: from here, the safety copy, and anyone's
  // place kept on a shared tablet.
  forgetKeys() {
    state.apiBibleKey = "";
    state.esvKey = "";
    save();
    try {
      for (const k of Object.keys(localStorage)) {
        if (k !== `${KEY}:safety` && !k.startsWith(`${KEY}:person:`)) continue;
        const kept = JSON.parse(localStorage.getItem(k));
        if (kept?.apiBibleKey || kept?.esvKey)
          localStorage.setItem(k, JSON.stringify({ ...kept, apiBibleKey: "", esvKey: "" }));
      }
    } catch {
      /* storage blocked */
    }
  },
  // A shared tablet: each person's reading, notes and journal are kept apart. When someone
  // different signs in, the last person's data is set aside on this device (it is also in
  // their account backup) and the new person's own comes back. Returns true if it switched.
  switchPerson(userId) {
    if (!userId || state.owner === userId) return false;
    this.endKidsVisit();
    if (!state.owner) {
      state.owner = userId;
      save();
      return false;
    } // saved before accounts were tracked
    const device = Object.fromEntries(DEVICE_KEYS.map((k) => [k, state[k]]));
    try {
      if (state.owner !== NOBODY) localStorage.setItem(`${KEY}:person:${state.owner}`, JSON.stringify(state));
    } catch {
      /* full: their account backup still has it */
    }
    let theirs = null;
    try {
      theirs = JSON.parse(localStorage.getItem(`${KEY}:person:${userId}`));
      localStorage.removeItem(`${KEY}:person:${userId}`);
    } catch {
      /* none */
    }
    state = fromSaved(theirs || { dataVersion: DATA_VERSION }, { ...device, owner: userId });
    save();
    return true;
  },
  // Everyone whose things are on this device: the last person here, and any set aside on a shared
  // tablet.
  people() {
    const aside = `${KEY}:person:`;
    try {
      const ids = Object.keys(localStorage)
        .filter((k) => k.startsWith(aside))
        .map((k) => k.slice(aside.length));
      return [...new Set([state.owner, ...ids])].filter((id) => id && id !== NOBODY);
    } catch {
      return [];
    }
  },
  // Someone's account was deleted: takes their reading, notes and journal off this device, safety
  // copy included. Anyone else who shares the device keeps theirs. "closing" is for when their
  // screens are still open: nothing more is saved until the app opens again, so a note on the
  // screen can't be written back.
  forgetPerson(id, { closing = false } = {}) {
    const mine = `${KEY}:person:${id}`;
    try {
      const gone = state.owner === id ? state : JSON.parse(localStorage.getItem(mine));
      localStorage.removeItem(mine);
      forgetOlderAccounts(gone);
      if (state.owner !== id) return;
      const device = Object.fromEntries(DEVICE_KEYS.map((k) => [k, state[k]]));
      const { style, lookPicked, lookPickedAt } = state; // only the sign-in page wears it from here
      state = fromSaved(
        { dataVersion: DATA_VERSION },
        { ...device, style, lookPicked, lookPickedAt, owner: NOBODY },
      );
      closed = closing;
      localStorage.removeItem(`${KEY}:safety`);
      localStorage.removeItem(`${KEY}:safety-day`);
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage blocked */
    }
  },
  // The look for the sign-in page: the last one somebody chose on this device. A new person who only
  // had the starting look, or an account that was deleted, doesn't take it away.
  signInLook() {
    if (pickedLook(state)) return state.style;
    try {
      const last = Object.keys(localStorage)
        .filter((k) => k.startsWith(`${KEY}:person:`))
        .map((k) => JSON.parse(localStorage.getItem(k)))
        .filter((d) => d && pickedLook(d))
        .sort((a, b) => (b.savedAt || "").localeCompare(a.savedAt || ""))[0];
      if (last) return RETIRED_LOOKS[last.style] || last.style;
    } catch {
      /* storage blocked */
    }
    return store.get("style");
  },
  // Remembers the email of whoever is signed in here.
  setOwnerEmail(email) {
    const plain = String(email || "")
      .trim()
      .toLowerCase();
    if (!plain || state.ownerEmail === plain) return;
    state.ownerEmail = plain;
    save();
  },
  // An account that was removed and made again is a new account to Supabase, even with the same
  // email, so what was written under the old one is set aside on this device by switchPerson().
  // Brings that writing back. Returns true if there was any.
  bringFromOldAccount() {
    let found = false;
    try {
      for (const k of Object.keys(localStorage)) {
        if (!k.startsWith(`${KEY}:person:`)) continue;
        const old = JSON.parse(localStorage.getItem(k));
        if (!state.ownerEmail || old?.ownerEmail !== state.ownerEmail) continue;
        found = true;
        this.mergeFrom(old, { settings: true });
      }
    } catch {
      /* storage blocked */
    }
    return found;
  },
  // Loads a backup file someone chose. Refuses anything that isn't one.
  importJSON(text) {
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not a backup");
    state = fromSaved(data, keptOnRestore());
    save();
  },
};

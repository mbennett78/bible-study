// Fetches chapter text from API.Bible (NASB) or the ESV API.
// The organizer types the keys in Settings; they stay on that device and in the family's Supabase.
// Family members have no key: theirs says FAMILY, and the text comes through the family's Supabase,
// which adds the key there.
import { store } from "./store.js";
import { BOOK_BY_ID } from "./books.js";
import { BEREAN } from "./voices.js";

// API.Bible moved hosts in 2025; try the current one first, then the older one.
const API_BIBLE_HOSTS = ["https://rest.api.bible/v1", "https://api.scripture.api.bible/v1"];

// Saved chapters: the ones opened recently, plus the next couple ahead (see saveAhead), so
// reading carries on with no signal. API.Bible allows caching as long as copies are
// refreshed within 30 days: a copy is refreshed after 14 days when online, and one older
// than 30 days is thrown away. The ESV has tighter limits (withinEsvLimits).
// Kept to about a megabyte so it never crowds out the journal.
const CACHE_KEY = "bible-study:recent";
const CACHE_MAX = 40;
const CACHE_FRESH_MS = 14 * 24 * 60 * 60 * 1000;
const CACHE_LIMIT_MS = 30 * 24 * 60 * 60 * 1000;

// The chapters saved on this device that are still allowed to be kept.
const cacheAll = () => {
  try {
    return (JSON.parse(localStorage.getItem(CACHE_KEY)) || []).filter(
      (c) => c.at && Date.now() - c.at < CACHE_LIMIT_MS,
    );
  } catch {
    return [];
  }
};

// The saved copy of one chapter, or null.
function cacheGet(id) {
  return cacheAll().find((c) => c.id === id) || null;
}

// Saves a chapter for offline reading, staying within the publishers' limits.
function cachePut(entry) {
  try {
    const list = cacheAll().filter((c) => c.id !== entry.id);
    list.unshift(entry);
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify(withinNasbLimits(withinEsvLimits(list)).slice(0, CACHE_MAX)),
    );
  } catch {
    /* ignore */
  }
}

// Crossway allows an app to keep no more than 500 verses, or half of any one book, of the ESV.
// So at most 3 ESV chapters are kept, and never more than half of a book's chapters
// (one-chapter books are allowed whole). The newest are kept.
const ESV_KEEP = 3;

// Keeps only as much of the ESV as its publisher allows an app to store.
function withinEsvLimits(list) {
  let kept = 0;
  const perBook = {};
  return list.filter((c) => {
    if (!String(c.id).startsWith("ESV:")) return true;
    const book = String(c.id).slice(4).split(".")[0];
    const total = BOOK_BY_ID[book]?.chapters || 1;
    const allowed = total === 1 ? 1 : Math.floor(total / 2);
    if (kept >= ESV_KEEP || (perBook[book] || 0) >= allowed) return false;
    kept += 1;
    perBook[book] = (perBook[book] || 0) + 1;
    return true;
  });
}

// The Lockman Foundation allows no more than 1,000 NASB verses to be stored, so saved NASB
// chapters stop at 900 verses (the newest are kept).
const NASB_KEEP_VERSES = 900;

// Keeps only as much of the NASB as its publisher allows an app to store.
function withinNasbLimits(list) {
  let verses = 0;
  return list.filter((c) => {
    if (!String(c.id).startsWith("NASB-")) return true;
    const n = (String(c.html || "").match(/data-number=/g) || []).length || 30;
    if (verses + n > NASB_KEEP_VERSES) return false;
    verses += n;
    return true;
  });
}

// API.Bible's fair-use reporting (FUMS): each time a chapter from API.Bible is shown, its
// anonymous token is sent back, so the publishers can count readers. No personal details:
// a random device id and a random id for this visit.
const randomId = () =>
  (crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`
  ).replace(/-/g, "");

let fumsVisit = "";

// Tells API.Bible that a chapter was read, as its terms ask. It counts reads, not people's names.
export function reportFums(token) {
  if (!token || !navigator.onLine) return;
  let device = "";
  try {
    device = localStorage.getItem("bible-study:fums") || "";
    if (!device) {
      device = randomId();
      localStorage.setItem("bible-study:fums", device);
    }
  } catch {
    device = "anon";
  }
  fumsVisit ||= randomId();
  const img = new Image();
  img.referrerPolicy = "no-referrer";
  img.src = `https://fums.api.bible/f3?t=${encodeURIComponent(token)}&dId=${device}&sId=${fumsVisit}`;
}

class TextError extends Error {
  constructor(message, kind) {
    super(message);
    this.kind = kind;
  }
}

// Stands in for a key on a family member's device: "ask through the family's Supabase".
export const FAMILY = "family";
let familyFetch = null; // (source, path) => { status, data }; set by the app when sign-in is on

// app.js hands over the function that fetches a chapter through the family's Supabase.
export function setFamilyFetch(fn) {
  familyFetch = fn;
}

// The same shape as fetch's answer, so both ways are read alike. Throws when it can't connect.
async function viaFamily(source, path) {
  const r = familyFetch ? await familyFetch(source, path) : { status: 0 };
  if (!r?.status) throw new Error("offline");
  return { status: r.status, ok: r.status >= 200 && r.status < 300, json: async () => r.data };
}

// Asks API.Bible for something, trying each address in turn until one answers.
async function apiBible(path) {
  const key = store.get("apiBibleKey");
  if (!key) throw new TextError("Add your API.Bible key in Settings to read the NASB.", "nokey");
  let lastErr;
  for (const host of key === FAMILY ? [""] : API_BIBLE_HOSTS) {
    try {
      const res =
        key === FAMILY
          ? await viaFamily("bible", path)
          : await fetch(host + path, { headers: { "api-key": key } });
      if (res.status === 401 || res.status === 403) {
        throw new TextError(
          "API.Bible didn't accept the key, or this version isn't enabled on your plan.",
          "auth",
        );
      }
      // The plan's monthly reads are used up: say so plainly (saved chapters still open).
      if (res.status === 429)
        throw new TextError(
          "This month's Bible reads are used up on the family's API.Bible plan. Chapters already saved on this device still open, and everything opens again when the plan resets.",
          "limit",
        );
      if (!res.ok) throw new TextError(`API.Bible returned ${res.status}.`, "http");
      return await res.json();
    } catch (e) {
      lastErr = e;
      if (e instanceof TextError && (e.kind === "auth" || e.kind === "limit")) throw e;
    }
  }
  throw lastErr instanceof TextError
    ? lastErr
    : new TextError("Couldn't reach API.Bible. Check your connection.", "network");
}

// Does this version actually open on the key's plan? true, false, or null when offline.
// One short verse (John 3:16) is the test, so it costs a single read.
export async function versionLoads(bibleId) {
  try {
    const j = await apiBible(
      `/bibles/${bibleId}/verses/JHN.3.16?content-type=text&include-notes=false&include-titles=false`,
    );
    return Boolean(j?.data?.content);
  } catch (e) {
    return e instanceof TextError && (e.kind === "auth" || e.kind === "http") ? false : null;
  }
}

// Lists English Bibles on the key's plan so the person can pick an NASB edition.
export async function listEnglishBibles() {
  const json = await apiBible("/bibles?language=eng");
  return json.data
    .map((b) => ({
      id: b.id,
      abbr: String(b.abbreviationLocal || b.abbreviation || "").replace(/^eng(?=[A-Z])/, ""),
      name: b.nameLocal || b.name,
    }))
    .sort((a, b) => a.abbr.localeCompare(b.abbr));
}

// A clear name for a version: "NASB 2020" and "NASB 1995" instead of look-alike "NASB"s.
export function versionName(b) {
  const both = `${b.abbr} ${b.name}`;
  if (/NASB|New American Standard/i.test(both)) {
    const year = (both.match(/\b(1977|1995|2020)\b/) || both.match(/(1977|1995|2020)/) || [])[1];
    return year ? `NASB ${year}` : "NASB";
  }
  return b.abbr;
}

// Is this Bible an edition of the NASB?
const isNasb = (b) => /NASB/i.test(b.abbr) || /New American Standard/i.test(b.name);

// The NASB to start with: the 2020 edition when the plan has it, otherwise any NASB.
export function pickNasb(bibles) {
  const all = bibles.filter(isNasb);
  return (
    all.find((b) => /2020/.test(`${b.abbr} ${b.name}`)) ||
    all.find((b) => !/1977|1995/.test(`${b.abbr} ${b.name}`)) ||
    all[0] ||
    null
  );
}

// Which NASB edition to read: the saved one, or the best match in the family's plan.
async function nasbBibleId() {
  let bibleId = store.get("nasbBibleId");
  if (!bibleId) {
    const bibles = await listEnglishBibles();
    const nasb = pickNasb(bibles);
    if (!nasb)
      throw new TextError(
        "No NASB edition is enabled on your API.Bible plan. Pick a version in Settings.",
        "noversion",
      );
    bibleId = nasb.id;
    store.set("nasbBibleId", nasb.id);
    store.set("nasbLabel", versionName(nasb));
  }
  return bibleId;
}

// Counts how many verses in the whole Bible contain a word or phrase, using the
// person's own NASB on API.Bible. Each search uses one request from their allowance.
export async function searchBible(query, limit = 20) {
  const bibleId = await nasbBibleId();
  const json = await apiBible(
    `/bibles/${bibleId}/search?query=${encodeURIComponent(query)}&limit=${limit}&sort=canonical`,
  );
  const d = json.data || {};
  return {
    total: d.total ?? (d.verses || []).length,
    verses: (d.verses || []).map((v) => ({
      id: v.id,
      ref: v.reference,
      text: (v.text || "").replace(/\s+/g, " ").trim(),
      chapter: (v.chapterId || "").split("."),
    })),
  };
}

const CHAPTER_QUERY =
  "content-type=html&include-notes=false&include-titles=true&include-chapter-numbers=false&include-verse-numbers=true&include-verse-spans=false";

// One chapter of the NASB.
async function nasbChapter(book, ch) {
  const json = await apiBible(`/bibles/${await nasbBibleId()}/chapters/${book}.${ch}?${CHAPTER_QUERY}`);
  return {
    html: json.data.content,
    fums: json.meta?.fumsToken || json.meta?.fumsId || "",
    copyright:
      json.data.copyright || "Scripture taken from the NASB®, © The Lockman Foundation. Used by permission.",
    label: store.get("nasbLabel") || "NASB",
  };
}

// Another version on the same API.Bible plan, such as the NIV, if the plan includes it.
async function otherChapter(bibleId, book, ch) {
  const json = await apiBible(`/bibles/${bibleId}/chapters/${book}.${ch}?${CHAPTER_QUERY}`);
  const label = ((store.get("extraBibles") || []).find((b) => b.id === bibleId) || {}).label || "";
  return {
    html: json.data.content,
    fums: json.meta?.fumsToken || json.meta?.fumsId || "",
    copyright: json.data.copyright || "",
    label,
  };
}

// The words of one Berean Standard Bible chapter, verse by verse: { "1": "In the beginning..." }. It's
// in the public domain, so the app has its own copy. Null when it can't load.
export async function bereanWords(book, ch) {
  try {
    const res = await fetch(`data/bsb/${book}.json`);
    return (res.ok && (await res.json())[ch]) || null;
  } catch {
    return null;
  }
}

// That chapter, laid out like the ones from the other Bibles.
async function bereanChapter(book, ch) {
  const verses = await bereanWords(book, ch);
  if (!verses) throw new TextError("Couldn't load this chapter. Check your connection.", "network");
  return {
    html: Object.entries(verses)
      .map(([n, words]) => `<p><span class="v" data-number="${n}">${n}</span>${words}</p>`)
      .join(""),
    copyright: "The Berean Standard Bible is in the public domain (berean.bible).",
    label: "Berean",
  };
}

// How the ESV API is asked for a chapter. A one-chapter book is asked for with its full verse
// range ("Jude 1:1-25"), because "Jude 1" could be read as verse 1 instead of chapter 1.
const ESV_NAMES = { SNG: "Song of Solomon" };
const ESV_ONE_CHAPTER = { OBA: 21, PHM: 25, "2JN": 13, "3JN": 15, JUD: 25 }; // verses in the ESV

// How the ESV website wants a chapter written. One-chapter books need their verses spelled out.
export function esvQuery(book, ch) {
  const name = ESV_NAMES[book] || BOOK_BY_ID[book].name;
  return ESV_ONE_CHAPTER[book] ? `${name} 1:1-${ESV_ONE_CHAPTER[book]}` : `${name} ${ch}`;
}

// One chapter of the ESV.
async function esvChapter(book, ch) {
  const key = store.get("esvKey");
  if (!key) throw new TextError("Add your ESV key in Settings to read the ESV.", "nokey");
  const q = new URLSearchParams({
    q: esvQuery(book, ch),
    "include-footnotes": "false",
    "include-audio-link": "false",
    "include-passage-references": "false",
    "include-short-copyright": "false",
    "include-copyright": "false",
  });
  let res;
  try {
    res =
      key === FAMILY
        ? await viaFamily("esv", String(q))
        : await fetch(`https://api.esv.org/v3/passage/html/?${q}`, {
            headers: { Authorization: `Token ${key}` },
          });
  } catch {
    throw new TextError("Couldn't reach the ESV API. Check your connection.", "network");
  }
  if (res.status === 401 || res.status === 403)
    throw new TextError("The ESV API didn't accept the key.", "auth");
  if (!res.ok) throw new TextError(`The ESV API returned ${res.status}.`, "http");
  const json = await res.json();
  return {
    html: (json.passages || []).join(""),
    copyright:
      "Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.",
    label: "ESV",
  };
}

// Gets a chapter to read, in any version. Step by step:
//   1. A fresh saved copy on this device is used right away.
//   2. Otherwise fetch it, and save it for next time.
//   3. With no connection, or when the month's reads are used up, an older saved copy will do.
export async function getChapter(version, book, ch) {
  // The NASB's saved copy is tied to the edition (1995 or 2020), so changing editions never
  // shows the other one's words.
  const id = `${version === "NASB" ? `NASB-${store.get("nasbBibleId") || "auto"}` : version}:${book}.${ch}`;
  const fresh = cacheGet(id);
  if (fresh && fresh.at && Date.now() - fresh.at < CACHE_FRESH_MS) return fresh;
  try {
    const result =
      version === "ESV"
        ? await esvChapter(book, ch)
        : version === BEREAN
          ? await bereanChapter(book, ch)
          : version.startsWith("B:")
            ? await otherChapter(version.slice(2), book, ch)
            : await nasbChapter(book, ch);
    cachePut({ id, at: Date.now(), ...result });
    return result;
  } catch (e) {
    const cached = cacheGet(id);
    if (cached && (e.kind === "network" || e.kind === "limit")) return { ...cached, offline: true };
    throw e;
  }
}

// Quietly saves chapters ahead of the reader (not the ESV, whose limits are tight), so the
// next ones open instantly and still open with no signal.
export async function saveAhead(version, list) {
  if (version === "ESV" || !navigator.onLine) return;
  for (const { book, chapter } of list) {
    const id = `${version === "NASB" ? `NASB-${store.get("nasbBibleId") || "auto"}` : version}:${book}.${chapter}`;
    const have = cacheGet(id);
    if (have && Date.now() - have.at < CACHE_FRESH_MS) continue;
    try {
      await getChapter(version, book, chapter);
    } catch {
      return;
    }
  }
}

// The same chapter on BibleGateway.com, for the "open elsewhere" link.
export function bibleGatewayUrl(version, book, ch) {
  const extra =
    version.startsWith("B:") && (store.get("extraBibles") || []).find((b) => `B:${b.id}` === version);
  // Bible Gateway calls the 2020 edition plain "NASB".
  const v =
    version === "ESV" || version === BEREAN
      ? version
      : extra
        ? extra.label.replace(/[^A-Za-z0-9]/g, "").replace(/^NASB2020$/, "NASB")
        : /95/.test(store.get("nasbLabel"))
          ? "NASB1995"
          : "NASB";
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(`${BOOK_BY_ID[book].name} ${ch}`)}&version=${v}`;
}

// The ESV's recorded narration for a chapter (Crossway's ESV API audio). The API answers with
// a redirect to an MP3; the key travels in a header, so the file is fetched here and played
// from memory. Resolves to null when there's no key or the recording can't be reached.
export async function esvAudioUrl(book, ch) {
  const key = store.get("esvKey");
  if (!key || key === FAMILY) return null; // family members hear the device's own voice
  const q = new URLSearchParams({ q: esvQuery(book, ch) });
  const res = await fetch(`https://api.esv.org/v3/passage/audio/?${q}`, {
    headers: { Authorization: `Token ${key}` },
  });
  if (!res.ok) return null;
  const type = res.headers.get("content-type") || "";
  if (!/audio|mpeg|octet-stream/.test(type)) return null;
  return URL.createObjectURL(await res.blob());
}

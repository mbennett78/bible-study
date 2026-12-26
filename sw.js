// Caches the app itself so it opens offline. Scripture text is not cached here.
const VERSION = "bible-study-shell-v472";
const SHELL = ["./", "index.html", "styles.css", "js/app.js", "js/core/books.js", "js/core/store.js", "js/core/text.js", "js/core/paths.js", "js/core/speech.js", "js/games/trivia.js", "js/games/checks.js", "js/games/trivia-bank.js", "js/games/trivia-bank2.js", "js/games/trivia-bank3.js", "js/games/trivia-bank4.js", "js/art/art.js", "js/art/christmas.js", "js/art/storybook.js", "js/content/notes.js", "js/content/notes-more.js", "js/chapters/make.js", "js/chapters/deeper-ot.js", "js/chapters/deeper-nt.js", ...["gen", "exo", "lev", "num", "deu", "jos", "jdg", "rut", "1sa", "2sa", "1ki", "2ki", "1ch", "2ch", "ezr", "neh", "est", "job", "psa", "pro", "ecc", "sng", "isa", "jer", "lam", "ezk", "dan", "hos", "jol", "amo", "oba", "jon", "mic", "nam", "hab", "zep", "hag", "mal", "zec", "mrk", "mat", "luk", "jhn", "act", "rom", "1co", "2co", "gal", "eph", "php", "col", "1th", "2th", "1ti", "2ti", "tit", "phm", "heb", "jas", "1pe", "2pe", "1jn", "2jn", "3jn", "jud", "rev"].map((b) => `js/chapters/${b}.js`), "js/screens/split.js", "js/content/verse-notes.js", ...["gen", "exo", "lev", "num", "deu", "jos", "jdg", "rut", "1sa", "2sa", "1ki", "2ki", "1ch", "2ch", "ezr", "neh", "est", "job", "mat", "mrk", "luk", "jhn", "act", "rom", "1co", "2co", "gal", "eph", "php", "col", "1th", "2th", "1ti", "2ti", "tit", "phm", "heb", "jas", "1pe", "2pe", "1jn", "2jn", "3jn", "jud", "rev"].map((b) => `js/verses/${b}.js`), "js/content/history.js", "js/content/glossary.js", "js/content/intros.js", "js/content/topics.js", "js/content/outlines.js", "js/art/stickers.js", "js/content/bookstats.js", "js/content/daily.js", "js/content/guide.js", "js/content/whatsnew.js", "js/buddy/buddyguide.js", "js/buddy/buddygrow.js", "js/buddy/buddy.js", "js/buddy/buddydays.js", "js/games/quest.js", "js/core/richtext.js", "js/games/game.js", "js/screens/ink.js", "js/core/icons.js", "js/screens/heart.js", "js/content/prompts.js", "js/art/versepic.js", "js/core/auth.js", "js/config.js", "js/vendor/supabase.js",
  "manifest.webmanifest", "icons/icon.svg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first for the app's own files, so updates show up; fall back to cache offline.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    // "no-cache" asks the website every time instead of using the browser's 10-minute copy,
    // so a new version shows up on the very next open.
    fetch(e.request, { cache: "no-cache" }).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

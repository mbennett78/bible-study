// Caches the app itself so it opens offline. Scripture text is not cached here.
// Each release raises this number, so open apps pick up the new files.
const VERSION = "bible-study-shell-v709";

// ("js/core", ["dom"]) becomes ["js/core/dom.js"].
const inFolder = (folder, names, type = "js") => names.map((name) => `${folder}/${name}.${type}`);

// prettier-ignore
const SHELL = [
  "./", "index.html", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "js/app.js", "js/config.js", "js/opening.js", "js/preload.js", "js/vendor/supabase.js",
  ...inFolder("styles", [
    "base", "navigation", "study", "maps", "settings", "reading", "listen", "looks", "print", "buddy", "games", "season-art", "home",
    "pictures", "moving-stories", "picture-book", "story-book", "journal", "journal-book", "kids-look", "teaching", "layout",
  ], "css"),
  ...inFolder("styles/fonts", ["schoolbook-regular", "schoolbook-italic", "schoolbook-bold", "schoolbook-bolditalic", "kalam-regular", "kalam-bold"], "woff2"),
  ...inFolder("img/journal", ["cover", "grove", "border", "scroll", "rule"], "svg"),
  ...inFolder("js/core", [
    "alerts", "auth", "away", "books", "dom", "icons", "loudness", "paths", "recordings", "richtext", "speech", "store", "study-sets", "swipe", "text", "voices",
  ]),
  ...inFolder("js/screens", [
    "account", "account-changes", "add-to-lesson", "answer-box", "app-places", "appearance", "ask-first", "back-button", "bible-studies", "bible-keys", "bible-versions", "buddy-chat", "buddy-visits", "celebrations", "check-off", "completed",
    "delete-line", "devotional", "group-devotional", "drawers", "entry-editor", "everything-written", "find-verse", "follow-along", "games", "heart", "help", "home",
    "ink", "install", "invite", "journal", "journal-book", "journal-lock", "lock-part", "kids-look", "kids-visit", "lesson-parts", "lively", "looks", "maps", "microphone", "movable-window", "my-notes",
    "my-reading", "navigation", "note-paper", "note-passages", "open-passages", "page-spot", "organizer", "passage-picker", "passages-here", "place", "places",
    "popups", "print-chooser", "printing", "quick-check", "quick-menu", "read-aloud", "read-modes", "reader", "resolution", "resources",
    "scripture-links", "seasonal-prayers", "settings", "settings-layout", "setup", "sign-in", "split", "split-writing", "strongs",
    "sermon-player", "songs", "story-book", "story-list", "story-pages", "story-picture", "story-voice", "study-box", "study-devotionals", "study-journal", "study-paths", "study-sheet", "study-welcome", "sunday-sermons", "teaching-page", "teaching-view", "toolbar", "tour", "tour-offer", "updates", "verse-tools", "video-tours", "word-study",
  ]),
  ...inFolder("js/art", [
    "art", "birth-of-jesus", "christmas", "faces", "living-places", "moving-kit", "moving-new-testament", "moving-old-testament",
    "goliath-falls", "he-touches-them", "five-loaves", "daniel-and-the-lions", "david-and-goliath", "david-is-chosen", "nets-full-of-fish", "on-the-road", "a-farmer-sows", "abraham-and-isaac", "acting", "baby-moses", "crossing-the-sea", "elisha-and-the-oil", "job-the-faithful", "along-the-way", "blinking-eyes", "camera", "at-mount-sinai", "the-temple-goes-up", "lot-is-led-out", "deborah-and-barak", "jacob-wrestles", "balaams-donkey", "tower-of-babel", "days-of-samuel", "the-iron-floats", "the-wall-goes-up", "prison-doors", "bring-the-donkey", "the-storm-is-still", "the-twelve", "walks-on-the-water", "naaman-in-the-river", "rebekah-at-the-well", "ruth-and-boaz", "queen-esther", "paul-meets-jesus", "pauls-shipwreck", "wise-king-solomon", "the-holy-spirit-comes", "walls-of-jericho", "joseph-the-dreamer", "jacob-and-esau", "joseph-forgives", "gideon", "hannah-and-samuel", "burning-bush", "let-my-people-go", "elijah-the-prophet", "let-the-children-come", "lost-and-found", "friends-in-the-fire", "through-the-roof", "zacchaeus", "good-samaritan", "the-lord-is-my-shepherd", "jesus-is-alive", "jesus-with-his-friends", "growing-books", "growing-gospels", "in-the-beginning", "jonah-and-the-vine", "jonah-at-sea", "lions-den", "moving-stories", "noah-and-the-ark", "pages-full-stories", "pages-full-stories-new", "pages-more-scenes", "pages-new-testament", "pages-old-testament", "pages-psalms-and-letters", "pages-short-stories", "pages-whole-passages", "painting-motion", "picture-book", "real-motion", "rahabs-window", "red-sea", "samson", "scenery", "sky-and-weather", "the-prophets", "the-chronicles", "the-letters", "stickers", "tablets-break",
    "pages-big-stories", "story-books", "storybook", "versepic",
  ]),
  ...inFolder("js/buddy", [
    "buddy", "buddybank", "buddydays", "buddygrow", "buddyguide", "common-questions",
  ]),
  ...inFolder("js/games", [
    "checks", "question-pool", "game", "quest", "crew-trims", "season-art", "season-questions", "seasons", "trivia", "trivia-bank", "trivia-bank2",
    "trivia-bank3", "trivia-bank4", "trivia-bank5", "trivia-levels", "missed", "confetti", "family-game",
  ]),
  ...inFolder("js/games/seasons", ["christmas", "easter", "freedom", "love", "thanksgiving"]),
  ...inFolder("js/content", [
    "app-places", "bible-studies", "bookstats", "daily", "devotionals", "glossary", "group-scenes", "group-voices", "guide", "history", "intros", "kids-videos", "map-places", "notes", "notes-more", "outlines", "part-devotionals", "reading-groups",
    "big-stories", "closer-looks", "prompts", "song-words", "songs", "story-books", "story-titles", "teacher-videos", "teachers", "topics", "verse-notes", "whatsnew",
  ]),
  // Study notes, one file per book
  ...inFolder("js/chapters", [
    "make", "deeper-ot", "deeper-nt", "gen", "exo", "lev", "num", "deu", "jos", "jdg", "rut", "1sa",
    "2sa", "1ki", "2ki", "1ch", "2ch", "ezr", "neh", "est", "job", "psa", "pro", "ecc", "sng", "isa",
    "jer", "lam", "ezk", "dan", "hos", "jol", "amo", "oba", "jon", "mic", "nam", "hab", "zep", "hag",
    "mal", "zec", "mrk", "mat", "luk", "jhn", "act", "rom", "1co", "2co", "gal", "eph", "php", "col",
    "1th", "2th", "1ti", "2ti", "tit", "phm", "heb", "jas", "1pe", "2pe", "1jn", "2jn", "3jn", "jud",
    "rev",
  ]),
  ...inFolder("js/verses", [
    "gen", "exo", "lev", "num", "deu", "jos", "jdg", "rut", "1sa", "2sa", "1ki", "2ki", "1ch", "2ch",
    "ezr", "neh", "est", "job", "psa", "pro", "ecc", "sng", "isa", "jer", "lam", "ezk", "dan", "hos",
    "jol", "amo", "oba", "jon", "mic", "nam", "hab", "zep", "hag", "zec", "mal", "mat", "mrk", "luk",
    "jhn", "act", "rom", "1co", "2co", "gal", "eph", "php", "col", "1th", "2th", "1ti", "2ti", "tit",
    "phm", "heb", "jas", "1pe", "2pe", "1jn", "2jn", "3jn", "jud", "rev",
  ]),
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

// Study data and pictures are kept as they're opened, apart from the app's own files, so a new
// release doesn't throw them away.
const OPENED = "bible-study-opened";
const isOpened = (url) => /\/(data|img|js\/checks|js\/devotionals)\//.test(new URL(url).pathname);

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const opened = await caches.open(OPENED);
      for (const name of await caches.keys()) {
        if (name === VERSION || name === OPENED) continue;
        try {
          const old = await caches.open(name);
          for (const req of await old.keys())
            if (isOpened(req.url)) await opened.put(req, await old.match(req));
        } catch {
          /* no room: they're fetched again when needed */
        }
        await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

// Network first for the app's own files, so updates show up; fall back to cache offline.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // The video tours and the recorded voices play straight from the website. They are too big to keep on a device.
  if (/\/(videos\/.*\.mp4|voices\/.*\.m4a)$/.test(url.pathname)) return;
  e.respondWith(
    // "no-cache" asks the website every time instead of using the browser's 10-minute copy,
    // so a new version shows up on the very next open.
    fetch(e.request, { cache: "no-cache" })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(isOpened(url) ? OPENED : VERSION).then((c) => c.put(e.request, copy));
        }
        // The website had a hiccup (a 500 to 599 answer): the copy saved here is better than nothing.
        if (res.status >= 500)
          return caches.match(e.request, { ignoreSearch: true }).then((kept) => kept || res);
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});

// An alert about a game (js/core/alerts.js), for people who turned them on. The words come from the
// game-alerts function.
self.addEventListener("push", (e) => {
  let alert = {};
  try {
    alert = e.data.json();
  } catch {
    /* no words: show the plain ones below */
  }
  e.waitUntil(
    self.registration.showNotification("Bible Study", {
      body: alert.body || "Something is waiting for you in Bible Spin.",
      tag: alert.tag || "game",
      icon: "icons/icon-192.png",
    }),
  );
});

// Tapping it opens the games, in the app if it's already open (js/screens/games.js).
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(
    (async () => {
      const [open] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      if (!open) return self.clients.openWindow("./#games");
      open.postMessage({ open: "games" });
      return open.focus();
    })(),
  );
});

# Bible Study

A family Bible study app for iPhone, iPad, Android and computers. It is a progressive web
app: plain HTML, CSS and JavaScript modules with no build step. It installs to the home
screen, opens full screen, and keeps working offline for chapters already read.

It is built for a whole family, children and grandparents alike, so the priorities are
large and calm screens, nothing that glitches, and study content that sticks to Scripture
and shows differing Christian views fairly ([docs/STUDY-GUIDELINES.md](docs/STUDY-GUIDELINES.md)).

## Features

- **Reading**: NASB by default (API.Bible), with the ESV (api.esv.org) and up to eight more
  versions from the same API.Bible plan (KJV, NKJV where licensed, BSB, WEB and others). Switching
  versions mid-chapter keeps your verse. Tile-based book, chapter and verse picker.
- **Study paths**: Traditional Study (canonical order) and three self-guided studies (chronological,
  by audience, by theme), each with its own progress, a one-year pace, and "Back to my place".
- **Study tools for every chapter**: verse-by-verse notes, a split screen, Strong's concordance for
  every Hebrew and Greek word, tap-a-word meanings, book introductions, maps, history, science, scholarly views
  with sources and evidence labels, word search, and Olive Tree / Logos links.
- **Maps**: the places in each chapter, with their Bible-time and present-day names, drawn from open
  map data. No map service or tracking.
- **Video library and Sermons**: teachers with a video on the passage being read, by chapter
  or book, and a family's own private list of churches to watch from home.
  Videos play inside the app, in YouTube's own player, which loads only when someone taps one.
- **Songs and radio**: hymns, a cappella singing, songs of today and children's songs, by chapter or
  topic, with favorites, the words of old hymns, and links to radio stations.
- **Read to me**: speech synthesis with highlighting, speed control, and a single switch
  that keeps reading chapter after chapter.
- **Journal and notes**: a daily journal and notes on any chapter, one dated list of everything
  written, an optional passcode lock, and a printable keepsake book.
- **Study partner**: a built-in AI Bible helper (Claude Haiku, through a Supabase Edge
  Function with a per-person monthly allowance), or hand-off to Claude, ChatGPT, Grok or
  Gemini. A small stick-figure study buddy opens the chat, reads answers aloud and takes
  spoken questions.
- **Bible games**: solo quizzes or up to 20 players or teams, any part of the Bible,
  optional timer, leaderboard, sound effects and celebrations. More than six thousand questions,
  each tied to its verse, and a Quick check for every chapter.
- **Today**: verse of the day, a psalm and proverb, a question and a prayer.
- **Family accounts** (optional): join with one family code, email sign-in through Supabase,
  account backup of progress and journals, one Bible key that stays on the server, and a
  privacy split on shared tablets.
- **Accessibility**: text up to 36px, larger buttons, high contrast, captions while reading
  aloud, reduced motion respected, everything reachable without gestures.
- **Looks**: twenty themes in four groups (Animated, Classic, Portrait,
  Seasonal) with Lively, Still or Text-only pictures. The kids' look turns Bible stories into picture
  books with Next and Back.

## How the code is organized

```
index.html          every page and pop-up window
sw.js               offline support, and the version number each release raises
js/
  preload.js        fetches the files below at once, for a quick first opening
  app.js            starts the app: signs in, sets up each screen, opens the last chapter
  core/             saved data, sign-in, Bible text, speech, the books and study plans
  screens/          one file per page or feature (reader, journal, settings, split screen...)
  buddy/            the study buddy: his drawing, moods and how-to answers
  games/            Quick check, Bible games and Bible Spin
  art/              drawn scenes and characters for each look
  content/          introductions, glossary, daily readings, prompts and the user guide
  chapters/         study notes, one file per book
  verses/           verse-by-verse notes, one file per book
  checks/           Quick check questions, one file per book
  devotionals/      devotionals and thought questions, one file per book
img/                pictures, sorted by where they are used (see img/README.md)
styles/             one style file per feature; layout.css loads last
data/               Strong's numbers, cross-references and places, built by tools/
supabase/           the back end: two small server functions and the database setup (sql/)
tests/              unit tests and browser tests
tools/              scripts, run by hand, that build data and pictures
docs/               architecture, security, data safety and setup
```

[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) goes further: how data flows, what is saved where,
and the trade-offs.

## Run it locally

```sh
npm install          # dev tools only: ESLint, Prettier and Playwright (the app itself has no dependencies)
npm start            # python3 -m http.server 8000, then open http://localhost:8000
```

Any static file server works. The committed `js/config.js` belongs to the live site, so a local copy
opens on its sign-in screen. To try the app without an account, copy the example settings over it
(and leave that change out of your commits):

```sh
cp js/config.example.js js/config.js
```

Without a Supabase project the app runs in single-device mode: everything works except sign-in,
account backup and the built-in helper. The Bible text needs your own API.Bible key, typed in
Settings.

## Configuration

All deploy-specific settings live in one file, [`js/config.js`](js/config.js). Copy
[`js/config.example.js`](js/config.example.js) and fill in your own values.

| Setting | Where it comes from | Secret? |
| --- | --- | --- |
| `supabaseUrl`, `supabaseAnonKey` | Supabase, Project Settings, API | No. Designed to be public; access is enforced by row-level security |
| `starterPassword` | Optional; best left empty | No. Everyone must replace it at first sign-in |
| API.Bible and ESV keys | Typed into the app's Settings by the organizer | Kept in the family's Supabase table, readable only by the organizer. Members' devices never receive them |
| `ANTHROPIC_API_KEY`, limits | Supabase, Edge Functions, Secrets | Yes. Never in the app |

Setting up your own copy from scratch, step by step: [docs/SETUP.md](docs/SETUP.md).

## Tests and checks

```sh
npm run lint         # ESLint (flat config)
npm test             # unit tests with node:test (store migrations, content integrity, game logic)
npm run test:e2e     # browser tests with Playwright against a local server and a pretend Supabase
npm run test:e2e -- journal split   # only the ones you name
npm run check        # lint + unit tests
npm run format       # Prettier
npm run preloads     # rebuild the list of files to fetch early, after adding or removing one
```

The browser tests cover sign-in (first sign-in, password rules, reset by code or link,
expired links, offline sessions, sign-out scope, shared devices), Bible versions, the study
buddy, games, read-aloud and navigation, at phone and iPad sizes. They need Chromium for
Playwright (`npx playwright install chromium`). On GitHub, every pull request runs lint, the unit
tests and the browser tests; `main` runs lint and the unit tests again.

The content tests check that all 66 books and 1,189 chapters are present, every study path
covers every chapter, every book has an introduction, and every trivia question and daily
verse points at a real chapter.

## Deploy

GitHub Pages serves the repository root. `CNAME` holds the custom domain. Each release bumps
`VERSION` in [`sw.js`](sw.js) so installed apps pick up the new files; saved data is never
touched by an update ([docs/DATA-SAFETY.md](docs/DATA-SAFETY.md)).

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the code is organized and why
- [docs/SECURITY.md](docs/SECURITY.md): the security model and its trade-offs
- [docs/DATA-SAFETY.md](docs/DATA-SAFETY.md): how everyone's place and journals survive updates
- [docs/STUDY-GUIDELINES.md](docs/STUDY-GUIDELINES.md): the content rules for notes, intros and the helper
- [docs/SETUP.md](docs/SETUP.md): setting up your own family's copy
- [img/README.md](img/README.md): what each picture folder holds, and how to add a picture

## Data sources and licenses

- **Bible text** is fetched at reading time and not stored in this repository:
  NASB® via API.Bible (© The Lockman Foundation), ESV® via api.esv.org (© Crossway), and
  other versions under their publishers' terms. Copyright notices are shown under each chapter.
  Chapters are cached on the device: refreshed after 14 days, and thrown away after 30 (sooner for
  the ESV), within the publishers' caching rules.
- **Strong's data** (`data/strongs`, `data/lex`) is built by `tools/build-strongs.py` from
  STEPBible TAHOT and TAGNT (Tyndale House, Cambridge, CC BY 4.0) and the Open Scriptures
  Strong's dictionaries (CC BY-SA; Strong's definitions are public domain).
- **Cross-references** (`data/xref`) and **place locations** (`data/places.json`) come from
  OpenBible.info (CC BY). Hand corrections to the links are in `tools/xref-fixes.json`.
- **Maps**: coastlines, rivers and borders (`data/map.json`) are from Natural Earth (public domain).
  The painted land (`img/maps`) is made from Terrain Tiles on AWS: SRTM and GMTED2010 courtesy of
  the U.S. Geological Survey, and ETOPO1 from NOAA.
- **Study notes, introductions, glossary, devotions and trivia** are original to this
  project, with scholarly sources cited in the notes.
- **supabase-js** 2.117.3 (MIT) is vendored in `js/vendor`.

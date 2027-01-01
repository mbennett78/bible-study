# Architecture

## Principles

- **No build step.** The repository is what GitHub Pages serves. ES modules load directly in
  the browser, so anyone can read, change and deploy the app with a text editor and `git push`.
- **No runtime dependencies** except supabase-js, which is vendored (`js/vendor`) so a CDN
  outage or a supply-chain change can't alter the app.
- **The device is the source of truth.** Everything a person does is saved locally first.
  Supabase is optional and only adds sign-in, an account backup and the shared family key.
- **Content is data.** Study paths, introductions, notes, glossary, devotions and trivia are
  plain JavaScript modules that unit tests can check for completeness and validity.
- **Calm over clever.** Every feature has to work for a 10-year-old and an 89-year-old on an
  old iPad, with large text, no gestures required, and reduced motion respected.

## How the code is written

- **Start with the first lines.** Every file opens with what it is for, in plain English.
- **A comment above each function** says what it does for the person using the app, and
  anything surprising about it. Examples show the shape of the data: `"JHN.3.16"` becomes
  `"John 3:16"`.
- **Long functions begin with their steps**, numbered like pseudocode, and the same numbers
  or headings mark the places inside. `openChapter()` in `js/screens/reader.js` is a good one
  to read first.
- **Comments explain why**, not what a line of code already says.
- **Names are whole words**, and one file holds one page or feature.
- Prettier and ESLint keep the layout the same everywhere (`npm run format`, `npm run lint`).

## Module map

| File | Role |
| --- | --- |
| `index.html` | The whole app shell: every view and dialog, plus the Content Security Policy |
| `styles/` | One style file per feature. `base.css` sets the color variables, `looks.css` holds the looks (themes), and `layout.css` loads last because it adjusts the others |
| `js/config.js` | Deploy settings (`window.BIBLE_CONFIG`), loaded before everything else |
| `js/app.js` | Starts the app: signs the person in, sets up each screen in order, opens the last chapter |
| `js/preload.js` | Asks for every startup file at once, so the first opening is quick. `npm run preloads` rebuilds its list |
| `js/screens/` | One file per page or feature. Each file's first line says what it does, and its `init…()` function connects its buttons |
| `js/core/dom.js`, `js/core/icons.js`, `js/core/richtext.js`, `js/core/swipe.js` | Small shared helpers: finding elements, icons, formatted notes, swiping a row |
| `js/screens/back-button.js` | The browser's Back button: one step back inside the app, and out of it only from Home |
| `js/screens/study-welcome.js` | The one-time welcome to each of the four Bible studies |
| `js/screens/ask-first.js` | The app's own "are you sure?" window |
| `js/core/away.js` | When the app has been left alone long enough to go back to Home |
| `js/core/store.js` | Saved data: defaults, versioned migrations, safety copy, per-person split |
| `js/core/auth.js` | Supabase wrapper: sign-in, codes and links, passwords, family key, backups |
| `js/core/text.js` | Fetching Scripture from API.Bible and the ESV API, with a 14-day device cache |
| `js/core/voices.js` | The natural voices: which books are recorded, and where the recordings are. They read the Berean Standard Bible, whose words are in `data/bsb`, one file for each book |
| `js/core/speech.js` | Plays the recordings for Read aloud with highlighting, the device voice for Buddy, and dictation |
| `js/buddy/buddy.js` | The stick-figure study buddy: drawing, dragging, sitting, tucking, moods |
| `js/games/game.js` | Bible games: setup, turns, timer, scoring, leaderboard, sounds |
| `js/games/quest.js` | Bible Spin, with family duels |
| `js/games/family-game.js` | The family game with a code: waiting together, the countdown and the scoreboard |
| `js/games/trivia-levels.js` | Which questions are easy and hard, and how a round of ten is mixed for each level |
| `js/games/confetti.js` | Confetti for the whole app, with shapes that follow the time of year |
| `js/core/alerts.js` | The switch for game alerts, and telling the server when something happens in a game |
| `js/games/trivia.js`, `js/games/trivia-bank*.js` | Question selection and the question bank (each tied to a verse) |
| `js/games/checks.js`, `js/checks/` | Quick check questions, one file per book, loaded on demand |
| `js/content/devotionals.js`, `js/devotionals/`, `js/screens/devotional.js` | The devotional under a chapter: its questions, one file per book, loaded on demand, and the page that saves the answers |
| `js/content/bible-studies.js`, `js/screens/bible-studies.js` | The short Bible studies: their words, and their pages on the Bible study page |
| `js/content/part-devotionals.js`, `js/screens/study-devotionals.js` | One devotional for each part of the four studies, answered on the Bible study page, and "My answers in this study" |
| `js/screens/answer-box.js` | The box for one answer under a question: typed or by hand, also while the journal is locked |
| `js/screens/lock-part.js` | After finishing a part of a study: lock it with the journal passcode, or leave it open |
| `js/screens/study-box.js` | The Bible study box under a chapter: what it covers, its two parts, and progress to check off |
| `js/screens/study-journal.js` | A journal for each Bible study, gathered from those answers, to read, change or print |
| `js/screens/split-writing.js` | Writing notes and journal entries in the split screen |
| `js/content/verse-notes.js`, `js/verses/` | Verse-by-verse notes and views, one file per book, loaded on demand |
| `js/screens/maps.js`, `js/screens/places.js`, `js/content/map-places.js` | The maps: drawing them, choosing each chapter's views, and the names, settings and routes they use |
| `js/screens/everything-written.js` | My notes and Everything I've written: the list, and the box for a quick new note |
| `js/screens/note-passages.js`, `js/screens/delete-line.js` | Which passages a note is about, and the 🗑, swipe and Undo that every list shares |
| `js/screens/print-chooser.js`, `js/screens/note-paper.js` | Choosing which notes and journal entries to print, and how they look on paper |
| `js/screens/teaching-page.js`, `js/screens/lesson-parts.js` | The Lessons page: lessons for a class, devotional or sermon, kept apart from notes. Only references are saved, never the verses |
| `js/screens/add-to-lesson.js` | Adding copies of notes, devotionals, study notes, videos, songs and verses to a lesson |
| `js/screens/teaching-view.js` | Present: a lesson filling the screen, with passages and videos in a split screen |
| `js/screens/toolbar.js` | Which buttons show on the toolbar |
| `js/screens/journal-book.js` | See my journal: the journal as a book of pages, handwritten or typed, on the screen and on paper |
| `js/screens/completed.js` | Checking a chapter off as completed, the sign at the top, and Undo |
| `js/screens/split.js` | The split screen beside the Bible text |
| `js/content/guide.js`, `js/buddy/buddyguide.js`, `js/content/whatsnew.js` | The user guide, Buddy's how-to answers and the list of updates |
| `js/buddy/buddybank.js`, `js/buddy/common-questions.js` | Buddy's saved answers, used when the month's questions run out or there's no internet: the app's own notes, places, word meanings and checked questions |
| `js/core/books.js` | The 66 books: USFM id, name, chapter count |
| `js/screens/account-changes.js` | Changing the sign-in email, signing out everywhere, and deleting an account |
| `js/screens/sermon-player.js` | Plays YouTube videos (sermons and the video library) inside the app, with a small window on the other pages |
| `js/screens/sunday-sermons.js` | Sermons: the family's private list of churches, read from Supabase |
| `js/content/teachers.js`, `js/content/teacher-videos.js` | The video library: its shelves of teachers, and which video is about which passage (loaded on demand) |
| `js/screens/songs.js`, `js/content/songs.js`, `js/content/song-words.js` | Songs and radio: songs by chapter and topic, favorites, kids' songs and stations, with the words of old hymns loaded on demand |
| `js/screens/kids-look.js`, `js/content/kids-videos.js`, `styles/kids-look.css` | The lighter app in the For kids look: its Stories tab, its Reference & Resources, and cartoons by chapter |
| `js/screens/kids-visit.js` | The Kids' Bible for a while: switching to it and back from the Adult or Kids menu at the top, with a grown-up look, place and way of reading kept in `js/core/store.js` |
| `js/games/seasons.js`, `js/games/seasons/`, `js/games/season-art.js` | The games through the year: when each season runs, its questions (loaded only in season) and its artwork |
| `js/screens/settings-layout.js` | Settings as a short list of buttons, each opening its own page, and the Find box |
| `js/screens/resolution.js` | An optional New Year's resolution, shown only around the new year |
| `img/` | Pictures, one folder per kind; [img/README.md](../img/README.md) says what is where |
| `js/core/study-sets.js` | Which part of a study each answer belongs to, and which parts stay open when the journal has a passcode |
| `js/core/paths.js` | The four study paths; `checkPaths()` proves each covers all 1,189 chapters once |
| `js/content/intros.js`, `js/content/notes.js`, `js/content/glossary.js`, `js/content/daily.js` | Study content |
| `js/art/art.js` | Inline SVG illustrations, recoloured per look through CSS classes |
| `js/art/painting-motion.js` | Birds, mist, lights and petals laid over the painted looks, only with Lively pictures |
| `js/art/picture-book.js`, `scenery.js`, `pages-*.js`, `styles/picture-book.css`, `img/kids/` | Picture books for the kids' look: painted characters in drawn places, a few pages per story. Each story fetches only its own pictures |
| `js/screens/story-pages.js` | Turning a kids' storybook page by page, with its verses under the picture |
| `js/screens/lively.js` | Small extra motion in Lively pictures; pictures nobody can see hold still |
| `js/art/moving-*.js`, `styles/moving-stories.css` | Bible stories that move in the kids' look, built from layers that only slide and fade |
| `sw.js` | Service worker: caches the app shell for offline use, never touches saved data |
| `data/strongs`, `data/lex` | Strong's tagging and lexicon, split per chapter and per entry, loaded on demand |
| `supabase/functions/family-admin` | Edge Function for the family code, the organizer's tools and fetching Bible text |
| `supabase/functions/study-partner` | Edge Function that calls Claude for the built-in helper |
| `supabase/functions/game-alerts` | Edge Function that sends game alerts to the people who turned them on |
| `supabase/sql/supabase-setup.sql` | Tables, row-level security policies and the helper's budget functions |
| `supabase/sql/family-churches.sql` | The private list for Sermons |
| `supabase/sql/family-games.sql` | The family game with a code, and the devices that asked for game alerts |
| `supabase/sql/organizer.sql` | Marks one account as the family organizer |
| `tools/build-strongs.py` | Rebuilds `data/` from STEPBible and Open Scriptures sources |

## Data flow

1. **Start-up.** `config.js` runs first. If Supabase is configured it hides the page
   (`auth-wait`) until the sign-in gate decides. `store.js` loads `bible-study:v1` from
   `localStorage`, merges it over `defaults` and runs any pending migrations.
2. **Sign-in (optional).** `auth.js` restores the Supabase session. `store.switchPerson()`
   keeps each signed-in person's data separate on a shared device. The organizer's
   Bible keys come from `family_settings`; everyone else's key says `family`, and `text.js`
   then asks the `family-admin` function for the text. Then the account backup is
   restored if this device has no progress.
3. **Reading.** `text.js` fetches a chapter from the chosen version, sanitises it
   (`sanitize()` in `js/screens/reader.js` keeps only harmless tags and four attributes) and caches it on
   the device. Strong's data for the chapter loads lazily when the study section opens.
4. **Saving.** `store.set()` writes to `localStorage` immediately. When signed in, a backup
   to `user_backups` follows a few seconds later and again when the app is put away.

Saved-data rules (never dropping progress across updates) are in
[DATA-SAFETY.md](DATA-SAFETY.md).

## Storage keys

| Key | What it holds |
| --- | --- |
| `bible-study:v1` | All of one person's data and settings |
| `bible-study:v1:safety` | A daily copy, used if the main copy can't be read |
| `bible-study:v1:person:<id>` | Another signed-in person's data on a shared device |
| `bible-study:auth` | The Supabase session (managed by supabase-js) |
| `bible-study:buddy-spot` | Where the study buddy was moved to |
| `bible-study:pw-reset`, `bible-study:pw-starter` | Whether a new password must be chosen |
| `bible-study:recent` | Cached chapters (refreshed after 14 days, thrown away after 30) |

Values that stay with the device when someone else signs in (Bible keys, chosen voice, light or
dark) are listed in `DEVICE_KEYS` in `store.js`. The Bible keys are left out of every account
backup and export.

## Testing

- **Unit tests** (`tests/unit`, `node:test`): store migrations and the per-person split,
  content integrity (every book, chapter, path, introduction, trivia question and daily
  verse), ESV query building, and game logic.
- **Browser tests** (`tests/e2e`, Playwright): each file is a plain script that serves the
  app with a small Node server, stubs API.Bible and Supabase with route handlers, and checks
  behaviour at phone and iPad sizes. `harness.mjs` holds the shared server, the pretend
  Supabase and the `check()` helper. Speech is stubbed so read-aloud can be tested silently.
- **CI** (`.github/workflows/check.yml`) runs lint and unit tests on every pull request and on `main`.
  `.github/workflows/browser-tests.yml` runs the browser tests on every pull request, split between four machines.

## Known trade-offs and next steps

- The files in `js/screens` import from each other, sometimes in both directions, because they were
  split out of one large file. Importing a screen only creates its empty pop-up windows; everything else waits for `app.js` to
  call its `init…()` function, so the order is safe.
  Moving shared state out of the screens and into `js/core` is the next step.
- A value that several screens change is exported with a small setter (`setSetupAt()`), because an
  imported `let` can only be changed by the file that owns it.
- Browser tests use fixed waits in places. Moving them to `@playwright/test` with
  auto-waiting assertions would make them faster and less timing-sensitive.
- With no build step, a first visit fetches about 250 small files (under 2 MB), asked for all at once
  by `js/preload.js`. After that the service
  worker opens the app from the device. Loading the games only when they are opened would trim the
  first visit further.
- Verse-by-verse notes sit one book to a file (`js/verses`), and each book loads only when it is
  opened, so the app stays quick to start.

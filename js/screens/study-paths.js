// The four Bible studies: progress, the next reading and the one-year pace.
import { headerScene } from "../art/art.js";
import { groupAt } from "../content/reading-groups.js";
import { BOOKS, BOOK_BY_ID, TOTAL_CHAPTERS } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID, PATH_ORDER, expandReading, pathChapters, readingLabel } from "../core/paths.js";
import { store } from "../core/store.js";
import { shownLook } from "./appearance.js";
import { celebrate } from "./celebrations.js";
import { doneLineHtml, setDone } from "./completed.js";
import { renderMargin } from "./drawers.js";
import { PATH_ICONS, pathCardsHtml, wirePathCards } from "./home.js";
import { backToShortStudy, shortStudiesCardHtml, wireShortStudiesCard } from "./bible-studies.js";
import { archiveHtml, fmtDate, keyRef, setSegment, wireArchive } from "./my-reading.js";
import { showView } from "./navigation.js";
import { goPassage } from "./open-passages.js";
import { chapterButtons } from "./passage-picker.js";
import { startTrivia } from "./quick-check.js";
import { openChapter } from "./reader.js";
import { showRefList } from "./resources.js";
import { updateStudyBox } from "./study-box.js";
import { myAnswersHtml, partDevotionsHtml, startOver, wireStudyDevotionals } from "./study-devotionals.js";
import { audienceNoteHtml } from "./study-sheet.js";
import { aboutStudy, welcomeToStudy } from "./study-welcome.js";

/* ---------- Progress tracker ---------- */
export function renderProgress() {
  const total = store.totalRead();
  $("#overallCount").textContent = `${total} of ${TOTAL_CHAPTERS} chapters`;
  $("#overallBar").style.width = `${(total / TOTAL_CHAPTERS) * 100}%`;
  const section = (t, label) =>
    `<p class="testament-title">${label}</p>${BOOKS.filter((b) => b.testament === t)
      .map((b) => {
        const n = store.readCount(b.id);
        return `<details class="book-row" data-book="${b.id}"><summary><span>${esc(b.name)}</span><span class="count">${n}/${b.chapters}</span><div class="bar"><span style="width:${(n / b.chapters) * 100}%"></span></div></summary><div class="chapter-grid"></div></details>`;
      })
      .join("")}`;
  const list = $("#bookList");
  list.innerHTML = section("OT", "Old Testament") + section("NT", "New Testament");
  list.querySelectorAll("details").forEach((d) =>
    d.addEventListener("toggle", () => {
      if (!d.open) return;
      const b = BOOK_BY_ID[d.dataset.book];
      const grid = d.querySelector(".chapter-grid");
      grid.innerHTML = chapterButtons(b);
      grid.querySelectorAll("[data-ch]").forEach((btn) =>
        btn.addEventListener("click", () => {
          goPassage(b.id, Number(btn.dataset.ch));
        }),
      );
    }),
  );
}

/* ---------- Study paths ---------- */
export function pathIndex(pathId, book, chapter) {
  return pathChapters(pathId).findIndex((c) => c.book === book && c.chapter === chapter);
}

// The next chapter to read in a study, or null when it's finished.
export function nextUnread(pathId) {
  return pathChapters(pathId).find((c) => !store.isPathRead(pathId, c.book, c.chapter)) || null;
}

// Where a chapter is in the section it's read with: "Genesis 1–4: chapter 2 of 4", and a mark for each chapter.
function sectionHtml({ name, chapters }, chapter) {
  const nth = chapters.indexOf(chapter);
  const marks = chapters.map((_, i) => `<i${i <= nth ? ' class="on"' : ""}></i>`).join("");
  return chapters.length > 1
    ? `<strong>${esc(name)}: chapter ${nth + 1} of ${chapters.length}</strong><span class="pb-marks" aria-hidden="true">${marks}</span>`
    : `<strong>${esc(name)}</strong>`;
}

// Updates the study's banner and its Next button on the Read page.
export function updatePathBits() {
  const pathId = store.get("activePath");
  const { book, chapter } = store.get("last");
  const banner = $("#pathBanner"),
    btn = $("#nextInPath");
  updateStudyBox();
  if (!pathId) {
    banner.hidden = true;
    btn.hidden = true;
    return;
  }
  const list = pathChapters(pathId);
  const i = pathIndex(pathId, book, chapter);
  const p = PATH_BY_ID[pathId];
  banner.hidden = false;
  banner.dataset.study = pathId; // the study's own color, here and on its Next button
  btn.dataset.study = pathId;
  banner.innerHTML = `<small>Bible study: ${esc(p.title)} · Part ${list[i].stage + 1}: ${esc(p.stages[list[i].stage].title)}</small>${sectionHtml(groupAt(pathId, book, chapter), chapter)}<span class="pb-go">My path ›</span>`;
  const next = list[i + 1];
  btn.hidden = !next;
  if (next) {
    btn.textContent = `Next in your Bible study: ${BOOK_BY_ID[next.book].name} ${next.chapter} ›`;
    btn.onclick = () => openChapter(next.book, next.chapter);
  }
  // Wandered off to read something else? One tap goes back to your place on the path.
  let back = $("#backToPlace");
  if (!back) {
    back = Object.assign(document.createElement("button"), {
      id: "backToPlace",
      className: "next-in-path back-to-place",
    });
    btn.after(back);
  }
  const place = nextUnread(pathId);
  const away =
    place &&
    !(place.book === book && place.chapter === chapter) &&
    !(next && place.book === next.book && place.chapter === next.chapter);
  back.hidden = !away;
  if (away) {
    back.textContent = `↩ Back to my place: ${BOOK_BY_ID[place.book].name} ${place.chapter}`;
    back.onclick = () => goPassage(place.book, place.chapter);
  }
}

// The way into My history: the numbers for every book, the chapters they've visited, and saved verses.
const myBibleCardHtml = () =>
  `<button class="mybible-go to-mybible" id="toMyBible"><span class="mbg-icon" aria-hidden="true">📖</span><span><strong>My history</strong><small>Your progress in every book, where you've been, and saved verses</small></span><span aria-hidden="true">›</span></button>`;

// How far along a study is: nothing yet, "3 read", or once it's a whole percent, "4%".
const howFar = (read, of) =>
  !read ? "" : read / of < 0.01 ? `${read} read` : `${Math.floor((read / of) * 100)}%`;

// Opens My history.
const wireMyBibleCard = () =>
  $("#toMyBible").addEventListener("click", () => {
    setSegment("progress");
    showView("books");
  });

// Quick check on the last chapter read in a part. Nothing until one has been read.
const partCheckHtml = (c) =>
  c
    ? `<button type="button" class="part-check" data-check="${c.book}.${c.chapter}"><strong>Quick check</strong><span class="count">${esc(BOOK_BY_ID[c.book].name)} ${c.chapter} ›</span></button>`
    : "";

// How far along each part is, as one short piece per part, with the part they're in outlined.
const partsBarHtml = (counts, here) =>
  `<div class="parts-bar" role="img" aria-label="${counts.filter((c) => c.read === c.of).length} of ${counts.length} parts finished">${counts
    .map(
      ({ read, of }, i) =>
        `<span${i === here ? ' class="is-here"' : ""}><i style="width:${(read / of) * 100}%"></i></span>`,
    )
    .join("")}</div>`;

// The end of an open part: the part before, back up to the list, and the part after.
const partFootHtml = (stages, i) => {
  const go = (to, words) =>
    stages[to]
      ? `<button type="button" data-part="${to}" aria-label="Part ${to + 1}: ${esc(stages[to].title)}">${words}</button>`
      : "<span></span>";
  return `<div class="part-foot">${go(i - 1, `‹ Part ${i}`)}<button type="button" data-part="all">↑ All parts</button>${go(i + 1, `Part ${i + 2} ›`)}</div>`;
};

// Opens one part and folds the others, so the list stays short, then brings the part's name into view.
function openPart(view, i) {
  const parts = [...view.querySelectorAll("#stageList .stage")];
  parts.forEach((part, n) => (part.open = n === i));
  (parts[i] || view.querySelector("#partsTitle")).scrollIntoView({ block: "start" });
}

// What tapping a chapter in My study path does: "open" it, or "check" it off (or take the check away).
let tapTo = "open";
const tapToHtml = () =>
  `<div class="tap-to" role="group" aria-label="Tap a chapter to"><span>Tap a chapter to:</span>${[
    ["open", "Open it"],
    ["check", "✓ Check it off"],
  ]
    .map(
      ([does, words]) =>
        `<button type="button" data-tap-to="${does}" aria-pressed="${tapTo === does}">${words}</button>`,
    )
    .join("")}</div>`;

// The button for one chapter in My study path.
const chapterButton = (view, { book, chapter }) =>
  view.querySelector(`#stageList [data-b="${book}"][data-c="${chapter}"]`);

// Checks a chapter off right in the path, or takes the check away. Everything stays unfolded, and the chapter
// stays under their finger.
function checkOff(view, button) {
  const { b: book, c } = button.dataset,
    chapter = Number(c),
    wasOpen = [...view.querySelectorAll("details")].map((d) => d.open),
    top = button.getBoundingClientRect().top;
  setDone(book, chapter, !store.isPathRead(store.get("activePath"), book, chapter));
  renderPath();
  view.querySelectorAll("details").forEach((d, i) => (d.open = Boolean(wasOpen[i])));
  const now = chapterButton(view, { book, chapter });
  window.scrollBy(0, now.getBoundingClientRect().top - top);
  now.focus({ preventScroll: true });
}

// Unfolds My study path down to one chapter, and brings it into view.
function showInPath(place) {
  const view = $("#pathView");
  $("#myPath").open = true;
  const button = chapterButton(view, place);
  view.querySelectorAll("#stageList details").forEach((d) => (d.open = d.contains(button)));
  button.scrollIntoView({ block: "center" });
  button.focus({ preventScroll: true });
}

// From the chapter being read to its place in My study path. The way back returns to the same spot.
function seePathFromChapter() {
  const { book, chapter } = store.get("last");
  showView("path", { fromChapter: true });
  if (!$("#myPath")) renderPath(); // a short study was showing
  showInPath({ book, chapter });
}

// Connects the two ways from a chapter to its study's path. Runs once, when the app starts.
export function initStudyPath() {
  ["#pathBanner", "#seePathEnd"].forEach((id) => $(id).addEventListener("click", seePathFromChapter));
}

// Is someone down in My study path, with You're on out of sight above? Then the header offers the way back.
export function inStudyPath() {
  const top = $("#pathView .study-now .sn-top");
  return Boolean(
    top &&
    $("#myPath").open &&
    top.getBoundingClientRect().bottom <= $("#passBar").getBoundingClientRect().bottom,
  );
}

// Back to You're on: folds My study path away again and brings the study they're on into view.
export function goToYoureOn() {
  if (!$("#myPath")) renderPath(); // a short study was showing
  if (!$("#myPath")) return;
  $("#myPath").open = false;
  $("#pathView .study-now").scrollIntoView({ block: "start" });
}

// Which chapters go together, and when their questions come.
const groupLineHtml = ({ name, last, chapters }) =>
  chapters.length > 1
    ? `<p class="sn-today sn-group"><span>💭 ${esc(name)} go together. Questions come after chapter ${last}.</span></p>`
    : "";

// Draws the Bible study page. Before a study is chosen it shows the four to pick from. After that:
//   1. All four studies, between two lines, to switch between.
//   2. The study they're on: Continue, and a button to check that chapter off right here. `justDone` is
//      the chapter they just checked off, shown with Undo.
//   3. My study path, folded until it's tapped, so the page opens calm: their answers in this study, its
//      parts, and My history with its numbers, history and saved verses. Every part starts folded too, and
//      opens to the same three things, in order: its books and chapters, a
//      Quick check, and devotionals to answer right there (js/screens/study-devotionals.js).
//   4. The way into the short Bible studies (js/screens/bible-studies.js).
export function renderPath(justDone = null) {
  const view = $("#pathView");
  if (!justDone && backToShortStudy(view)) return;
  const active = store.get("activePath");
  if (!active) {
    view.innerHTML = `${headerScene(shownLook())}<h1>Bible study</h1>
      <p class="muted">Four ways through the whole Bible. Pick one to start.</p>
      ${pathCardsHtml()}${shortStudiesCardHtml()}${myBibleCardHtml()}${archiveHtml()}`;
    wireShortStudiesCard(view);
    wireMyBibleCard();
    wirePathCards(view);
    wireArchive(view);
    return;
  }
  const p = PATH_BY_ID[active];
  const list = pathChapters(active);
  const done = store.pathReadCount(active);
  const next = nextUnread(active);
  if (Number.isNaN(new Date((store.get("pathStarted") || {})[active]).getTime()))
    store.set("pathStarted", { ...(store.get("pathStarted") || {}), [active]: new Date().toISOString() }); // brought in without a start date
  const plan = store.get("yearPace") ? todayPlan(active) : null;
  const started = store.get("pathStarted")[active];
  const days = Math.floor((Date.now() - new Date(started)) / 86400000); // whole days since starting
  const yearPace = Math.floor((days / 365) * list.length);
  const paceText =
    done >= yearPace
      ? "You're on pace to finish within a year."
      : `${yearPace - done} chapters behind a one-year pace. No pressure: go at your own pace.`;
  // The chapter they checked off last, to remind them where they were.
  const [lastKey] =
    Object.entries(store.get("pathRead")[active] || {}).sort((a, b) => (a[1] < b[1] ? 1 : -1))[0] || [];
  const lastRead = lastKey && !justDone ? keyRef(lastKey).name : "";
  const switcher = `<div class="path-switch" aria-label="All my studies">${PATH_ORDER.map((id) => {
    const d = store.pathReadCount(id),
      t = pathChapters(id).length;
    return `<button class="ps-row${id === active ? " is-active" : ""}" data-study="${id}" data-switch="${id}" aria-pressed="${id === active}"><span class="pc-icon">${PATH_ICONS[id]}</span><small class="ps-kind">${esc(PATH_BY_ID[id].kind)}</small><span class="ps-name">${esc(PATH_BY_ID[id].title)}</span><span class="ps-pct${d / t < 0.01 ? " is-count" : ""}">${howFar(d, t)}</span></button>`;
  }).join("")}</div>`;
  const chapters = (n) => n.toLocaleString("en-US");
  const counts = p.stages.map((_, si) => {
    const inPart = list.filter((c) => c.stage === si);
    return {
      of: inPart.length,
      read: inPart.filter((c) => store.isPathRead(active, c.book, c.chapter)).length,
    };
  });
  view.innerHTML = `${headerScene(shownLook())}
    <section class="four-studies" aria-labelledby="fourTitle">
      <h2 class="study-h" id="fourTitle">My four Bible studies</h2>
      ${switcher}
    </section>
    <section class="study-now" data-study="${active}" aria-label="The study you're on">
      <div class="sn-top"><span class="pc-icon">${PATH_ICONS[active]}</span><div><small>Bible study · ${esc(p.kind)}</small><h1>${esc(p.title)}</h1><small>${esc(p.lens)}</small></div><button type="button" class="sn-about" id="aboutStudy" aria-label="About ${esc(p.title)}">About</button></div>
      <div class="parts-row">${partsBarHtml(counts, next?.stage)}<span class="sn-pct">${howFar(done, list.length)}</span></div>
      ${next ? `<button class="continue-btn" id="continuePath" data-study="${active}">${done ? "Continue" : "Start reading"}: ${esc(BOOK_BY_ID[next.book].name)} ${next.chapter}<small>Part ${next.stage + 1} of ${p.stages.length}: ${esc(p.stages[next.stage].title)}</small></button>` : `<p class="sn-done">You've finished the whole Bible in this study. 🎉</p>`}
      ${justDone ? `<div class="done-line">${doneLineHtml(justDone.book, justDone.chapter)}</div>` : ""}
      ${next ? `<button class="mark-read" id="pathDone"><span class="mr-box" aria-hidden="true"></span><span class="mr-words">Mark ${esc(BOOK_BY_ID[next.book].name)} ${next.chapter} completed</span></button>` : ""}
      <button type="button" class="see-path" id="seePath"><strong>${chapters(done)} of ${chapters(list.length)}</strong> chapters completed <span>See my path ›</span></button>
      ${next ? groupLineHtml(groupAt(active, next.book, next.chapter)) : ""}
      ${lastRead ? `<p class="sn-today"><span>You last finished ${esc(lastRead)}.</span></p>` : ""}
      ${plan ? `<p class="sn-today"><strong>${plan.left ? `Today's reading: ${esc(plan.label)}` : "Today's reading is done ✓"}</strong></p>` : ""}
    </section>
    <details class="my-path" id="myPath" data-study="${active}">
    <summary><span aria-hidden="true">🗺️</span><span><strong>My study path</strong><small>What you've completed in ${esc(p.title)}</small></span></summary>
    <p class="path-count"><strong>${chapters(done)} of ${chapters(list.length)}</strong> chapters checked off in this Bible study</p>
    <p class="margin-says"><em>My Bible, the tab on the right edge, shows everywhere you've read.</em></p>
    ${myAnswersHtml(active)}
    <h2 class="study-h" id="partsTitle">The ${p.stages.length} parts of this study</h2>
    <div id="stageList" data-study="${active}">${p.stages
      .map((s, si) => {
        const chs = list.filter((c) => c.stage === si);
        const n = counts[si].read;
        return `<details class="stage${n === chs.length ? " is-done" : ""}">
        <summary><span class="stage-n" aria-hidden="true">${n === chs.length ? "✓" : si + 1}</span><strong>${esc(s.title)}${next && next.stage === si ? "<small>You're here</small>" : ""}</strong><span class="count">${n} of ${chs.length}</span></summary>
        <p class="about">${esc(s.about)}</p>
        ${s.readings
          .map((r) => {
            const rc = expandReading(r),
              rn = rc.filter((c) => store.isPathRead(active, c.book, c.chapter)).length;
            const here = next && rc.some((c) => c.book === next.book && c.chapter === next.chapter);
            return `<details class="reading"><summary><strong>${esc(readingLabel(r))}${here ? "<small>You're here</small>" : ""}</strong><span class="count">${rn === rc.length ? "✓ Read" : `${rn} of ${rc.length}`}</span></summary>${active === "audience" ? audienceNoteHtml(r.split(" ")[0]) : ""}${tapToHtml()}<div class="chapter-grid">${rc
              .map((c) => {
                const read = store.isPathRead(active, c.book, c.chapter);
                const cls = [
                  read && "is-read",
                  next && next.book === c.book && next.chapter === c.chapter && "is-here",
                ]
                  .filter(Boolean)
                  .join(" ");
                return `<button class="${cls}" data-b="${c.book}" data-c="${c.chapter}" aria-label="${esc(BOOK_BY_ID[c.book].name)} ${c.chapter}${read ? ", read" : ""}">${c.chapter}</button>`;
              })
              .join("")}</div></details>`;
          })
          .join("")}
        ${partCheckHtml(chs.filter((c) => store.isPathRead(active, c.book, c.chapter)).at(-1))}
        ${partDevotionsHtml(active, si)}
        ${partFootHtml(p.stages, si)}
      </details>`;
      })
      .join("")}</div>
    ${myBibleCardHtml()}
    ${next ? `<button class="sn-helps" id="pathHelps"><span aria-hidden="true">📚</span> Reference &amp; Resources for ${esc(BOOK_BY_ID[next.book].name)} ${next.chapter}</button>` : ""}
    <p class="path-note">${plan ? esc(plan.note) : paceText} Started ${fmtDate(started)}.</p>
    <p class="path-note">${esc(p.note)}</p>
    <div class="walk-again"><button class="small" id="walkAgain">Save this study and start over</button></div>
    <div id="walkConfirm"></div>
    ${archiveHtml()}
    </details>
    ${shortStudiesCardHtml()}`;
  wireShortStudiesCard(view);
  wireMyBibleCard();
  wireArchive(view);
  wireStudyDevotionals(view);
  view.querySelectorAll("#stageList .stage > summary").forEach((summary, i) =>
    summary.addEventListener("click", (e) => {
      if (summary.parentElement.open) return; // folding it up needs no help
      e.preventDefault();
      openPart(view, i);
    }),
  );
  view
    .querySelectorAll("[data-part]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        openPart(view, b.dataset.part === "all" ? -1 : Number(b.dataset.part)),
      ),
    );
  view.querySelectorAll("[data-check]").forEach((b) =>
    b.addEventListener("click", () => {
      const [book, chapter] = b.dataset.check.split(".");
      startTrivia("new", { book, chapter: Number(chapter) });
    }),
  );
  // Starting over asks first, and saves this time through with its answers.
  $("#walkAgain").addEventListener("click", () => {
    $("#walkConfirm").innerHTML =
      `<div class="confirm-box">This saves the ${chapters(done)} chapter${done === 1 ? "" : "s"} you've checked off and your devotional answers under My saved studies, to look back on any time. Then ${esc(p.title)} starts from the beginning, with blank questions. Your journal, notes and saved verses stay as they are.
      <div class="row"><button class="continue-btn" id="walkYes">Save it and start over</button><button class="quiet-link" id="walkNo">Keep going instead</button></div></div>`;
    $("#walkYes").addEventListener("click", async () => {
      await startOver(active);
      renderPath();
      updatePathBits();
      celebrate();
      welcomeToStudy();
    });
    $("#walkNo").addEventListener("click", () => {
      $("#walkConfirm").innerHTML = "";
    });
  });
  $("#continuePath")?.addEventListener("click", () => {
    goPassage(next.book, next.chapter);
  });
  // Checks the next chapter off without opening it, for people who read it in a printed Bible.
  $("#pathDone")?.addEventListener("click", () => {
    setDone(next.book, next.chapter, true);
    renderPath(next);
  });
  view.querySelector("[data-undo-done]")?.addEventListener("click", () => {
    setDone(justDone.book, justDone.chapter, false);
    renderPath();
  });
  // The same chapter, with its study helps already pulled out.
  $("#pathHelps")?.addEventListener("click", async () => {
    await goPassage(next.book, next.chapter);
    showRefList();
  });
  view.querySelectorAll("[data-b]").forEach((b) =>
    b.addEventListener("click", () => {
      if (tapTo === "check") checkOff(view, b);
      else goPassage(b.dataset.b, Number(b.dataset.c));
    }),
  );
  view.querySelectorAll("[data-tap-to]").forEach((b) =>
    b.addEventListener("click", () => {
      tapTo = b.dataset.tapTo;
      view
        .querySelectorAll("[data-tap-to]")
        .forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.tapTo === tapTo)));
    }),
  );
  $("#aboutStudy").addEventListener("click", aboutStudy);
  $("#seePath").addEventListener("click", () => showInPath(next || list.at(-1)));
  view.querySelectorAll("[data-switch]").forEach((b) =>
    b.addEventListener("click", () => {
      store.startPath(b.dataset.switch);
      updatePathBits();
      renderMargin();
      renderPath();
      welcomeToStudy();
    }),
  );
}

const DAY = 86400000;

// Did this happen today?
const isToday = (iso) => iso && new Date(iso).toDateString() === new Date().toDateString();

// Spreads the chapters still unread over the days left in the year. If you fall
// behind, the daily amount grows a little; if you read ahead, it shrinks.
export function todayPlan(pathId) {
  const list = pathChapters(pathId);
  const reads = store.get("pathRead")[pathId] || {};
  // A path brought in from another device may have no start date yet: count from today.
  let started = new Date((store.get("pathStarted") || {})[pathId]).getTime();
  if (!Number.isFinite(started)) {
    started = Date.now();
    store.set("pathStarted", { ...(store.get("pathStarted") || {}), [pathId]: new Date().toISOString() });
  }
  const end = started + 365 * DAY;
  const daysLeft = Math.max(1, Math.ceil((end - Date.now()) / DAY));
  const readToday = Object.values(reads).filter(isToday).length;
  const unread = list.filter((c) => !reads[`${c.book}.${c.chapter}`]);
  const remainingAtStart = unread.length + readToday;
  const perDay = Math.max(1, Math.ceil(remainingAtStart / daysLeft));
  const left = Math.max(0, perDay - readToday);
  const chunk = unread.slice(0, left);
  const label = chunk.length ? describeRun(chunk) : "";
  const note =
    Date.now() > end
      ? ` Your year is up, and that's fine: ${unread.length} chapters to go.`
      : ` About ${perDay} chapter${perDay === 1 ? "" : "s"} a day finishes this study by ${fmtDate(new Date(end).toISOString())}.`;
  return { left, label, note, perDay };
}

// Joins chapters that follow each other: "Genesis 1–3, Psalm 90".
function describeRun(chs) {
  const groups = [];
  for (const c of chs) {
    const g = groups[groups.length - 1];
    if (g && g.book === c.book && g.to === c.chapter - 1) g.to = c.chapter;
    else groups.push({ book: c.book, from: c.chapter, to: c.chapter });
  }
  return groups
    .map((g) => `${BOOK_BY_ID[g.book].name} ${g.from}${g.to > g.from ? `–${g.to}` : ""}`)
    .join(", ");
}

// Moving between the main pages, and keeping the menu bar where it belongs while scrolling.
import { briefName } from "../core/books.js";
import { $ } from "../core/dom.js";
import { store } from "../core/store.js";
import { hideJustWritten } from "./answer-box.js";
import { initBackButton } from "./back-button.js";
import { loadPlanVersionsOnce } from "./bible-versions.js";
import { buddy, showPassageMood } from "./buddy-visits.js";
import { renderHome } from "./home.js";
import { closeLockCard } from "./journal-lock.js";
import { renderNotesList } from "./my-notes.js";
import { renderMyStudy, segment, setSegment, showKeepReading } from "./my-reading.js";
import { goPassage, isOpenPassage } from "./open-passages.js";
import { chooseSegment, sameAsLeft, settleAt, spotOn } from "./page-spot.js";
import { goToPlace, savePlace } from "./place.js";
import { samePlace } from "./read-modes.js";
import { markReadMode, refName } from "./reader.js";
import { setRefDrawer } from "./resources.js";
import { renderSetupCard } from "./setup.js";
import { goToYoureOn, inStudyPath, renderPath } from "./study-paths.js";
import { closeSettingsGroups } from "./settings-layout.js";
import { welcomeToStudy } from "./study-welcome.js";
import { renderSermons } from "./sunday-sermons.js";
import { keepLesson, renderTeaching } from "./teaching-page.js";

// Shows one of the main pages. Step by step:
//   1. Put away anything open, and save the reading place.
//   2. Hide every page but this one, and light up its button.
//   3. Draw the page fresh.
// `fresh` is for the Read button: it goes to the Bible text itself, not on from the page being left.
// `fromChapter` is for looking up a chapter in My study path: the way back then names that chapter.
export function showView(name, { fresh = false, fromChapter = false } = {}) {
  hideJustWritten();
  rememberPage(name, fresh);
  if (fromChapter && trail.at(-1)?.name === "read") trail.at(-1).lookedUp = true;
  drawView(name);
  showWayBack(); // again, now that the page is drawn
}

// The pages opened one after another, and how each was left, so ✕ Close and the way back beside Jump
// can go to the one before. Home is where people start from, so arriving there begins the trail again.
let trail = [], // [{ name: "read", y: 1200, passage }, { name: "notes", y: 0, ... }] (see page-spot.js)
  pageNow = "";

const NAMES = {
  books: "My history",
  path: "Bible study",
  journal: "Journal",
  notes: "My Notes",
  teaching: "Lessons",
  sermons: "Sermons",
  settings: "Settings",
};

// Adds the page being left to the trail, unless it's a page they were already on, or it's closing.
//   To Home: the trail begins again.
//   To the Bible text: from the Read button it goes back to how it was when they were last reading.
//     From anywhere else a chapter was picked there, so that page is the way back.
//   To a page already on the trail: back to that point. From the Bible text, that chapter is the way back.
function rememberPage(name, fresh) {
  if (name !== pageNow && pageNow) {
    const left = { ...spotOn(pageNow), inPath: pageNow === "path" && inStudyPath() },
      reading = trail.map((p) => p.name).lastIndexOf("read"),
      before = trail.findIndex((p) => p.name === name);
    if (name === "home" || (name === "read" && pageNow === "home")) trail = [];
    else if (name === "read" && fresh) trail.length = Math.max(reading, 0);
    else if (name === "read" || before < 0) trail.push(left);
    else {
      trail.length = before;
      if (left.name === "read") {
        if (trail.at(-1)?.name === "read") trail.pop();
        trail.push(left);
      }
    }
  }
  pageNow = name;
  $("#pageClose").hidden = name === "home" || name === "read";
  showWayBack();
}

// On the Bible study page to look up the chapter they were reading?
const lookingUp = () => pageNow === "path" && Boolean(trail.at(-1)?.lookedUp);

// The way back, first in the row under the header. It always says where it goes:
//   While reading a chapter picked on another page: "‹ My history". From down in My study path it's
//     "‹ My study path".
//   In My study path to look up the chapter being read: "‹ Genesis 2".
//   Down in My study path, or on My history: "‹ Bible study", to the study they're on.
function showWayBack() {
  const button = $("#wayBack"),
    from = trail.at(-1),
    studying = Boolean(store.get("activePath"));
  let to = "";
  if (pageNow === "read") to = from?.inPath ? "My study path" : NAMES[from?.name];
  else if (lookingUp()) to = refName(from.passage);
  else if (studying && (pageNow === "books" || (pageNow === "path" && inStudyPath()))) to = NAMES.path;
  button.hidden = !to;
  if (!to) return;
  button.querySelector("strong").textContent = `‹ ${to}`;
  button.setAttribute("aria-label", `Back to ${to}`);
}

// What the way back does: from a chapter, to the page before; from anywhere else, to the study they're on.
function goWayBack() {
  if (pageNow === "read" || lookingUp()) {
    closePage();
    return;
  }
  if (pageNow !== "path") showView("path");
  goToYoureOn();
}

// Where someone is now, for something that leads them around the app and then brings them back.
export const whereNow = () => ({ trail: [...trail], here: spotOn(pageNow) });

// Changing Bibles: the pages behind this one belong to the other Bible, so the way back begins again,
// or picks up where it was before.
export function setTrail(before = []) {
  trail = [...before];
  showWayBack();
}

// Brings them back to a place kept by whereNow.
export function goBackTo({ trail: before, here }) {
  trail = [...before, here];
  closePage();
}

// ✕ Close, and the way back: to the page before, just as they left it.
function closePage() {
  const back = trail.pop() || { name: "home", y: 0 };
  pageNow = ""; // the page being closed isn't part of the trail
  if (back.name === "home") showView("home");
  else if (back.name === "read") {
    backToReading(back);
    return;
  } else {
    const same = sameAsLeft(back); // asked first: choosing the tab changes the answer
    chooseSegment(back);
    rememberPage(back.name);
    drawView(back.name, same);
    settleAt(back);
  }
  window.scrollTo(0, back.y);
  lastY = window.scrollY; // the app moved the page, not the reader
}

// Back to the Bible text. If another chapter was opened since, from a list, the one they left is still
// open beside it.
function backToReading({ passage, y }) {
  const was = store.get("last");
  if (!samePlace(passage, was) && isOpenPassage(passage)) {
    goPassage(passage.book, passage.chapter).then(() => {
      if (!samePlace(store.get("last"), passage)) return; // gone on to another already
      window.scrollTo(0, y);
      lastY = window.scrollY;
    });
    return;
  }
  goToPlace();
  if (!samePlace(store.get("last"), was) || !samePlace(passage, was)) return; // read further, maybe on another device
  window.scrollTo(0, y);
  lastY = window.scrollY;
}

// The words on the browser's tab, such as "John 3 · Bible Study".
const nameBrowserTab = (page) => {
  document.title = page ? `${page} · Bible Study` : "Bible Study";
};

// Draws the page itself, or with `asLeft`, shows it again as it was.
function drawView(name, asLeft = false) {
  if (name !== "settings") {
    closeLockCard();
    closeSettingsGroups();
  }
  document.querySelector(".written-sheet[open]")?.close();
  savePlace();
  keepLesson();
  setRefDrawer(false);
  setBarsAway(false);
  // The Journal button opens straight onto the journal, without the rest of My history above it.
  if (name === "journal") {
    setSegment("journal");
    drawView("books", asLeft);
    markNav("journal");
    document.body.classList.add("journal-only");
    $("#topTitle").textContent = "Journal";
    nameBrowserTab("Journal");
    return;
  }
  document.body.classList.remove("journal-only");
  document.querySelectorAll(".view").forEach((v) => {
    v.hidden = v.id !== `view-${name}`;
  });
  markNav(name);
  document.body.dataset.view = name;
  markReadMode();
  setTimeout(() => {
    try {
      buddy.stepAside(true);
    } catch {
      /* he isn't here yet */
    }
  }, 350);
  // Buddy keeps you company: journaling while you journal, reading while you read.
  setTimeout(() => {
    try {
      if (document.body.dataset.view === name)
        buddy.mirror(name === "books" && segment === "journal" ? "journal" : name);
    } catch {
      /* he isn't here yet */
    }
  }, 1800);
  $("#topTitle").textContent = name === "home" ? "Home" : NAMES[name] || "";
  nameBrowserTab(name === "read" ? $("#refLabel").textContent : NAMES[name]);
  if (name === "books") showKeepReading();
  if (asLeft) return;
  if (name === "notes") renderNotesList();
  if (name === "teaching") renderTeaching();
  if (name === "read") showPassageMood();
  if (name === "home") renderHome();
  if (name === "books") renderMyStudy();
  if (name === "path") {
    renderPath();
    welcomeToStudy();
  }
  if (name === "sermons") renderSermons();
  if (name === "settings") {
    renderSetupCard();
    loadPlanVersionsOnce();
  }
  window.scrollTo(0, 0);
}

// Lights up the menu button for the page that's open.
export function markNav(name) {
  if (name === "books") name = "path"; // My history lives under Bible study
  document.querySelectorAll(".tabbar button, #gearBtn").forEach((b) => {
    if (b.dataset.view === name) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
}

// On iPad and other wide screens the menu is a rail down the left side instead of a bar.
const railMedia = matchMedia("(min-width: 700px) and (min-height: 500px)");

// True on wide screens, where the menu runs down the side.
export const railMode = () => railMedia.matches;

// Scrolling down through the Bible text, or a Bible study, slides the top and bottom menus away; scrolling up a
// little, or tapping the small Menu tab, brings them back. iPads keep their side menu.
const hidesBars = ["read", "path"];
let lastY = 0,
  upBy = 0;

// Slides the top and bottom bars away for more reading room, or brings them back.
export function setBarsAway(away) {
  document.body.classList.toggle("bars-away", away);
  const tab = document.getElementById("pullTab");
  if (tab) tab.hidden = !away;
}

// Keep page content clear of the bottom menu, whatever its real height on this device.
// (--menu-h is the menu alone. --tabbar-total also counts a sermon playing along the bottom.)
const measureBar = () => {
  const tall = railMode()
    ? "0px"
    : `${Math.ceil(document.querySelector(".tabbar").getBoundingClientRect().height)}px`;
  ["--menu-h", "--tabbar-total"].forEach((name) => document.documentElement.style.setProperty(name, tall));
};

// The header's real height, and how far it slides up while reading so only Open passages stays.
const measureTop = () => {
  const top = document.querySelector(".topbar"),
    row = document.getElementById("passBar"),
    css = document.documentElement.style;
  if (!top.offsetHeight) return;
  css.setProperty("--top-h", `${top.offsetHeight}px`);
  css.setProperty("--top-slide", `${row.offsetHeight ? row.offsetTop : top.offsetHeight}px`);
};

// The bottom buttons stay pinned to the bottom edge of what's on screen. iPad and iPhone
// Safari sometimes leave a "fixed" bar floating above the bottom (after the keyboard closes,
// or as the address bar grows and shrinks), with the page showing underneath it. So we
// measure where the screen's visible bottom really is and move the bar onto it, every time
// the visible area changes. While someone is typing, the bar steps aside for the keyboard.
const tabbarEl = document.querySelector(".tabbar");
const barProbe = Object.assign(document.createElement("div"), { className: "bar-probe" });

// Is someone typing just now?
export const typingField = () => {
  const a = document.activeElement;
  return Boolean(
    a &&
    (/^(TEXTAREA|SELECT)$/.test(a.tagName) ||
      (a.tagName === "INPUT" && !/^(checkbox|radio|button|submit|range|color|file)$/.test(a.type)) ||
      a.isContentEditable),
  );
};

// Opened from its icon the app has the whole screen, with none of Safari's bars. Yet on a closed iPhone Duo the
// phone can think part of the screen is covered. Scrolling then slides everything pinned in place (the top bar,
// the menu, windows) up by that much, off the top and away from the bottom. How far it has slid, or 0.
const fromIcon = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const slidBy = (vv) => (fromIcon ? Math.max(0, Math.round(vv.offsetTop)) : 0);

// Moves everything pinned back down by that much (styles/layout.css, "slid").
let slid = 0;
function undoSlide(by) {
  if (by === slid) return;
  if (by && !slid) measureAgain();
  slid = by;
  document.documentElement.classList.toggle("slid", by > 0);
  document.documentElement.style.setProperty("--slid", `${by}px`);
}

// Asks the phone to measure the screen again, by changing the page's size rule and putting it back.
const sizeRule = document.querySelector('meta[name="viewport"]');
const SIZE_RULE = sizeRule.content;
function measureAgain() {
  sizeRule.content = `${SIZE_RULE}, minimum-scale=1`;
  requestAnimationFrame(() => (sizeRule.content = SIZE_RULE));
}

// Keeps the bottom menu at the bottom of what's visible, even when Safari moves things around.
function pinTabbar() {
  const typing = typingField();
  document.documentElement.classList.toggle("typing", typing);
  const vv = window.visualViewport;
  if (!vv || typing || vv.scale > 1.05) {
    undoSlide(0);
    tabbarEl.style.transform = "";
    return;
  } // zoomed in: leave it be
  undoSlide(slidBy(vv));
  if (railMode()) {
    tabbarEl.style.transform = "";
    return;
  }
  // Where "bottom: 0" lands, and where the visible screen really ends (same coordinates).
  const anchored = barProbe.getBoundingClientRect().top;
  const tall = fromIcon ? Math.max(vv.height, anchored) : vv.height;
  const shift = Math.round(vv.offsetTop + tall - anchored);
  tabbarEl.style.transform = shift && Math.abs(shift) < 800 ? `translateY(${shift}px)` : "";
}

let pinQueued = false;

// Pins the menu on the next frame, however many times it's asked.
const pinSoon = () => {
  if (pinQueued) return;
  pinQueued = true;
  requestAnimationFrame(() => {
    pinQueued = false;
    pinTabbar();
  });
};

// Other screens tell this one when they moved the page themselves.
export const setLastY = (value) => {
  lastY = value;
};

// ✕ Close is always at the far right: after the round buttons where the top bar is one line, and beside
// the book's name on phones, where that name has a line of its own.
const oneLineBar = matchMedia("(min-width: 700px), (min-width: 500px) and (max-height: 499.98px)");
// There too, the arrows for the chapter before and after go up a line, so the book, Adult or Kids and the
// version share theirs.
const placeButtons = () => {
  const oneLine = oneLineBar.matches;
  $(oneLine ? ".top-actions" : ".top-ref").append($("#pageClose"));
  if (oneLine) {
    $("#refButton").before($("#topPrev"));
    $("#refButton").after($("#topNext"));
  } else $("#topTitle").after($("#topPrev"), $("#topNext"));
};

// The book's name at the top, or a shorter one ("1 Thess 5") when the whole of it has no room.
export function fitBookName() {
  const label = $("#refLabel");
  label.dataset.brief = briefName(label.textContent);
  label.classList.remove("is-brief");
  label.classList.toggle("is-brief", label.scrollWidth > label.clientWidth + 1);
}

// A little of the look's picture shows in the top bar once the page's own has scrolled out of sight
// (.past-picture in styles/looks.css). Read's picture is behind its first lines, not in a header.
const PICTURE_ON_READ = 260;
const watchPicture = () => {
  const scene = [...document.querySelectorAll("main .view:not([hidden]) :is(.scene-band, .scene)")].find(
    (el) => el.offsetHeight,
  );
  const past = scene
    ? scene.getBoundingClientRect().bottom <= document.querySelector(".topbar").getBoundingClientRect().bottom
    : window.scrollY > PICTURE_ON_READ;
  document.body.classList.toggle("past-picture", past);
  showPlainBar();
};

// The full screen button beside the open passages: puts the look's picture away, or brings it back.
// The choice is saved, so it stays that way the next time.
function showPlainBar() {
  const plain = store.get("plainBar") === true;
  document.body.classList.toggle("plain-bar", plain);
  $("#plainBar").setAttribute("aria-pressed", String(plain));
}

// Connects the menu, and keeps it in place as the page scrolls or turns.
// Runs once, when the app starts.
export function initNavigation() {
  document
    .querySelectorAll(".tabbar button[data-view]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        b.dataset.view === "read" ? goToPlace({ fresh: true }) : showView(b.dataset.view),
      ),
    );
  $("#gearBtn").addEventListener("click", () => showView("settings"));
  $("#pageClose").addEventListener("click", closePage);
  initBackButton(closePage);
  $("#plainBar").addEventListener("click", () => {
    store.set("plainBar", store.get("plainBar") !== true);
    showPlainBar();
  });
  showPlainBar();
  $("#wayBack").addEventListener("click", goWayBack);
  $("#pathView").addEventListener("toggle", showWayBack, true); // folding My study path up or down
  placeButtons();
  oneLineBar.addEventListener("change", placeButtons);
  if ("ResizeObserver" in window) {
    const watch = new ResizeObserver(fitBookName);
    watch.observe($(".topbar"));
    document.querySelectorAll(".top-ref .version-switch, .type-switch").forEach((el) => watch.observe(el));
  }
  // Scrolling down hides the bars; scrolling back up brings them out.
  window.addEventListener(
    "scroll",
    () => {
      if (pageNow === "path") showWayBack();
      const y = window.scrollY,
        dy = y - lastY;
      lastY = y;
      const reading = hidesBars.includes(document.body.dataset.view);
      if (
        !reading ||
        railMode() ||
        store.get("focusRead") === false ||
        document.documentElement.classList.contains("typing")
      ) {
        if (document.body.classList.contains("bars-away")) setBarsAway(false);
        return;
      }
      if (dy > 6 && y > 160) {
        upBy = 0;
        if (!document.body.classList.contains("bars-away")) setBarsAway(true);
      } else if (dy < 0) {
        upBy -= dy;
        if (upBy > 40 || y < 80) setBarsAway(false);
      }
    },
    { passive: true },
  );
  document.getElementById("pullTab")?.addEventListener("click", () => {
    upBy = 0;
    setBarsAway(false);
  });
  if ("ResizeObserver" in window) new ResizeObserver(measureTop).observe(document.querySelector(".topbar"));
  if ("ResizeObserver" in window) new ResizeObserver(measureBar).observe(document.querySelector(".tabbar"));
  railMedia.addEventListener?.("change", () => {
    measureBar();
    pinTabbar();
    buddy?.place();
  });
  barProbe.setAttribute("aria-hidden", "true");
  document.body.append(barProbe);
  window.visualViewport?.addEventListener("resize", pinSoon);
  window.visualViewport?.addEventListener("scroll", pinSoon);
  addEventListener("scroll", pinSoon, { passive: true });
  addEventListener("scroll", watchPicture, { passive: true });
  addEventListener("resize", pinSoon);
  addEventListener("orientationchange", () => [100, 400, 900].forEach((ms) => setTimeout(pinTabbar, ms)));
  addEventListener("pageshow", pinSoon);
  document.addEventListener("focusin", pinSoon);
  // When the keyboard closes, Safari can leave the page shifted: settle it, then re-pin.
  document.addEventListener("focusout", () =>
    setTimeout(() => {
      if (typingField()) return;
      window.scrollTo(window.scrollX, window.scrollY);
      [0, 250, 700].forEach((ms) => setTimeout(pinTabbar, ms));
    }, 60),
  );
  setInterval(() => {
    if (!document.hidden) pinTabbar();
  }, 1500);
  // No pinch zoom: the app has its own text size (Settings). A stuck zoom is hard to undo.
  ["gesturestart", "gesturechange"].forEach((t) =>
    document.addEventListener(t, (e) => e.preventDefault(), { passive: false }),
  );
  // A computer's trackpad pinch arrives as a wheel with ctrlKey while no Ctrl key is down. Ctrl and the wheel
  // still change the browser's own text size, and a page already zoomed in can be pinched back out.
  let ctrlDown = false;
  ["keydown", "keyup"].forEach((t) => addEventListener(t, (e) => (ctrlDown = e.ctrlKey), true));
  addEventListener("blur", () => (ctrlDown = false));
  addEventListener(
    "wheel",
    (e) => {
      const pinch = e.ctrlKey && !ctrlDown && Math.abs(e.deltaY) < 50, // a mouse wheel's steps are bigger
        zoomedIn = window.visualViewport?.scale > 1;
      if (pinch && !(zoomedIn && e.deltaY > 0)) e.preventDefault();
    },
    { passive: false },
  );
  // If the page was ever left zoomed or slid sideways, put it back.
  addEventListener("orientationchange", () =>
    setTimeout(() => {
      if (window.scrollX) window.scrollTo(0, window.scrollY);
    }, 300),
  );
  pinTabbar();
}

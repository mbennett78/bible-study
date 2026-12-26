// Help and guide: tips for the page on screen, the user guide and What's new.
import { GUIDE, QUICK_GUIDE, guideHtml, quickGuideHtml } from "../content/guide.js";
import { recentNews } from "../content/whatsnew.js";
import { $, esc } from "../core/dom.js";
import { printPages } from "./printing.js";
import { startTour } from "./tour.js";

/* ---------- ❓ Help: tips for the screen you're on, and the tour ---------- */

// Settings stays short: each group folds into one row with a line saying what's inside, and
// only one group is open at a time. All start folded, so every one can be seen at a glance.
// Each has an icon and one of the look's four study colors.
const SET_HINTS = {
  "sg-look": ["🎨", "Looks, text size, light or dark"],
  "sg-reading": ["📖", "Read aloud, study helps"],
  "sg-you": ["👤", "Password, Bible version"],
  "sg-buddy": ["🙂", "His name and answers"],
  "sg-help": ["⭐", "Guides, the tour, what's new"],
  "sg-device": ["📱", "Home screen, backup"],
  "sg-about": ["ℹ️", "About, family organizer"],
};

function foldOthers(box) {
  document.querySelectorAll("#view-settings details.set-group[open]").forEach((d) => {
    if (d !== box) d.open = false;
  });
}

// "Saved ✓": a short note each time a setting changes, so it feels done.
export function savedNote(text = "Saved ✓", ms = 1600) {
  let el = document.querySelector(".saved-note");
  if (!el) {
    el = Object.assign(document.createElement("div"), { className: "saved-note" });
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  el.textContent = text;
  el.classList.remove("show");
  void el.offsetWidth;
  el.classList.add("show");
  clearTimeout(savedNote.t);
  savedNote.t = setTimeout(() => el.classList.remove("show"), ms);
}

// Opens whichever Settings group holds this spot (for links that take you to a setting).
export function revealSetting(el) {
  const d = el?.closest?.("details.set-group");
  if (d && !d.open) {
    foldOthers(d);
    d.dataset.sought = "1";
    d.open = true;
  }
  return el;
}

const HELP = {
  home: [
    "Home",
    [
      "Read the Bible opens the book tiles: tap a book, then a chapter.",
      'The verse of the day is new each day. Tap "Choose what shows" to add a psalm and proverb, a question or a prayer.',
      "Tap Read in the menu to go back to where you left off.",
      "Bible study in the menu has the four studies. Journal, Notes and Games are there too.",
      "On a phone, Settings is the ⚙️ at the top. On an iPad, it's in the side menu.",
    ],
  ],
  read: [
    "Reading",
    [
      "Tap the book name at the top to pick a book, chapter and verse. The ‹ › arrows go to the last or next chapter.",
      "Tap Read aloud to hear the chapter. The part being read is highlighted. A− and A+ beside it make the words smaller or larger.",
      "Tap any word for its meaning and the Hebrew or Greek.",
      "The four buttons above the text open Setting the stage, Background, Cross-references, and When and where (with the map). ✕ always brings you back.",
      "The row under the header stays in view while you read: Jump, and your open passages. Your spot is saved whenever you go to another passage. Tap a name to go back to the same verse.",
      "Split screen opens on Verse by verse. Tap that name to read another open passage there instead, so you see both at once.",
      "Two tabs on the right edge pull out: Reference & Resources, and My Bible, the book list that shows what you've finished, started and not read yet. Tap a tab again to put it away and have more room to read.",
      "Reference & Resources starts with Background and history, the maps, and Setting the stage. Under them are Verse by verse, Scholars and views, Cross-references, Key words, Strong's, your notes, Find a verse, Sources and Print. ‹ All resources, at the top, always takes you back to the list.",
    ],
  ],
  books: [
    "My reading",
    [
      "Tap Keep reading to go back to where you were, or tap any book and then a chapter to read it.",
      "Books shows how much of each book you've read.",
      "History shows chapters you've visited. Favorites are chapters you starred.",
      "Journal holds your daily journal and every chapter journal, with prayers and thanks.",
    ],
  ],
  path: [
    "Bible study",
    [
      "Pick one of the four studies at the top. Tap My reading to see what you've read, your history and your saved verses.",
      "Your current study, section by section. Tap a chapter to read it.",
      "Switch studies at the top any time. Each one keeps its own place.",
    ],
  ],
  settings: [
    "Settings",
    [
      "Settings is sorted into color buttons. Tap one to open it.",
      "Appearance: change the look, make the words or buttons bigger, and pick a light or dark screen.",
      "Reading and listening: read aloud, tap-a-word, and the Bible keys.",
      "You and your account: your Bible version, password and journal passcode.",
      "Study buddy: rename him, hide him, and choose how he answers.",
      "Help and guide: the user guide, which can be printed, and the tour.",
    ],
  ],
};
const helpSheet = document.createElement("dialog");
function openHelp() {
  const view = document.body.dataset.view || "home";
  const [title, tips] = HELP[view] || HELP.home;
  helpSheet.innerHTML = `<div class="wb-icon" aria-hidden="true">❓</div><h2>Help: ${esc(title)}</h2>
    <ul class="help-tips">${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <button type="button" class="big-btn" id="helpTour">🧭 Take the tour</button>
    <button type="button" class="wb-new" id="helpClose">Close</button>
    <p class="muted small-print">Still stuck? Ask the person who gave you the app, or ask the Bible helper under any chapter.</p>`;
  helpSheet.showModal();
  helpSheet.scrollTop = 0; // on a short screen, start at the top, not at the first button
  $("#helpClose").addEventListener("click", () => helpSheet.close());
  $("#helpTour").addEventListener("click", () => {
    helpSheet.close();
    startTour();
  });
}

// Sets up this part of the page when the app opens. app.js calls these in order.
export function initHelp() {
  // Settings: the user guide at the top, and quick jumps to each group of settings.
  $("#guideList").innerHTML = GUIDE.map(
    (g) =>
      `<details class="guide-topic" data-guide="${g.id}"><summary><span aria-hidden="true">${g.icon}</span> ${esc(g.title)}</summary><ul>${g.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>`,
  ).join("");
  $("#quickGuideList").innerHTML = QUICK_GUIDE.map(
    (g) =>
      `<details class="guide-topic"><summary><span aria-hidden="true">${g.icon}</span> ${esc(g.title)}</summary><ul>${g.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>`,
  ).join("");
  $("#printQuickGuide").addEventListener("click", () =>
    printPages(quickGuideHtml(esc), "guide", "Quick Guide"),
  );
  $("#printGuide").addEventListener("click", () => printPages(guideHtml(esc), "guide", "User Guide"));
  // What's new: a list in Settings, for anyone who goes looking. Updates never announce themselves.
  $("#newsList").innerHTML = recentNews().length
    ? ""
    : `<p class="muted small-print">No updates in the last 30 days.</p>`;
  $("#newsList").innerHTML += recentNews()
    .map(
      (n) =>
        `<details class="guide-topic"><summary><span aria-hidden="true">✨</span> ${esc(n.title)} <small class="muted">(${esc(new Date(`${n.id}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" }))})</small></summary><ul>${n.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>`,
    )
    .join("");
  document.querySelectorAll("#view-settings h2.settings-group").forEach((h, i) => {
    const items = [];
    for (let n = h.nextElementSibling; n && !n.matches("h2.settings-group"); n = n.nextElementSibling)
      items.push(n);
    const box = Object.assign(document.createElement("details"), { className: "set-group" });
    box.dataset.group = h.id;
    box.dataset.tone = (i % 4) + 1;
    const sum = document.createElement("summary");
    h.before(box);
    sum.innerHTML = `<span class="sg-icon" aria-hidden="true">${SET_HINTS[h.id][0]}</span><span class="sg-words"><small>${esc(SET_HINTS[h.id][1])}</small></span>`;
    sum.lastElementChild.prepend(h);
    box.append(sum, ...items);
    // A Done button at the end of each group, so changes feel finished (they are kept as they're made).
    box.insertAdjacentHTML(
      "beforeend",
      `<div class="set-done"><button type="button" class="big-btn set-done-btn">✓ Done</button><small>Changes are saved the moment you make them.</small></div>`,
    );
    box.querySelector(".set-done-btn").addEventListener("click", () => {
      box.open = false;
      savedNote("All changes saved ✓");
      sum.scrollIntoView({ block: "nearest" });
      sum.focus?.();
    });
    box.addEventListener("toggle", () => {
      if (!box.open) return;
      foldOthers(box);
      if (box.dataset.sought) {
        delete box.dataset.sought;
        return;
      } // a link is taking them to one spot in it
      if (box.getBoundingClientRect().top < 60) box.scrollIntoView({ block: "start" });
    });
  });
  $("#view-settings").addEventListener("change", (e) => {
    if (e.target.matches("input:not([type=file]):not([type=password]), select, textarea")) savedNote();
  });
  helpSheet.className = "welcome-back help-sheet";
  helpSheet.setAttribute("aria-label", "Help");
  document.body.append(helpSheet);
  $("#helpBtn").addEventListener("click", openHelp);
}

// Help: tips for the page on screen, the user guide and What's new.
import { GUIDE, QUICK_GUIDE, guideHtml, quickGuideHtml } from "../content/guide.js";
import { recentNews } from "../content/whatsnew.js";
import { $, esc } from "../core/dom.js";
import { printPages } from "./printing.js";
import { startTour } from "./tour.js";

// The tips for each screen: a title, then a few lines.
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
      "The row under the header stays in view while you read: Jump, your open passages, and three ways to read: Bible only, Study Bible and Split screen. Tap one any time; you stay at your verse. Your spot is saved whenever you go to another passage. Tap a name to go back to the same verse.",
      "Split screen opens on Verse by verse. Tap Bible only, Study Bible or ✕ to close it. Tap that name to read another open passage there instead, so you see both at once. The small picture button beside ✕ moves it below the text or to the right.",
      "Tap Mark completed under the last verse when you finish a chapter. Undo is right there, and at the top of the chapter.",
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
      "Settings is sorted into color buttons. Tap one, then tap the part you want. Each part shows what it's set to now.",
      "Appearance: change the look, make the words or buttons bigger, and pick a light or dark screen.",
      "Reading: your Bible version, read aloud, and tap-a-word.",
      "Account: your password, name and privacy passcode.",
      "Buddy: rename him, quiet him or hide him, and choose how he answers.",
      "Help: the guides, which can be printed, and the tour.",
    ],
  ],
};
const helpSheet = document.createElement("dialog");

// The ? button: tips for the screen that's open, and a button for the tour.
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

// Fills in Settings, Help, and sets up the ? button.
export function initHelp() {
  // Settings, Help: the full guide and the quick guide, a fold for each topic.
  const fold = (icon, title, tips, id = "") =>
    `<details class="guide-topic"${id ? ` data-guide="${id}"` : ""}><summary><span aria-hidden="true">${icon}</span> ${title}</summary><ul>${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>`;
  $("#guideList").innerHTML = GUIDE.map((g) => fold(g.icon, esc(g.title), g.tips, g.id)).join("");
  $("#quickGuideList").innerHTML = QUICK_GUIDE.map((g) => fold(g.icon, esc(g.title), g.tips)).join("");
  $("#printQuickGuide").addEventListener("click", () =>
    printPages(quickGuideHtml(esc), "guide", "Quick Guide"),
  );
  $("#printGuide").addEventListener("click", () => printPages(guideHtml(esc), "guide", "User Guide"));
  // What's new: a list in Settings, for anyone who goes looking. Updates never announce themselves.
  const day = (id) =>
    new Date(`${id}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  $("#newsList").innerHTML =
    recentNews()
      .map((n) => fold("✨", `${esc(n.title)} <small class="muted">(${esc(day(n.id))})</small>`, n.items))
      .join("") || `<p class="muted small-print">No updates in the last 30 days.</p>`;

  helpSheet.className = "welcome-back help-sheet";
  helpSheet.setAttribute("aria-label", "Help");
  document.body.append(helpSheet);
  $("#helpBtn").addEventListener("click", openHelp);
}

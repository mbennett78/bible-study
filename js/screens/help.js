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
      "Read the Bible: tap a book, then a chapter.",
      "Read, in the menu, goes back to where you left off.",
      'The verse of the day is new each day. Tap "Choose what shows" to add a psalm and proverb, a question or a prayer.',
      "On a phone, Settings is the ⚙️ at the top. On an iPad or computer, it's in the side menu.",
    ],
  ],
  read: [
    "Reading",
    [
      "The book name at the top picks a book, chapter and verse. The ‹ › arrows go to the last or next chapter.",
      "Bible only shows just the words. Study Bible adds the study buttons. Split screen puts notes, or another passage, beside the text.",
      "Tap any word for its meaning. Tap a verse number to highlight, share or compare it.",
      "Jump opens another passage and keeps your place in this one.",
      "The tabs on the right edge open the study helps, your book list and a quick note.",
      "Mark completed is under the last verse.",
    ],
  ],
  // Read in the For kids look, which has pictures instead of the study tools
  kids: [
    "Reading",
    [
      "The book name at the top picks a book and chapter. The ‹ › arrows go to the last or next chapter.",
      "Animated Bible shows the pictures. Bible only shows just the words.",
      "Tap Stories on the right edge for all the picture stories.",
      "Tap Read aloud to hear the words.",
    ],
  ],
  books: [
    "My history",
    [
      "Keep reading goes back to where you were.",
      "Books shows how much of each book you've read. Tap one, then a chapter.",
      "History has the chapters you've visited, and Favorites the ones you starred.",
    ],
  ],
  path: [
    "Bible study",
    [
      "Pick one of the four studies. Each one keeps its own place, so you can switch any time.",
      "Tap Continue to read on from where you are.",
      "My study path opens every part, with what you've checked off. My history, inside it, has the chapters you've visited and your saved verses.",
      "The ‹ Bible study button at the top brings you back.",
    ],
  ],
  notes: [
    "Notes",
    [
      "＋ New note starts one. While you read, the ＋ Note tab does the same.",
      "Tap a note to change, print or delete it.",
      "You can lock your notes with a passcode in Settings, under Privacy.",
    ],
  ],
  journal: [
    "Journal",
    [
      "＋ Journal is for your day, prayers and thanks. ＋ Notes is for study.",
      "See my journal opens it like a book. Everything I've written lists it all by date.",
      "Each Bible study has a journal of its own, with your answers under the questions. Open one to read or print it.",
      "You can lock your journal with a passcode in Settings, under Privacy. The part of a Bible study you're on now stays open.",
    ],
  ],
  sermons: [
    "Sermons",
    [
      "Tap a church to watch its newest video.",
      "Tap ☆ to keep up to four churches at the top.",
      "Read my Bible while I watch keeps the video playing in a small window.",
    ],
  ],
  settings: [
    "Settings",
    [
      "Tap a button to open its page, or type what you want in the Find box.",
      "Appearance has the looks, bigger words, and light or dark.",
      "Changes show right away. Tap Done to keep them.",
      "The full guide, which you can print, is under Help.",
    ],
  ],
};
const helpSheet = document.createElement("dialog");

// The ? button: tips for the screen that's open, and a button for the tour.
function openHelp() {
  let page = document.body.dataset.view || "home";
  if (document.body.classList.contains("journal-only")) page = "journal"; // it shares a page with My history
  if (page === "read" && document.documentElement.dataset.style === "animated") page = "kids";
  const [title, tips] = HELP[page] || HELP.home;
  helpSheet.innerHTML = `<div class="wb-icon" aria-hidden="true">❓</div><h2>Help: ${esc(title)}</h2>
    <ul class="help-tips">${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <button type="button" class="big-btn" id="helpTour">🧭 Take the tour</button>
    <button type="button" class="wb-new" id="helpClose">Close</button>
    <p class="muted still-stuck">Still stuck? Ask the person who gave you the app, or ask your study buddy, like “Where are my notes?”</p>`;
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

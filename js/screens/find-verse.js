// Find a verse by topic, by its words, or by asking the study buddy.
import { findTopics } from "../content/topics.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { searchBible } from "../core/text.js";
import { openBuddyChat, sendChat } from "./buddy-chat.js";
import { openPassageTab } from "./open-passages.js";
import { showXref, studySheet } from "./study-sheet.js";

let lastSearch = null;

// "JHN.3.16" becomes "John 3:16".
export const refKeyName = (k) => {
  const [b, c, v] = k.split(".");
  return `${BOOK_BY_ID[b]?.name || b} ${c}${v ? `:${v}` : ""}`;
};

// The search box and its results. The last search is still there when they come back.
export function wordSearchHtml() {
  return `<div class="word-search"><p class="muted small-print">Try <em>the lost sheep</em>, <em>baptism</em>, <em>worry</em> or <em>love is patient</em>.</p>
    <form class="jump-row" id="wsForm"><input id="wsInput" type="search" placeholder="What is it about, or what does it say?" autocomplete="off" enterkeyhint="search" value="${esc(lastSearch?.q || "")}"><button class="small" type="submit">Find</button></form>
    <div id="wsOut">${lastSearch ? lastSearch.html : ""}</div></div>`;
}

// Verses that fit a topic, such as "worry".
function topicResultsHtml(q) {
  const found = findTopics(q);
  if (!found.length) return "";
  return `<div class="find-topics">${found
    .map(
      (
        t,
      ) => `<div class="find-topic"><h4>${t.kind === "story" ? "📜" : "📌"} ${esc(t.title)}${t.refs.length > 1 ? ` <span class="muted small-print">${t.refs.length} passages</span>` : ""}</h4>
    <div class="ws-list">${t.refs.map(([k, about]) => `<button class="ws-verse" data-ref="${esc(k)}"><strong>${esc(refKeyName(k))}</strong><span>${esc(about)}</span></button>`).join("")}</div></div>`,
    )
    .join("")}</div>`;
}

// Tapping a result opens that passage.
function wireFindResults(out) {
  out.querySelectorAll("[data-ref]").forEach((b) =>
    b.addEventListener("click", async () => {
      const [bk, c, v] = b.dataset.ref.split(".");
      if (!BOOK_BY_ID[bk]) return;
      const from = parseInt(v, 10) || 1,
        to = parseInt(String(v || "").split("-")[1], 10) || (v ? from : from + 4);
      const down = findSheet.scrollTop;
      if (findSheet.open) findSheet.close();
      // The verse shows right here, with ‹ Back to the results, ✕ to close, and the whole chapter
      // only if they want it (it opens in a tab beside their place).
      showXref(
        {
          book: bk,
          chapter: Number(c),
          verse: from,
          endC: Number(c),
          endV: to,
          name: refKeyName(`${bk}.${c}${v ? `.${from}${to > from ? `-${to}` : ""}` : ""}`),
        },
        () => {
          studySheet.close();
          openFind(down);
        },
        { icon: "🔍", open: "📖 Read the whole chapter" },
      );
    }),
  );
  out.querySelectorAll("[data-ch]").forEach((b) =>
    b.addEventListener("click", () => {
      const [bk, c] = b.dataset.ch.split(".");
      if (findSheet.open) findSheet.close();
      if (BOOK_BY_ID[bk] && c) openPassageTab(bk, Number(c));
    }),
  );
  out.querySelector("[data-ask]")?.addEventListener("click", () => {
    if (findSheet.open) findSheet.close();
    openBuddyChat();
    $("#partnerQ").value =
      `Where in the Bible is the passage about "${out.dataset.q}"? Please list the references, best match first.`;
    sendChat();
  });
}

// Connects the search box: topics first, then the exact words, then the study buddy.
export function wireWordSearch(root) {
  const form = root.querySelector("#wsForm");
  if (!form) return;
  const out = root.querySelector("#wsOut");
  if (lastSearch) {
    out.dataset.q = lastSearch.q;
    wireFindResults(out);
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = root.querySelector("#wsInput").value.trim();
    if (!q) return;
    root.querySelector("#wsInput").blur();
    out.dataset.q = q;
    const topics = topicResultsHtml(q);
    const ask = `<div class="find-ask"><p>Not here? Your Bible helper can find a verse from a description.</p><button class="small" type="button" data-ask>💬 Ask my Bible helper to find it</button></div>`;
    out.innerHTML = `${topics ? `<h3 class="find-h">By topic and story</h3>${topics}` : ""}<h3 class="find-h">Verses with these words</h3><p class="muted small-print" id="wsWords">Searching…</p>${ask}`;
    wireFindResults(out);
    let words;
    try {
      const r = await searchBible(q, 20);
      words = `<p class="ws-total"><strong>${r.total.toLocaleString()}</strong> verse${r.total === 1 ? "" : "s"} in the ${esc(store.get("nasbLabel") || "NASB")} contain “${esc(q)}”.</p>
        ${r.verses.length ? `<div class="ws-list">${r.verses.map((v) => `<button class="ws-verse" data-ref="${esc(/^[1-3A-Z]{3}\.\d+\.\d+/.test(v.id || "") ? v.id.split("-")[0] : v.chapter.slice(0, 2).join("."))}"><strong>${esc(v.ref)}</strong><span>${esc(v.text.slice(0, 160))}${v.text.length > 160 ? "…" : ""}</span></button>`).join("")}</div>${r.total > r.verses.length ? `<p class="muted small-print">Showing the first ${r.verses.length}, in Bible order.</p>` : ""}` : ""}`;
    } catch (err) {
      words = `<p class="muted small-print">${esc(err.message || "The search didn't work.")}${err.kind === "nokey" ? " Add your key in Settings, under Bible text." : ""}</p>`;
    }
    if (out.dataset.q !== q) return;
    const box = out.querySelector("#wsWords");
    if (box) {
      box.outerHTML = `<div id="wsWords">${words}</div>`;
      wireFindResults(out.querySelector("#wsWords"));
    }
    lastSearch = { q, html: out.innerHTML };
  });
}

// The same finder in its own window, from My reading (and anywhere else that wants it).
const findSheet = document.createElement("dialog");

// Opens the Find a verse window, as far down its results as they were.
function openFind(down = 0) {
  findSheet.innerHTML = `<div class="ws-head"><h2>🔍 Find a verse</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>${wordSearchHtml()}`;
  findSheet.querySelector(".ws-close").addEventListener("click", () => findSheet.close());
  wireWordSearch(findSheet);
  if (!findSheet.isConnected) document.body.append(findSheet);
  findSheet.showModal();
  if (down) findSheet.scrollTop = down;
  else setTimeout(() => findSheet.querySelector("#wsInput")?.focus(), 60);
}

// Connects the Find buttons. Runs once, when the app starts.
export function initFindVerse() {
  findSheet.className = "word-sheet find-sheet";
  findSheet.setAttribute("aria-label", "Find a verse");
  findSheet.addEventListener("click", (e) => {
    if (e.target === findSheet) findSheet.close();
  });
  $("#findGo")?.addEventListener("click", () => openFind());
  $("#findTop")?.addEventListener("click", () => openFind());
}

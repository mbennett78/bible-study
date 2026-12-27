// Printed pages: the journal book and notes.
import { oliveSprig, seaScene } from "../art/art.js";
import { dailyToday } from "../content/daily.js";
import { INTROS } from "../content/intros.js";
import { EVIDENCE, quotedBibleHtml, sourceText } from "../content/notes.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { getChapter } from "../core/text.js";
import { mascotSay } from "./celebrations.js";
import { INK_SEEN, loosePics, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { verseFromHtml } from "./home.js";
import { inkPng } from "./ink.js";
import { journalLocked, openEntries } from "./journal-lock.js";
import { KIND, NOTE_KINDS, dayLabel, dayOf, entryLabel, openerOf, timeOf } from "./journal.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { loadMapShapes, mapSvg } from "./maps.js";
import { notesFor, refName } from "./reader.js";

// Prints a little book: only #printBook shows on paper (styles/print.css, "Printed books").
// Every print button first asks: paper or PDF, or send a copy to Google Docs, Drive, email or Files.
const PRINT_TITLES = { journal: "My Journal", notes: "My Notes" };

// Opens the Print or Send window for some finished pages.
export function printPages(html, kind = "journal", title = PRINT_TITLES[kind] || "Bible Study") {
  const dlg = document.createElement("dialog");
  dlg.className = "send-sheet";
  dlg.setAttribute("aria-label", "Print or send");
  let bw = store.get("printBW") === true;
  dlg.innerHTML = `<h2>${esc(title)}</h2>
    <div class="send-color" role="group" aria-label="Color or black and white"><button type="button" data-bw="0" aria-pressed="${!bw}">🎨 In color</button><button type="button" data-bw="1" aria-pressed="${bw}">⚫ Black and white</button></div>
    <button type="button" class="send-opt" data-how="preview"><span aria-hidden="true">👁</span><b>Look at it first</b><small>See every page as it will print, then print from there.</small></button>
    <button type="button" class="send-opt" data-how="print"><span aria-hidden="true">🖨</span><b>Print or save as a PDF</b><small>Pick your printer, or choose Save as PDF.</small></button>
    <button type="button" class="send-opt" data-how="send"><span aria-hidden="true">📤</span><b>Send to Google Docs, Drive or email</b><small>${navigator.canShare ? "Opens your share list: choose Drive, Docs, Files, Mail or Messages." : "Saves a document you can upload to Google Drive and open with Google Docs, or open in Word."}</small></button>
    <button type="button" class="quiet-link" data-how="">Cancel</button>`;
  document.body.append(dlg);
  dlg.addEventListener("close", () => dlg.remove());
  dlg.querySelectorAll("[data-bw]").forEach((b) =>
    b.addEventListener("click", () => {
      bw = b.dataset.bw === "1";
      store.set("printBW", bw);
      dlg.querySelectorAll("[data-bw]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    }),
  );
  dlg.querySelectorAll("[data-how]").forEach((b) =>
    b.addEventListener("click", () => {
      dlg.close();
      if (b.dataset.how === "preview") printPreview(html, kind, title);
      else if (b.dataset.how === "print") printNow(html, kind);
      else if (b.dataset.how === "send") sendDocument(html, title);
    }),
  );
  dlg.showModal();
}

// A clean copy as a document file. Google Docs and Word both open .html files with their headings
// and paragraphs; the pictures drawn for paper are left out.
async function sendDocument(html, title) {
  const box = document.createElement("div");
  box.innerHTML = html;
  box.querySelectorAll("svg[data-ink]").forEach((n) => {
    const p = INK_SEEN.get(n.dataset.ink);
    if (p)
      n.replaceWith(
        Object.assign(document.createElement("img"), {
          src: inkPng(p, p.page ? 800 : 640),
          alt: p.page ? "Handwriting page" : "Drawing",
        }),
      );
  });
  box.querySelectorAll("svg, button, .pb-art, .pb-blank, script, style").forEach((n) => n.remove());
  const doc = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font-family:Georgia,serif;font-size:13pt;line-height:1.5;max-width:42em;margin:2em auto;color:#222}h1,h2,h3{font-family:Arial,sans-serif;color:#333}blockquote,q{display:block;margin:.6em 0;padding-left:1em;border-left:3px solid #bbb;font-style:italic}cite{display:block;font-size:.9em;color:#555}</style></head>
<body>${box.innerHTML}<p style="color:#777;font-size:10pt">From the Family Bible Study app, ${esc(new Date().toLocaleDateString())}.</p></body></html>`;
  const name = `${title.replace(/[^\w\s-]/g, "").trim() || "Bible Study"}.html`;
  const file = new File([doc], name, { type: "text/html" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title });
      return;
    } catch (e) {
      if (e?.name === "AbortError") return;
    }
  }
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  mascotSay("Saved! Upload it to Google Drive and choose Open with Google Docs, or open it in Word.");
}

// A look at the pages before printing, in color or black and white, with Print right there.
function printPreview(html, kind, title) {
  const dlg = document.createElement("dialog");
  dlg.className = "word-sheet print-preview-sheet";
  dlg.setAttribute("aria-label", `Preview: ${title}`);
  const bw = () => store.get("printBW") === true;
  dlg.innerHTML = `<div class="ws-head"><h2>👁 ${esc(title)}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <div class="print-preview${bw() ? " is-bw" : ""}"><div class="print-book pb-${esc(kind)}">${html}</div></div>
    <div class="pp-acts"><button type="button" class="ee-save" data-pp="print">🖨 Print or save as PDF</button><button type="button" class="small" data-pp="bw">${bw() ? "🎨 Show in color" : "⚫ Show in black and white"}</button><button type="button" class="small" data-pp="send">📤 Google Docs, Drive or email</button><button type="button" class="small" data-pp="close">✕ Close</button></div>`;
  document.body.append(dlg);
  dlg.addEventListener("close", () => dlg.remove());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector(".ws-close").addEventListener("click", () => dlg.close());
  dlg.querySelectorAll("[data-pp]").forEach((b) =>
    b.addEventListener("click", () => {
      const how = b.dataset.pp;
      if (how === "bw") {
        store.set("printBW", !bw());
        dlg.querySelector(".print-preview").classList.toggle("is-bw", bw());
        b.textContent = bw() ? "🎨 Show in color" : "⚫ Show in black and white";
        return;
      }
      dlg.close();
      if (how === "print") printNow(html, kind);
      else if (how === "send") sendDocument(html, title);
    }),
  );
  dlg.showModal();
}

// Prints the pages by themselves, without the rest of the app around them.
function printNow(html, kind) {
  const book = $("#printBook");
  book.className = `print-book pb-${kind}${store.get("printBW") === true ? " pb-bw" : ""}`;
  book.innerHTML = html;
  book.hidden = false;
  document.body.classList.add("printing");
  document.documentElement.classList.add("printing");
  // On iPhone and iPad (above all from the Home Screen app) the print window can open after
  // "afterprint" has already fired, which used to put the pages away too soon and print a blank
  // or the app screen. So the pages stay ready until the person is back in the app and taps.
  const tidy = () => {
    document.body.classList.remove("printing");
    document.documentElement.classList.remove("printing");
    book.hidden = true;
  };
  const back = () => {
    window.removeEventListener("afterprint", later);
    setTimeout(() => document.addEventListener("pointerdown", tidy, { once: true, capture: true }), 600);
  };
  const later = () => back();
  window.addEventListener("afterprint", later, { once: true });
  // The Schoolbook letters are fetched only when needed, so have them ready before the paper is drawn.
  const letters = ["", "italic ", "bold ", "italic bold "].map((s) =>
    document.fonts.load(`${s}12pt Schoolbook`),
  );
  Promise.allSettled(letters).then(() => setTimeout(() => window.print(), 80));
}

const BOOK_KINDS = {
  all: ["My Journey", "a journal"],
  prayer: ["My Prayers", "prayers"],
  day: ["My Days", "a daily journal"],
  gratitude: ["Thankful", "a gratitude journal"],
  bible: ["Bible Thoughts", "a Bible journal"],
  church: ["My Notes", "notes"],
  resolution: ["My Resolution", "a resolution"],
};

// The choices beside "Print my book".
export const PRINT_WHAT = {
  day: "journal",
  prayer: "prayers",
  gratitude: "thankful for",
  bible: "Bible thoughts",
  church: "notes",
  resolution: "resolution",
};

// Makes a printed journal. Step by step:
//   1. Gather what was written, by day.
//   2. Find each day's verse.
//   3. Lay out a title page, then a page for each day.
async function makeJournalBook() {
  await loadMapShapes();
  if (journalLocked()) {
    mascotSay("Unlock your journal first.");
    return;
  }
  const only = $("#bookWhat")?.value || "all";
  const want = (k) => only === "all" || only === k;
  const name = (store.get("name") || "").trim();
  const para = (t) =>
    esc(t)
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
      .join("");
  // Everything written, by day: new entries, older daily pages, and chapter journals.
  const days = {};
  const add = (day, item) => {
    if (item.parts.some(([, t]) => (t || "").trim()) || item.extra || item.head)
      (days[day] ||= []).push(item);
  };
  for (const e of openEntries())
    if (
      (want(e.kind) && e.kind !== "devotion") ||
      (only === "prayer" && e.prayer?.trim()) ||
      (only === "gratitude" && e.gratitude?.trim())
    )
      add(dayOf(e.created), {
        at: e.created,
        kind: entryLabel(e),
        k: e.kind,
        ref: e.ref,
        parts:
          e.kind === "day"
            ? [
                [openerOf(e), want("day") ? e.text : ""],
                ["Prayer", want("prayer") ? e.prayer : ""],
                ["Thankful for", want("gratitude") ? e.gratitude : ""],
              ]
            : [["", e.text]],
        answered: e.answered,
        pics: e.pics,
        head:
          e.title || e.speaker || e.passage
            ? `<p class="pb-lesson">${e.title ? `<b>${esc(e.title)}</b>` : ""}${e.speaker ? `<span>${esc(e.speaker)}</span>` : ""}${e.passage ? `<span>${esc(e.passage)}</span>` : ""}</p>`
            : "",
        extra:
          (e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("") +
          (loosePics(e).length
            ? `<div class="ee-pics">${loosePics(e)
                .map((pc, i) => picHtml(pc, i, false))
                .join("")}</div>`
            : ""),
      });
  for (const d of store.allDiary()) {
    const parts = [
      ["My day", d.text, "day"],
      ["Prayers", d.prayer, "prayer"],
      ["Thankful for", d.gratitude, "gratitude"],
    ].filter(([, , k]) => want(k));
    add(d.day, {
      at: d.created || `${d.day}T12:00:00`,
      kind: only === "all" ? "My day" : BOOK_KINDS[only][0],
      k: only === "all" ? "day" : only,
      parts,
      answered: d.answered,
    });
  }
  for (const j of store.allJournal()) {
    const parts = [
      ["Thoughts", j.text, "bible"],
      ["Prayers", j.prayer, "prayer"],
      ["Thankful for", j.gratitude, "gratitude"],
    ].filter(([, , k]) => want(k));
    add(dayOf(j.created || j.updated), {
      at: j.created || j.updated,
      kind: "Bible thoughts",
      k: "bible",
      ref: j.key,
      parts,
      answered: j.answered,
    });
  }
  const order = Object.keys(days).sort();
  if (!order.length) {
    mascotSay("There's nothing of that kind to print yet.");
    return;
  }
  // That day's verse of the day, in their own version when it can be fetched.
  const verses = {};
  await Promise.all(
    order.map(async (day) => {
      const v = dailyToday(new Date(`${day}T12:00:00`)).verse;
      const ref = `${BOOK_BY_ID[v.book].name} ${v.chapter}:${v.verse}`;
      let words = "";
      try {
        words =
          verseFromHtml((await getChapter(store.get("version"), v.book, v.chapter)).html, v.verse) || "";
      } catch {
        /* the reference alone */
      }
      verses[day] = { ref, words, theme: v.theme };
    }),
  );
  const [title, sub] = BOOK_KINDS[only] || BOOK_KINDS.all;
  const style = store.get("style");
  const dateParts = (day) => {
    const d = new Date(`${day}T12:00:00`);
    return [
      d.toLocaleDateString([], { weekday: "long" }),
      d.getDate(),
      d.toLocaleDateString([], { month: "long", year: "numeric" }),
    ];
  };
  const html = `<section class="pb-title"><div class="pb-frame">
      <div class="pb-art">${seaScene(style)}</div>
      <p class="pb-orn" aria-hidden="true">❦</p>
      <h1>${esc(title)}</h1><p class="pb-by">${name ? `${esc(sub)} by ${esc(name)}` : esc(sub)}</p>
      <p class="pb-range">${order.length > 1 ? `${esc(dayLabel(order[0]))} to ${esc(dayLabel(order[order.length - 1]))}` : esc(dayLabel(order[0]))}</p>
      <blockquote class="pb-epi">“His compassions fail not. They are new every morning: great is thy faithfulness.”<cite>Lamentations 3:22-23</cite></blockquote>
    </div></section>
    ${order
      .map((day) => {
        const [dow, dnum, month] = dateParts(day);
        return `<article class="pb-day">
      <header class="pb-dayhead">${oliveSprig}<div class="pb-when"><span class="pb-dnum">${dnum}</span><span class="pb-dow">${esc(dow)}</span><span class="pb-month">${esc(month)}</span></div></header>
      ${days[day]
        .sort((a, b) => String(a.at).localeCompare(String(b.at)))
        .map((it) => {
          const filled = it.parts.filter(([, t]) => (t || "").trim());
          return `<section class="pb-entry pk-${it.k}">
        <h3><span class="pb-kind">${esc(it.kind)}${it.ref ? ` · ${esc(keyRef(it.ref).name)}` : ""}</span><span class="pb-time">${esc(timeOf(it.at))}</span></h3>${it.head || ""}${it.extra || ""}
        <div class="pb-lines">${filled.map(([label, t]) => `${label && filled.length > 1 ? `<h4>${esc(label)}</h4>` : ""}${paraInk(t, it.pics, para)}`).join("")}</div>
        ${it.answered ? `<p class="pb-answered">Answered ✓ ${esc(fmtDate(it.answered))}</p>` : ""}</section>`;
        })
        .join("")}
      <div class="pb-blank" aria-hidden="true"></div>
      <footer class="pb-verse"><span class="pb-vlabel">The verse for ${esc(dow)}</span>${verses[day].words ? `<q>${esc(verses[day].words)}</q>` : `<q>${esc(verses[day].theme)}</q>`}<cite>${esc(verses[day].ref)}</cite></footer>
    </article>`;
      })
      .join("")}`;
  printPages(html, "journal", title);
}

// The study notes for a chapter, with your own notes on it, laid out for paper.
export async function printNotes(book, chapter) {
  await loadMapShapes();
  const n = notesFor(book, chapter),
    key = `${book}.${chapter}`;
  const name = refName({ book, chapter });
  const mine = openEntries().filter(
    (e) =>
      NOTE_KINDS.includes(e.kind) &&
      (e.ref === key || (e.quotes || []).some((q) => q.ref.startsWith(`${key}.`))),
  );
  const srcKeys = n ? Object.keys(n.sources) : [];
  const cite = (ids) => (ids?.length ? `<sup>${ids.map((k) => srcKeys.indexOf(k) + 1).join(",")}</sup>` : "");
  const ev = (k) => (k && EVIDENCE[k] ? `<span class="pn-ev">${esc(EVIDENCE[k].label)}</span>` : "");
  const intro = INTROS[book];
  const section = (x) =>
    `<section class="pn-sec"><h2>${esc(x.title)}</h2>${x.items
      .map((it) =>
        it.word
          ? `<div class="pn-item"><h3><span class="pn-orig">${esc(it.word)}</span> ${esc(it.say)} · <i>${esc(it.means)}</i></h3><p>${esc(it.text)}${cite(it.src)}</p>${it.strongs ? `<p class="pn-small">Strong's ${esc(it.strongs)}${it.count ? `; used ${esc(it.count)}` : ""}</p>` : ""}</div>`
          : `<div class="pn-item"><h3>${it.ref ? `<span class="pn-ref">${esc(it.ref)}</span> ` : ""}${esc(it.head)} ${it.who ? `<span class="pn-ev">${esc(it.who)}</span>` : ev(it.ev)}</h3><p>${esc(it.text)}${cite(it.src)}</p>${it.ask ? `<p class="pn-small">${esc(it.ask)}</p>` : ""}</div>`,
      )
      .join("")}</section>`;
  const html = `<section class="pn-cover"><div class="pb-art">${seaScene(store.get("style"), { height: 120 })}</div>
      <p class="pb-orn" aria-hidden="true">❦</p><h1>${esc(name)}</h1><p class="pb-by">Study notes${(store.get("name") || "").trim() ? ` · ${esc(store.get("name").trim())}` : ""}</p>
      ${n ? `<p class="pn-lead">${esc(n.intro)}</p>` : intro ? `<p class="pn-lead">${esc(intro.about || "")}</p>` : ""}</section>
    ${
      n
        ? `${n.sections.map(section).join("")}
      ${n.map ? `<section class="pn-sec pn-map"><h2>Map</h2>${mapSvg(n.map)}<p class="pn-small">${esc(n.map.caption)}</p></section>` : ""}
      ${n.crossRefs ? `<section class="pn-sec"><h2>Cross-references</h2><ul class="pn-x">${n.crossRefs.map(([, r, why]) => `<li><b>${esc(r)}</b> ${esc(why)}</li>`).join("")}</ul></section>` : ""}`
        : ""
    }
    ${
      mine.length
        ? `<section class="pn-sec pn-mine"><h2>My notes</h2>${mine
            .map(
              (e) =>
                `<div class="pn-item"><h3>${esc(KIND[e.kind]?.label || "Note")} <span class="pb-time">${esc(dayLabel(dayOf(e.created)))}</span></h3>${e.title ? `<p><b>${esc(e.title)}</b></p>` : ""}${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}${
                  loosePics(e).length
                    ? `<div class="ee-pics">${loosePics(e)
                        .map((pc, i) => picHtml(pc, i, false))
                        .join("")}</div>`
                    : ""
                }${
                  e.text
                    ? `<div class="pb-lines">${paraInk(e.text, e.pics, (t) =>
                        esc(t)
                          .split(/\n{2,}/)
                          .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
                          .join(""),
                      )}</div>`
                    : ""
                }</div>`,
            )
            .join("")}</section>`
        : ""
    }
    ${n ? `<section class="pn-sec pn-sources"><h2>Sources</h2><ol>${srcKeys.map((k) => `<li>${esc(sourceText(n.sources[k]))}</li>`).join("")}</ol>${quotedBibleHtml}</section>` : ""}`;
  printPages(html, "notes", `Study notes: ${name}`);
}

// Connects the print button on the Journal page. Runs once, when the app starts.
export function initPrinting() {
  $("#makeBook").addEventListener("click", makeJournalBook);
}

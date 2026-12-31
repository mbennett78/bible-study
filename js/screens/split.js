// The split screen: Bible text on one side, verse-by-verse notes on the other. The notes start out
// below the text on upright phones and tablets, and beside it on an open iPhone Duo, a sideways
// phone or tablet and a computer. A button moves them to the other place, and each kind of screen remembers
// its own. A bar between the two drags to give either side more room; dragged nearly shut, it closes.
//
// The notes keep up with the verse being read. Scrolling the notes themselves lets go, so
// someone can read ahead, and "Follow my place" joins the two again.
//
// It is told what to show, and knows little else about the app:
//   reader()     the element holding the Bible text
//   top()        where the readable part of the page starts, in pixels from the top
//   left()       how much of the left edge a side menu takes, in pixels
//   content()    { title, items: [{ start, end, ref, html, top }], after, foot } or null while loading,
//                (`gaps`: a note is only lit up on its own verses),
//                or { key, words, at, value }: another passage to read, opened at verse `at`
//                (`together`: it's the same chapter in another version, so the two sides scroll as one.
//                `versions`, [[value, label]], are the versions offered, and `version` the one showing),
//                or { key, draw, value }: a page of its own, such as the devotional; draw(element) fills it in
//   choices()    [[value, label]]: what it can show. Left out, it only shows notes.
//   choose(v)    one of them was picked
//   chooseVersion(v)   another version was picked, while it shows a second version
//   onPlace(v)   the verse the other passage is on
//   size(v?)     reads or keeps the size, { tall, wide }, as shares of the screen
//   leaving()    a page of its own is about to be put away
//   spot(v?)     reads or keeps where it was moved to, { phone: "side", tall: "below", ... }
//   onClose()    the ✕ was tapped, or the bar was dragged shut
import { quotedBibleHtml, sourceUrl } from "../content/notes.js";
import { esc } from "../core/dom.js";
import { openMyNotes } from "./everything-written.js";

const MIN = 0.2,
  SHUT = 0.13,
  MAX = 0.78,
  BIG = 0.75;

const MARKS = ".v, .verse-num, .chapter-num, [data-number]";

// The verse number written on a mark in the text.
const numOf = (m) =>
  m.classList.contains("chapter-num") ? 1 : parseInt(m.dataset.number || m.textContent, 10) || 0;

// What kind of screen this is, from its size in pixels:
//   phone, phoneWide   a phone, or a closed iPhone Duo, upright and sideways
//   duo                an open iPhone Duo held upright: nearly square, and narrower than a tablet
//   tall, wide         a tablet or computer, upright and sideways (an open Duo lying flat is wide)
function screenKind(width, height) {
  if (Math.min(width, height) < 500) return width > height ? "phoneWide" : "phone";
  if (width > height) return "wide";
  return width < 720 && width / height > 0.68 ? "duo" : "tall";
}

// Where the notes start out on each kind of screen, until someone moves them. A phone held sideways is too
// short to have them below: no Bible text would show above them.
const splitStart = (kind) => (["phone", "tall"].includes(kind) ? "below" : "side");

// Builds the split screen. The app tells it where the text is and what to show. In order:
//   1. The size, and which way it's split.
//   2. Keeping up with the verse being read.
//   3. What's in it: notes or another passage.
//   4. The bar that is dragged between the two.
export function createSplit({
  reader,
  top,
  left = () => 0,
  content,
  size,
  spot = () => null,
  onClose,
  choices = null,
  choose = () => {},
  chooseVersion = () => {},
  onPlace = () => {},
  leaving = () => {},
}) {
  const pane = Object.assign(document.createElement("aside"), {
    id: "splitPane",
    className: "split-pane",
    hidden: true,
  });
  pane.setAttribute("aria-label", "Split screen");
  pane.innerHTML = `<div class="sp-bar" role="separator" tabindex="0" aria-label="Size of the split screen. Drag, or use the arrow keys." aria-valuemin="${MIN * 100}" aria-valuemax="${MAX * 100}"><span aria-hidden="true"></span></div>
    <div class="sp-head">${choices ? `<select class="sp-title sp-pick" aria-label="Show in the split screen"></select>` : `<strong class="sp-title"></strong>`}<select class="sp-pick sp-version" aria-label="Version to compare" hidden></select><button type="button" class="sp-follow" hidden>Follow my place</button>${choices ? `<button type="button" class="sp-add">＋ Note</button>` : ""}<button type="button" class="sp-move"><span class="sp-move-pic" aria-hidden="true"></span><span class="sp-move-word"></span></button><button type="button" class="ws-close sp-x" aria-label="Close the split screen">✕</button></div>
    <div class="sp-body" tabindex="0" role="region" aria-label="Notes"></div>`;
  document.body.append(pane);
  pane.querySelector(".sp-add")?.addEventListener("click", () => openMyNotes({ write: true }));
  const bar = pane.querySelector(".sp-bar"),
    body = pane.querySelector(".sp-body"),
    again = pane.querySelector(".sp-follow"),
    move = pane.querySelector(".sp-move"),
    title = pane.querySelector(".sp-title"),
    second = pane.querySelector(".sp-version");
  let shown = null,
    placeTimer = 0; // the other passage, when that is what it shows
  let drawn = null; // the page of its own, when that is what it shows
  let together = false, // the two sides are the same chapter, and scroll as one
    touched = false, // the split screen was the last thing touched, not the page
    pageAt = -1, // where the page and the split screen were last scrolled to from here
    paneAt = -1;
  let items = [],
    gaps = false,
    following = true,
    now = null,
    pinned = null,
    before = null;

  // How big the notes are, and whether they sit beside or below the text
  const isOpen = () => !pane.hidden;
  const kind = () => screenKind(window.innerWidth, window.innerHeight);
  const sideways = () => (spot()?.[kind()] || splitStart(kind())) === "side";
  const key = () => (sideways() ? "wide" : "tall");
  // Until someone sizes them. Less below the text on a short phone or a closed Duo, so the Bible words show too.
  const startSize = () => (!sideways() && window.innerHeight < 700 ? 0.3 : 0.42);
  const share = () => Math.min(MAX, Math.max(MIN, size()?.[key()] || startSize()));

  // Sizes everything to fit the screen.
  function layout() {
    if (!isOpen()) return;
    const side = sideways();
    document.body.classList.toggle("split-side", side);
    document.documentElement.style.setProperty(
      "--split",
      `${Math.round(share() * (side ? window.innerWidth : window.innerHeight))}px`,
    );
    document.documentElement.style.setProperty("--split-top", `${Math.max(0, Math.round(top()))}px`);
    document.documentElement.style.setProperty("--split-left", `${Math.round(left())}px`);
    const wide = side ? share() * window.innerWidth : window.innerWidth - left();
    pane.classList.toggle("is-narrow", wide < 330);
    pane.classList.toggle("is-snug", wide < 440); // the button that moves it shows only its picture
    move.querySelector(".sp-move-word").textContent = side ? "Below" : "Right";
    move.setAttribute(
      "aria-label",
      side ? "Move the split screen below" : "Move the split screen to the right",
    );
    bar.setAttribute("aria-orientation", side ? "vertical" : "horizontal");
    bar.setAttribute("aria-valuenow", String(Math.round(share() * 100)));
  }
  const resize = (v) => {
    size({ ...size(), [key()]: Math.min(MAX, Math.max(MIN, v)) });
    layout();
    follow();
    match(false);
  };

  /* ----- Keeping up with the reader ----- */
  const marks = (root = reader()) =>
    [...root.querySelectorAll(MARKS)].filter((m) => !m.closest(".footnotes") && numOf(m));
  // A line just under the top of the text. The last verses of a page may never scroll up that far,
  // so over the last stretch the line moves down to meet them.
  const lineAt = () => {
    const t = Math.max(0, top()),
      tall = window.innerHeight - (sideways() ? 0 : pane.offsetHeight) - t,
      line = t + Math.max(36, tall * 0.08);
    const left = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - window.scrollY),
      last = marks().at(-1);
    const short = last ? last.getBoundingClientRect().top - left - line : 0; // how far the last verse stops below it
    return short > 0 && left < short && window.scrollY > 0 ? line + short - left + 2 : line;
  };
  // The verse being read: the last one to start above that line.
  function verseNow() {
    if (pinned && Math.abs(window.scrollY - pinned.y) < 24) return pinned.v;
    pinned = null;
    const line = lineAt();
    let v = 1;
    for (const m of marks()) {
      if (m.getBoundingClientRect().top > line) break;
      v = numOf(m);
    }
    return v;
  }

  /* ----- Two versions of one chapter, scrolling as one ----- */
  // The verses in one side: each verse's number and the height it starts at, then the end of the text.
  const starts = (root) => {
    const list = marks(root).map((m) => ({ v: numOf(m), y: m.getBoundingClientRect().top }));
    if (list.length) list.push({ v: list.at(-1).v + 1, y: root.getBoundingClientRect().bottom });
    return list;
  };
  // How far the text has been read at a line on the screen. Halfway through verse 5 is 5.5.
  function verseAt(list, line) {
    const i = Math.min(
      list.findLastIndex((x) => x.y <= line),
      list.length - 2,
    );
    if (i < 0) return list[0].v;
    const a = list[i],
      b = list[i + 1];
    return a.v + (b.y > a.y ? Math.min(1, (line - a.y) / (b.y - a.y)) : 0) * (b.v - a.v);
  }
  // The other way round: the height of verse 5.5 on the screen.
  function heightOf(list, verse) {
    const i = Math.max(
      0,
      Math.min(
        list.findLastIndex((x) => x.v <= verse),
        list.length - 2,
      ),
    );
    const a = list[i],
      b = list[i + 1];
    return a.y + (b.v > a.v ? (verse - a.v) / (b.v - a.v) : 0) * (b.y - a.y);
  }
  // Moves one side to the verse the other is on. Each side is read a line or two below its top.
  function match(paneLeads) {
    const words = body.querySelector(".sp-words"),
      page = starts(reader()),
      other = words ? starts(words) : [];
    if (!isOpen() || !together || !page.length || !other.length) return;
    const from = Math.max(0, top()),
      line = from + Math.max(36, (window.innerHeight - (sideways() ? 0 : pane.offsetHeight) - from) * 0.08),
      inPane = body.getBoundingClientRect().top + Math.min(60, line - from);
    if (paneLeads) {
      window.scrollBy(0, heightOf(page, verseAt(other, inPane)) - line);
      pageAt = window.scrollY;
    } else {
      const at = lineAt(), // lower than usual on the last verses, and then lower in both
        level = sideways() ? Math.max(at, inPane) : inPane;
      body.scrollTop += heightOf(other, verseAt(page, at)) - level;
      paneAt = body.scrollTop;
    }
  }
  // Whichever side was touched last leads. A side that was moved from here never leads.
  for (const type of ["pointerdown", "touchstart", "wheel", "keydown"])
    document.addEventListener(type, (e) => (touched = body.contains(e.target)), {
      capture: true,
      passive: true,
    });
  // Lights up the note for the verse being read, and scrolls to it.
  function follow(jump = false) {
    if (!isOpen() || !items.length) return;
    const v = verseNow();
    let i = items.findIndex((x) => v >= x.start && v <= x.end);
    if (i < 0) i = items.findLastIndex((x) => x.start <= v); // between two notes: the one just read
    const el = i < 0 ? null : body.querySelector(`[data-i="${i}"]`);
    if (el === now && !jump) {
      if (gaps) now?.classList.toggle("is-now", v <= items[i].end);
      return;
    }
    now?.classList.remove("is-now");
    now = el;
    if (!gaps || v <= items[i]?.end) now?.classList.add("is-now");
    if (!following) return;
    const still =
      jump ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "off";
    // A note with a part's heading above it stops at that heading
    let from = el;
    while (from?.previousElementSibling?.matches(".sp-part, .sp-line")) from = from.previousElementSibling;
    body.scrollTo({ top: from ? from.offsetTop - 6 : 0, behavior: still ? "auto" : "smooth" });
  }
  // Follows the reader, or lets them look around the notes on their own.
  function setFollowing(on) {
    following = on;
    again.hidden = on;
    if (on) follow(true);
  }
  // Tapping a verse number in the notes goes to that verse.
  function goTo(v) {
    const m = marks().find((x) => numOf(x) === v);
    if (!m) return;
    window.scrollTo(0, window.scrollY + m.getBoundingClientRect().top - lineAt() + 6);
    pinned = { v, y: window.scrollY };
    m.classList.add("verse-flash");
    setTimeout(() => m.classList.remove("verse-flash"), 2600);
    setFollowing(true);
  }

  /* ----- What's in it ----- */
  function render() {
    if (!isOpen()) return;
    const c = content();
    if (choices)
      title.replaceChildren(
        ...choices().map(([v, label]) => new Option(label, v, false, v === (c?.value || ""))),
      );
    else title.textContent = c?.title || "Notes";
    together = Boolean(c?.together);
    second.hidden = !together;
    pane.querySelector(".sp-add")?.classList.toggle("is-away", together); // its place goes to the versions
    if (together)
      second.replaceChildren(...c.versions.map(([v, label]) => new Option(label, v, false, v === c.version)));
    if (drawn && drawn !== c?.key) {
      drawn = null;
      leaving();
    }
    if (c?.draw) {
      showPage(c);
      return;
    }
    if (c?.key) {
      showWords(c);
      return;
    }
    shown = null;
    items = c?.items || [];
    gaps = Boolean(c?.gaps);
    now = null;
    pinned = null;
    body.innerHTML = !c
      ? `<p class="muted">Loading the notes…</p>`
      : items.length || c.after
        ? items
            .map(
              (x, i) =>
                `${x.top || ""}<article class="sp-note" data-i="${i}"><h3><button type="button" class="sp-ref" data-go="${x.start}" aria-label="Go to verse ${esc(x.ref)}">${esc(x.ref)}</button> ${esc(x.head)}</h3>${x.html}</article>`,
            )
            .join("") +
          (c.after || "") +
          (c.foot || "")
        : `<p class="muted">There are no verse notes for this chapter yet.</p>`;
    setFollowing(true);
  }
  // A page of its own, drawn once and then left alone, so nothing being typed is disturbed.
  function showPage({ key, draw }) {
    if (drawn === key) return;
    drawn = key;
    shown = null;
    items = [];
    now = null;
    pinned = null;
    again.hidden = true;
    const page = document.createElement("div");
    body.replaceChildren(page);
    body.scrollTop = 0;
    draw(page);
  }
  // Another passage to read: it scrolls by itself, and keeps its own place.
  function showWords({ key, words, at }) {
    if (shown === key) {
      match(false);
      return;
    }
    items = [];
    now = null;
    pinned = null;
    again.hidden = true;
    body.innerHTML = words
      ? `<div class="reader sp-words">${words}</div>`
      : `<p class="muted">Loading the passage…</p>`;
    body.scrollTop = 0;
    if (!words) {
      shown = null;
      return;
    }
    shown = key;
    const m = at > 1 && marks(body).find((x) => numOf(x) === at);
    if (m) body.scrollTop += m.getBoundingClientRect().top - body.getBoundingClientRect().top - 1;
    match(false);
  }
  second.addEventListener("change", () => chooseVersion(second.value));
  title.addEventListener("change", () => choose(title.value));
  body.addEventListener(
    "scroll",
    () => {
      clearTimeout(placeTimer);
      if (together) {
        if (touched && Math.abs(body.scrollTop - paneAt) > 1) match(true);
        return;
      }
      if (shown)
        placeTimer = setTimeout(() => {
          if (!shown || !isOpen()) return;
          const line = body.getBoundingClientRect().top,
            m = marks(body).find((x) => x.getBoundingClientRect().top >= line);
          if (m) onPlace(numOf(m));
        }, 200);
    },
    { passive: true },
  );
  body.addEventListener("click", (e) => {
    const b = e.target.closest(".sp-ref");
    if (b) goTo(Number(b.dataset.go));
  });
  again.addEventListener("click", () => setFollowing(true));
  // Only a person's own scrolling lets go, never the pane's.
  const letGo = () => {
    if (following && items.length && body.scrollHeight > body.clientHeight) setFollowing(false);
  };
  body.addEventListener("wheel", letGo, { passive: true });
  body.addEventListener("touchmove", letGo, { passive: true });
  body.addEventListener("keydown", (e) => {
    if (
      e.target === body &&
      ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)
    )
      letGo();
  });
  let tick = 0;
  window.addEventListener(
    "scroll",
    () => {
      if (isOpen() && !tick)
        tick = requestAnimationFrame(() => {
          tick = 0;
          follow();
          if (Math.abs(window.scrollY - pageAt) > 1) match(false);
          pageAt = -1;
        });
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    layout();
    follow();
    match(false);
  });

  /* ----- The bar between the two ----- */
  const shareAt = (e) =>
    sideways()
      ? (window.innerWidth - e.clientX) / window.innerWidth
      : (pane.getBoundingClientRect().bottom - e.clientY) / window.innerHeight;
  let from = null,
    moved = false,
    lastTap = 0;
  bar.addEventListener("pointerdown", (e) => {
    from = shareAt(e);
    moved = false;
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener("pointermove", (e) => {
    if (from === null) return;
    const s = shareAt(e);
    if (!moved && Math.abs(s - from) < 0.01) return;
    moved = true;
    pane.classList.toggle("is-closing", s < SHUT);
    resize(s);
  });
  const drop = (e) => {
    if (from === null) return;
    const s = shareAt(e),
      was = from;
    from = null;
    pane.classList.remove("is-closing");
    if (moved && e.type === "pointerup" && s < SHUT) {
      size({ ...size(), [key()]: Math.max(MIN, was) });
      onClose();
      return;
    }
    if (moved || e.type !== "pointerup") return;
    // Two quick taps: the notes grow to most of the screen, and back.
    if (e.timeStamp - lastTap < 400) {
      lastTap = 0;
      if (share() < BIG - 0.02) {
        before = share();
        resize(BIG);
      } else resize(before || startSize());
    } else lastTap = e.timeStamp;
  };
  bar.addEventListener("pointerup", drop);
  bar.addEventListener("pointercancel", drop);
  bar.addEventListener("keydown", (e) => {
    const d = { ArrowUp: 0.05, ArrowLeft: 0.05, ArrowDown: -0.05, ArrowRight: -0.05 }[e.key];
    if (d) {
      e.preventDefault();
      resize(share() + d);
    }
  });
  // Moves it to the other place, keeping the verse being read.
  move.addEventListener("click", () => {
    const v = verseNow();
    spot({ ...spot(), [kind()]: sideways() ? "below" : "side" });
    layout();
    if (v > 1) goTo(v);
    else follow(true);
    match(false);
  });
  pane.querySelector(".sp-x").addEventListener("click", () => onClose());

  return {
    isOpen,
    render,
    layout,
    setOpen(open) {
      if (open === isOpen()) return;
      pane.hidden = !open;
      document.body.classList.toggle("split-on", open);
      if (open) {
        layout();
        render();
      } else {
        document.body.classList.remove("split-side");
        if (drawn) {
          drawn = null;
          leaving();
          body.replaceChildren();
        }
        items = [];
        now = null;
        shown = null;
        together = false;
      }
    },
  };
}

// The parts of a chapter's Scholars and views, in order, for the panel and the split screen: what most
// Christians agree on, then views that differ, then comments, then other faiths. Each opens with a line
// that says what it holds, so nobody expects a comparison where there is none. Empty parts are left out.
export const viewParts = (items) => {
  return [
    {
      title: "Where most Christians agree",
      line: "Most Christians understand this passage the same way:",
      items: items.filter((x) => x.voice && x.agree),
    },
    {
      title: "Where Christians differ",
      line: "Christians understand this passage in different ways:",
      items: items.filter((x) => !x.other && !x.voice),
    },
    {
      title: "What preachers and teachers say",
      line: "These are comments on each part of the chapter. They aren't opposing views.",
      items: items.filter((x) => x.voice && !x.agree),
    },
    {
      title: "Other religious perspectives",
      line: "What people of other faiths, or of no faith, believe:",
      items: items.filter((x) => x.other),
    },
  ].filter((p) => p.items.length);
};

// A chapter's Scholars and views, as the pane shows them. Questions about certain verses keep up with
// the reader. Views on the whole chapter come after them, and other religious perspectives last.
export function viewsContent({ section, more }) {
  const rows = section?.items || [],
    whole = rows.filter((x) => !x.ref),
    span = (x) => x.ref.match(/:(\d+)(?:-(\d+))?/).map(Number),
    verses = rows.filter((x) => x.ref).sort((a, b) => span(a)[1] - span(b)[1]),
    onVerses = viewParts(verses),
    partOf = (x) => onVerses.find((p) => p.items.includes(x)),
    top = ({ title, line }) => `<h3 class="sp-part">${title}</h3>${line && `<p class="sp-line">${line}</p>`}`,
    part = ({ title, line, items: list }) =>
      list.length
        ? `${top({ title, line })}${list
            .map(
              (x) =>
                `<article class="sp-note"><h3>${esc(x.head)}</h3>${x.who ? `<p class="muted">${esc(x.who)}</p>` : ""}<p>${esc(x.text)}</p>${x.ask ? `<p><b>Questions raised:</b> ${esc(x.ask)}</p>` : ""}${more(x.src)}</article>`,
            )
            .join("")}`
        : "";
  return {
    gaps: true,
    // These stay in verse order, so a part's heading comes back whenever the kind of note changes. Its
    // line is said once.
    items: verses.map((x, i) => {
      const [, start, end] = span(x),
        part = partOf(x),
        said = verses.slice(0, i).some((y) => partOf(y) === part);
      return {
        start,
        end: end || start,
        ref: x.ref,
        head: x.head,
        html: x.html,
        top: i && partOf(verses[i - 1]) === part ? "" : top({ ...part, line: said ? "" : part.line }),
      };
    }),
    after: viewParts(whole).map(part).join(""),
    foot: section?.foot,
  };
}

// The notes for one chapter, as the pane shows them: the full set when there is one, or the
// chapter's usual study notes. `more` turns a view's source keys into links.
export function splitContent({ title, chapter, full, books, usual, more = () => "" }) {
  const quotes = (old = []) => old.map(([k, t]) => `<p><b>${esc(books[k].who)}:</b> ${esc(t)}</p>`).join("");
  const lessons = (list = []) =>
    list
      .map(
        (x) =>
          `<p><b>${esc(x.who)}:</b> ${esc(x.say)} <a href="${esc(x.url)}" target="_blank" rel="noopener">Open the full lesson</a></p>`,
      )
      .join("");
  const today = (list) =>
    list?.length ? `<details><summary>Free teaching online</summary>${lessons(list)}</details>` : "";
  // Each view in turn, then where they agree, then where they differ.
  const sides = (s) =>
    s
      ? `<div class="sp-sides">${s.views.map((w) => `<details><summary>${esc(w.say)}</summary><p>${esc(w.why)}</p>${quotes(w.old)}${lessons(w.today)}${more(w.src)}</details>`).join("")}<h4>Where they agree</h4><p>${esc(s.share)}</p><h4>Where they differ</h4><p>${esc(s.differ)}</p></div>`
      : "";
  const refOf = (n) => `${chapter}:${n.v[0]}${n.v[1] > n.v[0] ? `-${n.v[1]}` : ""}`;
  const keys = (n) => [...(n.sides?.views || []).flatMap((w) => w.old), ...(n.old || [])].map(([k]) => k);
  if (full)
    return {
      title,
      // Scholars and views: the same entries, gathered by the question each one answers.
      views: full
        .filter((n) => n.sides)
        .map((n) => ({ start: n.v[0], ref: refOf(n), head: n.sides.ask, html: sides(n.sides) })),
      // What each writer and teacher says about the parts of the chapter with no differing views.
      // `agree` opens with how most Christians read it, where the sources bear that out.
      voices: full
        .filter((n) => !n.sides && (n.agree || n.old?.length || n.today?.length))
        .map((n) => ({
          ref: refOf(n),
          head: n.head,
          voice: true,
          agree: n.agree || "",
          html: `${n.agree ? `<p class="voices-agree">${esc(n.agree)}</p>` : ""}${quotes(n.old)}${lessons(n.today)}`,
          text: [
            ...(n.agree ? [n.agree] : []),
            ...(n.old || []).map(([k, t]) => `${books[k].who}: ${t}`),
            ...(n.today || []).map((x) => `${x.who}: ${x.say}`),
          ].join(" "),
        })),
      items: full.map((n) => ({
        start: n.v[0],
        end: n.v[1],
        ref: refOf(n),
        head: n.head,
        html: `<p>${esc(n.text)}</p>${sides(n.sides)}${n.old?.length ? `<details><summary>${n.sides ? "More from the writers" : "What preachers and teachers said"}</summary>${quotes(n.old)}</details>` : ""}${today(n.today)}`,
      })),
      foot: `<details class="sp-sources"><summary>Where these notes come from</summary><p>The main notes are written for this app. The preachers' and teachers' books are free for anyone to use. Words in quotation marks after a writer's name are theirs; the rest is a summary. Where there is a link to a teacher or magazine of today, we only summarize, and the link opens the website it came from.</p>${Object.keys(
        books,
      )
        .filter((k) => full.some((n) => keys(n).includes(k)))
        .map(
          (k) =>
            `<p>${esc(books[k].text)} <a href="${esc(sourceUrl(books[k]))}" target="_blank" rel="noopener">Look it up ↗</a></p>`,
        )
        .join("")}${quotedBibleHtml}</details>`,
    };
  return {
    title,
    items: (usual || []).flatMap((n) => {
      const m = String(n.ref || "").match(/^(\d+):(\d+)(?:\s*[-–]\s*(\d+))?/);
      return m && Number(m[1]) === Number(chapter)
        ? [
            {
              start: Number(m[2]),
              end: Number(m[3] || m[2]),
              ref: n.ref,
              head: n.head,
              html: `<p>${esc(n.text)}</p>`,
            },
          ]
        : [];
    }),
  };
}

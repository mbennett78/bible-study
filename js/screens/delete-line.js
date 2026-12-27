// Deleting from a list, the same way everywhere: a 🗑 on every line, a swipe to the left for people
// used to that, a red Delete button to be sure, and Undo afterward.
import { esc } from "../core/dom.js";
import { onSwipeLeft } from "../core/swipe.js";

// Puts a 🗑 beside a line of a list. "rowHtml" is the line's own button.
export const lineHtml = (rowHtml, title, extraClass = "") =>
  `<div class="wr-line ${extraClass}">${rowHtml}<button type="button" class="wr-trash" aria-label="Delete ${esc(title)}" aria-expanded="false">🗑</button><button type="button" class="wr-gone" hidden>Delete</button></div>`;

// Connects every line inside "el". Tap 🗑 or swipe, and a red Delete slides out; tap that, and
// onDelete gets the line's own button. Tapping 🗑 again, or another line's, puts it away.
export function wireDeleting(el, onDelete) {
  const lines = [...el.querySelectorAll(".wr-line")];
  const show = (line) =>
    lines.forEach((x) => {
      const on = x === line;
      x.classList.toggle("is-open", on);
      x.querySelector(".wr-gone").hidden = !on;
      x.querySelector(".wr-trash").setAttribute("aria-expanded", String(on));
    });
  for (const line of lines) {
    const row = line.firstElementChild;
    onSwipeLeft(line, () => show(line), row);
    line
      .querySelector(".wr-trash")
      .addEventListener("click", () => show(line.classList.contains("is-open") ? null : line));
    line.querySelector(".wr-gone").addEventListener("click", () => onDelete(row));
  }
}

// Holds the last thing deleted on a page: { back } puts it back. After a few minutes it's forgotten, so
// "Deleted" isn't still waiting there the next time the page is opened.
export const undoKeeper = () => {
  let last = null;
  return {
    set: (back) => (last = { back, until: Date.now() + 3 * 60000 }),
    // Puts the Undo line at the top of a list, when there's something to undo.
    showIn(el, redraw) {
      if (!last || Date.now() > last.until) return;
      const { back } = last;
      const done = (first) => () => {
        first?.();
        last = null;
        redraw();
      };
      el.prepend(undoLine(done(back), done()));
    },
  };
};

// "Deleted. ↩ Undo ✕", put at the top of a list after something is deleted. It stays in view while scrolling.
export function undoLine(onUndo, onClose) {
  const p = Object.assign(document.createElement("p"), {
    className: "wr-undo",
    innerHTML: `<span>Deleted.</span><button type="button" data-undo>↩ Undo</button><button type="button" data-undo-x aria-label="Close this message">✕</button>`,
  });
  p.setAttribute("role", "status");
  p.querySelector("[data-undo]").addEventListener("click", onUndo);
  p.querySelector("[data-undo-x]").addEventListener("click", onClose);
  return p;
}

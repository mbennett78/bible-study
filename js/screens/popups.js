// Gives every pop-up a Close button, and closes it when someone taps outside.

// Any popup without its own close button gets one in the corner. It works like the Escape key,
// so each popup tidies up (or, for setup, skips for now) exactly as it does today.
const HAS_X =
  '.close-x, .ws-close, .q-x, .g-x, .dlg-x, [aria-label="Close"], [data-close], [data-x="cancel"]';

const showModalOriginal = HTMLDialogElement.prototype.showModal;
// A tap on the dimmed page outside a popup closes it. Not where that could lose something: setup,
// a new password, a drawing, or a quiz in progress. (Buddy's chat has its own rule, above.)
const KEEP_OPEN = "#setup, .pw-sheet, .ink-sheet, .chat-sheet, .quest, #merryChristmas";

// Was this tap outside the window?
const outsideOf = (d, e) => {
  const r = d.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};

let pressedOutside = null;

// The windows open now, in the order they opened.
let opened = [];

// The window on top, if any is open.
export const topWindow = () => {
  opened = opened.filter((d) => d.open);
  return opened.at(-1);
};

// Improves every pop-up in the app at once. Runs once, when the app starts.
export function initPopups() {
  HTMLDialogElement.prototype.showModal = function showModalWithX(...args) {
    if (!this.querySelector(HAS_X)) {
      const x = Object.assign(document.createElement("button"), {
        type: "button",
        className: "dlg-x",
        textContent: "✕",
      });
      x.setAttribute("aria-label", "Close");
      x.addEventListener("click", () => {
        const ev = new Event("cancel", { cancelable: true });
        this.dispatchEvent(ev);
        if (!ev.defaultPrevented && this.open) this.close();
      });
      // The holder takes no room and stays at the top, so the ✕ never scrolls out of sight.
      const holder = Object.assign(document.createElement("div"), { className: "dlg-x-hold" });
      holder.append(x);
      this.prepend(holder);
    }
    opened = [...opened.filter((d) => d !== this), this];
    return showModalOriginal.apply(this, args);
  };
  document.addEventListener(
    "pointerdown",
    (e) => {
      pressedOutside = e.target.matches?.("dialog[open]") && outsideOf(e.target, e) ? e.target : null;
    },
    true,
  );
  document.addEventListener("click", (e) => {
    const d = e.target;
    if (
      d !== pressedOutside ||
      !d.open ||
      !outsideOf(d, e) ||
      d.matches(KEEP_OPEN) ||
      d.querySelector(".g-play")
    )
      return;
    d.close();
  });
}

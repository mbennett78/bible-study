// The app's own "are you sure?" window, for anything that can't easily be undone.
import { esc } from "../core/dom.js";

let sheet = null; // made the first time it's needed

function build() {
  sheet = document.createElement("dialog");
  sheet.className = "welcome-back ask-first";
  sheet.setAttribute("aria-labelledby", "askFirstTitle");
  document.body.append(sheet);
}

// Asks a question and waits for the answer: true for the big button, false for anything else (Cancel,
// ✕, Escape, or a tap outside). Example:
//   if (await askFirst("Sign out?", "Sign out of Bible Study on this device.", "Sign out")) …
export function askFirst(title, about, yes, no = "Cancel") {
  if (!sheet) build();
  if (sheet.open) sheet.close(); // one question at a time: the one before it counts as no
  sheet.innerHTML = `<h2 id="askFirstTitle">${esc(title)}</h2>
    ${about ? `<p>${esc(about)}</p>` : ""}
    <button type="button" class="big-btn" data-yes>${esc(yes)}</button>
    <button type="button" class="wb-new" data-no>${esc(no)}</button>`;
  return new Promise((answer) => {
    sheet.onclose = () => answer(false);
    sheet.querySelector("[data-no]").onclick = () => sheet.close();
    sheet.querySelector("[data-yes]").onclick = () => {
      answer(true); // first, so closing doesn't count as no
      sheet.close();
    };
    sheet.showModal();
  });
}

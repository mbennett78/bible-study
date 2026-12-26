// Going back to Home after an hour with nobody here, and quiet updates that never interrupt.
import { watchAway } from "../core/away.js";
import { $ } from "../core/dom.js";
import { gamePlaying } from "./games.js";
import { showView, typingField } from "./navigation.js";
import { reader } from "./read-aloud.js";
import { tourAt } from "./tour.js";

/* ---------- Coming back after a break ---------- */
// After an hour with nobody using it, the app goes back to Home, and Read in the menu opens
// their place. No "Welcome back" message on purpose: it got in the way.
let updateReady = false; // a new version is installed and waiting for a quiet moment (see install.js)

export const setUpdateReady = (value) => {
  updateReady = value;
};

// Things that would be lost or left half done: signing in, first-time setup, choosing a password,
// the tour, a handwriting page and an unfinished game. These stay on screen however long it takes.
const midway = () =>
  !$("#gate").hidden ||
  Boolean(document.querySelector("#setup[open], .pw-sheet[open]")) ||
  tourAt >= 0 ||
  document.documentElement.classList.contains("inking") ||
  gamePlaying();

function switchVersion() {
  if (!updateReady || midway() || reader.playing || typingField()) return;
  if (document.querySelector("dialog[open]") || $("#partnerQ").value.trim()) return;
  updateReady = false;
  location.reload();
}

function goHomeQuietly() {
  if (midway()) return;
  const typing = typingField();
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  if (typing) document.activeElement.blur(); // puts the keyboard away; the words are kept
  showView("home");
  if (!typing) switchVersion();
}

// Sets up this part of the page when the app opens. app.js calls these in order.
export function initUpdates() {
  watchAway({ inUse: () => reader.playing, onQuiet: switchVersion, onHome: goHomeQuietly });
}

// Going back to Home after an hour with nobody here, and quiet updates that never interrupt.
import { watchAway } from "../core/away.js";
import { $ } from "../core/dom.js";
import { gamePlaying } from "./games.js";
import { leaveKidsBible } from "./kids-visit.js";
import { showView, typingField } from "./navigation.js";
import { reader } from "./read-aloud.js";
import { sermonPlaying } from "./sermon-player.js";
import { teachingNow } from "./teaching-view.js";
import { tourAt } from "./tour.js";
import { filmPlaying } from "./video-tours.js";
import { storyReading } from "./story-voice.js";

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
  if (!updateReady || midway() || reader.playing || sermonPlaying() || typingField()) return;
  if (document.querySelector("dialog[open]") || $("#partnerQ").value.trim()) return;
  updateReady = false;
  location.reload();
}

function goHomeQuietly() {
  if (midway()) return;
  const typing = typingField();
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  if (typing) document.activeElement.blur(); // puts the keyboard away; the words are kept
  leaveKidsBible(); // an hour is up: back to their own Bible
  showView("home");
  if (!typing) switchVersion();
}

export function initUpdates() {
  watchAway({
    inUse: () => reader.playing || sermonPlaying() || teachingNow() || filmPlaying() || storyReading(),
    onQuiet: switchVersion,
    onHome: goHomeQuietly,
  });
}

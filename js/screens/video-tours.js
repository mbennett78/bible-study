// The two short video tours, played from Settings, under Help, or after first-time setup.
// The films are in videos/ and nothing is downloaded until someone taps one.
import { $, esc } from "../core/dom.js";

const FILMS = {
  main: "The study Bible",
  kids: "Kids’ animated Bible",
};

const sheet = document.createElement("dialog");
let afterwards = null; // what to do once the window is closed

// Puts one film in the window and starts it. After setup, the other film is offered next anyway, so its button is left out.
// If the device won't start it by itself, its play button is right there.
function showFilm(which) {
  const other = which === "kids" ? "main" : "kids";
  sheet.innerHTML = `<div class="ws-head"><h2>${esc(FILMS[which])}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <p id="filmTrouble" role="status" hidden>The video didn't load. Check your internet and try again.</p>
    <div class="film-body">
      <video controls playsinline preload="metadata" poster="videos/${which}.jpg" src="videos/${which}.mp4" aria-label="${esc(FILMS[which])}, a short video tour. Its words are on the screen."></video>
      <div class="film-foot">
        ${afterwards ? "" : `<button type="button" class="wb-new" data-film-other>▶ ${esc(FILMS[other])}</button>`}
        <button type="button" class="big-btn" data-film-done>Done</button>
      </div>
    </div>`;
  const film = sheet.querySelector("video");
  film.addEventListener("error", () => {
    const trouble = $("#filmTrouble");
    if (trouble) trouble.hidden = false;
  });
  sheet.querySelector(".ws-close").addEventListener("click", () => sheet.close());
  sheet.querySelector("[data-film-done]").addEventListener("click", () => sheet.close());
  sheet.querySelector("[data-film-other]")?.addEventListener("click", () => {
    film.pause();
    showFilm(other);
  });
  if (!sheet.open) sheet.showModal();
  film.play().catch(() => {});
}

// Opens the "main" or "kids" film. Call it straight from a tap, so the sound is allowed.
// whenDone runs once, when the window is closed in any way, even if the film never loaded.
export function playTourVideo(which, { whenDone = null } = {}) {
  afterwards = whenDone;
  showFilm(which);
}

// True while a film is playing, so the app doesn't go back to Home in the middle of it.
export const filmPlaying = () => sheet.open && !sheet.querySelector("video").paused;

// Connects the buttons in Settings. Runs once, when the app starts.
export function initVideoTours() {
  sheet.className = "word-sheet film-sheet";
  sheet.setAttribute("aria-label", "Video tour");
  document.body.append(sheet);
  sheet.addEventListener("close", () => {
    sheet.querySelector("video")?.pause();
    sheet.replaceChildren(); // also stops the download
    const next = afterwards;
    afterwards = null;
    next?.();
  });
  document
    .querySelectorAll("[data-film]")
    .forEach((b) => b.addEventListener("click", () => playTourVideo(b.dataset.film)));
}

// The video player: a church's own sermons, or one teacher's video, playing inside the app.
// Nothing is loaded from YouTube until someone opens a video, and closing it takes it all away.
//
// On the Sermons page it sits at the top. On every other page it keeps playing in a small window, so
// someone can read their Bible while they watch: along the bottom on a phone, or in a corner on a
// bigger screen, where it can be dragged. Closing it leaves the page underneath just as it was.
//
// YouTube keeps two lists for every channel, newest first, that can be played without a key:
//   services   what was streamed live, with a service that is on right now at the top
//   sermons    everything else the church has posted, leaving out Shorts
import { $ } from "../core/dom.js";
import { buddy } from "./buddy-visits.js";
import { goToPlace } from "./place.js";
import { showView } from "./navigation.js";

const YOUTUBE = "https://www.youtube-nocookie.com";
const LISTS = { services: "UULV", sermons: "UULF" };
const PLAYING = 1; // YouTube's number for "playing"

let church = null, // the church that's open: { name, link, first }, or a teacher's video: { name, link, code, whenClosed }
  list = "services",
  onPlay = () => {},
  playing = false,
  triedOther = false; // the other list was already tried after an error

// The channel's own id, from a link like youtube.com/channel/UC…, or "" when the link has none.
export const channelId = (link) =>
  /^https:\/\/(?:www\.|m\.)?youtube\.com\/channel\/UC([\w-]{22})(?:[/?#]|$)/.exec(link || "")?.[1] || "";

// The address that plays one of a channel's lists, starting with the newest.
const playerUrl = (id, which, origin) =>
  `${YOUTUBE}/embed/videoseries?${new URLSearchParams({
    listType: "playlist",
    list: LISTS[which] + id,
    autoplay: "1",
    playsinline: "1",
    rel: "0",
    enablejsapi: "1",
    origin,
  })}`;

// The address that plays one video.
export const oneVideoUrl = (code, origin) =>
  `${YOUTUBE}/embed/${code}?${new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0", enablejsapi: "1", origin })}`;

const box = () => $("#sermonPlayer");

// True while a sermon is playing, so the app doesn't go back to Home in the middle of it.
export const sermonPlaying = () => playing;

// Sends the player one of YouTube's own commands, such as "pauseVideo".
function tell(func, args = []) {
  box()
    .querySelector("iframe")
    ?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), YOUTUBE);
}

// Stops the picture and sound where they are.
export function pauseSermon() {
  if (church) tell("pauseVideo");
}

// Puts a message under the video, or takes it away.
function say(words) {
  const note = box().querySelector(".sm-note");
  note.textContent = words;
  note.hidden = !words;
}

// Starts the teacher's video, or one of the church's two lists. A new frame each time, so the back button isn't filled up.
function load(which) {
  list = which;
  playing = false;
  say("");
  const frame = document.createElement("iframe");
  frame.title = `${church.name}, on YouTube`;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  // Once it's there, ask YouTube to report what's playing and anything that goes wrong.
  frame.addEventListener("load", () => {
    frame.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1 }), YOUTUBE);
    ["onStateChange", "onError"].forEach((name) => tell("addEventListener", [name]));
  });
  frame.src = church.code
    ? oneVideoUrl(church.code, location.origin)
    : playerUrl(channelId(church.link), which, location.origin);
  box().querySelector(".sm-screen").replaceChildren(frame);
  box()
    .querySelectorAll("[data-list]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.list === which)));
}

// Hears from YouTube: whether it's playing, and when a video can't be shown here.
function hear(e) {
  const frame = church && box().querySelector("iframe");
  if (!frame || e.origin !== YOUTUBE || e.source !== frame.contentWindow) return;
  let news;
  try {
    news = JSON.parse(e.data);
  } catch {
    return;
  }
  const state = news.event === "onStateChange" ? news.info : news.info?.playerState;
  if (typeof state === "number") {
    const now = state === PLAYING;
    if (now && !playing) {
      say("");
      onPlay();
    }
    playing = now;
  }
  if (news.event !== "onError") return;
  // Some churches only let one of their lists play in other apps, so try the other before giving up.
  if (!triedOther && !church.code) {
    triedOther = true;
    load(list === "services" ? "sermons" : "services");
  } else {
    say("This one can't play inside the app. ");
    const out = Object.assign(document.createElement("a"), {
      href: church.link,
      target: "_blank",
      rel: "noopener",
      textContent: "Watch it on YouTube ↗",
    });
    box().querySelector(".sm-note").append(out);
  }
}

// Folds the small window down to its title, pausing the video, or opens it again.
function fold(on) {
  box().classList.toggle("is-folded", on);
  const button = box().querySelector("[data-do=fold]");
  button.textContent = on ? "Show" : "Hide";
  button.setAttribute("aria-expanded", String(!on));
  if (on) pauseSermon();
}

// Opens the player for a church or a teacher's video.
function open(chosen) {
  church = chosen;
  triedOther = false;
  box().hidden = false;
  box().classList.toggle("is-one", Boolean(chosen.code)); // one video has no lists to choose from
  document.body.classList.add("sermon-on");
  box().querySelector(".sm-title").textContent = church.name;
  box().querySelector(".sm-out").href = church.link;
  fold(false);
  load(church.first === "sermons" ? "sermons" : "services");
  box().querySelector("[data-do=close]").focus({ preventScroll: true });
}

// Opens a church's newest video at the top of the Sermons page.
// Closing it there goes back down to where it was picked.
export function openSermon(chosen) {
  const y = church?.pickedAt ?? window.scrollY;
  open({ ...chosen, pickedAt: y });
  window.scrollTo(0, 0);
}

// Opens one teacher's video in the small window, with the Bible still there to read.
// { name: "Red Pen Logic: Doubting Thomas", link: its page on YouTube, code: its YouTube code }
export const openTeacherVideo = (video) => open(video);

// Closes the player, back to where the video was picked.
function closeSermon() {
  const { whenClosed, pickedAt } = church || {};
  church = null;
  playing = false;
  box().hidden = true;
  box().querySelector(".sm-screen").replaceChildren();
  document.body.classList.remove("sermon-on");
  whenClosed?.();
  if (pickedAt !== undefined && document.body.dataset.view === "sermons") window.scrollTo(0, pickedAt);
}

// On a bigger screen the small window can be dragged by its title, and never leaves the screen.
function letDrag(head) {
  let from = null;
  const put = (x, y) => {
    const el = box();
    el.style.setProperty("--sm-x", `${Math.max(8, Math.min(x, innerWidth - el.offsetWidth - 8))}px`);
    el.style.setProperty("--sm-y", `${Math.max(8, Math.min(y, innerHeight - el.offsetHeight - 8))}px`);
    el.classList.add("is-moved");
  };
  head.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || getComputedStyle(head).cursor !== "move") return;
    const at = box().getBoundingClientRect();
    from = { x: e.clientX - at.left, y: e.clientY - at.top };
    head.setPointerCapture(e.pointerId);
    box().classList.add("is-dragging");
  });
  head.addEventListener("pointermove", (e) => from && put(e.clientX - from.x, e.clientY - from.y));
  ["pointerup", "pointercancel"].forEach((name) =>
    head.addEventListener(name, () => {
      from = null;
      box().classList.remove("is-dragging");
    }),
  );
  // Turning the iPad could leave it off the edge: put it back in its corner.
  addEventListener("resize", () => box().classList.remove("is-moved"));
}

// Connects the player's buttons. Runs once, when the app starts.
//   1. What each button does.
//   2. Dragging, and hearing from YouTube.
//   3. The page below makes room for however tall the player is.
export function initSermonPlayer({ whenPlaying }) {
  onPlay = whenPlaying;
  // 1. The buttons
  const doThis = {
    read: goToPlace,
    big: () => showView("sermons"),
    fold: () => fold(!box().classList.contains("is-folded")),
    close: closeSermon,
    newer: () => tell("previousVideo"),
    older: () => tell("nextVideo"),
  };
  box().addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b?.dataset.list) {
      triedOther = true; // they chose this one, so don't switch it for them
      load(b.dataset.list);
    } else if (b) doThis[b.dataset.do]();
  });
  // 2. Dragging, and hearing from YouTube
  letDrag(box().querySelector(".sm-head"));
  addEventListener("message", hear);
  // 3. Room for it
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--sermon-h", `${box().offsetHeight}px`);
    buddy?.place(); // he stands above it
  }).observe(box());
}

// Speaking instead of typing, and help when the microphone doesn't work.
import { $ } from "../core/dom.js";
import { MIC } from "../core/icons.js";
import { canListen, dictateInto, stopSaying } from "../core/speech.js";
import { store } from "../core/store.js";
import { chatNotice, lastNotice } from "./buddy-chat.js";
import { buddy } from "./buddy-visits.js";
import { reader, syncPlayBtn } from "./read-aloud.js";

// What to say when talking didn't work. Typing always does, and so does the keyboard's own microphone.
const MIC_SAYS = {
  silent: "I couldn't hear you that time.",
  other: "The microphone didn't start that time.",
  nomic: "I couldn't find a microphone on this device. You can type instead.",
  denied: "The microphone is off for Bible Study.",
};

// The other way to talk: every iPhone, iPad and Android keyboard has its own microphone.
// Big, plain steps, and one large button that opens the keyboard (it has to be a tap: Apple
// won't let an app open the keyboard by itself).
function keyboardMicHelp(kind) {
  const card = Object.assign(document.createElement("div"), { className: "kbd-mic" });
  card.innerHTML =
    kind === "nomic"
      ? `<p>${MIC_SAYS.nomic}</p>`
      : `<p><strong>${MIC_SAYS[kind] || MIC_SAYS.other}</strong></p>
    <p>You can still talk:</p>
    <ol><li>Tap <strong>Open the keyboard</strong>.</li><li>Tap the small microphone ${MIC} on the keyboard.</li><li>Say it out loud.</li></ol>
    <button type="button" class="big-btn kbd-open">Open the keyboard</button>`;
  return card;
}

// Anything reading aloud goes quiet, so the microphone doesn't hear it.
export function hush() {
  if (reader.playing) {
    reader.pause();
    syncPlayBtn(false);
  }
  stopSaying();
  buddy.talking(false);
}

// A microphone button beside a text box: talk instead of type (where the browser allows it).
export function addMic(wrap, ta) {
  if (!canListen) return;
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    className: "mic-btn",
    innerHTML: `${MIC}<span>Talk</span>`,
  });
  b.setAttribute("aria-label", "Talk instead of type");
  b.setAttribute("aria-pressed", "false");
  const note = Object.assign(document.createElement("div"), { hidden: true });
  note.setAttribute("role", "status");
  note.addEventListener("click", (e) => {
    if (e.target.closest(".kbd-open")) {
      note.hidden = true;
      ta.focus();
    }
  });
  wrap.append(b, note);
  // Notes are written slowly: a long quiet spell is fine once it has heard something.
  dictateInto(ta, b, {
    limits: { hear: 12e3, speech: 30e3, quiet: 60e3 },
    onStart: () => {
      note.hidden = true;
      hush();
    },
    onError: (kind) => {
      note.replaceChildren(keyboardMicHelp(kind));
      note.hidden = false;
      note.scrollIntoView({ block: "nearest" });
    },
  });
}

// Before the device's own "allow the microphone?" question, say plainly why it's asking.
const micSheet = document.createElement("dialog");

// Explains, once, why the device is about to ask to use the microphone.
export function explainMic() {
  if (store.get("micExplained")) return Promise.resolve(true);
  return new Promise((done) => {
    micSheet.innerHTML = `<div class="wb-icon mic-round" aria-hidden="true">${MIC}</div>
      <h2>Ask by talking</h2>
      <p>Your ${/iPad/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent)) ? "iPad" : /iPhone/.test(navigator.userAgent) ? "iPhone" : "device"} will ask if Bible Study may use the microphone. Tap <strong>Allow</strong> so I can hear your question and type it for you.</p>
      <p class="muted small-print">I only listen while the ${MIC} button is red. Tap it again to stop.</p>
      <button type="button" class="big-btn" id="micOk">OK, let's talk</button>
      <button type="button" class="wb-new" id="micNo">I'll type instead</button>`;
    micSheet.showModal();
    $("#micOk").onclick = () => {
      store.set("micExplained", true);
      done(true);
      micSheet.close();
    };
    $("#micNo").onclick = () => {
      micSheet.close();
      done(false);
    };
    micSheet.addEventListener("close", () => done(false), { once: true }); // closed any other way
  });
}

// Says in plain words what went wrong with the microphone, and how to fix it.
export function micTrouble(kind) {
  if (kind === "denied") {
    micSheet.innerHTML = `<div class="wb-icon mic-round" aria-hidden="true">${MIC}</div>
      <h2>The microphone is off for Bible Study</h2>
      <p>No problem, you can still type. To talk instead:</p>
      <ol><li>On an iPhone or iPad, open the <strong>Settings</strong> app, tap <strong>Apps</strong> (or scroll down), then <strong>Safari</strong>, then <strong>Microphone</strong>, and choose <strong>Ask</strong> or <strong>Allow</strong>.</li>
      <li>Or, in Safari, tap the <strong>aA</strong> or page menu beside the address, then <strong>Website Settings</strong>, then <strong>Microphone: Allow</strong>.</li>
      <li>Or tap the ${MIC} on your keyboard. It types what you say without any setting.</li></ol>
      <button type="button" class="big-btn" id="micOk">OK</button>`;
    micSheet.showModal();
    $("#micOk").onclick = () => micSheet.close();
  } else {
    chatNotice("");
    lastNotice.classList.add("mic-help");
    lastNotice.querySelector(".chat-bubble").replaceChildren(keyboardMicHelp(kind));
    lastNotice.querySelector(".kbd-open")?.addEventListener("click", () => $("#partnerQ").focus());
    lastNotice.scrollIntoView({ block: "nearest" });
  }
}

// Adds the microphone help window to the page. Runs once, when the app starts.
export function initMicrophone() {
  micSheet.className = "welcome-back mic-sheet";
  micSheet.setAttribute("aria-label", "Using the microphone");
  document.body.append(micSheet);
}

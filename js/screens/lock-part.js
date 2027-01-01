// The line that asks whether to lock a part of the Bible study journal, once it's finished. It shows only for
// someone who has a journal passcode. js/core/study-sets.js says what a part is, and which ones stay open.
import { choiceFor, choose, hasAnswers, isNow, staysOpen } from "../core/study-sets.js";
import { journalLocked, whatLocks } from "./journal-lock.js";

// What the line says, and its buttons: [what it says, more about it, [[choice, button], ...]].
function wordsFor(set, finished) {
  const choice = choiceFor(set),
    lock = ["locked", "🔒 Lock it"],
    leave = ["open", "Leave it open"];
  if (!choice && isNow(set))
    return finished
      ? [
          "Lock this part of your journal?",
          "If you lock it, you'll need your passcode to read these answers again.",
          [lock, leave],
        ]
      : null;
  if (staysOpen(set)) return ["🔓 This part of your journal stays open.", "", [lock]];
  // Only someone who has typed the passcode can leave a locked part open.
  return ["🔒 This part of your journal opens with your passcode.", "", journalLocked() ? [] : [leave]];
}

// Puts the line inside "host", or leaves it empty when there is nothing to choose. The sets are the parts it's
// about, nearly always just one. "changed" is told once they've chosen.
export function drawLockPart(host, sets, { finished, changed }) {
  const set = sets[0],
    words = set && whatLocks().includes("journal") && hasAnswers(set) && wordsFor(set, finished);
  host.className = "lock-part";
  host.hidden = !words;
  host.innerHTML = "";
  if (!words) return;
  const [says, more, buttons] = words;
  host.innerHTML = `<p><b>${says}</b>${more ? ` ${more}` : ""}</p>${buttons.length ? `<div class="dv-acts">${buttons.map(([choice, name]) => `<button type="button" data-lock-part="${choice}">${name}</button>`).join("")}</div>` : ""}`;
  host.querySelectorAll("[data-lock-part]").forEach((b) =>
    b.addEventListener("click", () => {
      sets.forEach((x) => choose(x, b.dataset.lockPart));
      changed();
    }),
  );
}

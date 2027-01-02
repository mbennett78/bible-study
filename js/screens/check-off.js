// The end of a devotional: a box to check it off as completed. It's the same under a chapter, in the split screen
// and on the Bible study page.

export const CHECK_OFF = `<p class="dv-through" role="status" hidden>✓ Finished! You've been through every question.</p>
    <button type="button" class="dv-finish" role="checkbox" aria-checked="false"><span class="dv-box" aria-hidden="true"></span><span class="dv-says"></span></button>`;

// Brings it up to date without drawing it again: leaving a box to tap this saves the answer first, and a button
// replaced in the middle of that tap would never hear it. "through" is true once every question is answered or skipped.
export function showCheckOff(host, { through, checked }) {
  const button = host.querySelector(".dv-finish");
  host.querySelector(".dv-through").hidden = checked || !through;
  button.setAttribute("aria-checked", String(checked));
  button.querySelector(".dv-box").textContent = checked ? "✓" : "";
  button.querySelector(".dv-says").textContent = checked
    ? "Devotional completed"
    : "Check it off as completed";
}

// Is it checked right now?
export const isChecked = (host) => host.querySelector(".dv-finish").getAttribute("aria-checked") === "true";

// The line under a devotional's name: what is done.
export const statusLine = (status, checked) =>
  ({ done: checked ? "Completed ✓" : "Finished ✓ Check it off at the end", started: "Started" })[status] ||
  "";

// Sermons, on the main menu bar: churches to watch from home, from their own channels.
//
// The list is private to the family. It is kept in Supabase and read only after signing in, so
// no church is named in this code. Only the organizer can change it.
import { askFirst } from "./ask-first.js";
import { churchList, isOrganizer, saveChurchList } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { channelId, openSermon } from "./sermon-player.js";

let churches = []; // [{ id, name, link, when, first }], as last read from the family's list
let problem = ""; // why the list couldn't be read, if it couldn't: "setup", "signin", "offline" or "busy"
let organizer = false;

// What to say when there's no list to show.
const PROBLEM_SAYS = {
  setup: "Sermons isn't switched on yet.",
  signin: "Please sign in to see the list of churches.",
  offline: "Couldn't connect. Check your internet and try again.",
  busy: "Something went wrong. Please try again in a minute.",
};

const MOST_STARS = 4;

// The churches this person starred that are still on the list.
function starred() {
  const ids = store.get("myChurches") || [store.get("myChurch")];
  return ids.filter((id) => churches.some((c) => c.id === id));
}

// Stars a church, or takes its star away. A fifth star is turned down, with a
// kind word why, right under the church they tapped.
function star(id) {
  const now = starred(),
    has = now.includes(id);
  const full = !has && now.length >= MOST_STARS;
  if (!full) store.set("myChurches", has ? now.filter((x) => x !== id) : [...now, id]);
  draw();
  const button = $(`#sundayPage [data-pick="${CSS.escape(id)}"]`);
  if (full)
    button.insertAdjacentHTML(
      "afterend",
      `<p class="ch-full" role="alert">You already have four stars. Tap ★ on one of them first, then star this one.</p>`,
    );
  button.focus();
}

// A typed web address, tidied up, or "" when it isn't a safe https one. A YouTube channel's id by
// itself (YouTube's own "Copy channel ID") becomes that channel's address.
function churchLink(typed) {
  const text = String(typed || "").trim();
  if (/^UC[\w-]{22}$/.test(text)) return `https://www.youtube.com/channel/${text}`;
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text.replace(/^http:/i, "https:") : `https://${text}`);
    return url.protocol === "https:" && url.hostname.includes(".") ? url.href : "";
  } catch {
    return "";
  }
}

// A plain church, drawn in the app's own style, so no church's logo is copied.
const CHURCH_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v5M10 4.5h4M6 20v-7.5l6-5 6 5V20zM10 20v-4a2 2 0 0 1 4 0v4M3.5 20v-4.5L6 14M20.5 20v-4.5L18 14M2.5 20h19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// One church: an icon in one of the look's colors, its name, when it meets, and a way to pick it.
// Tapping it plays the newest video here, or opens its page when the link isn't one that can play here.
function rowHtml(church, i) {
  const mine = starred().includes(church.id);
  const link = churchLink(church.link),
    here = Boolean(channelId(link)),
    words = `<span class="ch-icon">${CHURCH_ICON}</span><span class="ch-words"><strong>${esc(church.name)}</strong>${church.when ? `<small>${esc(church.when)}</small>` : ""}</span><span class="ch-go">${here ? "Watch ▸" : "Watch ↗"}</span>`;
  return `<li>
    ${
      here
        ? `<button type="button" class="ch-watch" data-tone="${(i % 4) + 1}" data-watch="${esc(church.id)}">${words}</button>`
        : `<a class="ch-watch" data-tone="${(i % 4) + 1}" href="${esc(link)}" target="_blank" rel="noopener">${words}</a>`
    }
    <button type="button" class="ch-pick" data-pick="${esc(church.id)}" aria-pressed="${mine}" aria-label="Star ${esc(church.name)}">${mine ? "★" : "☆"}</button></li>`;
}

// The organizer's own part: add a church, or take one off.
function editHtml() {
  if (!organizer || problem) return "";
  const removes = churches.map(
    (c) =>
      `<li><span>${esc(c.name)}</span><button type="button" class="small" data-remove="${esc(c.id)}">Remove</button></li>`,
  );
  return `<details class="ch-edit"><summary>Add or remove a church <small>Only you see this</small></summary>
    <label class="field">Church name<input id="chName" type="text" autocomplete="off" maxlength="80"></label>
    <label class="field">Its YouTube channel or website<input id="chLink" type="text" inputmode="url" autocomplete="off" autocapitalize="off" maxlength="300" placeholder="https://"></label>
    <p class="small-print">To play inside the app, a church needs its YouTube channel ID. On its YouTube page tap <strong>more</strong>, then <strong>Share channel</strong>, then <strong>Copy channel ID</strong>, and paste that here. Any other link opens outside the app.</p>
    <label class="field">When it's on (optional)<input id="chWhen" type="text" autocomplete="off" maxlength="80" placeholder="Sundays at 10:30 AM"></label>
    <button type="button" class="small" id="chAdd">Add this church</button>
    <p class="small-print" id="chMsg" role="status"></p>
    ${removes.length ? `<ul class="ch-removes">${removes.join("")}</ul>` : ""}</details>`;
}

// The churches in one or two groups: the starred ones, a line, then all the others.
function listsHtml(top, rest) {
  const list = (group, label, from) =>
    group.length
      ? `<ul class="ch-list" aria-label="${label}">${group.map((c, i) => rowHtml(c, from + i)).join("")}</ul>`
      : "";
  return `${list(top, "Your starred churches", 0)}
    ${top.length && rest.length ? `<hr class="ch-line">` : ""}
    ${list(rest, top.length ? "More churches" : "Churches", top.length)}
    <p class="muted small-print">Tap ☆ to keep up to four churches at the top.</p>`;
}

// Draws the page.
//   1. Sort the churches A to Z, and set apart the ones this person starred.
//   2. Say so plainly when there's nothing to show.
//   3. Connect the buttons.
function draw({ editing = false } = {}) {
  const page = $("#sundayPage");
  // 1. The order
  const ids = starred(),
    sorted = [...churches].sort((a, b) => a.name.localeCompare(b.name)),
    top = sorted.filter((c) => ids.includes(c.id)),
    rest = sorted.filter((c) => !ids.includes(c.id));
  // 2. The words
  const empty = problem ? PROBLEM_SAYS[problem] : "No churches have been added yet.";
  page.innerHTML = `${
    sorted.length ? listsHtml(top, rest) : `<p class="ch-empty" role="status">${esc(empty)}</p>`
  }
    ${problem === "setup" && organizer ? `<p class="small-print">In Supabase, open SQL Editor and run <strong>supabase/sql/family-churches.sql</strong> once. Then open this again.</p>` : ""}
    ${editHtml()}`;
  if (editing) page.querySelector(".ch-edit").open = true;
  // 3. The buttons
  page.querySelectorAll("[data-watch]").forEach((b) =>
    b.addEventListener("click", () => {
      const church = churches.find((c) => c.id === b.dataset.watch);
      openSermon({ ...church, link: churchLink(church.link) });
    }),
  );
  page
    .querySelectorAll("[data-pick]")
    .forEach((b) => b.addEventListener("click", () => star(b.dataset.pick)));
  page.querySelector("#chAdd")?.addEventListener("click", addChurch);
  page.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", async () => {
      const church = churches.find((c) => c.id === b.dataset.remove);
      if (await askFirst(`Take ${church.name} off the family's list?`, "", "Take it off"))
        saveList(
          churches.filter((c) => c !== church),
          `${church.name} is off the list ✓`,
        );
    }),
  );
}

// Saves a new list for the family, then shows it. If it can't be saved, the old one stays.
async function saveList(list, done) {
  $("#chMsg").textContent = "Saving…";
  const { error } = await saveChurchList(list);
  if (error) {
    $("#chMsg").textContent = PROBLEM_SAYS[error];
    return;
  }
  churches = list;
  draw({ editing: true });
  $("#chMsg").textContent = done;
}

// Adds the church typed into the form.
function addChurch() {
  const name = $("#chName").value.trim(),
    link = churchLink($("#chLink").value);
  if (!name || !link) {
    $("#chMsg").textContent = name
      ? "That web address doesn't look right. Copy it from the church's page."
      : "Type the church's name first.";
    return;
  }
  const church = { id: crypto.randomUUID(), name, link, when: $("#chWhen").value.trim() };
  saveList([...churches, church], `${name} is on the list ✓`);
}

// Opens the page: shows the list as last read, or says it's coming, then reads the family's list again.
export async function renderSermons() {
  if (churches.length) draw();
  else $("#sundayPage").innerHTML = `<p class="muted" role="status">Getting the list of churches…</p>`;
  const [answer, isOrg] = await Promise.all([churchList(), isOrganizer()]);
  if (answer.list || !churches.length) {
    churches = answer.list || [];
    problem = answer.error || "";
  }
  organizer = isOrg;
  if ($("#sundayPage .ch-edit[open]")) return; // the organizer is already typing
  draw();
}

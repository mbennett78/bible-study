// Starts the app: signs the person in if the family uses accounts, sets up each screen in order,
// then opens the last chapter they were reading.
import {
  authEnabled,
  currentUser,
  familyBible,
  getFamilyKey,
  keepSaved,
  linkArrival,
  loadBackup,
  onSignedOut,
  soon,
} from "./core/auth.js";
import { $ } from "./core/dom.js";
import { onSave, onStorageFull, store } from "./core/store.js";
import { FAMILY, setFamilyFetch } from "./core/text.js";
import {
  backupIsLate,
  backupNow,
  initAccount,
  renderAccount,
  setSignedInUser,
  setupAccountButton,
  signedInUser,
} from "./screens/account.js";
import { afterSignIn, clearDeletedPeople, initAccountChanges } from "./screens/account-changes.js";
import { initAddToLesson } from "./screens/add-to-lesson.js";
import { applyAppearance } from "./screens/appearance.js";
import {
  MAX_EXTRA_BIBLES,
  checkPlanVersions,
  initBibleVersions,
  syncVersionSwitch,
} from "./screens/bible-versions.js";
import { initBuddyChat } from "./screens/buddy-chat.js";
import { initBuddyVisits } from "./screens/buddy-visits.js";
import { initCelebrations, updateMascot } from "./screens/celebrations.js";
import { initDrawers, setMargin } from "./screens/drawers.js";
import { initEverythingWritten } from "./screens/everything-written.js";
import { initFindVerse } from "./screens/find-verse.js";
import { initFollowAlong } from "./screens/follow-along.js";
import { initGameAlerts, initGames } from "./screens/games.js";
import { initHelp } from "./screens/help.js";
import { initInstall } from "./screens/install.js";
import { applyInvite, initInvite, inviteWelcome, wireShareKey } from "./screens/invite.js";
import { initJournalLock } from "./screens/journal-lock.js";
import { initKidsLook } from "./screens/kids-look.js";
import { initKidsVisit } from "./screens/kids-visit.js";
import { initLively } from "./screens/lively.js";
import { initStoryPages, storyHasRoom } from "./screens/story-pages.js";
import { initMicrophone } from "./screens/microphone.js";
import { initMyNotes } from "./screens/my-notes.js";
import { initMyReading } from "./screens/my-reading.js";
import { initNavigation, showView } from "./screens/navigation.js";
import { initOpenPassages } from "./screens/open-passages.js";
import { initPassagePicker } from "./screens/passage-picker.js";
import { initPlace } from "./screens/place.js";
import { initPopups } from "./screens/popups.js";
import { initPrintChooser } from "./screens/print-chooser.js";
import { initJournalBook } from "./screens/journal-book.js";
import { initDevotional } from "./screens/devotional.js";
import { initStudyJournals } from "./screens/study-journal.js";
import { initQuickCheck } from "./screens/quick-check.js";
import { initQuickMenu } from "./screens/quick-menu.js";
import { driveOn, initReadAloud, setRate, reader } from "./screens/read-aloud.js";
import { initReadModes } from "./screens/read-modes.js";
import { initReader, openChapter } from "./screens/reader.js";
import { initResources } from "./screens/resources.js";
import { initScriptureLinks } from "./screens/scripture-links.js";
import { initSettingsLayout, savedNote } from "./screens/settings-layout.js";
import { initSettings } from "./screens/settings.js";
import {
  SETUP_STEPS,
  initSetup,
  merryChristmas,
  openSetup,
  renderSetup,
  setSETUP_STEPS,
  setSetupAt,
  setupSet,
  setupState,
} from "./screens/setup.js";
import { RESET_KEY, STARTER_KEY, askNewPassword, flag, initSignIn, showGate } from "./screens/sign-in.js";
import { initStudySheet } from "./screens/study-sheet.js";
import { initTeachingPage } from "./screens/teaching-page.js";
import { initTeachingView, resumeTeaching } from "./screens/teaching-view.js";
import { initToolbar } from "./screens/toolbar.js";
import { initTour } from "./screens/tour.js";
import { initVideoTours } from "./screens/video-tours.js";
import { initStudyBox } from "./screens/study-box.js";
import { initStudyPath } from "./screens/study-paths.js";
import { initStudyWelcome } from "./screens/study-welcome.js";
import { initTourOffer, offerTourAgain, welcomeBack } from "./screens/tour-offer.js";
import { initSermonPlayer } from "./screens/sermon-player.js";
import { initUpdates } from "./screens/updates.js";
import { initVerseTools } from "./screens/verse-tools.js";
import { initWordStudy } from "./screens/word-study.js";

initNavigation();
initPlace();
initReader();
initReadModes();
initBibleVersions();
initFollowAlong();
initVerseTools();
initMyReading();
initReadAloud();
initDrawers();
initKidsLook();
initKidsVisit();
initJournalLock();
initGames();
initBuddyVisits();
initBuddyChat();
initMicrophone();
initJournalBook();
initPrintChooser();
initEverythingWritten();
initScriptureLinks();
initMyNotes();
initTeachingPage();
initAddToLesson();
initTeachingView();
initQuickCheck();
initDevotional();
initStudyJournals();
initCelebrations();
initSetup();
initQuickMenu();
initOpenPassages();
initStudySheet();
initWordStudy();
initResources();
initFindVerse();
initPassagePicker();
initSignIn();
initAccount();
initAccountChanges();
initInvite();
initPopups();
initToolbar();

let toldFull = 0;
onStorageFull(() => {
  if (Date.now() - toldFull < 60000) return;
  toldFull = Date.now();
  savedNote(
    "This device is out of room, so new writing can't be kept here. Free up some space, or remove a photo from an entry.",
    12000,
  );
});
applyAppearance();
let firstSync = null; // finishes once this device has what was saved on the others
if (authEnabled) await startAccount();
renderAccount();
syncVersionSwitch();
// Once the app has settled, make sure the version lists hold every version that opens.
setTimeout(() => checkPlanVersions(), 5000);
initSettings();
setRate(store.get("voiceRate"));
$("#driveQuick").checked = driveOn();
const start = store.get("last");
// Saved before places were kept: start from the last chapter, dated by its last visit.
if (!store.get("place"))
  store.set("place", { ...start, v: 1, at: store.visit(start.book, start.chapter)?.last || "" });
openChapter(start.book, start.chapter);

updateMascot();
if (!storyHasRoom()) setMargin(store.get("margin") && window.innerWidth >= 1000);
showView("home"); // the app always opens on Home
openFirstWindow();
wireShareKey();
setupAccountButton();
inviteWelcome();
initTour();
initStudyBox();
initStudyPath();
initVideoTours();
initTourOffer();
initHelp();
initSettingsLayout();
initUpdates();
initSermonPlayer({ whenPlaying: () => reader.playing && reader.pause() });
initInstall();
initLively();
initStoryPages();
initGameAlerts();
afterSignIn();
resumeTeaching();
offerTourAgain();
welcomeBack(firstSync);
initStudyWelcome(firstSync);

// Signs the person in, then brings in the family's Bible versions and their own saved progress.
async function startAccount() {
  setSignedInUser(await currentUser());
  if (linkArrival === "signin" && signedInUser) flag(RESET_KEY, true); // came in from the "forgot password" email
  // Someone already signed in here isn't kept waiting on a slow connection; someone who just signed
  // in gets longer, because this device has nothing of theirs yet.
  const wait = !signedInUser ? 15000 : navigator.onLine === false ? 300 : 2500;
  clearDeletedPeople(); // anyone who deleted their account on another device
  if (!signedInUser) {
    store.endKidsVisit(); // signed out: the next person starts on their own Bible
    applyAppearance();
    setSignedInUser(
      await showGate(
        linkArrival === "expired"
          ? "That email link has expired or was already used. Type your email and tap Forgot your password? for a new one."
          : "",
      ),
    );
  }
  keepSaved();
  document.documentElement.classList.remove("auth-wait");
  // Signed out while the app is open (on this device, or the sign-in was ended): sign in again.
  onSignedOut(() => {
    if ($("#gate").hidden) location.reload();
  });
  // A shared tablet: keep each person's reading and journal apart.
  store.switchPerson(signedInUser.id);
  applyAppearance(); // their own look, in place of the sign-in page's
  store.setOwnerEmail(signedInUser.email);
  // Already has their own password (set on another device, or signed in with it)? Don't ask again.
  if (
    signedInUser.user_metadata?.own_password &&
    !signedInUser.user_metadata?.temp_password &&
    !flag(RESET_KEY)
  ) {
    flag(STARTER_KEY, false);
    setupSet({ password: true });
  }
  // The organizer gave them a temporary password: they choose their own first.
  if (signedInUser.user_metadata?.temp_password) flag(STARTER_KEY, true);
  if (flag(STARTER_KEY) || flag(RESET_KEY)) setupSet({ password: false });
  else if (!(store.get("setup") || {}).done) setupSet({ password: true });
  // First-time setup only asks for a new password when they're still on the starter one.
  if ((store.get("setup") || {}).password) setSETUP_STEPS(SETUP_STEPS.filter((st) => st.id !== "password"));
  await useFamilyKey(wait);
  // Signed-in family members don't set up keys or accounts: the first-time steps are just
  // name, look and study path.
  setSETUP_STEPS(SETUP_STEPS.filter((st) => st.id !== "key"));
  if (store.isEmpty()) await restoreBackup(wait);
  // The name they typed when they joined with the family code.
  if (!store.get("name").trim() && signedInUser.user_metadata?.name)
    store.set("name", String(signedInUser.user_metadata.name).trim());
  keepBackedUp();
}

// No key on this device yet? Use the family's shared key.
// Also picks up extra Bible versions the organizer shared.
async function useFamilyKey(wait) {
  setFamilyFetch(familyBible);
  const fk = await soon(getFamilyKey(), store.get("apiBibleKey") ? wait : Math.max(wait, 8000), null);
  // A real key is only ever kept on the organizer's own devices. Anyone else's, or a shared tablet
  // someone else just signed in to, uses the family's key inside Supabase instead.
  if (fk && fk.k !== store.get("apiBibleKey") && (fk.k === FAMILY || store.get("apiBibleKey") === FAMILY))
    store.forgetKeys();
  if (fk && !store.get("apiBibleKey")) {
    applyInvite({ ...fk, look: "" });
    store.set("familySyncedAt", fk.u || "");
  } else if (fk) {
    // The organizer shared new versions since this device last looked? Bring them in, so
    // the whole family's version switch stays the same without anyone touching Settings.
    const newer = fk.u && fk.u > (store.get("familySyncedAt") || "") && fk.k === store.get("apiBibleKey");
    if (fk.x?.length && (newer || !(store.get("extraBibles") || []).length))
      store.set("extraBibles", fk.x.slice(0, MAX_EXTRA_BIBLES));
    if (newer && fk.b) {
      store.set("nasbBibleId", fk.b);
      store.set("nasbLabel", fk.l || "");
    }
    if (fk.e && (newer || !store.get("esvKey"))) store.set("esvKey", fk.e);
    if (newer) store.set("familySyncedAt", fk.u);
  }
}

// New device, or the browser cleared this one? Bring back this person's own saved progress.
async function restoreBackup(wait) {
  const unread = {};
  const b = await soon(
    loadBackup().catch(() => unread),
    wait,
    unread,
  );
  if (b === unread) {
    backupIsLate(true); // the next backup that can be read brings everything back
    return;
  }
  // Only a backup with real progress, or one made after first-time setup when this device
  // hasn't done it, replaces what's here. So an early, nearly empty backup can't undo
  // choices just made on this device, and a new device skips setup it doesn't need.
  const finished = (d) => Boolean(d?.setup?.done || d?.setup?.skipped);
  if (b?.data && (!store.isEmpty(b.data) || (finished(b.data) && !finished({ setup: store.get("setup") })))) {
    store.restore(b.data);
    applyAppearance();
  } else if (b?.data?.merryChristmas) store.set("merryChristmas", true); // already greeted on another device
}

// From here on, back up a few seconds after each change, and when the app is put away.
function keepBackedUp() {
  let backupTimer = null;
  onSave(() => {
    clearTimeout(backupTimer);
    backupTimer = setTimeout(backupNow, 8000);
  });
  let lastPull = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && backupTimer) {
      clearTimeout(backupTimer);
      backupNow();
    }
    // Back on this device: pick up anything saved on another one (at most once a minute).
    else if (document.visibilityState === "visible" && Date.now() - lastPull > 60000) {
      lastPull = Date.now();
      backupNow();
    }
  });
  // Signal back after time offline: send what was saved meanwhile right away.
  window.addEventListener("online", () => {
    clearTimeout(backupTimer);
    lastPull = Date.now();
    backupNow();
  });
  firstSync = backupNow();
}

// What opens over Home at the start, if anything: first-time setup, the tour, or a new password.
function openFirstWindow() {
  // The first time someone signs in goes straight into setup, once. After that the app never jumps
  // into it by itself, on any device: if they left partway, Home shows a "Finish setting up" card.
  if (
    setupState() === "new" ||
    (signedInUser && setupState() === "started" && !(store.get("setup") || {}).shown)
  ) {
    openSetup(0);
    merryChristmas();
  }
  // Came in from a "Forgot your password?" email, or still on the starter password: ask for a
  // new one. (During first-time setup the password step does this instead.)
  if (signedInUser && (flag(RESET_KEY) || flag(STARTER_KEY))) {
    const i = SETUP_STEPS.findIndex((st) => st.id === "password");
    if ($("#setup").open && i >= 0) {
      if (flag(RESET_KEY)) {
        setSetupAt(i);
        renderSetup();
      }
    } // the setup steps include it
    else askNewPassword(flag(RESET_KEY) ? "reset" : "starter");
  }
}

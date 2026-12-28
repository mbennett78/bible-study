// Connects the Bible games to the rest of the app.
import { drawAlertSwitch, tellPlayers } from "../core/alerts.js";
import { authEnabled, duels, familyGames } from "../core/auth.js";
import { esc, pick } from "../core/dom.js";
import { store } from "../core/store.js";
import { createGame } from "../games/game.js";
import { createQuest } from "../games/quest.js";
import { buddyTogether } from "./buddy-chat.js";
import { buddy, buddyAfterDialogs, buddyName } from "./buddy-visits.js";
import { LOOKS, wantsCalm } from "./looks.js";

let game;
// Bible Spin is the main game; the older quiz stays as "Practice one part of the Bible".
export let quest;

// In the middle of a game that would be lost by leaving.
export const gamePlaying = () => game.playing() || quest.playing();

// Do the games move and drop confetti? Yes, unless someone chose Still pictures themselves.
export const lively = () => !wantsCalm();

// Confetti in the look's own colors (its swatches plus the accent color in use).
export function lookColors() {
  const swatches = (LOOKS.find(([v]) => v === store.get("style")) || LOOKS[0])[3];
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  return [...swatches, accent, "#f4d35e"].filter(Boolean);
}

// Builds both games and gives each one what it needs from the app: saved data, names and colors.
export function initGames() {
  game = createGame({
    store,
    esc,
    myName: () => store.get("name")?.trim() || "Me",
    lively,
    lookColors,
  });
  quest = createQuest({
    store,
    esc,
    myName: () => store.get("name")?.trim() || "Me",
    lively,
    lookColors: () => ["#ffcf3f", "#ff7a59", "#5cc46b", "#3d8bb0", "#8e6bb5"],
    practice: () => game.open(),
    buddyName: () => buddyName(),
    // Family duels: only when the family signs in (each person has their own account).
    duels: authEnabled ? duels : null,
    familyGames: authEnabled ? familyGames : null,
    alerts: { draw: drawAlertSwitch, tell: tellPlayers },
    // A win at trivia: he can hardly contain himself (once the game window closes).
    onWin: (mode) =>
      buddyAfterDialogs(() => {
        if (mode === "buddy") buddyTogether();
        if (mode === "buddy") {
          // Beaten! A little pout... then a good sport.
          buddy.mood("cry", 2200);
          setTimeout(
            () =>
              buddy.celebrate(
                pick([
                  "Aww, I lost... 😢 But hey, YOU won! Great game! 🏆",
                  "So close! 😅 You beat me fair and square. Good game! 🤝",
                  "You got me! That was so fun. You were amazing! 🏆",
                ]),
                "trophy",
              ),
            2400,
          );
        } else
          buddy.celebrate(
            pick([
              `You WON! 🏆 That was amazing, ${store.get("name")?.trim() || "friend"}!`,
              "Woohoo! You're a trivia champion! 🎉",
              "YES! I knew you could do it! 🏆",
            ]),
            "trophy",
          );
      }),
    // He won: a happy little victory dance, and then he's a good sport about it.
    onBuddyWin: () =>
      buddyTogether() ||
      buddyAfterDialogs(() =>
        buddy.celebrate(
          pick([
            "I WON! 🎉 *victory dance* ...good game though. You almost had me!",
            "Woohoo, I won! 🏆 You were awesome too. Rematch sometime?",
            "Yay me! 😄 Okay, okay, I'll stop cheering. Good game, friend!",
          ]),
          "party",
        ),
      ),
  });
}

// Tapping an alert about a game opens Bible Spin: at once if the app is open, or once it has started.
export function initGameAlerts() {
  if (location.hash === "#games") {
    history.replaceState(null, "", location.pathname + location.search);
    quest.open();
  }
  navigator.serviceWorker?.addEventListener("message", (e) => {
    if (e.data?.open === "games" && !quest.el.open) quest.open();
  });
}

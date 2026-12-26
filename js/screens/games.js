// Connects the Bible games to the rest of the app.
import { authEnabled, duels } from "../core/auth.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { createGame } from "../games/game.js";
import { createQuest } from "../games/quest.js";
import { buddyTogether, pickOne } from "./buddy-chat.js";
import { buddy, buddyAfterDialogs, buddyName } from "./buddy-visits.js";
import { LOOKS } from "./looks.js";

/* ---------- Games: Bible Spin, plus the older practice quiz ---------- */

let game;
// Bible Spin is the main game; the older quiz stays as "Practice one part of the Bible".
export let quest;
// In the middle of a game that would be lost by leaving.
export const gamePlaying = () => game.playing() || quest.playing();

// Sets up this part of the page when the app opens. app.js calls these in order.
export function initGames() {
  game = createGame({
    store,
    esc,
    myName: () => store.get("name")?.trim() || "Me",
    lively: () => (store.get("graphics") || "full") === "full",
    // Confetti in the look's own colors (its swatches plus the accent color in use).
    lookColors: () => {
      const sw = (LOOKS.find(([v]) => v === store.get("style")) || LOOKS[0])[3];
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      return [...sw, accent, "#f4d35e"].filter(Boolean);
    },
  });
  quest = createQuest({
    store,
    esc,
    myName: () => store.get("name")?.trim() || "Me",
    lively: () => (store.get("graphics") || "full") === "full",
    lookColors: () => ["#ffcf3f", "#ff7a59", "#5cc46b", "#3d8bb0", "#8e6bb5"],
    practice: () => game.open(),
    buddyName: () => buddyName(),
    // Family duels: only when the family signs in (each person has their own account).
    duels: authEnabled ? duels : null,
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
                pickOne([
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
            pickOne([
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
          pickOne([
            "I WON! 🎉 *victory dance* ...good game though. You almost had me!",
            "Woohoo, I won! 🏆 You were awesome too. Rematch sometime?",
            "Yay me! 😄 Okay, okay, I'll stop cheering. Good game, friend!",
          ]),
          "party",
        ),
      ),
  });
}

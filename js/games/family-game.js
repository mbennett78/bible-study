// The family game in Bible Spin: one person starts it, shares its four-digit code, and everyone
// answers the same questions on their own phone or tablet.
//
// How it goes:
//   1. home: start a game (and pick how hard), or type a code to join one. Games still open are listed.
//   2. lobby: the code and who's here. When the starter taps Start, everyone counts down together.
//      Someone who joins later the same day taps "Start playing" and plays the same questions.
//   3. play: each question has a candle that burns for 45 seconds, then the game moves on by itself.
//      Nobody waits for anybody: whoever answers sooner goes ahead.
//   4. board: the scoreboard, filling in as people play, and the winner.
//
// The scores live in Supabase (supabase/sql/family-games.sql), so the screens ask for the game again
// every few seconds. Answers that can't be sent wait on the device and go along with the next ones.
const SECS = 45;
const CHECK_EVERY = 3000; // how often a screen looks for news, in milliseconds

const SAYS = {
  setup: "Family games are almost ready. Please try again another day.",
  offline: "Family games need the internet. Try again when you're connected.",
  signin: "Family games need you to be signed in.",
  busy: "Couldn't reach the family game just now. Please try again in a minute.",
  code: "No open game has that code. Check the four numbers and try again.",
  wait: "That's a lot of tries. Please wait a while, then try again.",
  many: "You have a lot of open games. End one before you start another.",
  gone: "That game isn't here any more.",
};

const rightIn = (marks) => marks.split("1").length - 1;

// Puts a game's players in order: most right first, and a tie goes to the quicker answers. Adds each
// one's place (1, 2, 2, 4), and whether they've finished.
export function standings(game) {
  const total = game.questions.length;
  const list = game.players
    .map((p) => ({ ...p, right: rightIn(p.marks), done: p.marks.length >= total }))
    .sort((a, b) => b.right - a.right || b.score - a.score);
  list.forEach((p, i) => {
    const above = list[i - 1];
    p.place = above && above.right === p.right && above.score === p.score ? above.place : i + 1;
  });
  return list;
}

// Is there a winner? Yes once the game is closed, or everyone who joined has finished.
export const isDecided = (game) =>
  game.players.some((p) => p.marks) &&
  (!game.open || (game.players.length > 1 && standings(game).every((p) => p.done)));

// "today at 6:30 PM" or "tomorrow at 6:30 PM"
export function closingTime(iso, now = new Date()) {
  const at = new Date(iso);
  const time = at.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `${at.toDateString() === now.toDateString() ? "today" : "tomorrow"} at ${time}`;
}

// Builds the screens. `api` talks to Supabase (familyGames in js/core/auth.js); the rest comes from
// Bible Spin (quest.js), which owns the window.
export function createFamilyGame({
  dlg,
  api,
  alerts,
  esc,
  myName,
  mine,
  save,
  paint,
  stop,
  sound,
  askTogether,
  newRound,
  levelChoices,
  chosenLevel,
  hooray,
  notes,
  onWin,
  back,
  idle,
}) {
  const $ = (sel) => dlg.querySelector(sel);
  let screen = 0; // goes up with every new screen, so a slow answer for an old one is ignored
  let timer = 0;

  // Shows a screen and forgets whatever the last one was waiting for.
  function show(html) {
    stop();
    clearTimeout(timer);
    idle();
    paint(`<div class="q-duels">${html}</div>`);
    $("[data-home]")?.addEventListener("click", back);
    return ++screen;
  }
  const still = (mark) => mark === screen && dlg.open && Boolean($(".q-duels"));
  const backLink = `<button class="q-link" data-home>Back to Bible Spin</button>`;

  // While a screen is open, asks for the game again every few seconds and hands it to `use`.
  // Waits while the app is in the background.
  function watch(id, mark, use) {
    timer = setTimeout(async () => {
      if (!still(mark)) return;
      const g = document.hidden ? null : await api.state(id);
      if (!still(mark)) return;
      if (g && !g.error) use(g);
      if (still(mark)) watch(id, mark, use);
    }, CHECK_EVERY);
  }

  const trouble = (error, retry) => {
    show(`<h2>🎉 Family game</h2><p class="q-tag" role="alert">${esc(SAYS[error] || SAYS.busy)}</p>
      ${error === "setup" ? "" : `<button class="q-btn" data-retry>Try again</button>`}${backLink}`);
    $("[data-retry]")?.addEventListener("click", retry);
  };

  /* ---------- My own answers ---------- */
  // What I've answered so far: from Supabase, or from this device when that's further along.
  function mySoFar(g) {
    const me = g.players.find((p) => p.me);
    const kept = mine().groupPending;
    return kept?.id === g.id && kept.marks.length > me.marks.length
      ? { marks: kept.marks, score: kept.score }
      : { marks: me.marks, score: me.score };
  }

  // Sends my answers so far. They're kept on the device until Supabase has them.
  async function send(id, marks, score) {
    save({ groupPending: { id, marks, score } });
    const g = await api.answer(id, marks, score);
    if (!g.error && mine().groupPending?.id === id && mine().groupPending.marks === marks)
      save({ groupPending: null });
    return g;
  }

  /* ---------- 1. Start a game, or join one ---------- */
  async function home() {
    const loading = show(`<h2>🎉 Family game</h2><p class="q-tag" role="status">Looking for games…</p>`);
    const list = await api.list();
    if (!still(loading)) return;
    if (list.error) return trouble(list.error, home);
    count(list);
    const open = list.filter((g) => g.open),
      closed = list.filter((g) => !g.open).slice(0, 4);
    const names = (g) => g.players.map((p) => esc(p.name)).join(", ");
    const row = (g) => {
      const left = g.questions.length - mySoFar(g).marks.length;
      return `<li><span><b>${g.open ? `Game ${g.code}` : "Finished game"}</b> <small>${names(g)}</small></span><button class="${g.open && left ? "q-dgo" : "q-link"}" data-open="${esc(g.id)}">${g.open && left ? "Play" : "Scores"}</button></li>`;
    };
    show(`<h2>🎉 Family game</h2>
      <p class="q-tag">Everyone plays the same 10 questions, each on their own phone or tablet.</p>
      ${open.length ? `<h3>Your games</h3><ul class="q-dlist">${open.map(row).join("")}</ul>` : ""}
      <form class="q-codeform"><label for="qCode">Have a game code?</label>
        <div><input id="qCode" class="q-code" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="0000"><button class="q-dgo">Join</button></div>
        <p class="q-small" role="alert" data-say></p></form>
      <button class="q-btn" data-new>Start a new game</button>
      <p class="q-small">Only the people in a game see its first names and scores.</p>
      ${closed.length ? `<h3>Last games</h3><ul class="q-dlist">${closed.map(row).join("")}</ul>` : ""}
      <div data-alerts></div>${backLink}`);
    alerts?.draw($("[data-alerts]"));
    $("[data-new]").onclick = chooseLevel;
    dlg.querySelectorAll("[data-open]").forEach((b) => {
      b.onclick = () => enter(list.find((g) => g.id === b.dataset.open));
    });
    $(".q-codeform").onsubmit = async (e) => {
      e.preventDefault();
      const typed = $("#qCode").value.replace(/\D/g, "");
      const say = $("[data-say]");
      if (typed.length !== 4) return (say.textContent = "A game code has four numbers.");
      const mark = screen;
      say.textContent = "Joining…";
      const g = await api.join(typed, myName());
      if (!still(mark)) return;
      if (g.error) say.textContent = SAYS[g.error] || SAYS.busy;
      else enter(g);
    };
  }

  function chooseLevel() {
    show(`<p class="q-bonus-star" aria-hidden="true">🎉</p><h2>New family game</h2>${levelChoices()}
      <button class="q-btn" data-go>Get the game code</button><button class="q-link" data-back>Back</button>`);
    $("[data-back]").onclick = home;
    $("[data-go]").onclick = async (e) => {
      e.currentTarget.disabled = true;
      const mark = screen;
      const g = await api.create(myName(), newRound(chosenLevel()));
      if (!still(mark)) return;
      if (g.error) trouble(g.error, home);
      else enter(g);
    };
  }

  // Opens a game at the right place: the lobby before my first answer, my next question, or the board.
  async function enter(g) {
    const { marks, score } = mySoFar(g);
    if (marks.length > g.players.find((p) => p.me).marks.length) send(g.id, marks, score);
    if (!g.open || marks.length >= g.questions.length) return board(g);
    if (!marks) return lobby(g);
    const mark =
      show(`<h2>Welcome back</h2><p class="q-tag">You're on question ${marks.length + 1} of ${g.questions.length}.</p>
      <button class="q-btn" data-go>Keep playing</button><button class="q-link" data-board>Scoreboard</button>${backLink}`);
    $("[data-go]").onclick = () => still(mark) && play(g, marks, score);
    $("[data-board]").onclick = () => board(g);
  }

  /* ---------- 2. Waiting for everyone ---------- */
  const codeCard = (g) =>
    `<p class="q-gamecode"><small>Game code</small><b aria-label="${[...g.code].join(" ")}">${g.code}</b></p>`;

  // Shares the code through the phone's own Share screen, or copies it.
  async function invite(g, button) {
    const text = `Join my family game! In the Bible app, tap Games, then Family game, and type ${g.code}.`;
    try {
      if (navigator.share) return await navigator.share({ text });
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied. Paste it in a message.";
    } catch {
      /* they closed the Share screen */
    }
  }

  function lobby(g) {
    const under = g.starts_in !== null && g.starts_in < -4000; // it began without me
    const mark = show(`<h2>🎉 Family game</h2>${codeCard(g)}
      <button class="q-link" data-invite>Share the code</button>
      <h3>Who's here</h3><ul class="q-here" aria-live="polite"></ul>
      ${
        under
          ? `<p class="q-tag">This game has started. You get the same questions and the same ${SECS} seconds for each.</p><button class="q-btn" data-go>Start playing</button>`
          : g.host
            ? `<p class="q-tag">When everyone's here, tap Start. You'll all begin together, with ${SECS} seconds for each question.</p><button class="q-btn" data-go>Start the game</button>`
            : `<p class="q-tag" role="status">Waiting for ${esc(g.players.find((p) => p.host)?.name || "the starter")} to start the game…</p>`
      }
      <p class="q-small">People can join with the code until ${closingTime(g.closes_at)}.</p>${backLink}`);
    const people = (now) => {
      $(".q-here").innerHTML = now.players
        .map((p) => `<li>${esc(p.name)}${p.me ? " (you)" : ""}</li>`)
        .join("");
    };
    people(g);
    $("[data-invite]").onclick = (e) => invite(g, e.currentTarget);
    $("[data-go]")?.addEventListener("click", async (e) => {
      if (under) return play(g, "", 0);
      e.currentTarget.disabled = true;
      const now = await api.begin(g.id);
      if (!still(mark)) return;
      if (now.error) trouble(now.error, home);
      else countdown(now);
    });
    if (g.starts_in !== null && !under) return countdown(g);
    if (!under)
      watch(g.id, mark, (now) => {
        if (!now.open) board(now);
        else if (now.starts_in !== null) lobby(now);
        else people(now);
      });
  }

  // 5, 4, 3, 2, 1 for everyone at once. Each device counts from how long Supabase says is left.
  function countdown(g) {
    const start = Date.now() + g.starts_in;
    const mark = show(`<h2>Get ready!</h2><p class="q-count" role="timer"></p>
      <p class="q-tag">${g.players.map((p) => esc(p.name)).join(", ")}</p>`);
    let shown = 0;
    (function step() {
      if (!still(mark)) return;
      const left = Math.ceil((start - Date.now()) / 1000);
      if (left <= 0) return play(g, "", 0);
      if (left !== shown) {
        shown = left;
        $(".q-count").textContent = left;
        sound("tick");
      }
      timer = setTimeout(step, 100);
    })();
  }

  /* ---------- 3. The questions ---------- */
  function play(g, marks, score) {
    screen++; // the question isn't one of this file's screens, so nothing here should touch it
    clearTimeout(timer);
    const n = marks.length;
    askTogether({
      mode: "group",
      id: g.questions[n],
      label: `🎉 Family game · ${n + 1} of ${g.questions.length}`,
      secs: SECS,
      then: (right, points) => {
        const now = marks + (right ? "1" : "0"),
          total = score + points;
        const sent = send(g.id, now, total);
        if (now.length < g.questions.length) play(g, now, total);
        else finish(g, sent);
      },
    });
  }

  // The last answer is in: wait for it to be saved, then show the scoreboard.
  async function finish(g, sent) {
    save({ played: mine().played + 1 });
    const { marks } = mySoFar(g);
    const mark = show(
      `<h2>${rightIn(marks)} of ${g.questions.length} right!</h2><p class="q-tag" role="status">Adding your score…</p>`,
    );
    const now = await sent;
    if (!still(mark)) return;
    if (now.error) {
      show(`<h2>${rightIn(marks)} of ${g.questions.length} right!</h2>
        <p class="q-tag">No internet just now, so your score is saved here. It joins the scoreboard next time you open Family game.</p>${notes()}${backLink}`);
      return;
    }
    if (isDecided(now)) alerts?.tell("game", g.id);
    board(now);
  }

  /* ---------- 4. The scoreboard ---------- */
  const MEDALS = { 1: "🥇", 2: "🥈", 3: "🥉" };
  const rows = (g) =>
    standings(g)
      .map((p) => {
        const how =
          p.done || !g.open
            ? `${p.right} right`
            : p.marks
              ? `on question ${p.marks.length + 1}`
              : "just joined";
        const medal = p.done || (!g.open && p.marks) ? MEDALS[p.place] || `${p.place}.` : "⏳";
        return `<li${p.me ? ' class="q-me-row"' : ""}><span>${medal} <b>${esc(p.name)}${p.me ? " (you)" : ""}</b></span><span class="q-how">${how}</span></li>`;
      })
      .join("");

  // What the scoreboard says at the top.
  function headline(g) {
    const list = standings(g),
      me = list.find((p) => p.me);
    if (!isDecided(g))
      return { icon: "🎉", title: me.done ? `${me.right} of ${g.questions.length} right!` : "Scoreboard" };
    const first = list.filter((p) => p.place === 1);
    if (g.players.length === 1) return { icon: "🎉", title: `${me.right} of ${g.questions.length} right!` };
    if (first.length > 1) return { icon: "🤝", title: `A tie: ${first.map((p) => p.name).join(" and ")}!` };
    return me.place === 1
      ? { icon: "🏆", title: "You won!", won: true }
      : { icon: "🏆", title: `${first[0].name} won!` };
  }

  // Cheers for the winner once for each game, even if they look at the scores again.
  function cheer(g, won) {
    const had = mine().groupWon || [];
    if (!won || had.includes(g.id)) return sound("done");
    save({ groupWon: [g.id, ...had].slice(0, 30), won: mine().won + 1 });
    hooray();
    onWin?.("group");
  }

  function board(g) {
    const top = headline(g),
      decided = isDecided(g);
    const mark = show(`<span class="q-fb-icon">${top.icon}</span><h2>${esc(top.title)}</h2>
      ${g.open ? codeCard(g) : ""}
      <ul class="q-dlist q-board" aria-live="polite">${rows(g)}</ul>
      ${g.open ? `<p class="q-small">${decided ? "Someone else can still join" : "The game stays open"} until ${closingTime(g.closes_at)}.</p><button class="q-link" data-invite>Share the code</button>` : ""}
      ${g.host && g.open ? `<button class="q-link" data-end>End the game now</button>` : ""}
      ${notes()}<button class="q-btn" data-again>Play another</button>${backLink}`);
    if (g.players.find((p) => p.me).marks) cheer(g, top.won);
    $("[data-again]").onclick = home;
    $("[data-invite]")?.addEventListener("click", (e) => invite(g, e.currentTarget));
    $("[data-end]")?.addEventListener("click", async () => {
      if (!confirm("End the game for everyone? The scores stay as they are now.")) return;
      const now = await api.end(g.id);
      if (!still(mark) || now.error) return;
      alerts?.tell("game", g.id);
      board(now);
    });
    if (!g.open) return;
    watch(g.id, mark, (now) => {
      if (isDecided(now) !== decided || !now.open) board(now);
      else $(".q-board").innerHTML = rows(now);
    });
  }

  /* ---------- For the first screen of Bible Spin ---------- */
  // Keeps how many games are waiting for me, and asks for the alert about any that closed by themselves.
  function count(list) {
    const waiting = list.filter((g) => g.open && mySoFar(g).marks.length < g.questions.length).length;
    if (waiting !== (mine().groupTurn || 0)) save({ groupTurn: waiting });
    const told = mine().groupTold || [];
    const over = list.filter((g) => !g.open && !told.includes(g.id));
    if (!over.length) return;
    over.forEach((g) => alerts?.tell("game", g.id));
    save({ groupTold: [...over.map((g) => g.id), ...told].slice(0, 30) });
  }
  async function refreshCount() {
    const list = await api.list();
    if (list.error) return;
    count(list);
    const label = $("[data-group] b"),
      n = mine().groupTurn;
    if (label) label.innerHTML = `Family game${n ? ` <i class="q-due">${n} to play</i>` : ""}`;
  }

  return { home, refreshCount };
}

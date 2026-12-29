// Buddy's own know-how, with no internet and no AI: where things are in the app, what day and season it is, and how long
// they've been studying. Everything here is plain words and simple rules, so it always works.

import { PLACES } from "../content/app-places.js";

// "Where do I change the text size?" -> a short answer and the place to show them. The first that fits
// is used, so a narrow one goes above a broad one.
//   keys   what the question says
//   go     [view, selector] (the screen to open and the thing to point at), "games", "place" (the
//          verse they were reading), or null when there is nothing to open.
//          The ways in js/content/app-places.js work too, such as "tap:#findTop"
//   sure   the words can only be about the app, so he answers however the question is put
export const APP_GUIDE = [
  {
    keys: /^(help[,.!]? )?(i('m| am) (lost|stuck)|i('ve| have)? (lost my (place|spot|verse|page|chapter)))( in (this|the) app)?[.!?]*$|^((how (do|can) i|i can'?t|i don'?t know how to|can you|please) )*(go|get|take me|find my way) back( (to (where i was|my (place|spot|verse|chapter|page|bible)|reading|the bible|the beginning))| from here)?[.!?]*$/,
    say: "Nothing is lost. This button goes back to the verse you were reading, and so does Read in the menu. If you meant something besides the app, tell me more. I'm listening.",
    go: "place",
    label: "Take me to my verse",
    sure: true,
  },
  {
    keys: /^how (do|can) (i|you) (close|shut|get out of|exit|get rid of)( (this|it|that|the|a|window|page|pop-?up|video|box|chat|book|song))*[.!?]*$/,
    say: "Tap the ✕ or Close at the top of whatever is open. You'll be right where you were before.",
    go: null,
    sure: true,
  },
  {
    keys: /^(please )?(help me|i need (some )?help|can you help me|where('s| is) (the )?help|how (do|does|can|should) (i|this|it|you) (use |work)(this|it|the app|this app)?|i don'?t know how to (use|work) (this|it|the app|this app))( please)?[.!?]*$/,
    say: 'I\'d love to help. Ask me things like "Where are my notes?" or "How do I print?" The ? at the top of any screen explains that screen, and the guide is in Settings, under Help. If it\'s about something else, just tell me.',
    go: ["settings", "#quickGuideCard"],
    label: "Open the guide",
    sure: true,
  },
  {
    keys: /\b(app|screen|page) (is |has |just )?(not working|isn'?t working|froze|frozen|stuck|blank|went blank|won'?t (load|open))/,
    say: "Close the app all the way, then open it again from its icon. What you've written is saved. If that doesn't fix it, ask the person who gave you the app.",
    go: null,
    sure: true,
  },
  {
    keys: /\bprint\w*\b.*\b(my|the|a|bible class) (\w+ )?(notes?|lesson|outline)\b|\b(notes?|lesson|outline)\b.*\bprint(ed|ing)?\b/,
    say: "On the Notes page, tap 🖨 Print all my notes. To print only some, tap ☑ Choose what to print and pick any books and chapters. Just one? Tap the note, then 🖨 Print.",
    go: ["notes", ".notes-print-row"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /^((how|where) (do|can) i|can i|i want to|i need to) print( (it|this|that|something|things|out|a|the|page|chapter|from here))*[.!?]*$/,
    say: "You can print your notes and your journal. On the Notes page, tap 🖨 Print all my notes, or ☑ Choose what to print to pick books and chapters. For your journal, open Journal, then 📖 See my journal, and tap Print.",
    go: ["notes", ".notes-print-row"],
    label: "Open my notes",
    sure: true,
  },
  {
    keys: /\b(deleted|erased)\b.*\b(mistake|accident(ally)?|note|notes|entry|journal)\b|accidentally (deleted|erased)|^undo[.!?]*$/,
    say: "Tap Undo. It shows right where the note was, just after you delete it. If Undo is gone and you once saved a backup file, you can restore it in Settings, under This device.",
    go: ["notes", null],
    label: "Open my notes",
    sure: true,
  },
  {
    keys: /\b(lost|can'?t find|cannot find|can'?t see|missing|disappeared|gone|where did)\b.*\bmy (\w+ )?(notes?|journal|writing|entries|entry)\b|\bmy (\w+ )?(notes|journal|entries|writing) (is|are|has|have)? ?(gone|missing|lost|disappeared)/,
    say: "Let's find it. 📑 Everything I've written lists all your notes and journal entries by date, and you can search it. If something you wrote on another device isn't there, check that you're signed in with the same email on both.",
    go: ["journal", ".written-go"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /\b(prepare|write|make|plan|start|type|create|find|teach|where)\b.*\b(bible class(es)?|class notes?|class outline|lesson (notes?|plan|outline))\b|teach from my notes/,
    say: "For a class you're teaching, open Notes and tap 🏫 Bible class. It has a line for the lesson title and one for the teacher, then room for your outline. Your saved class notes are on the same page. Tap one to open it.",
    go: ["notes", "[data-new-note=class]"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /^((how|where) (do|can) i )?(search|look up|find)( for)? (the bible|(a |bible )?(verses?|words?|passage)( in the bible)?)[.!?]*$/,
    say: "Tap 🔍 at the top of any screen. Type what the verse is about, or a few words you remember.",
    go: "tap:#findTop",
    label: "Show me",
    sure: true,
  },
  {
    keys: /\b(video|song|sermon|music)s?\b.*\b(won'?t|doesn'?t|isn'?t|not) (play|work|load)/,
    say: "Videos and songs need the internet, so check your signal and your volume first. If one still won't play, tap YouTube under it to open it there.",
    go: null,
    sure: true,
  },
  {
    keys: /split ?screen|side by side|two (passages|chapters|pages|things) at (once|the same time)/,
    say: "Tap Split screen above the Bible text. It puts notes, your journal or another passage beside what you're reading. Bible only turns it off again.",
    go: ["read", "[data-readmode=split]"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /\b(how|where|can) .*\b(highlight|memorize|(share|compare|copy|save) (a |the |this |my )?(bible )?verses?)\b|verse picture/,
    say: "Tap the little number beside a verse. You can highlight it, share it, compare Bible versions, add it to your notes or learn it by heart.",
    go: ["read", null],
    label: "Go to my chapter",
    sure: true,
  },
  {
    keys: /\b(mark|check)\b.*\b(chapters?|it|this)\b.*\b(off|done|read|complete|completed|finished)\b/,
    say: "Tap Mark chapter completed, under the last verse. Tapped it by accident? There's an Undo.",
    go: ["read", "#markRead"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /^(how|where) (do|can) i .*\b(next|last|previous|another|different|change|pick|choose|switch) (to )?(a |an |the |another |different |new )*(book|chapter)s?\b/,
    say: "Tap the book name at the top to pick any book and chapter. The ‹ › arrows go to the last chapter and the next one.",
    go: ["read", null],
    label: "Go to my chapter",
    sure: true,
  },
  {
    keys: /(forg[oe]t|lost|reset|can't remember|don't remember) (my |the )?password/,
    say: "On the sign-in screen, type your email and tap Forgot your password? A way back in comes to your email. If you're signed in here, you can also change it in Settings, under Account.",
    go: ["settings", "#accountCard"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /without (the |any )?(internet|signal|wi-?fi|service)|\boffline\b|\bno (signal|internet|wi-?fi)\b/,
    say: "Yes, you can keep reading. Chapters you opened recently, and the next two, are saved for when there's no signal. What you write saves on your device and catches up later.",
    go: null,
    sure: true,
  },
  {
    keys: /text size|font|(can'?t|hard to) (see|read) (the |this |these )?(words|text|letters|print)|bigger (words|text|letters|print)|(words|text|letters|print) bigger|smaller (words|text|letters)|(words|text|letters|print) (are |is )?(too )?(small|big|tiny)|hard to (read|see)/,
    say: "Tap A+ above the Bible text for bigger words, or A− for smaller. Text size is in Settings, under Appearance, too.",
    go: ["settings", "#textSize"],
    label: "Show me",
    sure: true,
  },
  {
    keys: /bigger (buttons|labels)|buttons (are |is )?(too )?small/,
    say: 'In Settings, under Appearance, turn on "Bigger labels and buttons."',
    go: ["settings", "#uiScale"],
    label: "Show me",
  },
  {
    keys: /dark mode|night mode|darker|make it (dark|light)|too bright|appearance|light mode/,
    say: "Light or dark is under Appearance in Settings. Dark is easier on the eyes at night.",
    go: ["settings", "#theme"],
    label: "Show me",
  },
  {
    keys: /contrast/,
    say: "High contrast is a switch in Settings, under Appearance. It makes the words stand out more.",
    go: ["settings", "#contrastHigh"],
    label: "Show me",
  },
  {
    keys: /\b(looks?(?! up)|theme|colou?rs?|style)\b|change (the |my )?(background|wallpaper)|(christmas|easter|fall) look/,
    say: "Pick a new look in Settings, under Appearance. Animated ones move, Portrait ones are calm paintings, Classic ones are in between, and Seasonal ones are at the end. Each one changes the colors and pictures, and you can switch back any time.",
    go: ["settings", "#lookCard"],
    label: "Show me",
  },
  {
    keys: /picture|graphics|drawings|kids'? (bible|pictures)/,
    say: "The Bible pictures follow your look. Settings, under Appearance, lets you choose full pictures or simple ones.",
    go: ["settings", "#lookGraphics"],
    label: "Show me",
  },
  {
    keys: /read (it |this )?(aloud|out loud|to me)|(stop|quit|turn off).*reading|listen|hear (it|the bible|the chapter)|audio/,
    say: "On any chapter, tap the ▶ Read aloud button near the top. The part being read lights up as it goes. Tap it again to stop.",
    go: ["read", "#playBtn"],
    label: "Show me",
  },
  {
    keys: /reading speed|read (faster|slower)|voice|talks? too (fast|slow)/,
    say: "Reader voice and reading speed are in Settings, under Reading.",
    go: ["settings", "#voiceRate"],
    label: "Show me",
  },
  {
    keys: /version|translation|\bnasb\b|\bkjv\b|\bniv\b|\besv\b|\bnkjv\b|\bcsb\b/,
    say: "Tap the version button at the top of any chapter to switch. To change your everyday version, it's in Settings, under Reading.",
    go: ["settings", "#myVersion"],
    label: "Show me",
  },
  {
    keys: /(forg[oe]t|lost|reset|can't remember|don't remember).*passcode|passcode.*(forg[oe]t|lost|reset)/,
    say: "No problem! Open your Journal or Notes and tap Forgot passcode? under the number pad. Type the password you sign in with, then pick a new passcode. Nothing you wrote is lost.",
    go: ["journal", null],
    label: "Open my journal",
  },
  {
    keys: /passcode|lock (my )?(journal|notes)|(journal|notes) (lock|password|private)|keep (my )?(journal|notes) private/,
    say: "You can lock your journal, your notes or both with a passcode. It's in Settings, under Privacy.",
    go: ["settings", "#lockCard"],
    label: "Show me",
  },
  {
    keys: /(see|open|show|read|print).*my journal|handwritten|journal book/,
    say: "Tap 📖 See my journal on the Journal page. It opens like a book, handwritten or typed, and Print puts the same pages on paper.",
    go: ["journal", "[data-see-journal]"],
    label: "Show me",
  },
  {
    keys: /teach.*(from|class|lesson|notes?)|(present|show).*(my )?(lesson|outline|class notes)|lead(ing)? (a |my )?(bible )?class/,
    say: "On the Lessons page, make a lesson for a class, devotional or sermon, then tap ▶ Present. It fills the screen in big words, with every passage a tap away. To keep Lessons on your toolbar, go to Settings, Appearance, Toolbar buttons, and turn on Create lessons.",
    go: ["teaching", null],
    label: "Open Lessons",
  },
  {
    keys: /table of contents|(find|see|sort|list|delete).*(my |old |past )(notes|entries|journal)|everything i('ve| have)? wr(ote|itten)/,
    say: "Tap 📑 Everything I've written, on the Journal or Notes page. It lists it all by date. Tap one to read it, change it or delete it.",
    go: ["journal", ".written-go"],
    label: "Show me",
  },
  {
    keys: /journal|reflection|diary|prayer list/,
    say: "✎ Journal is for your own reflections and prayers. It's in the menu, and you can lock it.",
    go: ["journal", null],
    label: "Open my journal",
  },
  {
    keys: /verse card|callout|call out|quote a verse|paste a verse|copy (a |the )?(verse|scripture)/,
    say: "In your notes, paste a verse or tap Quote a verse, and it becomes a verse card. Then add your thoughts in a callout box if you like.",
    go: ["notes", null],
    label: "Open my notes",
  },
  {
    keys: /\bnotes?\b|research|comment on/,
    say: "All your notes are on the Notes page, by date, by study, or by book and chapter. Tap ＋ New note there to write one, or the ＋ Note tab beside the Bible text. Tap a note to change, print or delete it.",
    go: ["notes", null],
    label: "Open my notes",
  },
  {
    keys: /(add|put|attach|use|take|insert)\b.*(photo|picture|camera)|\battach/,
    say: "In Notes or Journal, tap 📷 Photo under the writing box. It opens your photos or your camera.",
    go: ["notes", null],
    label: "Open my notes",
  },
  {
    keys: /game code|family game|duel|play (with|against)/,
    say: "Tap Games, then Family game to play with everyone. One person starts it and shares the code. For just two of you, pick Family duel.",
    go: "games",
    label: "Let's play",
  },
  {
    keys: /bible spin|trivia/,
    say: "Games is where Bible Spin lives. Spin the wheel, answer questions, and collect all seven jewels!",
    go: "games",
    label: "Let's play",
    sure: true,
  },
  {
    keys: /game|quiz|play(?!.*(song|hymn|music|video|sermon|radio))/,
    say: "Games is where Bible Spin lives. Spin the wheel, answer questions, and collect all seven jewels!",
    go: "games",
    label: "Let's play",
  },
  {
    keys: /bible stud(y|ies)|reading plan|chronological|\bstudies\b|\bpath\b/,
    say: "Bible study has self-guided studies: through the Bible in time order, by theme, and more.",
    go: ["path", null],
    label: "Open Bible study",
  },
  {
    keys: /left off|leave off|where (was|am) i|keep reading|last (chapter|time)|my bible|my reading/,
    say: "The Read button and My reading both take you right back to where you left off.",
    go: ["books", "#myBibleGo"],
    label: "Take me there",
  },
  {
    keys: /word (meaning|means)|tap a word|hebrew|greek|original language|strong'?s/,
    say: "Tap any word in the Bible to see what it means, with the Hebrew or Greek behind it. You can turn that on or off in Settings.",
    go: ["settings", "#wordTap"],
    label: "Show me",
  },
  {
    keys: /study notes|commentary|history|maps?|cross.?ref/,
    say: "Pull out the Reference & Resources tab beside any chapter for its study notes: history, maps, word studies, what scholars say, and cross-references.",
    go: ["read", null],
    label: "Go to my chapter",
  },
  {
    keys: /rename (you|buddy)|your name|call you|hide (you|buddy)|turn (you|buddy) off|turn off (you|buddy)|quiet|too chatty|be quiet|move (you|buddy)/,
    say: "You can rename me, make me quieter, or hide me in Settings, under Buddy. You can also drag me anywhere on the screen. I won't mind! 😊",
    go: ["settings", "#buddyCard"],
    label: "Show me",
  },
  {
    keys: /my name|change (my )?name|greet me/,
    say: "Your name is in Settings, under Account. That's how I know what to call you.",
    go: ["settings", "#userName"],
    label: "Show me",
  },
  {
    keys: /back ?up|restore|save (a )?copy/,
    say: "Backup is in Settings, under This device. Your notes and journal also save to your family sign-in.",
    go: ["settings", "#exportBtn"],
    label: "Show me",
  },
  {
    keys: /(new|another|second) (phone|i ?phone|i ?pad|tablet|computer|device)/,
    say: "On the new one, add the app to your Home Screen, open it from the icon, and sign in with the same email and password. Everything you've saved comes with you. The Quick guide in Settings, under Help, has the steps.",
    go: ["settings", "#quickGuideCard"],
    label: "Show me",
  },
  {
    keys: /home screen|install|like an app|app icon/,
    say: "To keep it like an app, see Settings, under This device.",
    go: ["settings", "#installCard"],
    label: "Show me",
  },
  {
    keys: /password|sign (out|in)|log ?(out|in)|account/,
    say: "Your account is in Settings, under Account. You can change your password or email there, or delete your account.",
    go: ["settings", "#accountCard"],
    label: "Show me",
  },
  {
    keys: /what'?s new|new things|updates?/,
    say: "What's new is in Settings, under Help, with a short list of everything that changed.",
    go: ["settings", ".news-settings"],
    label: "Show me",
  },
  {
    keys: /tour|show me around/,
    say: "The tour is in Settings, under Help. It's short, and you can stop any time.",
    go: ["settings", ".tour-card-settings"],
    label: "Show me",
  },
  {
    keys: /user guide|guide|instructions|manual|how (does|do) (this|the) app/,
    say: "The user guide is in Settings, under Help, and you can print it.",
    go: ["settings", "#guideCard"],
    label: "Show me",
  },
  {
    keys: /settings|options/,
    say: "Settings is the ⚙️ at the top on a phone, or in the side menu on an iPad. It's sorted into color buttons, with Appearance at the top.",
    go: ["settings", "#sg-look"],
    label: "Show me",
  },
];

// Only questions about the app itself (not "where is Bethlehem?").
const APP_Q =
  /\b(where|how (do|can|to|would)|can i|can you|could i|is there|i want to|i'd like to|help me|how come|turn (on|off)|change|make|find|show me|open|set up|use|passcode)\b/i;
const NOT_APP =
  /\b(bethlehem|jerusalem|egypt|israel|jesus|god|lord|moses|paul|david|abraham|heaven|sin|baptism|church|verse mean|bible say)\b/i;

// "Where are the songs?" is a question about a place in the app when nothing but the place's own words
// is left after these.
const ASK_PLACE =
  /^(please )?(where('s| is| are)|(where|how) (do|can) i (find|see|get to|open|watch|hear|play|listen to|look at|search|go to)|i can('?t| ?not) find|show me|take me to|open|find|go to)\b/;
const SMALL_WORDS = /\b(please|my|the|a|an|some|any|all|of|for|in|on|this|app|to|page|button)\b/g;

// The place in the app a question asks for, from the same list the Find box in Settings uses. A place
// with the words in its name comes before one that only lists them.
function placeAsked(t, places) {
  if (!ASK_PLACE.test(t)) return null;
  const words =
    t
      .replace(ASK_PLACE, "")
      .replace(SMALL_WORDS, " ")
      .match(/[a-z]+/g) || [];
  if (
    words.length === 1 &&
    /^(prayer|gratitude|meaning|explain|text|where|when|customs|live)$/.test(words[0])
  )
    return null; // too broad: more likely a question about life or the Bible
  const has = (text) => {
    const own = text.toLowerCase().match(/[a-z]+/g);
    return words.every((w) => own.includes(w) || own.includes(`${w}s`) || own.includes(w.replace(/s$/, "")));
  };
  return words.length
    ? places.find((p) => has(p.name)) || places.find((p) => has(`${p.name} ${p.words}`)) || null
    : null;
}

// The way to a place, in words: "Songs: it's in the Reference & Resources tab beside any chapter."
const wayTo = ({ name, where, go }) =>
  go.startsWith("ref:")
    ? `${name}: it's in the Reference & Resources tab beside any chapter.`
    : where === name
      ? `Tap ${name} in the menu.`
      : `${name}: look under ${where.replace(", ", ", then ")}.`;

// Finds the how-to that fits a question about using the app. Answers null when the question isn't
// about the app, so the Bible helper can take it instead.
//   1. Words that can only be about the app.
//   2. A place in the app, by name (`places` leaves out any that the look being used doesn't have).
//   3. The other how-tos, unless it sounds like a Bible question.
export function guideAnswer(q, places = PLACES) {
  const t = String(q || "")
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .trim();
  if (!t) return null;
  if (/^(help|what can you do|what can you help with|what do you do)\??$/.test(t)) {
    return {
      say: 'I can answer Bible questions, play Bible Spin, and show you around. Try "Where are my notes?" or "How do I print?"',
      go: null,
    };
  }
  const how = APP_GUIDE.find((g) => g.keys.test(t));
  if (!how?.sure) {
    const place = placeAsked(t, places);
    if (place)
      return {
        say: place.say || `${wayTo(place)} Or I can take you there.`,
        go: place.go,
        label: "Take me there",
      };
  }
  const hit = how?.sure || (APP_Q.test(t) && !NOT_APP.test(t)) ? how : null;
  return hit ? { say: hit.say, go: hit.go, label: hit.label } : null;
}

// Christian seasons and holidays, by date. Easter is passed in (the app works it out).
export function seasonNow(now = new Date(), easter = null) {
  const y = now.getFullYear(),
    m = now.getMonth(),
    d = now.getDate(),
    day = 864e5;
  const at = (mm, dd) => new Date(y, mm, dd);
  const xmas = at(11, 25);
  const advent = new Date(+xmas - ((xmas.getDay() || 7) + 21) * day); // the fourth Sunday before Christmas
  const thanks = new Date(y, 10, 1);
  thanks.setDate(1 + ((11 - thanks.getDay()) % 7) + 21);
  const today = at(m, d);
  if (m === 11 && d === 25)
    return { key: "christmas", icon: "🎄", line: "Merry Christmas! Jesus is born! 🎄" };
  if (m === 11 && d === 24) return { key: "christmaseve", icon: "🕯️", line: "It's Christmas Eve! 🕯️" };
  if (m === 0 && d === 1)
    return { key: "newyear", icon: "🎉", line: "Happy New Year! 🎉 His mercies are new every morning." };
  if ((m === 0 && d <= 6) || (m === 11 && d > 25))
    return { key: "christmastide", icon: "⭐", line: "It's still Christmastime! ⭐" };
  if (easter) {
    const e = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate()),
      diff = Math.round((today - e) / day);
    if (diff === 0) return { key: "easter", icon: "🌷", line: "He is risen! Happy Easter! 🌷" };
    if (diff === -2) return { key: "goodfriday", icon: "✝️", line: "Today is Good Friday. ✝️" };
    if (diff === -7) return { key: "palmsunday", icon: "🌿", line: "Happy Palm Sunday! 🌿" };
    if (diff > -7 && diff < 0) return { key: "holyweek", icon: "✝️", line: "It's Holy Week. ✝️" };
    if (diff === 49) return { key: "pentecost", icon: "🔥", line: "Happy Pentecost! 🔥" };
  }
  if (+today === +thanks)
    return {
      key: "thanksgiving",
      icon: "🦃",
      line: "Happy Thanksgiving! 🦃 Give thanks to the Lord, for He is good.",
    };
  if (today > new Date(+thanks - 6 * day) && today < thanks)
    return { key: "thanksweek", icon: "🍂", line: "It's Thanksgiving week! 🍂" };
  if (today >= advent && today < xmas) {
    const left = Math.round((xmas - today) / day);
    return {
      key: "advent",
      icon: "🕯️",
      line: `It's Advent! 🕯️ ${left} day${left === 1 ? "" : "s"} until Christmas.`,
    };
  }
  return null;
}

// "1 chapter", "2 chapters".
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

// "How long have I been studying?" in plain words.
export function sessionWords(ms) {
  const min = Math.round(ms / 60e3);
  if (min < 1) return "less than a minute";
  if (min < 60) return plural(min, "minute");
  const h = Math.floor(min / 60),
    r = min % 60;
  return `${plural(h, "hour")}${r ? ` and ${plural(r, "minute")}` : ""}`;
}

// A gentle nudge after a long stretch: at 30 minutes, then every hour after. Never more.
export function sessionNudge(ms, said = []) {
  const min = ms / 60e3;
  const mark = min >= 90 ? 90 : min >= 30 ? 30 : 0;
  if (!mark || said.includes(mark)) return null;
  return {
    mark,
    line:
      mark === 30
        ? `We've been studying for ${sessionWords(ms)}! 🌟 Great job. Maybe stretch, or get a drink of water?`
        : `Wow, ${sessionWords(ms)} in God's Word today! 💛 Don't forget to rest your eyes.`,
  };
}

// Quick answers about time: "what day is it?", "how long have I been studying?"
export function timeAnswer(q, { now = new Date(), sessionMs = 0, season = null } = {}) {
  const t = String(q || "").toLowerCase();
  if (/how long (have|has) (i|we) been|how long (am|was) i|how much time/.test(t))
    return `We've been studying together for ${sessionWords(sessionMs)} this time. 😊`;
  if (/what('?s| is) (the )?(date|day)|what day is (it|today)|today'?s date/.test(t)) {
    const s = now.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    return `Today is ${s}.${season ? ` ${season.line}` : ""}`;
  }
  if (
    /what season|is it advent|how (long|many days) (until|till|to) christmas|days (until|till) christmas/.test(
      t,
    )
  ) {
    const xmas = new Date(now.getFullYear(), 11, 25),
      today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const left = Math.round((xmas - today) / 864e5);
    const xm = left > 0 ? ` ${plural(left, "day")} until Christmas!` : "";
    return season
      ? `${season.line}${season.key === "advent" ? "" : xm}`
      : `It's an ordinary week, and every day is a good day for God's Word.${xm}`;
  }
  return null;
}

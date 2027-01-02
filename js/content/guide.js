// The user guide: shown at the top of Settings and printed as a booklet. One place for the
// words, so the screen and the paper always say the same thing. Plain words, short steps.
// The family's web address, in one place. A family running its own copy puts theirs here
// (docs/SETUP.md, step 2); the printed gift packet uses it too.
export const SITE = "bible.breakoutroom.net";

export const GUIDE = [
  { id: "start", icon: "👋", title: "Getting started", tips: [
    `Open ${SITE ? `https://${SITE}` : "your family's Bible Study web address"} in Safari on an iPhone or iPad, or any browser on a computer.`,
    "The first time, tap New here? Start with the family code. Type the code from the person who gave you the app, then use your own email and pick your own password. After that, just sign in with your email and password.",
    "Forgot your password? Type your email on the sign-in screen and tap Forgot your password? We email you a way back in, and you pick a new one.",
    "New email address, or someone got into your old one? In Settings, under Account, tap Change my email. Type your password, then tap the link we send to the new address. Everything you've written stays.",
    "Lost a phone, or left yourself signed in somewhere? Tap Sign out on all devices, under Account. The plain Sign out button only signs out the device you're holding.",
    "You can also delete your account there, with your password. It erases everything you've saved, on your other devices too, and can't be undone.",
    "To keep it like an app on an iPhone: tap the three lines (or the three dots) by the web address, then Share, then View More, then Add to Home Screen, then Add. If you already see a Share button (a square with an arrow), start there. On an iPad, Share is at the top.",
    "Add the icon first, then sign in from the icon. Safari and the icon each remember you separately, so signing in to one doesn't sign in the other. You only do it once: you stay signed in until you tap Sign out.",
    "You never need a Bible key. Your family sign-in brings the Bible versions to every device.",
  ] },
  { id: "newdevice", icon: "🆕", title: "A new phone, iPad or computer", tips: [
    `On the new device, go to ${SITE ? `https://${SITE}` : "your family's Bible Study web address"}. Use Safari on an iPhone or iPad, and Chrome on an Android phone.`,
    "On a phone or iPad, add it to your Home Screen first. The steps for your device are in Settings, under This device, Home screen.",
    "Open the app from its new icon and sign in with the same email and password. Your reading, journal and notes come with you.",
    "Always open it from the icon. Safari can forget you after about a week without a visit, but the icon keeps you signed in, even if you only read on Sundays.",
    "Got rid of the old one? In Settings, under Account, tap Sign out on all devices. Then sign in again on the ones you still use.",
  ] },
  { id: "around", icon: "🧭", title: "Getting around", tips: [
    "The buttons along the bottom go to Home, Read, Journal, Bible study, Notes, Sermons and Games. Settings is the ⚙️ at the top. On an iPad or computer, the buttons and Settings are down the side.",
    "On Home, tap Read the Bible to pick any book and chapter. On a phone, the wide Books button at the top of every screen does the same.",
    "Read takes you back to the verse where you left off.",
    "Home is short: Read the Bible, and the verse of the day under it. Tap Choose what shows to add a psalm and proverb, a question or a prayer.",
    "Tap ❓ at the top of any screen for help with that screen, or take the tour.",
  ] },
  { id: "read", icon: "📖", title: "Reading the Bible", tips: [
    "Tap the book name at the top to pick a book, chapter and verse. The ‹ › arrows go to the last or next chapter.",
    "The version button at the top switches Bible versions.",
    "Tap any word for its meaning, with the Hebrew or Greek behind it.",
    "Four buttons sit above the Bible text: 📜 Setting the stage (who wrote the book, when and for whom), 🏛️ Background (the history and culture behind it), 🔗 Cross-references (other passages on the same subject) and 🧭 When and where (the time, and a map). Tap ✕ to return to your place.",
    "Want to look at another passage without losing your place? Just go. Your spot is saved in the row under the header: tap it to go back to the same verse, or ✕ to close it. It holds 6, and a new one replaces the oldest.",
    "Want to read two passages at once? Tap Split screen at the top. It opens on Verse by verse; tap that name and pick another open passage. Each side scrolls by itself. Pick Two versions instead to read the same chapter in two versions, such as the NASB and the King James; the two scroll together. The small picture button beside ✕ moves it below the text or to the right.",
    "Finished a chapter? Tap Mark completed under the last verse. The top of the chapter then says it's completed. Checked it off by accident? Tap Undo. You can check chapters off on the Bible study page too: tap My study path, open a part and a book, and choose Check it off.",
    "Want bigger or smaller words? Tap A+ or A− above the Bible text. On wide screens the words also grow a little to fill the page.",
    "Want more room to read? There are two pull-out tabs on the right edge of the page: Reference & Resources, with the study helps for the chapter, and under it My Bible, which shows every book you've read in, or just the study you're on. Tap a tab, or drag it, to pull its panel out, and again to put it away.",
    "Where is the deeper research? Tap the Reference & Resources tab. It has 🏛️ Background and history, 📖 Verse by verse (a plain explanation of the key verses), 🎓 Scholars and views (where careful readers differ, each view explained fairly), ✍️ Key words, א Strong's concordance (every original word in the chapter), and 📚 Sources, the books behind it all, with links.",
    "Want to watch church from home? Tap Sermons on the main bar and pick a church. Tap ☆ to keep up to four at the top.",
    "Looking for a song for a lesson, a devotional or the kids? Open Reference & Resources and tap 🎵 Songs and radio. Tap ♡ to keep a song; your favorites are also in My history, under Saved.",
    "Reading with a child? Tap Adult at the top, beside the book's name, and pick Kids' Bible. Your notes and journal step aside, and lock if you use a passcode. Pick Adult Bible in the same spot, and you're back where you were, in your own look. If nobody uses it for an hour, it goes back by itself.",
    "The For kids look is made for children under 12, so it's lighter: tap Stories on the right edge, on Home or beside the Bible, for the picture stories, and Reference & Resources for songs, cartoons, verse by verse, Setting the stage, history and maps. Notes, split screen and the deeper studies are waiting in every other look.",
    "Tap 🔍 at the top of any screen to find a verse by what it's about or the words you remember.",
    "Tap Read aloud to hear the chapter. The part being read is highlighted. The voices read the Berean Bible, and you can keep your own version on the page. Open the next chapter and it keeps reading, until you tap Stop. While it's reading, tap any verse to hear it from there, or Start over for the whole chapter. Tap More for the male or female voice, speed, a sleep timer, Repeat, and Read to me (goes on to the next chapter by itself).",
    "Tap a verse number for more: highlight it, add it to your notes, Compare versions to see it in every version your family has, or Share it as words or a verse picture.",
    "To learn a verse by heart, tap its number and choose Learn by heart. Four steps take you from reading it to saying it with every word hidden.",
  ] },
  { id: "buddy", icon: "🙂", title: "Your study buddy", tips: [
    "Tap the little stick-figure friend and ask him anything. Bible questions are his favorite, but he fully answers any question, like homework, a recipe or how to use your phone, and always keeps it family-friendly.",
    "Ask him simple things too, like \"jump rope,\" \"dance\" or \"do a cartwheel.\"",
    "Ask him where things are, like \"Where are my notes?\" or \"How do I print?\" He answers right away, even with no signal, and can show you the spot.",
    "He never talks until you tap him. In between he lives his own life in the corner: fishing, reading, playing, napping. In Settings you can turn that off, or let him say hi first and celebrate holidays.",
    "Teach him things, like \"My favorite verse is John 3:16\" or \"Remember that I love horses.\" Ask \"What do you remember about me?\" any time, or say \"forget that.\" Only you can see what you teach him.",
    "In scary stories (like the lions' den) he gets a little scared. Ask \"Are you okay?\" and he feels better. The more time you spend with him, the more story props he finds, like Zacchaeus' tree.",
    "In the way? Drag him anywhere you like, and he stays there. In Settings, under Buddy, you can rename, resize, quiet or hide him.",
    "He tries hard to be accurate but can make mistakes. Check what he says against the Bible.",
  ] },
  { id: "journal", icon: "✍️", title: "Journal and notes", tips: [
    "✎ Journal is for personal reflections: your days, prayers and things you're thankful for. Tap Journal or Notes to start writing. Anything you write with Notes is also on the Notes page. It's in the menu, and you can lock it with a passcode.",
    "📝 Notes are for study: comments, research and verses on a passage. Write them under any chapter, or in My notes in the menu. You can lock them with a passcode too.",
    "Quick notes: while you read, tap the ＋ Note tab on the right, type, and tap Save note. Your other notes are listed right below, and ✕ takes you back to your verse. A small 📝 at the top of a chapter shows how many notes you have on it. Tap it to read them.",
    "My notes shows every note in full on one page, the way it looks printed: by date, by study, or by book and chapter. Pick one book or chapter to see only those. Tap ＋ New note to type one, or With pictures, Bible class or Study path for a fuller one.",
    "Tap a note and it lights up with ✏️ Change, 🗑 Delete (tap it twice to be sure) and 🖨 Print. Change opens it right where it is.",
    "Teaching a class, a devotional or a sermon? Make a lesson on the Lessons page from headings, passages and your own words. Tap ＋ Notes, videos and more to add copies from your notes, devotionals, study notes, videos and songs. Lessons are kept apart from your notes, and your notes never change. To put Lessons on your toolbar, go to Settings, Lessons and toolbar, and turn on Create lessons.",
    "You can also tap ＋ Add to a lesson on a note, a devotional or a verse.",
    "Tap ▶ Present on a lesson to fill the screen in big words. Tap a passage to read the chapter in a split screen with your lesson, and close it to have the whole screen again. ✏️ Edit goes back to changing it. The screen stays on, and ✕ closes it.",
    "Quote a verse, or paste one, and it becomes a verse card. Add your comment in an optional callout box: Classic, Parchment, Sticky note, Bubble or Floral.",
    "Add verses, pictures, arrows, shaded boxes, maps, charts and tables with the buttons under the writing box.",
    "📷 Photo opens your photo library or camera. You can also paste a picture or words from another app.",
    "Not sure what to write? Tap 💭 Need an idea? for a gentle prompt. On a date you wrote something in an earlier year, \"On this day\" shows it at the top.",
    "Tap 📋 Use a guide for SOAP (Scripture, Observation, Application, Prayer) or ACTS prayer headings to write under. 🔍 Search my journal finds any old entry.",
    "📑 Everything I've written, on the Journal and Notes pages, lists it all by date like a table of contents. Search it, or put the oldest first. Tap one to read it, change it or print it. Tap its 🗑, or swipe it left, to delete it. Deleted something by mistake? Tap Undo. Print prints just what's on the list.",
    "Your words save as you type, even without a signal.",
    "📓 Each Bible study has its own journal. Tap ＋ Write my answer under any question, or ✏️ By hand to use a finger or an Apple Pencil. Your answers go in that study's journal by themselves. Open it on the Journal page to look back, change an answer or print it. ＋ Add to… puts a copy in your daily journal or your notes.",
    "🌱 From December 26 through January, the Journal page has a small line for adding a New Year's resolution, if you'd like one. It stays with your journal for the year, with a place to say how it's going or write about it. If you don't add one, the line goes away by itself.",
    "Choose the font for a note: Schoolbook, Georgia, Times, Clean, Handwritten or Big print. It's beside Save on a quick note, and under Aa on a fuller one. The next note starts with the one you chose last.",
    "📖 See my journal, on the Journal page, opens everything you wrote as a book. Turn the pages, or pick a day from the list. Choose a design (Olive Grove or Traditional) and Handwritten or Typed, and tap Print for the same pages on paper.",
    "Your journal prints by date, and your notes by book and chapter. You can change the order, the design and the lettering before it prints. You can also send a copy to Google Docs.",
    "Need only some of it, like for a Bible class? Tap ☑ Choose what to print on the Notes or Journal page. Pick any books and chapters together, such as Genesis and Romans 4, or tick entries one by one, then print by date or by book and chapter.",
    "Want privacy? Set a passcode in Settings, under Privacy, and choose whether it locks your journal, your notes or both. Forgot it? Tap Forgot passcode? under the number pad, type the password you sign in with, and pick a new one (this needs the internet).",
    "With a passcode, the part of a Bible study you're on now stays open, so you can write and read your answers. When you finish it, you can lock that part or leave it open. Type your passcode once to read the locked ones.",
  ] },
  { id: "study", icon: "🗺️", title: "Bible studies and games", tips: [
    "Four Bible studies each go through the whole Bible with their own way of looking at it. The Great Commandments reads straight through, Genesis to Revelation. Walking Through Time follows the order it happened. Body, Heart, Mind and Soul goes by theme, and Through Different Eyes by who each book was written to. Doing all four takes you through the whole Bible four times in about 3 to 5 years. Tap My study path there to see what you've checked off and go back to it. My history, inside it, has your progress in every book, the chapters you've visited and your saved verses.",
    "Each study keeps its own place, so you can switch any time.",
    "✅ Quick check: after you read a chapter, a few questions on it, in its own box right under the chapter. Tap the box, then Start. A box with a soft glow is what's next. Ask for more and they're always new ones; it tells you when you've finished, and when you've answered them all. Slide the window up with your finger, or drag it by its title, and it stays there while you answer.",
    "💭 Devotional: on some chapters, just below Quick check. On a Bible study, the questions wait until you've read a few chapters that go together, and a line there tells you when they come. A few questions about life today and a short reading, for you alone or a group to talk over. Write, skip or just think. Tap a Read button or a verse to read it right there, or See both side by side to compare two passages. Hide my answer folds what you wrote down to a small Answered mark; it also folds when you leave the page. At the end, check it off as completed. The card turns soft yellow once you start and soft green when you finish. Your answers save with the chapter; copy them to your Journal or Notes, or delete them.",
    "On the Bible study page, tap My study path and open any part of your study. Below its books are a Quick check and a devotional on that part. What you write saves there, and My answers in this study, at the top of the path, brings it all together.",
    "🌿 A short Bible study is a handful of sessions on one topic, for you alone or a group. It's on the Bible study page, under My study path. Your answers save with it.",
    "Finished a study, or want a fresh start? At the bottom of My study path, tap Save this study and start over. What you checked off and wrote is kept under My saved studies.",
    "In Split screen, the list at the top also has Devotional, Quick check, My notes and My journal, so you can write with the Bible open beside you.",
    "🎲 Games: Bible Spin and the other games are behind the Games button. Bible Spin plays like a game show, with a lamp to fill, jewels to win and a bonus round. Open the daily treasure chest, try the three daily missions, and level up from Seeker to Wise elder. Your scores are only yours.",
    "⚔️ Family duel in Bible Spin: challenge someone in the family to the same 10 questions on their own phone or iPad. Only your first name is shown, and only the two of you see the scores.",
    "🎉 Family game in Bible Spin: one person starts a game and shares its code. Everyone types the code and plays the same 10 questions on their own phone or tablet, with 45 seconds for each. Join late if you like: a game stays open for a day.",
    "Family duel and Family game come in Easy, Medium and Challenging. 🔔 Tell me when it's my turn, in the same place, sends you an alert. It's off until you turn it on.",
  ] },
  { id: "offline", icon: "📶", title: "No signal?", tips: [
    "Chapters you opened recently, plus the next two ahead, are saved for reading offline.",
    "Notes, journal entries, highlights and your place save on your device right away.",
    "When the signal comes back, everything syncs by itself, so your other devices catch up.",
    "Buddy's answers and chapters you haven't opened need a signal.",
  ] },
  { id: "devices", icon: "📱", title: "Phones, iPads and permissions", tips: [
    "Sign in on any device and your reading, journal and notes follow you.",
    "The first time you tap a microphone button, your device asks to use the microphone. Tap Allow. It asks only once.",
    "Reading aloud and Buddy's voice need no permission. The app never asks for your location or contacts. It asks about notifications only if you turn on game alerts.",
    "Settings is a short list of buttons, or type what you want in the Find box, which also finds places in the app, like Songs or Maps. Under Appearance you see each change right away: tap Done to keep it, or ✕ to be asked first. This guide is under Help.",
    "Bigger words, bigger buttons and high contrast are under Appearance in Settings. On an iPad, Page width there makes the lines narrower or wider. Pick a look there too: they come in groups, Animated (moving scenes), Classic, Portrait (calm paintings) and Seasonal. The For kids look has storybook pictures that gently move, and they hold still if you choose Still pictures or your device has motion turned down.",
    "There is nothing to buy, ever. The app never sells anything.",
  ] },
];

// The quick guide: the few things the family needs, for those who sign in with the family
// account (no keys, no setup). Short, plain and in the order people meet things.
export const QUICK_GUIDE = [
  { icon: "🔑", title: "Getting in", tips: [
    `On your iPhone or iPad, open Safari and go to ${SITE ? `https://${SITE}` : "your family's Bible Study web address"}.`,
    "The first time, tap New here? Start with the family code. Type the code you were given, then use your own email and pick a password. After that, just sign in.",
    "Forgot your password? Type your email, then tap Forgot your password? We email you a way back in.",
    "Keep it like an app: tap the three lines (or three dots) by the web address, then Share, View More, Add to Home Screen, and Add. If you already see a Share button (a square with an arrow), start there.",
  ] },
  { icon: "🆕", title: "A new phone or iPad", tips: [
    "Add the app to the new Home Screen, open it from that icon, and sign in with the same email and password. Everything you've saved comes with you.",
    "Always open it from the icon. Safari can forget you after about a week without a visit, but the icon keeps you signed in.",
  ] },
  { icon: "📖", title: "Reading", tips: [
    "Tap Read at the bottom. It opens right where you left off. After an hour with nobody using it, the app goes back to Home, and Read still opens your place. To pick a book and chapter, tap Read the Bible on Home, or the wide Books button at the top (on an iPad, the name at the top, like Genesis 12). The arrows beside it go to the next or last chapter.",
    "The app always remembers your place. Close it any time; it opens right where you left off.",
    "Bible only shows just the words, and a Bible study's own questions if you're on one. Study Bible adds four buttons above the passage: Setting the stage, Background, Cross-references, and When and where (with maps).",
    "Jump to another passage opens a second passage in a tab, so your place stays one tap away.",
    "▶ Read aloud reads the chapter to you. More ▾ has the speed and a sleep timer.",
    "🔍 at the top finds a verse: type a few words you remember, or a reference like John 3:16.",
  ] },
  { icon: "📝", title: "Notes and journal", tips: [
    "Tap Notes at the bottom. All your notes are on that one page, the way they look printed. Tap ＋ New note at the top to type one, or use the ＋ Note tab beside the Bible text while you read. Journal at the bottom is for your day, prayers and thanks.",
    "The bar at the top of the writing box has B (bold), I, U, 🖍 highlight, H (heading) and lists. ＋ Add puts in pictures, boxes and drawings where your cursor is.",
    "Tap 💾 Save when you're done. ⌨︎ Done puts the keyboard away.",
    "On iPad, if the keyboard shrinks to a small floating one, spread two fingers on it to make it full size again.",
    "Show your notes by date, by study, or by book and chapter, and pick one book or chapter if you like. Tap a note to change or print it, and tap its 🗑 to delete it. ✕ Close at the top of any page takes you back to where you were.",
    "🖨 Print, PDF or Google Docs prints a note, or sends it. You can choose color or black and white, and look at it first.",
  ] },
  { icon: "🙂", title: "Your study buddy", tips: [
    "The little stick figure is your study buddy. Tap him to ask any Bible question in your own words.",
    "He never talks until you tap him. He just lives his life in the corner: reading, fishing, napping. You can rename, resize, quiet or hide him in Settings, under Buddy.",
  ] },
  { icon: "🎲", title: "Games", tips: [
    "Tap Games at the bottom for Bible Spin. Play alone, with family on one device, or against your buddy.",
    "Not sure how? Tap ❓ How to play on the Bible Spin screen.",
  ] },
  { icon: "⚙️", title: "Make it yours", tips: [
    "Settings, Appearance: pick a look (Animated, Classic, Portrait or Seasonal).",
    "The same place has bigger words, bigger buttons and high contrast.",
  ] },
  { icon: "❓", title: "When you're stuck", tips: [
    "Tap ❓ at the top of any screen for tips about that screen.",
    "Every popup has an ✕ or Close. Nothing you do loses your place.",
    "Still stuck? Ask your buddy, or call the person who gave you the app.",
  ] },
];

// The Quick Guide as one page, for printing.
export function quickGuideHtml(esc) {
  return `<h1>Family Bible Study: Quick Guide</h1>
${QUICK_GUIDE.map((g) => `<h2>${g.icon} ${esc(g.title)}</h2><ul>${g.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`).join("\n")}`;
}

// The guide as plain HTML for printing or sending as a document.
export function guideHtml(esc) {
  return `<h1>Family Bible Study: User Guide</h1>
${GUIDE.map((g) => `<h2>${g.icon} ${esc(g.title)}</h2><ul>${g.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`).join("\n")}
<p>Still stuck? Ask the person who gave you the app, or ask your study buddy.</p>`;
}

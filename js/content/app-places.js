// The places in the app that the Find box in Settings can take someone to. (It finds the settings
// themselves on its own.) Each one has:
//   name    what the result says
//   words   other words people might type for it
//   where   the small line under the name, which teaches them the way there
//   say     what Buddy answers when asked for it, if the way there needs more than "where"
//   go      a page ("notes"), "ref:" and a part of Reference & Resources, "tap:" and a button to press, or
//           "bible:kids" and "bible:adult" to change Bibles
export const PLACES = [
  { name: "Read the Bible", words: "chapter verse text open", where: "Read", go: "read" },
  {
    name: "Kids' Bible",
    words: "kids kid children child animated cartoon stories switch change",
    where: "Beside the book's name at the top",
    say: "While you're reading, tap Adult at the top, beside the book's name, and pick Kids' Bible. To go back, tap Kids there and pick Adult Bible. Your own look and your place are kept.",
    go: "bible:kids",
  },
  {
    name: "Adult Bible",
    words: "go back my own bible look leave kids switch change",
    where: "Beside the book's name at the top",
    say: "Tap Kids at the top, beside the book's name, and pick Adult Bible. You'll be right where you left off.",
    go: "bible:adult",
  },
  { name: "Find a verse", words: "search look up word topic", where: "🔍 at the top", go: "tap:#findTop" },
  { name: "Journal", words: "diary prayer gratitude write entry", where: "Journal", go: "journal" },
  {
    name: "My notes",
    words: "write study note class outline lesson lost",
    where: "Notes",
    say: "All your notes are on the Notes page: tap Notes in the menu. You can show them by date, by study, or by book and chapter.",
    go: "notes",
  },
  {
    name: "Print my notes or journal",
    words: "printer printing paper pdf",
    where: "Notes",
    say: "On the Notes page, tap 🖨 Print all my notes, or ☑ Choose what to print.",
    go: "notes",
  },
  {
    name: "Devotionals",
    words: "devotional devotion prompts think",
    where: "Bible study",
    say: "Devotionals are in Bible study, under My study path, in each part of your study. Many chapters have one too, just below Quick check.",
    go: "path",
  },
  {
    name: "Teach a Bible class",
    words: "teaching lesson outline sermon devotional present presentation preach lead class",
    where: "Lessons",
    go: "teaching",
  },
  {
    name: "Bible study",
    words: "plan traditional chronological theme audience path studies",
    where: "Bible study",
    go: "path",
  },
  {
    name: "My study path",
    words: "completed checked off parts chapters done finished progress",
    where: "Bible study",
    say: "My study path is on the Bible study page, just under You're on. Tap it to see every part of your study and what you've checked off.",
    go: "path",
  },
  {
    name: "Short Bible studies",
    words: "short study topic sessions mindset renewed mind worry peace thoughts anxiety prayer learning to pray unanswered waiting group questions",
    where: "Bible study",
    say: "Open Bible study. Short Bible studies is just under My study path.",
    go: "path",
  },
  {
    name: "Save a study and start over",
    words: "restart reset begin again new round finished saved studies past walks",
    where: "Bible study",
    say: "Open Bible study, tap My study path, and go to the bottom. Save this study and start over keeps what you checked off and your answers under My saved studies, and gives you a fresh start.",
    go: "path",
  },
  {
    name: "My history",
    words: "my reading progress history books read saved verses favorites highlights",
    where: "Bible study",
    go: "books",
  },
  { name: "Sermons", words: "church live service sunday watch", where: "Sermons", go: "sermons" },
  {
    name: "Games",
    words: "bible spin trivia quiz family game duel play code",
    where: "Games",
    go: "tap:.tabbar [data-open-games]",
  },
  {
    name: "Songs",
    words: "music hymns radio sing kids",
    where: "Read, Reference & Resources",
    go: "ref:songs",
  },
  {
    name: "Videos",
    words: "video library teachers watch cartoons youtube kids apologetics red pen logic",
    where: "Read, Reference & Resources",
    go: "ref:watch",
  },
  {
    name: "Maps",
    words: "where places geography timeline when",
    where: "Read, Reference & Resources",
    go: "ref:where",
  },
  {
    name: "Background and history",
    words: "culture archaeology customs",
    where: "Read, Reference & Resources",
    go: "ref:history",
  },
  {
    name: "Verse by verse",
    words: "commentary notes explain meaning",
    where: "Read, Reference & Resources",
    go: "ref:verses",
  },
  {
    name: "Cross-references",
    words: "related passages",
    where: "Read, Reference & Resources",
    go: "ref:xref",
  },
  {
    name: "Story books",
    words: "kids children stories animated library picture",
    where: "Home or Read, Stories",
    go: "tap:#storiesTab",
    kids: true,
  },
];

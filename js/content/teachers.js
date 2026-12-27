// The video library in Reference & Resources: teachers people can watch, shelved like a library, so
// someone getting a Bible class ready can find help on a passage quickly.
//
// To keep it neutral, everyone is listed the same way, A to Z in their group: a name and one plain
// line about who they are. No church labels, and nobody is marked as recommended.
//
// The videos are YouTube's own, played in a small window in the app (js/screens/sermon-player.js), so
// nothing is copied. "All their videos" opens the teacher's own free channel. Which video is about
// which passage is in teacher-videos.js, under each person's id. Keep each group short: a few rows,
// not a long list of links.

export const LIBRARY = [
  {
    title: "Classes and questions",
    people: [
      { id: "knechtle", name: "Cliffe Knechtle", who: "Pastor who answers students' questions", channel: "@givemeananswer" },
      { id: "guzik", name: "David Guzik", who: "Pastor, author of Enduring Word", channel: "@davidguzikenduringword" },
      { id: "comfort", name: "Ray Comfort", who: "Evangelist and author, Living Waters", channel: "@livingwaters" },
      { id: "redpen", name: "Red Pen Logic", who: "Tim Barnett answers online claims", channel: "@RedPenLogic" },
      { id: "mcadams", name: "Wes McAdams", who: "Minister and podcast host", channel: "@radicallychristian" },
      { id: "wvbs", name: "World Video Bible School", who: "Bible classes, book by book", channel: "@wvbs" },
      { id: "wretched", name: "Wretched", who: "Todd Friel, pastor and show host", channel: "@WretchedNetwork" },
    ],
  },
  {
    title: "Sermons",
    people: [
      { id: "swindoll", name: "Chuck Swindoll", who: "Pastor and author, Texas", channel: "@pastorchuckswindoll" },
      { id: "jeremiah", name: "David Jeremiah", who: "Pastor and broadcaster, California", channel: "@drdavidjeremiah" },
      { id: "macarthur", name: "John MacArthur", who: "Pastor and author, 1939–2025", channel: "@gracetoyou" },
      { id: "howerton", name: "Josh Howerton", who: "Pastor, Dallas area", channel: "@LakepointeChurch" },
      {
        id: "ross",
        name: "Josh Ross",
        who: "Minister and author, Memphis",
        channel: "channel/UCT3U9oOg6LbOieYIvOct0HQ",
      },
      { id: "lucado", name: "Max Lucado", who: "Minister and author, San Antonio", channel: "@MaxLucadoOfficial" },
      { id: "evans", name: "Tony Evans", who: "Pastor and author, Dallas", channel: "@drtonyevans" },
      { id: "baucham", name: "Voddie Baucham", who: "Pastor and author, 1969–2025", channel: "@voddiebauchamministries" },
    ],
  },
  {
    title: "Overviews",
    whole: true, // the videos on this shelf cover many chapters at once
    people: [
      { id: "bibleproject", name: "BibleProject", who: "Short animated overviews", channel: "@bibleproject" },
      { id: "swindoll", name: "Chuck Swindoll", who: "A sermon on each book", channel: "@pastorchuckswindoll" },
      { id: "wvbs", name: "World Video Bible School", who: "Half-hour lessons", channel: "@wvbs" },
    ],
  },
];

// Videos on questions about faith itself. They aren't about one passage, so they are on a shelf of
// their own that is the same for every chapter, with the teachers A to Z. Each video is
// [code, topic]. "classes" means they are a set to watch in order, so they are numbered.
export const APOLOGETICS = [
  {
    name: "Cliffe Knechtle",
    who: "Answers students' questions, with Stuart Knechtle",
    videos: [
      ["ndx4_lw4HgY", "What is enough evidence for God?"],
      ["0i9GfdFNsng", "Is there only one God?"],
      ["m8gOXyCx3lc", "What is the Trinity?"],
      ["0XqUYrmj1qA", "Do we have a soul?"],
      ["XB9gcC1cJGM", "Is being good enough?"],
      ["iE2RAyUyVGw", "Does God heal everyone?"],
      ["qmIbP91-XLw", "Can there be real justice?"],
    ],
  },
  {
    name: "Curt Covington",
    who: "Christianity on Trial: a trial lawyer's 11 classes",
    classes: true,
    videos: [
      ["nW6pdCCTfoM", "Introduction"],
      ["1_nUgQuM63w", "Opening statement"],
      ["Se7C1C5mkhA", "Creation and science"],
      ["b37B36CnnXs", "Fine tuning"],
      ["d6dYoghoF1o", "The moral law, part 1"],
      ["d86TFrsgDC0", "The moral law, part 2"],
      ["DLLkKZCQqbM", "The Gospels as history"],
      ["4pUYNUpeLKI", "The New Testament text"],
      ["TTF4uO1Xr9c", "The resurrection"],
      ["ND3zQWr7b2k", "Evil and suffering"],
      ["4pPRCVVgmO8", "Talking with others"],
    ],
  },
  {
    name: "Red Pen Logic",
    who: "Short answers from Tim Barnett, 2 to 7 minutes",
    videos: [
      ["h5rm4Zt2Jtk", "Did Jesus really exist?"],
      ["YTX5lZxAsfU", "Who wrote the Gospels?"],
      ["LCTHTjIatps", "Do we know what Jesus said?"],
      ["ITEzXLcpKZs", "Does the Bible say Jesus is God?"],
      ["MYvo-Vm4og8", "How can Jesus pray to God?"],
      ["e0OD-wzu3_k", "What happened at Nicaea?"],
      ["fJ5DoHcA7SE", "Are all religions the same?"],
      ["eOKBCCEPySc", "Why does God allow evil?"],
      ["JOvKFRhlZw8", "If God knows the future, are we free?"],
      ["jdA8DRovKUg", "Are faith and evidence opposites?"],
      ["NSeYuIqOFHE", "Is God only for what science can't explain?"],
    ],
  },
];

// The front page of the teacher's own channel.
export const channelUrl = (channel) => `https://www.youtube.com/${channel}`;

// One video's own page.
export const videoUrl = (code) => `https://www.youtube.com/watch?v=${code}`;

// Turns one book's line from teacher-videos.js into a list of videos.
//   1. Split the line into videos, and each video into its verses, code and topic.
//   2. Work out the first and last chapter from the verses: "4:21-5:1" is chapters 4 to 5, while
//      "5:31-32" stays in chapter 5.
export function readVideos(line = "") {
  // 1. Split it up
  return line
    .split("|")
    .filter(Boolean)
    .map((item) => {
      const [where, code, topic = ""] = item.split("=");
      const [, overview, verses, part = ""] = where.match(/^(all )?(\S+)(?: p(\d+))?$/);
      // 2. The chapters it covers
      const [start, end = start] = verses.split("-");
      const from = parseInt(start, 10);
      const to = end.includes(":") || !start.includes(":") ? parseInt(end, 10) : from;
      return { overview: !!overview, verses: verses.replace("-", "–"), part, code, topic, from, to };
    });
}

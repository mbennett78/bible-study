// The video library in Reference & Resources: teachers people can watch, shelved like a library, so
// someone getting a Bible class ready can find help on a passage quickly.
//
// To keep it neutral, everyone is listed the same way, A to Z in their group: a name and one plain
// line about who they are. No church labels, and nobody is marked as recommended.
//
// Every link opens the teacher's own free YouTube channel, already searched for the passage, so
// nothing is copied into the app. Keep each group short: a few rows, not a long list of links.

export const LIBRARY = [
  {
    title: "About the whole book",
    whole: true, // searches for the book, not the chapter
    people: [{ name: "BibleProject", who: "Short animated overviews", channel: "@bibleproject" }],
  },
  {
    title: "Classes and questions",
    people: [
      { name: "Cliffe Knechtle", who: "Pastor who answers students' questions", channel: "@givemeananswer" },
      { name: "Red Pen Logic", who: "Tim Barnett answers online claims", channel: "@RedPenLogic" },
      { name: "World Video Bible School", who: "Bible classes, book by book", channel: "worldvbs" },
      { name: "Wretched", who: "Todd Friel, pastor and show host", channel: "@WretchedNetwork" },
    ],
  },
  {
    title: "Sermons",
    people: [
      { name: "David Jeremiah", who: "Pastor and broadcaster, California", channel: "@drdavidjeremiah" },
      { name: "John MacArthur", who: "Pastor and author, 1939–2025", channel: "@gracetoyou" },
      { name: "Josh Howerton", who: "Pastor, Dallas area", channel: "@LakepointeChurch" },
      {
        name: "Josh Ross",
        who: "Minister and author, Memphis",
        channel: "channel/UCT3U9oOg6LbOieYIvOct0HQ",
      },
      { name: "Max Lucado", who: "Minister and author, San Antonio", channel: "@MaxLucadoOfficial" },
      { name: "Voddie Baucham", who: "Pastor and author, 1969–2025", channel: "@voddiebauchamministries" },
    ],
  },
];

// The teacher's own channel: searched for these words, or its front page when there are none.
export const watchUrl = (channel, words) =>
  `https://www.youtube.com/${channel}${words ? `/search?query=${encodeURIComponent(words)}` : ""}`;

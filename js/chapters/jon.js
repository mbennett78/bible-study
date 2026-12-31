// Jonah chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_mjl_jonah: { text: "Jonah and Yom Kippur, My Jewish Learning", url: "https://www.myjewishlearning.com/article/jonah-yom-kippur/" },
  stuartM: "Douglas Stuart, Hosea-Jonah, Word Biblical Commentary 31 (Word, 1987).",
  smithB: "Billy K. Smith and Frank S. Page, Amos, Obadiah, Jonah, New American Commentary 19B (Broadman & Holman, 1995).",
  garrettH: "Duane A. Garrett, Hosea, Joel, New American Commentary 19A (Broadman & Holman, 1997).",
  hubbardD: "David A. Hubbard, Hosea and Joel and Amos, Tyndale Old Testament Commentaries (InterVarsity Press, 1989).",
  baker: "David W. Baker, T. Desmond Alexander and Bruce K. Waltke, Obadiah, Jonah and Micah, Tyndale Old Testament Commentaries (InterVarsity Press, 1988).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_jon_1: { text: "Cambridge Bible for Schools and Colleges on Jonah 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jonah/1.htm" },
  cam_jon_2: { text: "Cambridge Bible for Schools and Colleges on Jonah 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jonah/2.htm" },
  cam_jon_3: { text: "Cambridge Bible for Schools and Colleges on Jonah 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jonah/3.htm" },
  cam_jon_4: { text: "Cambridge Bible for Schools and Colleges on Jonah 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jonah/4.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["baker", "stuartM"] }, {
  1: {
    intro: "God tells Jonah to go to Nineveh, Assyria's great city, and cry against its wickedness. Jonah runs the opposite way, boarding a ship to Tarshish. God sends a great storm. The sailors pray to their gods while Jonah sleeps. When the lot falls on Jonah, he tells them, \"I worship the LORD, the God of the heavens, who made the sea,\" and asks them to throw him overboard. The sea calms, the sailors worship the LORD, and God appoints a great fish to swallow Jonah.",
    v: [
      ["1:3", "Jonah, however, got up to flee to Tarshish, away from the presence of the LORD", "God sent Jonah east to Nineveh, Assyria's capital. Jonah headed for Tarshish, far to the west, trying to run from the LORD."],
      ["1:5", "Jonah had gone below... fell into a deep sleep", "While sailors from other nations pray to their gods in the storm, God's prophet is asleep below deck."],
      ["1:9", "I worship the LORD, the God of the heavens, who made the sea", "Ironic: he is fleeing the God of the sea."],
      ["1:16", "The men feared the LORD greatly", "People from other nations turn to God through a disobedient prophet."],
      ["1:17", "The LORD had appointed a great fish to swallow Jonah", "The LORD appointed a great fish to swallow Jonah. It is a rescue, not only a punishment. Jesus spoke of the sign of Jonah's three days (Matthew 12:40)."],
    ],
    why: "Scholars discuss whether Jonah is history or a story told to teach.",
    views: [
      ["A historical account", "Many hold it is history: Jonah son of Amittai is a real prophet (2 Kings 14:25), and Jesus compared His own resurrection and Nineveh's repentance to Jonah's experience (Matthew 12:39-41).", ["stuartM", "baker", "smithB"]],
      ["A teaching story", "Others read it as an inspired, carefully crafted story, like a parable, meant to challenge Israel's attitude toward the nations, noting its humor and exaggeration.", ["baker"]],
    ],
    differ: "One view says Jonah's story really happened. The other says it was written to teach, like a parable.",
    common: "All agree the book's message is God's mercy toward all people, including enemies, and His patience with a reluctant servant.",
    bg: [
      ["Running to Tarshish", "God sent Jonah east to Nineveh, but he went down to the port of Joppa and boarded a ship for Tarshish, far to the west, perhaps in Spain (1:3). It was as far as he could go in the opposite direction. The sailors cast lots to find out who was to blame for the storm (1:7).", "good", ["stuartM", "baker"]],
      ["A man from Galilee", "Jonah came from Gath-hepher, only a few miles from Nazareth (2 Kings 14:25). He lived in the 700s BC, when Assyria was the enemy everyone feared. The sailors were probably Phoenicians, and each one prayed to his own god (1:5). They worked hard to save Jonah's life before they gave up (1:13).", "good", ["cam_jon_1"]],
    ],
    w: [["דָּג", "dag", "H1709", "fish", "\"The LORD had appointed a great fish to swallow Jonah\" (1:17). The Hebrew does not say what kind of creature. Jesus pointed to Jonah's three days and nights as a sign of His own resurrection (Matthew 12:40).", ["halot", "smithB"]]],
    refs: [["2KI.14", "2 Kings 14:25", "Jonah son of Amittai"], ["MAT.12", "Matthew 12:39-41", "The sign of Jonah"], ["MRK.4", "Mark 4:37-41", "Jesus calms the storm"]],
  },
  2: {
    intro: "Inside the fish for three days and three nights, Jonah prays. His prayer is a psalm: \"I called to the LORD, and He answered me.\" The waters surrounded him; seaweed wrapped his head; he went down to the roots of the mountains. \"But You raised my life from the pit.\" \"Salvation is from the LORD.\" The fish vomits Jonah onto dry land.",
    v: [
      ["2:2", "In my distress I called to the LORD", "From inside the fish, Jonah prays. He called to the LORD in his distress, and God answered."],
      ["2:6", "You raised my life from the pit", "Jonah sank to the roots of the mountains, but God brought his life up from the pit."],
      ["2:8", "Those who cling to worthless idols forsake His loving devotion", "Those who cling to worthless idols turn away from God's steadfast love, the only love that can save."],
      ["2:9", "Salvation is from the LORD", "Salvation belongs to the LORD. This short line sums up the whole book. Then the fish puts Jonah on dry land (2:10)."],
    ],
    bg: [
      ["A psalm from the deep", "Jonah's prayer from inside the fish is a psalm of thanks, and many of its lines echo the Psalms (compare 2:2 with Psalm 120:1, and 2:9 with Psalm 3:8). He ends, \"Salvation is from the LORD.\"", "good", ["stuartM", "garrettH"]],
      ["The roots of the mountains", "People of that time pictured the sea as wild and deep, with the mountains standing on its floor like pillars. Jonah feels that he has gone below all of it, with seaweed around his head (2:5-6). Jesus spoke of Jonah's three days in the fish as a sign of His own burial and rising (Matthew 12:40).", "strong", ["cam_jon_2"]],
    ],
    w: [["שְׁאוֹל", "she'ol", "H7585", "Sheol, the grave", "The place of the dead. Jonah felt he had cried out \"from the belly of Sheol\" (2:2), yet God heard him there.", ["halot", "baker"]]],
    refs: [["MAT.12", "Matthew 12:40", "Three days and three nights"], ["PSA.18", "Psalm 18:4-6", "Cords of death"], ["PSA.3", "Psalm 3:8", "Salvation belongs to the LORD"]],
  },
  3: {
    intro: "God speaks to Jonah a second time, and this time he goes. Nineveh is a very great city, a three days' walk. Jonah preaches, \"Forty more days and Nineveh will be overturned!\" The people believe God, proclaim a fast and put on sackcloth, from the greatest to the least. Even the king sits in ashes and orders everyone, even animals, to fast, and everyone to turn from their evil ways. God sees and relents.",
    v: [
      ["3:1", "The word of the LORD came to Jonah a second time", "The word of the LORD came to Jonah a second time. God gives His runaway prophet another chance."],
      ["3:4", "Forty more days and Nineveh will be overturned!", "An eight-word sermon in English, five in Hebrew."],
      ["3:5", "The Ninevites believed God", "Jonah preached a short warning, and the people of Nineveh believed God. From the greatest to the least, they fasted and wore sackcloth."],
      ["3:10", "God relented from the disaster", "When God saw them turn from their evil ways, He relented and did not bring the disaster He had warned about."],
    ],
    views: [
      ["Read on Yom Kippur", "Jewish people read the book of Jonah aloud every year on the afternoon of Yom Kippur, the Day of Atonement. The people of Nineveh are remembered as an example of turning back to God, and the story as a reminder of His mercy.", ["web_mjl_jonah"], true],
    ],
    bg: [
      ["Nineveh", "Nineveh's ruins lie across the Tigris from modern Mosul, Iraq. Its walls ran nearly eight miles around. The Assyrians were famous for cruelty, which is why Jonah did not want them spared.", "strong", ["kitchen", "stuartM"]],
      ["Animals in sackcloth", "Dressing animals for mourning sounds odd to us, but the Persians once cut the hair of their horses and mules when a general died, as the Greek writer Herodotus tells. Nineveh took the warning seriously from the king down (3:6-8). Rough sackcloth and ashes were signs of sorrow all over the ancient world.", "strong", ["cam_jon_3"]],
    ],
    refs: [["LUK.11", "Luke 11:30-32", "The men of Nineveh repented"], ["JER.18", "Jeremiah 18:7-8", "If that nation turns"]],
  },
  4: {
    intro: "Jonah is furious that God spared Nineveh: \"I knew that You are a gracious and compassionate God, slow to anger.\" He sits outside the city to watch. God appoints a plant to shade him, then a worm to kill it, then a scorching wind. Jonah wants to die. God asks: \"You cared about the plant... Should I not care about the great city of Nineveh, which has more than 120,000 people who cannot tell their right hand from their left.\" The book ends with God's question.",
    v: [
      ["4:2", "I knew that You are a gracious and compassionate God", "Jonah admits why he ran: he knew God is gracious and compassionate, slow to anger and full of love (Exodus 34:6), and he did not want Nineveh spared."],
      ["4:4", "Have you any right to be angry?", "God does not scold Jonah. He asks a gentle question: is it right for you to be angry?"],
      ["4:10", "You cared about the plant", "Jonah cared about a plant that gave him shade. Should God not care about a great city of 120,000 people, and even its animals (4:11)? The book ends with God's question."],
      ["4:11", "Should I not care about the great city of Nineveh", "The book ends with a question for every reader."],
    ],
    bg: [
      ["A shade plant", "God made a plant grow to shade Jonah, then sent a worm to destroy it. The plant may have been a castor-oil plant, which grows fast and has large leaves. God's point: Jonah pitied a plant, so should God not pity Nineveh's 120,000 people and its many animals (4:10-11)?", "good", ["stuartM", "baker"]],
      ["Hot wind from the east", "The scorching east wind (4:8) blows in from the desert. It can raise the heat quickly and leave people faint. Jonah had built a small shelter of branches, which soon dries out and gives little shade. The book ends with God's question and never says how Jonah answered. Readers have to answer it for themselves.", "good", ["cam_jon_4"]],
    ],
    w: [["קִיקָיוֹן", "qiqayon", "H7021", "plant, vine", "Found only in Jonah 4, so its exact identity is uncertain. The book ends with God's question, left for every reader to answer.", ["halot", "smithB"]]],
    refs: [["EXO.34", "Exodus 34:6", "God's character"], ["LUK.15", "Luke 15:25-32", "The older brother's anger"], ["1TI.2", "1 Timothy 2:3-4", "God desires all to be saved"]],
  },
});

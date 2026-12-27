// Nahum chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_shamash: { text: "Excavations at the Shamash Gate, led by Timothy Harrison, reported by Greek Reporter (2026)", url: "https://greekreporter.com/2026/04/30/shamash-gate-ancient-nineveh-battles/" },
  robertson: "O. Palmer Robertson, The Books of Nahum, Habakkuk, and Zephaniah, New International Commentary on the Old Testament (Eerdmans, 1990).",
  smithR: "Ralph L. Smith, Micah-Malachi, Word Biblical Commentary 32 (Word, 1984).",
  baker2: "David W. Baker, Nahum, Habakkuk and Zephaniah, Tyndale Old Testament Commentaries (InterVarsity Press, 1988).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_nam_1: { text: "Cambridge Bible for Schools and Colleges on Nahum 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/nahum/1.htm" },
  ell_nam_1: { text: "Ellicott's Commentary on Nahum 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/nahum/1.htm" },
  cam_nam_2: { text: "Cambridge Bible for Schools and Colleges on Nahum 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/nahum/2.htm" },
  web_lionhunt: { text: "Lion Hunt of Ashurbanipal, Wikipedia", url: "https://en.wikipedia.org/wiki/Lion_Hunt_of_Ashurbanipal" },
  cam_nam_3: { text: "Cambridge Bible for Schools and Colleges on Nahum 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/nahum/3.htm" },
  web_nineveh: { text: "Fall of Nineveh, Wikipedia", url: "https://en.wikipedia.org/wiki/Fall_of_Nineveh" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["robertson", "baker2"] }, {
  1: {
    intro: "Nahum's vision concerns Nineveh, about a century after Jonah. The LORD is a jealous and avenging God, slow to anger but great in power; He will by no means leave the guilty unpunished. Mountains quake before Him. \"The LORD is good, a stronghold in the day of distress; He cares for those who trust in Him.\" Judah hears good news: \"Look to the mountains—the feet of one who brings good news, who proclaims peace!\" Assyria's yoke will be broken.",
    v: [
      ["1:3", "The LORD is slow to anger and great in power", "The LORD is slow to anger but great in power, and He will not leave the guilty unpunished. His patience is not weakness."],
      ["1:7", "The LORD is good, a stronghold in the day of distress", "In a book about judgment on Nineveh comes this comfort: the LORD is good, a refuge in times of trouble. He knows those who trust Him."],
      ["1:13", "I will now break their yoke from your neck and tear away your shackles", "To Judah, long oppressed by Assyria, God promises: I will break his yoke off your neck and tear away your chains."],
      ["1:15", "Look to the mountains—the feet of one who brings good news", "A messenger runs across the mountains with good news of peace: the enemy is gone. Isaiah 52:7 has almost the same words, and Paul uses them in Romans 10:15."],
    ],
    why: "Some readers find Nahum's celebration over an enemy's fall hard to square with Jonah's message of mercy for Nineveh.",
    views: [
      ["Two sides of one God", "Many note that Nineveh repented under Jonah but returned to great cruelty. Nahum shows that God's patience has a limit and that He defends the oppressed.", ["robertson", "baker2"]],
      ["Comfort for victims", "Others stress that Nahum (whose name means \"comfort\") wrote for a people crushed by Assyria; the book assures victims that evil will not have the last word.", ["smithR"]],
    ],
    common: "Both books affirm God is \"slow to anger\" (Jonah 4:2; Nahum 1:3) and both mercy and justice belong to Him.",
    bg: [
      ["The fall of Nineveh", "Nahum announces the end of Nineveh, Assyria's capital, which had crushed many nations. It fell to the Babylonians and Medes in 612 BC. Yet Nahum also says, \"The LORD is good, a stronghold in the day of distress\" (1:7).", "strong", ["robertson", "kitchen"]],
      ["Good news for small nations", "For about a hundred years Assyria had taken Judah's money, burned its towns and moved its people. Kings lined up to pay it. When Nahum says that the yoke will be broken (1:13), people who heard it had never known life without that fear. His own name means \"comfort.\"", "good", ["cam_nam_1", "ell_nam_1"]],
    ],
    refs: [["JON.4", "Jonah 4:2", "Slow to anger, abounding in loving devotion"], ["EXO.34", "Exodus 34:6-7", "The LORD's name proclaimed"], ["ISA.52", "Isaiah 52:7", "How beautiful on the mountains"], ["ROM.10", "Romans 10:15", "Beautiful feet"]],
  },
  2: {
    intro: "A vivid battle poem: the attacker comes against Nineveh, shields red, chariots racing like lightning through the streets. The river gates are opened and the palace dissolves. The city is plundered of silver and gold. The lions' den, Assyria's proud capital, is empty. \"Behold, I am against you,\" declares the LORD of hosts.",
    v: [
      ["2:4", "The chariots dash through the streets", "Nahum pictures Nineveh's fall: chariots storm wildly through the streets, flashing like torches and darting like lightning."],
      ["2:6", "The river gates are thrown open and the palace collapses", "The river gates are thrown open and the palace collapses. Ancient writers said flooding helped bring down Nineveh's walls in 612 BC."],
      ["2:11", "Where is the lions", "Assyria liked to picture its kings as lions."],
      ["2:13", "Behold, I am against you, declares the LORD of hosts", "I am against you, says the LORD of hosts. No empire, however cruel or strong, can stand against Him."],
    ],
    bg: [
      ["The fall of Nineveh, 612 BC", "Babylonian and Median armies captured Nineveh in 612 BC. A Babylonian chronicle records the siege. Ancient historians later wrote that a flood of the river broke part of the wall, which fits Nahum 2:6.", "strong", ["kitchen", "robertson"]],
      ["A palace full of lions", "Nineveh's kings loved lions. The walls of their palace were covered with carved scenes of lion hunts, which are now in the British Museum. Nahum asks where the lions' den is now (2:11-12). The city was so completely ruined that for more than two thousand years people weren't sure where it had been.", "strong", ["cam_nam_2", "web_lionhunt"]],
    ],
    refs: [["ZEP.2", "Zephaniah 2:13-15", "Nineveh made a desolation"], ["ISA.10", "Isaiah 10:12", "The arrogant heart of Assyria's king"]],
  },
  3: {
    intro: "Woe to the bloody city, full of lies and plunder. Horsemen charge, and corpses lie without end. Nineveh is no better than Thebes in Egypt, which also fell despite its rivers and allies. Her fortresses are fig trees with ripe figs that fall into the eater's mouth. Her merchants and officials scatter like locusts. The book ends: \"All who hear the news of you applaud your downfall, for who has not experienced your constant cruelty?\"",
    v: [
      ["3:1", "Woe to the city of blood, full of lies", "Woe to the city of bloodshed, full of lies and plunder. Assyria was famous for its cruelty to conquered peoples."],
      ["3:8", "Are you better than Thebes", "No-amon is Thebes, a great Egyptian city protected by the Nile, which Assyria itself destroyed in 663 BC. Nineveh is no safer."],
      ["3:12", "All your fortresses are fig trees with the first ripe figs", "All of Nineveh's fortresses are like fig trees with ripe figs. Shake them, and the fruit falls into the eater's mouth."],
      ["3:19", "Who has not experienced your constant cruelty?", "The book ends with the nations clapping at Nineveh's fall, for who had not suffered from its endless cruelty?"],
    ],
    bg: [
      ["Are you better than Thebes?", "\"Are you better than Thebes.\" (3:8). No-amon was Thebes, the great city of Egypt, protected by the Nile. Assyria itself had captured and plundered it in 663 BC. If Thebes fell, so could Nineveh.", "strong", ["robertson", "kitchen"]],
      ["A city that fell in three months", "Nineveh had walls wide enough for chariots, a moat and a huge store of food. Even so, it fell in the summer of 612 BC after about three months. The Babylonian record says that a great heap of plunder was carried away. Nahum had said its forts would drop like ripe figs when a tree is shaken (3:12).", "strong", ["cam_nam_3", "web_nineveh"]],
      ["A recent find: the last battle at a gate", "Archaeologists have been digging at the Shamash Gate, one of Nineveh's great gates. In 2026 they reported arrowheads, ash, a smashed royal monument and the remains of several people, one of them a young child. They believe all this is from the battle of 612 BC. Nahum had seen such a day coming (3:1-3).", "good", ["web_shamash"]],
    ],
    refs: [["EZK.24", "Ezekiel 24:6-9", "Woe to the city of bloodshed"], ["REV.18", "Revelation 18", "The fall of a great proud city"], ["PSA.37", "Psalm 37:35-36", "The wicked pass away"]],
  },
});

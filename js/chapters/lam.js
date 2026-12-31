// Lamentations chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_mjl_tisha: { text: "Tisha B'Av 101, My Jewish Learning", url: "https://www.myjewishlearning.com/article/tisha-bav-101/" },
  harrison: "R. K. Harrison, Jeremiah and Lamentations, Tyndale Old Testament Commentaries (InterVarsity Press, 1973).",
  huey: "F. B. Huey Jr., Jeremiah, Lamentations, New American Commentary 16 (Broadman & Holman, 1993).",
  house: "Paul R. House, Lamentations, Word Biblical Commentary 23B (Thomas Nelson, 2004).",
  parry: "Robin A. Parry, Lamentations, Two Horizons Old Testament Commentary (Eerdmans, 2010).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_lam_1: { text: "Cambridge Bible for Schools and Colleges on Lamentations 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/lamentations/1.htm" },
  cam_lam_2: { text: "Cambridge Bible for Schools and Colleges on Lamentations 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/lamentations/2.htm" },
  bar_lam_1: { text: "Barnes' Notes on Lamentations 1, Bible Hub", url: "https://biblehub.com/commentaries/barnes/lamentations/1.htm" },
  cam_lam_5: { text: "Cambridge Bible for Schools and Colleges on Lamentations 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/lamentations/5.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["harrison", "house"] }, {
  1: {
    intro: "\"How lonely lies the city, once so full of people!\" Jerusalem is pictured as a widow weeping in the night with no one to comfort her. Her friends have betrayed her; her people are in exile; the roads to Zion mourn because no one comes to the feasts. Jerusalem confesses, \"The LORD is righteous, yet I rebelled against His command.\" \"Is this nothing to you, all you who pass by? Look around and see! Is there any sorrow like mine.\"",
    v: [
      ["1:1", "How lonely lies the city", "The Hebrew title of the book is \"How\" (Ekah), a cry of grief."],
      ["1:2", "She weeps aloud in the night... there is no one to comfort her", "Lamentations mourns Jerusalem's fall to Babylon in 586 BC. The city weeps through the night, and \"no one to comfort\" comes again and again in this chapter."],
      ["1:12", "Is this nothing to you, all you who pass by?", "Often read on Good Friday about Jesus' suffering."],
      ["1:18", "The LORD is righteous, yet I rebelled against His command", "Jerusalem confesses: the LORD is right, for I rebelled against His command."],
    ],
    bg: [
      ["Alphabet poems", "Chapters 1-4 are acrostics: each verse (or group of verses) starts with the next letter of the Hebrew alphabet. Grief is given order, \"from A to Z.\" Chapter 3 triples it, with three verses for each letter.", "strong", ["house", "parry"]],
      ["A city that was full", "Before the war, Jerusalem was crowded with people, especially at the great feasts. After 586 BC the roads to it were empty (1:4). A \"widow\" is the picture because in that world a widow had no one to protect her. Tradition says that Jeremiah wrote these songs, though the book doesn't name its writer.", "strong", ["cam_lam_1"]],
    ],
    why: "Lamentations names no author. Scholars discuss whether Jeremiah wrote it.",
    views: [
      ["Jeremiah", "Jewish and Christian tradition, and the ancient Greek translation's introduction, credit Jeremiah, who saw Jerusalem fall and wrote laments (2 Chronicles 35:25); its language and feelings match his book.", ["harrison", "huey"]],
      ["Eyewitness poets", "Others think one or more unnamed eyewitnesses wrote the five poems soon after 586 BC, noting differences in style from Jeremiah.", ["house", "parry"]],
      ["Read on Tisha B'Av", "Jewish people read Lamentations in the synagogue each year on a day of mourning called Tisha B'Av, the ninth day of the month of Av. It remembers the loss of both temples in Jerusalem, in 586 BC and AD 70.", ["web_mjl_tisha"], true],
    ],
    differ: "One view says Jeremiah wrote it. The other says it was one or more people who saw the city fall and whose names we don't know.",
    common: "All agree the book was written by people who saw Jerusalem's destruction, and that it teaches God's people how to grieve honestly before Him.",
    refs: [["2KI.25", "2 Kings 25", "Jerusalem destroyed"], ["JER.9", "Jeremiah 9:1", "The weeping prophet"], ["MAT.23", "Matthew 23:37-38", "Jesus grieves over Jerusalem"]],
  },
  2: {
    intro: "The Lord has swallowed up Jacob in His anger, torn down the strongholds, and rejected His altar. The elders sit on the ground in silence; young girls bow their heads. Children faint in the streets asking their mothers for bread. The prophets saw false visions. \"Pour out your heart like water in the presence of the Lord. Lift up your hands to Him for the lives of your children who are fainting from hunger on the corner of every street.\"",
    v: [
      ["2:11", "My eyes fail from weeping", "The poet's eyes are worn out with weeping because children and infants faint from hunger in the streets."],
      ["2:14", "The visions of your prophets were empty and deceptive", "Jerusalem's prophets saw false visions and did not expose her sin. Their comforting words led to disaster."],
      ["2:17", "The LORD has done what He planned", "The LORD has done what He planned. He carried out the warnings He gave long ago (Deuteronomy 28)."],
      ["2:19", "Pour out your heart like water in the presence of the Lord", "Get up and cry out in the night. Pour out your heart like water before the Lord, and lift your hands to Him for your children."],
    ],
    bg: [
      ["An alphabet of grief", "Lamentations 1-4 are each acrostic poems, every verse starting with the next letter of the Hebrew alphabet. Grief is given order, from A to Z. In chapter 2 Jerusalem is pictured as the \"daughter of Zion,\" weeping over her ruins.", "strong", ["house", "parry"]],
      ["When the temple burned", "Israel had believed God would never let His own house be destroyed. This chapter faces that shock. The altar, the feasts, the king and the priests were all gone at once (2:6-7). Jewish people read Lamentations aloud each summer on the day that remembers the fall of the temple.", "strong", ["cam_lam_2", "bar_lam_1"]],
    ],
    refs: [["DEU.28", "Deuteronomy 28:15-68", "The warnings"], ["PSA.62", "Psalm 62:8", "Pour out your hearts before Him"]],
  },
  3: {
    intro: "A man speaks: \"I am the man who has seen affliction.\" God has walled him in, made his chains heavy, and shut out his prayer. Then, at the center of the book: \"Yet I call this to mind, and therefore I have hope: Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!\" \"The LORD is good to those who wait for Him.\" \"Let us examine and test our ways, and turn back to the LORD.\"",
    v: [
      ["3:1", "I am the man who has seen affliction", "The poet speaks as one man who has seen suffering. His pain is personal, not just the nation's."],
      ["3:21", "Yet I call this to mind, and therefore I have hope", "In the middle of the book's darkness the poet says: yet this I call to mind, and so I have hope. Hope starts with remembering who God is."],
      ["3:22-23", "His mercies never fail. They are new every morning", "The hymn \"Great Is Thy Faithfulness\" comes from here."],
      ["3:25-26", "It is good to wait quietly for the salvation of the LORD", "The LORD is good to those who wait for Him. It is good to wait quietly for His salvation."],
      ["3:33", "He does not willingly", "God does not willingly bring suffering or grief to anyone. Even His discipline is not His delight."],
      ["3:40", "Let us examine and test our ways", "Let us examine our ways, test them, and return to the LORD."],
    ],
    w: [["חֶסֶד", "chesed", "H2617", "lovingkindness, steadfast love", "God's loyal covenant love. Even in the ruins, the poet finds that God's chesed has not ended.", ["halot", "house"]]],
    refs: [["PSA.30", "Psalm 30:5", "Joy comes in the morning"], ["ROM.8", "Romans 8:28", "God works all things for good"], ["HEB.10", "Hebrews 10:23", "He who promised is faithful"]],
  },
  4: {
    intro: "\"How the gold has become tarnished.\" The precious sons of Zion are treated like clay pots. Nursing babies' tongues stick to their mouths from thirst. Princes once brighter than snow are now unrecognizable. Jerusalem's punishment is greater than Sodom's. Yet the chapter ends: \"O Daughter of Zion, your punishment is complete; He will not prolong your exile.\"",
    v: [
      ["4:1", "How the gold has become tarnished", "How the gold has lost its shine. Jerusalem's precious people are treated like clay pots."],
      ["4:13", "But this was for the sins of her prophets and the guilt of her priests", "The city fell because of the sins of its prophets and priests, who were supposed to lead the people to God."],
      ["4:22", "He will not prolong your exile", "Your punishment will end, Zion; God will not keep you in exile. A ray of hope at the end."],
    ],
    bg: [["The horror of the siege", "Chapter 4, another acrostic, describes the Babylonian siege of 588-586 BC: children begging for bread, nobles once dressed in purple now thin and blackened (4:4-8). It ends with a word against Edom, which rejoiced over Jerusalem's fall (4:21-22; Obadiah 10-14).", "good", ["house", "harrison"]]],
    refs: [["ISA.40", "Isaiah 40:2", "Her forced labor has been completed"], ["OBA.1", "Obadiah 10-15", "Edom's betrayal"]],
  },
  5: {
    intro: "A community prayer: \"Remember, O LORD, what has happened to us. Look and see our disgrace!\" Their inheritance is given to strangers; they are orphans; they pay for their own water. \"Joy has left our hearts; our dancing has turned to mourning.\" \"You, O LORD, reign forever.\" \"Restore us to Yourself, O LORD, so we may return; renew our days as of old.\"",
    v: [
      ["5:1", "Remember, O LORD", "The final poem is a prayer: remember, LORD, what has happened to us; look and see our disgrace."],
      ["5:16", "Woe to us, for we have sinned", "The crown has fallen from our head. Woe to us, for we have sinned."],
      ["5:19", "You, O LORD, reign forever", "Jerusalem lies in ruins, but You, LORD, reign forever. Your throne lasts from generation to generation."],
      ["5:21", "Restore us to Yourself, O LORD, so we may return", "Bring us back to You, LORD, that we may return; renew our days as of old. Only God can restore His people."],
    ],
    bg: [
      ["An ending without a bow", "The book ends with a question (5:22) rather than a happy ending. Jewish readers often repeat verse 21 after reading verse 22 so the reading ends on hope.", "strong", ["house", "parry"]],
      ["Life under foreign soldiers", "This chapter is a prayer from the people left behind. They had to pay for their own water and wood (5:4), and boys carried heavy loads (5:13). Old men no longer sat at the gate, where town business had always been done (5:14). They tell God the small, daily parts of losing a country.", "strong", ["cam_lam_5"]],
    ],
    refs: [["PSA.80", "Psalm 80:3", "Restore us, O God"], ["JER.31", "Jeremiah 31:18", "Bring me back that I may be restored"]],
  },
});

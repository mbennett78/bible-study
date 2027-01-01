// Ezra chapter notes.
import { makeBook } from "./make.js";

const sources = {
  com_ezra_7_9: { text: "Commentaries on Ezra 7:9, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/ezra/7-9.htm" },
  com_ezra_7_12: { text: "Commentaries on Ezra 7:12, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/ezra/7-12.htm" },
  web_passlet: { text: "The Passover letter of 419 BC, Center for Online Judaic Studies", url: "https://cojs.org/celebrating-passover-jerusalem-april-15-419-bce/" },
  fensham: "F. Charles Fensham, The Books of Ezra and Nehemiah, New International Commentary on the Old Testament (Eerdmans, 1982).",
  williamsonEN: "H. G. M. Williamson, Ezra, Nehemiah, Word Biblical Commentary 16 (Word, 1985).",
  kidner: "Derek Kidner, Ezra and Nehemiah, Tyndale Old Testament Commentaries (InterVarsity Press, 1979).",
  breneman: "Mervin Breneman, Ezra, Nehemiah, Esther, New American Commentary 10 (Broadman & Holman, 1993).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  web_alyahudu: { text: "Al-Yahudu Tablets, Wikipedia", url: "https://en.wikipedia.org/wiki/Al-Yahudu_Tablets" },
  cam_ezr_3: { text: "Cambridge Bible for Schools and Colleges on Ezra 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ezra/3.htm" },
  cam_ezr_4: { text: "Cambridge Bible for Schools and Colleges on Ezra 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ezra/4.htm" },
  jfb_ezr_5: { text: "Jamieson, Fausset and Brown Commentary on Ezra 5, Bible Hub", url: "https://biblehub.com/commentaries/jfb/ezra/5.htm" },
  cam_ezr_6: { text: "Cambridge Bible for Schools and Colleges on Ezra 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ezra/6.htm" },
  cam_ezr_8: { text: "Cambridge Bible for Schools and Colleges on Ezra 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ezra/8.htm" },
  cam_ezr_7: { text: "Cambridge Bible for Schools and Colleges on Ezra 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ezra/7.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["kidner", "fensham"] }, {
  1: {
    intro: "In the first year of Cyrus king of Persia (538 BC), the LORD stirs Cyrus's spirit to fulfill Jeremiah's word. Cyrus announces that the Jews may go home to Jerusalem and rebuild the house of the LORD. Neighbors give silver, gold and gifts, and Cyrus returns the temple vessels Nebuchadnezzar had taken. Sheshbazzar leads the first group home.",
    v: [
      ["1:1", "To fulfill the word of the LORD spoken through Jeremiah", "Jeremiah had promised a return after seventy years (Jeremiah 29:10)."],
      ["1:1", "The LORD stirred the spirit of Cyrus", "God moves the heart of a foreign emperor to serve His purpose."],
      ["1:5", "Everyone whose spirit God had stirred", "God stirred the heart of King Cyrus to let the Jews go home (1:1). The same God stirred the hearts of His people to go and rebuild His house."],
      ["1:7-11", "The articles belonging to the house of the LORD", "The sacred vessels, carried off about fifty years earlier, come home."],
    ],
    bg: [["The Cyrus Cylinder", "A clay cylinder found in Babylon in 1879, now in the British Museum, records Cyrus's policy of returning captured peoples and their gods to their homelands and restoring their temples. It does not name the Jews, but it shows the kind of decree Ezra 1 describes.", "strong", ["kitchen", "williamsonEN"]]],
    refs: [["JER.29", "Jeremiah 29:10", "After seventy years I will bring you back"], ["ISA.44", "Isaiah 44:28-45:1", "Cyrus, My shepherd"], ["2CH.36", "2 Chronicles 36:22-23", "Chronicles ends with the same decree"]],
  },
  2: {
    intro: "A long list names the families who returned with Zerubbabel and Jeshua: priests, Levites, singers, gatekeepers and temple servants. Some cannot prove their family line and are kept from the priesthood until a priest can consult the Urim and Thummim. The whole group numbers 42,360, plus servants and singers. They give freely toward rebuilding.",
    v: [
      ["2:1", "Each to his own town", "The returning exiles reclaim their family homes."],
      ["2:2", "Zerubbabel, Jeshua", "The governor from David's line and the high priest lead together."],
      ["2:62", "These men searched for their family records", "Family records mattered for the priesthood."],
      ["2:68-69", "Gave freewill offerings", "The people give according to their ability."],
    ],
    bg: [
      ["Why the long list?", "The list shows that the people who returned were the same families who went into exile. It ties the new community to the old promises. Nehemiah 7 repeats it with small differences in numbers, which scholars often explain as copying differences or counts taken at different times.", "good", ["williamsonEN", "breneman"]],
      ["Life in exile", "Most Jews in Babylon weren't kept in prison. About two hundred clay tablets, written from 572 to 477 BC, come from villages there, one of them called \"Judah-town.\" They show Jewish families farming, paying taxes and doing business. Many had settled in, so going home was a brave and costly choice.", "strong", ["web_alyahudu"]],
    ],
    refs: [["NEH.7", "Nehemiah 7", "The same list"], ["EXO.28", "Exodus 28:30", "The Urim and Thummim"]],
  },
  3: {
    intro: "In the seventh month the people gather as one in Jerusalem. Jeshua and Zerubbabel rebuild the altar and begin daily offerings, even though they fear the peoples around them. They keep the Feast of Booths. In the second year they lay the foundation of the temple. The priests blow trumpets and the people shout praise, but older men who had seen the first temple weep aloud. No one can tell the shouts of joy from the weeping.",
    v: [
      ["3:3", "They set up the altar", "Worship comes first, before walls or houses."],
      ["3:11", "For He is good; for His loving devotion to Israel endures forever", "The same song sung when Solomon's temple was dedicated."],
      ["3:12", "Wept loudly when they saw the foundation of this temple", "When the new temple's foundation was laid, many older priests and leaders who had seen Solomon's temple wept aloud, grieving what was lost."],
      ["3:13", "The people could not distinguish", "Others shouted for joy. The sounds of joy and weeping mixed so that no one could tell them apart, and the noise was heard far away."],
    ],
    bg: [
      ["Shouts and weeping", "When the foundation of the new temple was laid, the young shouted for joy, but old men who had seen Solomon's temple wept aloud, \"the people could not distinguish the shouts of joy from the sound of weeping\" (3:12-13).", "good", ["kidner", "williamsonEN"]],
      ["The altar before the walls", "They rebuilt the altar first, in the seventh month, when they still had no temple and no city wall (3:1-3, 6). They were afraid of the people around them, and they worshiped anyway. As in Solomon's day, cedar logs came by sea from Lebanon to Joppa, this time with permission from Cyrus (3:7).", "strong", ["cam_ezr_3"]],
    ],
    refs: [["HAG.2", "Haggai 2:3", "Does it not appear to you like nothing in comparison?"], ["PSA.136", "Psalm 136", "His loving devotion endures forever"], ["2CH.5", "2 Chronicles 5:13", "The same praise at Solomon's temple"]],
  },
  4: {
    intro: "The enemies of Judah offer to help build, but Zerubbabel refuses. They then discourage the people, hire counselors against them, and write accusations to the Persian kings. The chapter jumps ahead to later letters under Xerxes and Artaxerxes, when opponents stopped work on the city walls. Then it returns: the temple work stops until the second year of Darius.",
    v: [
      ["4:3", "You have no part with us", "Zerubbabel keeps the work faithful to the LORD alone."],
      ["4:4", "Discouraging the people of Judah", "Opposition often comes as discouragement."],
      ["4:8", "Written in Aramaic", "From 4:8 to 6:18 the book is written in Aramaic, the official language of the Persian empire."],
      ["4:24", "Thus the construction of the house of God in Jerusalem ceased", "Opposition from neighbors stopped work on God's house until the second year of King Darius, about sixteen years of delay."],
    ],
    bg: [
      ["A chapter arranged by theme", "Verses 6-23 describe opposition under Xerxes (486-465 BC) and Artaxerxes (464-424 BC), long after the temple was finished in 516 BC. The writer groups these stories together to show a pattern of opposition, then returns to the temple story in verse 24.", "good", ["williamsonEN", "kidner"]],
      ["The language of letters", "Ezra 4:8 changes from Hebrew to Aramaic, the language that Persia used for letters all over its empire, and stays that way until 6:18. Hebrew readers of the time could read both. Copying the letters in the language they were written in is what a careful writer with access to records would do.", "strong", ["cam_ezr_4"]],
    ],
    refs: [["NEH.4", "Nehemiah 4", "Opposition to the walls"], ["HAG.1", "Haggai 1:2-4", "Is it time for you to live in paneled houses?"]],
  },
  5: {
    intro: "The prophets Haggai and Zechariah stir the people, and Zerubbabel and Jeshua start building again. Tattenai, the Persian governor, asks who gave them permission. The elders answer that they serve the God of heaven and that Cyrus authorized the work. \"The eye of their God was on the elders,\" so the work continues while Tattenai writes to King Darius.",
    v: [
      ["5:1", "The prophets Haggai and Zechariah", "The prophets Haggai and Zechariah spoke God's word to the people, and the leaders began to build again. God's word restarted the stalled work."],
      ["5:5", "The eye of their God was on the elders", "When Persian officials questioned the builders, the work was not stopped, because the eye of their God was watching over the elders."],
      ["5:11", "We are servants of the God of heaven and earth", "The elders answered simply: we are servants of the God of heaven and earth, rebuilding the house that was built long ago."],
    ],
    bg: [
      ["Tattenai, governor Beyond the River", "When the prophets Haggai and Zechariah urged the people to rebuild, Tattenai, governor of the province \"Beyond the River,\" wrote to King Darius to check their permission (5:3-17). A Babylonian tablet from 502 BC names Tattenai as governor of that province.", "strong", ["williamsonEN", "kitchen"]],
      ["The Persian Empire", "Persia was the largest empire the world had seen, reaching from India to Egypt. Darius divided it into provinces with governors, taxes and inspectors. Judah was a tiny part of the one called \"Beyond the River,\" which means west of the Euphrates. A new building in a city with a history of revolt was sure to be checked.", "strong", ["jfb_ezr_5"]],
    ],
    refs: [["HAG.1", "Haggai 1", "Consider your ways"], ["ZEC.4", "Zechariah 4:6", "Not by might nor by power, but by My Spirit"]],
  },
  6: {
    intro: "Darius has the archives searched, and Cyrus's decree is found at Ecbatana. Darius orders Tattenai not to interfere and to pay the costs from royal taxes. The temple is finished in the sixth year of Darius (516 BC) and dedicated with joy. The returned exiles celebrate the Passover, \"the LORD had made them joyful.\"",
    v: [
      ["6:2", "In the fortress of Ecbatana", "The decree was found in the Persian summer capital."],
      ["6:14", "According to the command of the God of Israel and the decrees of Cyrus", "God's will works through earthly rulers."],
      ["6:15", "In the sixth year of the reign of King Darius", "March 515 BC, about seventy years after the first temple was destroyed."],
      ["6:22", "The LORD had made them joyful", "After the temple was finished, they kept the Feast of Unleavened Bread with joy, because the LORD had filled them with joy and turned the king's heart to help them."],
    ],
    bg: [
      ["Persian archives", "Persian officials kept careful records. Clay tablets found at Persepolis show detailed royal administration, which fits a search of the archives for an earlier decree.", "strong", ["kitchen", "fensham"]],
      ["The second temple", "The temple was finished in 516 BC, about seventy years after the first was destroyed. It was plainer than Solomon's, and there was no ark in it. The decree was found at Ecbatana, a cool city in the mountains of today's Iran where Persian kings spent the summer (6:2). This temple stood, much enlarged later, until AD 70.", "strong", ["cam_ezr_6"]],
    ],
    refs: [["PRO.21", "Proverbs 21:1", "The king's heart is a waterway in the hand of the LORD"], ["EXO.12", "Exodus 12", "The Passover"]],
  },
  7: {
    intro: "About sixty years later, in the seventh year of Artaxerxes (458 BC), Ezra comes from Babylon. He is a priest descended from Aaron and a scribe skilled in the law of Moses. \"Ezra had set his heart to study the Law of the LORD, to practice it, and to teach its statutes and ordinances in Israel.\" Artaxerxes sends him with gifts and authority to teach the law and appoint judges. Ezra praises God for His kindness.",
    v: [
      ["7:6", "The hand of the LORD his God was upon him", "A phrase repeated through Ezra and Nehemiah."],
      ["7:10", "Set his heart to study the Law of the LORD, to practice it, and to teach", "The pattern of a faithful teacher: learn it, live it, then teach it."],
      ["7:27", "Who put this into the heart of the king", "Ezra praises the LORD, who put it into the king's heart to honor His house in Jerusalem. He gives God the credit."],
    ],
    bg: [
      ["A four-month walk", "Ezra's group left Babylon on the first day of the first month and reached Jerusalem on the first day of the fifth month (7:9). They could not go straight across the desert. They followed the rivers north and then came down through Syria, about 900 miles, with children, animals and treasure.", "strong", ["com_ezra_7_9"]],
      ["The king's letter", "The letter from Artaxerxes is written in Aramaic, the language the Persian empire used for its business, while the story around it is in Hebrew (7:12-26). A letter from 419 BC, found in Egypt, tells Jewish people there how to keep Passover, and it mentions King Darius II. So Persian kings did take an interest in how the people they ruled worshiped.", "strong", ["com_ezra_7_12", "web_passlet"]],
    ],
    w: [["סֹפֵר", "sopher", "H5608", "scribe", "Once a royal secretary, the word came to mean an expert in God's law who copied, studied and explained it. Ezra is the model scribe.", ["halot", "williamsonEN"]]],
    why: "Ezra 7 dates Ezra's arrival to \"the seventh year of King Artaxerxes,\" but there were two kings named Artaxerxes, so scholars discuss which one is meant and how Ezra's work relates to Nehemiah's.",
    views: [
      ["Ezra came first (458 BC)", "The most common view reads this as Artaxerxes I, so Ezra came in 458 BC and Nehemiah in 445 BC, which matches the order of the books and Nehemiah 8, where both appear together.", ["kidner", "williamsonEN", "fensham"]],
      ["Ezra came later", "Some suggest Artaxerxes II, placing Ezra in 398 BC after Nehemiah, pointing to details such as the high priest named in Ezra 10:6.", ["breneman"]],
    ],
    differ: "One view says Ezra came in 458 BC, before Nehemiah. The other says he came in 398 BC, after Nehemiah.",
    common: "All agree that Ezra was a real priest and scribe who brought the law of Moses to the center of Jewish life after the exile.",
    refs: [["NEH.8", "Nehemiah 8", "Ezra reads the law"], ["PSA.119", "Psalm 119:97", "How I love Your law!"], ["2TI.2", "2 Timothy 2:15", "Accurately handling the word of truth"]],
  },
  8: {
    intro: "Ezra lists the families who went with him. Finding no Levites, he sends for some to serve in the temple. Before the long journey he proclaims a fast at the Ahava canal to ask God for a safe trip, because he was ashamed to ask the king for soldiers after saying God protects those who seek Him. God answers, and they arrive safely with the treasure, which is weighed and recorded.",
    v: [
      ["8:21", "A safe journey for us and our children, with all our possessions", "Before the long journey, Ezra called a fast to humble themselves before God and ask Him for a safe trip for their families and possessions."],
      ["8:22", "I was ashamed to ask the king for an escort", "Ezra was ashamed to ask the king for soldiers, because he had told him that God's hand is on all who seek Him. His words and actions matched."],
      ["8:23", "He granted our request", "So they fasted and prayed about this, and God listened to them. They arrived safely (8:31)."],
      ["8:31", "The hand of our God was upon us", "He protected them from enemies and ambushes on the way."],
    ],
    bg: [
      ["Ashamed to ask for soldiers", "Ezra was carrying a fortune in silver and gold on a four-month journey, yet he was ashamed to ask the king for soldiers, having told him, \"The hand of our God is gracious to all who seek Him\" (8:22). So they fasted and prayed, and God protected them.", "good", ["kidner", "fensham"]],
      ["Four months on the road", "The trip from Babylon to Jerusalem was about nine hundred miles, because the road followed the rivers north to go around the desert. Families walked with children, animals and a fortune in silver and gold. The treasure was weighed out at the start and weighed again on arrival (8:33-34).", "strong", ["cam_ezr_8", "cam_ezr_7"]],
    ],
    refs: [["PSA.121", "Psalm 121:7-8", "The LORD will guard your going out and coming in"], ["2CH.20", "2 Chronicles 20:3", "Jehoshaphat proclaims a fast"]],
  },
  9: {
    intro: "Leaders report that many people, including priests and Levites, have married women from the surrounding peoples who worship other gods. Ezra tears his clothes, pulls his hair and sits stunned until evening. Then he falls on his knees and prays a prayer of confession, speaking of the people's sins as \"our\" sins and praising God's mercy in leaving a remnant.",
    v: [
      ["9:3", "I tore my tunic and cloak", "When Ezra heard that the people had married into the surrounding peoples and their idolatry, he tore his clothes, pulled hair from his head and sat down appalled."],
      ["9:6", "Our iniquities are higher than our heads", "Ezra includes himself in the confession."],
      ["9:8", "To give us a stake in His holy place", "Ezra says God has given them a brief moment of grace, a peg, or firm foothold, in His holy place and a little relief in their slavery."],
      ["9:15", "You are righteous", "Ezra ends his prayer without excuses: LORD, You are righteous. Here we are before You in our guilt."],
    ],
    bg: [["The real issue", "The concern was not race or nationality. Rahab and Ruth were welcomed into Israel. The problem was marriage to people who kept serving other gods, which had pulled Solomon and many others into idolatry (Deuteronomy 7:3-4).", "good", ["kidner", "breneman"]]],
    refs: [["DEU.7", "Deuteronomy 7:3-4", "They will turn your sons away from following Me"], ["DAN.9", "Daniel 9:4-19", "Another great prayer of confession"], ["NEH.9", "Nehemiah 9", "The people confess"]],
  },
  10: {
    intro: "While Ezra prays and weeps, a large crowd gathers and weeps too. Shecaniah urges them to make a covenant to send away the foreign wives and children. The people gather in the cold rain and agree. A committee examines each case over three months. The book ends with a list of the men who had married foreign wives.",
    v: [
      ["10:2", "Yet in spite of this, there is hope for Israel", "Shecaniah admits the people have been unfaithful, then says: yet there is still hope for Israel in spite of this. Confession opens the way to hope."],
      ["10:4", "Be strong and take action!", "He urges Ezra: get up, this is your responsibility, and we will support you. Be courageous and act. Repentance takes action."],
      ["10:9", "Trembling regarding this matter and because of the heavy rain", "The people gathered in the square in winter, trembling because of the matter and because of the heavy rain."],
    ],
    why: "The ending of Ezra is hard for modern readers, because families were separated. Scholars and teachers weigh how to understand it.",
    views: [
      ["A necessary step in a crisis", "Many see it as a painful but necessary step to protect the small community's faith, since mixed marriages had already led Israel into idolatry, and note that each case was examined.", ["kidner", "fensham"]],
      ["Described, not prescribed", "Others stress that the narrative records what was done in a unique moment and is not a rule for later believers; the New Testament tells a believer to stay with an unbelieving spouse (1 Corinthians 7:12-14).", ["breneman", "williamsonEN"]],
    ],
    differ: "One view says ending these marriages was right at that time, because Israel's faith was in danger. The other says the Bible tells us what they did without telling us it was right.",
    common: "All agree the deeper lesson is wholehearted loyalty to God and taking sin seriously, while the New Testament guides believers today on marriage.",
    bg: [["Trembling in the rain", "The people gathered in the temple square in the ninth month, our December, the heart of the rainy season, \"trembling regarding this matter and because of the heavy rain\" (10:9). They confessed their unfaithfulness in marrying those who worshiped other gods.", "good", ["kidner", "williamsonEN"]]],
    refs: [["NEH.13", "Nehemiah 13:23-27", "The problem returns"], ["1CO.7", "1 Corinthians 7:12-14", "Do not send an unbelieving spouse away"], ["2CO.6", "2 Corinthians 6:14", "Do not be unequally yoked with unbelievers"]],
  },
});

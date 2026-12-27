// Haggai chapter notes.
import { makeBook } from "./make.js";

const sources = {
  verhoef: "Pieter A. Verhoef, The Books of Haggai and Malachi, New International Commentary on the Old Testament (Eerdmans, 1987).",
  baldwin: "Joyce G. Baldwin, Haggai, Zechariah, Malachi, Tyndale Old Testament Commentaries (InterVarsity Press, 1972).",
  smithR: "Ralph L. Smith, Micah-Malachi, Word Biblical Commentary 32 (Word, 1984).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_hag_1: { text: "Cambridge Bible for Schools and Colleges on Haggai 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/haggai/1.htm" },
  pul_hag_1: { text: "Pulpit Commentary on Haggai 1, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/haggai/1.htm" },
  cam_hag_2: { text: "Cambridge Bible for Schools and Colleges on Haggai 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/haggai/2.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["verhoef", "baldwin"] }, {
  1: {
    intro: "In 520 BC, the second year of Darius king of Persia, the exiles have been home for about eighteen years, but God's temple still lies in ruins. The people say, \"The time has not yet come.\" Haggai asks, \"Is it a time for you yourselves to live in your paneled houses, while this house lies in ruins?\" They sow much but harvest little, and earn wages to put into a purse with holes. \"Consider carefully your ways.\" Governor Zerubbabel, the high priest Joshua and the people obey, and within weeks the work begins.",
    v: [
      ["1:2", "The time has not yet come", "The exiles had returned from Babylon, but sixteen years later God's temple still lay in ruins. The people kept saying it was not yet time."],
      ["1:4", "Is it a time for you yourselves to live in your paneled houses", "God asks: is it time for you to live in finished, paneled houses while My house lies in ruins?"],
      ["1:6", "You earn wages to put into a bag pierced through", "They planted much and harvested little; they ate and were never full. Their wages went into a purse full of holes."],
      ["1:7", "Consider carefully your ways", "God says it twice in this chapter (1:5, 7): consider your ways. Stop and think about what is happening."],
      ["1:13", "I am with you, declares the LORD", "When the people began to obey, God sent a short, powerful message through Haggai: I am with you."],
      ["1:14", "The LORD stirred the spirit of Zerubbabel son of Shealtiel", "The LORD stirred up the spirit of Zerubbabel the governor, Joshua the high priest and all the people, and they began to work on His house."],
    ],
    bg: [
      ["Dated to the day", "Haggai dates each message to the day, using the Persian king's reign. Scholars can match these dates to the modern calendar: the first message fell on August 29, 520 BC, and the work began on September 21.", "strong", ["verhoef", "kitchen"]],
      ["A long delay", "The first group came home about 538 BC and laid the temple's foundation. Then neighbors made trouble, and the work stopped for some sixteen years. People built their own houses, some with paneled walls (1:4). Drought and poor harvests followed. When Haggai spoke, they went back to work in just over three weeks.", "strong", ["cam_hag_1", "pul_hag_1"]],
    ],
    refs: [["EZR.4", "Ezra 4:24", "The work stopped"], ["EZR.5", "Ezra 5:1-2", "Haggai and Zechariah encourage the builders"], ["MAT.6", "Matthew 6:33", "Seek first the kingdom"]],
  },
  2: {
    intro: "A month later the older people, who remember Solomon's temple, are discouraged: this house seems like nothing. God says, \"Be strong... work! For I am with you.\" \"I will shake all the nations, and they will come with all their treasures, and I will fill this house with glory.\" \"The latter glory of this house will be greater than the former.\" A lesson about clean and unclean shows that holiness does not rub off, but sin does. From the day the foundation is laid, God will bless. Zerubbabel will be like a signet ring.",
    v: [
      ["2:3", "Does it not appear to you like nothing in comparison?", "Older people remembered Solomon's glorious temple. To them the new one looked like nothing in comparison."],
      ["2:4", "Be strong... work! For I am with you", "God's answer to discouragement: be strong, all you people, and work, for I am with you."],
      ["2:7", "I will fill this house with glory", "God will shake the nations, their treasures will come, and He will fill this house with glory. The latter glory will be greater than the former (2:9)."],
      ["2:9", "The latter glory of this house will be greater than the former", "Jesus would one day teach in this temple."],
      ["2:19", "From this day on I will bless you", "Before, their work brought little. From the day they laid the temple foundation, God promises: from this day on I will bless you."],
      ["2:23", "I will make you like My signet ring, for I have chosen you", "God tells Zerubbabel, of David's line, I will make you like My signet ring. It reverses the word to his grandfather Jehoiachin (Jeremiah 22:24), and his name is in Jesus' family line (Matthew 1:12)."],
    ],
    why: "Haggai 2:7 is translated in two ways.",
    views: [
      ["\"The desire of all nations\"", "The King James Version reads \"the desire of all nations shall come.\" Many read that as a person, and see a promise of the Messiah.", ["baldwin"]],
      ["\"The treasures of all the nations\"", "Many newer translations read \"the treasures of all nations,\" since the verb is plural and verse 8 speaks of silver and gold.", ["verhoef", "smithR"]],
    ],
    differ: "One view says the verse points to a person, the Messiah. The other says it means the treasures nations will bring to the temple.",
    common: "Both readings agree God would fill the rebuilt temple with a glory greater than Solomon's.",
    bg: [
      ["The glory of the latter house", "Older people who remembered Solomon's temple saw the new one as \"nothing\" (2:3). God promised, \"The latter glory of this house will be greater than the former\" (2:9). Jesus Himself later taught in this rebuilt temple, expanded by Herod.", "good", ["verhoef", "baldwin"]],
      ["A shaky time in the empire", "Darius had just become king, and revolts had broken out all over the Persian Empire. So \"I am about to shake the heavens and the earth\" (2:21) matched the news of the day. Zerubbabel was the grandson of King Jehoiachin, whom God had once compared to a ring pulled off (Jeremiah 22:24). Now he is called God's signet ring (2:23).", "strong", ["cam_hag_2"]],
    ],
    w: [["כָּבוֹד", "kavod", "H3519", "glory, weight", "From a word meaning heavy: God's glory is the weight of His presence. \"I will fill this house with glory\" (2:7).", ["halot", "smithR"]]],
    refs: [["EZR.3", "Ezra 3:12", "The old men wept"], ["HEB.12", "Hebrews 12:26-28", "Once more I will shake"], ["JER.22", "Jeremiah 22:24", "The signet ring"], ["MAT.1", "Matthew 1:12", "Zerubbabel in Jesus' family line"]],
  },
});

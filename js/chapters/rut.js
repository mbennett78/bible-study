// Ruth chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_shavuot: { text: "Why We Read the Book of Ruth on Shavuot, My Jewish Learning", url: "https://www.myjewishlearning.com/article/why-do-we-read-the-book-of-ruth-on-shavuot/" },
  dict_gleaning: { text: "Bible dictionaries on \"Gleaning\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/g/gleaning.htm" },
  dict_ephah: { text: "Bible dictionaries on \"Ephah\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/e/ephah.htm" },
  com_ruth_2_17: { text: "Commentaries on Ruth 2:17, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/ruth/2-17.htm" },
  block: "Daniel I. Block, Judges, Ruth, New American Commentary 6 (Broadman & Holman, 1999).",
  hubbard: "Robert L. Hubbard Jr., The Book of Ruth, New International Commentary on the Old Testament (Eerdmans, 1988).",
  younger: "K. Lawson Younger Jr., Judges and Ruth, NIV Application Commentary (Zondervan, 2002).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_rut_3: { text: "Cambridge Bible for Schools and Colleges on Ruth 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ruth/3.htm" },
  cam_rut_4: { text: "Cambridge Bible for Schools and Colleges on Ruth 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ruth/4.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["hubbard", "block"] }, {
  1: {
    intro: "In the days of the judges, a famine drives Elimelech, Naomi and their two sons from Bethlehem to Moab. The men die, leaving Naomi with two Moabite daughters-in-law. Naomi decides to go home. Orpah kisses her goodbye, but Ruth clings to her: \"Wherever you go, I will go... your people will be my people, and your God will be my God.\"",
    v: [
      ["1:1", "In the days when the judges ruled", "A story of quiet faithfulness set in a dark time."],
      ["1:16-17", "Your God will be my God", "Ruth's vow is a confession of faith in the LORD."],
      ["1:20", "Call me Mara", "Naomi (\"pleasant\") calls herself Mara (\"bitter\")."],
      ["1:22", "At the beginning of the barley harvest", "Naomi comes home empty and bitter, but it is the beginning of barley harvest. The timing hints that God's provision is near."],
    ],
    refs: [["MAT.1", "Matthew 1:5", "Boaz the father of Obed by Ruth"], ["JDG.21", "Judges 21:25", "The days of the judges"]],
    views: [["Ruth's promise (1:16-17)", "Many Jewish communities read the book of Ruth each year at Shavuot, a feast that comes at harvest time and celebrates God giving the law. In Jewish tradition, Ruth is honored as a woman who chose the God of Israel and His people as her own.", ["web_shavuot"], true]],
  },
  2: {
    intro: "Ruth gleans barley behind the reapers and \"happens\" to come to the field of Boaz, a relative of Elimelech. Boaz is kind to her, protects her and gives her extra grain, because he has heard of her loyalty to Naomi. Naomi tells Ruth that Boaz is one of their close relatives, a kinsman-redeemer.",
    v: [
      ["2:3", "She happened to come", "The writer smiles: what looks like chance is God's guiding hand."],
      ["2:12", "Under whose wings you have taken refuge", "Boaz blesses Ruth: may the LORD, under whose wings you have come for refuge, reward you. Later Boaz himself becomes the answer to that prayer (3:9)."],
      ["2:20", "He is one of our kinsman-redeemers", "A redeemer was a close relative with the right to buy back family land and care for a widow. Naomi's hope comes back to life."],
    ],
    bg: [
      ["Leaving some for the hungry", "God told farmers not to pick their fields completely clean. What was left at the edges and what fell on the ground was for the poor, the stranger, the orphan and the widow (Leviticus 19:9-10; Deuteronomy 24:19). Ruth was poor, a stranger and a widow. She was doing just what God's law allowed.", "strong", ["dict_gleaning"]],
      ["How much Ruth carried home", "At the end of the day Ruth had about an ephah of barley (2:17). That is nearly six gallons of grain, a lot for one day of gathering leftovers. Boaz had told his workers to drop extra stalks for her on purpose (2:16).", "good", ["dict_ephah", "com_ruth_2_17"]],
    ],
    w: [["גֹּאֵל", "go'el", "H1350", "kinsman-redeemer", "A close relative responsible to buy back family land, free a relative from slavery or carry on a dead man's name (Leviticus 25:25). The Bible calls God Israel's Redeemer (Isaiah 41:14).", ["halot", "hubbard"]]],
    refs: [["LEV.19", "Leviticus 19:9-10", "Leave the gleanings"], ["PSA.91", "Psalm 91:4", "Under His wings you will find refuge"]],
  },
  3: {
    intro: "Naomi sends Ruth to the threshing floor at night. Ruth lies at Boaz's feet and asks him to spread his garment over her, a request for marriage. Boaz praises her and agrees, but explains there is a closer relative who must first be asked. He sends her home with six measures of barley.",
    v: [
      ["3:9", "Spread the corner of your garment over me", "\"The corner of your garment\" is the same word as \"wings\" in 2:12. Ruth asks Boaz to be the answer to his own prayer. Ezekiel 16:8 uses the same picture of God and Israel."],
      ["3:10", "You have shown more kindness now than before", "Ruth's loyalty to Naomi's family is hesed."],
      ["3:11", "A woman of noble character", "Boaz says the whole town knows Ruth is a woman of noble character, the same phrase used in Proverbs 31:10."],
    ],
    bg: [
      ["\"Spread the corner of your garment over me\"", "Grain was threshed and winnowed on an open threshing floor, and the owner slept there at night to guard it. Ruth asked Boaz to \"spread the corner of your garment over me\" (3:9), a way of asking him to marry her and protect her (compare Ezekiel 16:8).", "good", ["block", "hubbard"]],
      ["At the threshing floor", "Threshing floors were flat, open places where the wind could blow away the chaff. The evening breeze was best, so men worked into the night and slept beside the grain to guard it. Naomi's plan was bold, but Ruth and Boaz both acted with honor. Boaz calls her \"a woman of noble character\" (3:11).", "strong", ["cam_rut_3"]],
    ],
    w: [["גֹּאֵל", "go'el", "H1350", "kinsman-redeemer", "A close relative with the duty to buy back family land, rescue a relative from slavery, or carry on a dead man's name. Boaz chose to be Ruth's redeemer, a picture of Christ redeeming His people.", ["halot", "younger"]]],
    refs: [["EZK.16", "Ezekiel 16:8", "I spread My skirt over you"], ["PRO.31", "Proverbs 31:10", "A wife of noble character"]],
  },
  4: {
    intro: "At the town gate, the closer relative declines to redeem, and Boaz buys Naomi's land and marries Ruth before witnesses. Ruth bears a son, Obed. The women bless Naomi, who holds the child. Obed is the grandfather of King David.",
    v: [
      ["4:7", "A man would remove his sandal", "In Israel, a man would take off his sandal and give it to the other person to confirm a deal, as a public sign before witnesses."],
      ["4:14", "Blessed be the LORD", "The women praise God for giving Naomi a redeemer."],
      ["4:17", "The father of Jesse, the father of David", "A Moabite woman becomes the great-grandmother of Israel's greatest king, and an ancestor of Jesus."],
    ],
    why: "When was Ruth written? The story is set in the judges' period, but it ends with David's family line.",
    views: [
      ["In David's time or soon after", "Many date it to the time of David or Solomon, perhaps to show God's hand in David's family, including a faithful Moabite ancestor.", ["hubbard", "block"]],
      ["After the exile", "Others suggest a later date, when Israel was debating marriages with foreigners (Ezra 9-10), as a gentle reminder of Ruth.", ["younger"]],
    ],
    differ: "One view says it was written near David's time, to honor his family. The other says it was hundreds of years later, when marrying foreigners was being argued about.",
    common: "All agree that Ruth shows God's quiet care through ordinary faithfulness, and that His family has always had room for those from other nations who trust Him.",
    bg: [
      ["A deal at the city gate", "Legal matters were settled at the town gate before the elders (4:1-2). To confirm the deal, the nearer relative took off his sandal and gave it to Boaz (4:7-8). The book ends with a family line leading to David (4:17-22), and Matthew 1:5 names Ruth in Jesus' line.", "good", ["block", "hubbard"]],
      ["What a family redeemer did", "If a man died without sons or had to sell his land, a near relative could buy the land back and marry the widow, so that the family name would go on. It cost money, and the land would go to the child. That's why the first man said no (4:6). Boaz was willing to pay for someone else's future.", "strong", ["cam_rut_4"]],
    ],
    w: [["נַעַל", "na'al", "H5274", "sandal", "Walking on land showed ownership, so handing over a sandal could seal a transfer of rights. The custom had faded by the time Ruth was written, so the writer explains it.", ["halot", "younger"]]],
    refs: [["MAT.1", "Matthew 1:5-6", "Ruth in Jesus' family line"], ["DEU.25", "Deuteronomy 25:5-10", "The brother-in-law's duty"]],
  },
});

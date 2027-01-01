// 2 Thessalonians chapter notes.
import { makeBook } from "./make.js";

const sources = {
  weima: "Jeffrey A. D. Weima, 1-2 Thessalonians, Baker Exegetical Commentary on the New Testament (Baker Academic, 2014).",
  green: "Gene L. Green, The Letters to the Thessalonians, Pillar New Testament Commentary (Eerdmans, 2002).",
  fee12: "Gordon D. Fee, The First and Second Letters to the Thessalonians, New International Commentary on the New Testament (Eerdmans, 2009).",
  stottT: "John Stott, The Message of 1 and 2 Thessalonians, The Bible Speaks Today (InterVarsity Press, 1991).",
  bdag: "Bauer, Danker, Arndt and Gingrich, A Greek-English Lexicon of the New Testament, 3rd ed. (University of Chicago Press, 2000).",
  cam_2th_1: { text: "Cambridge Bible for Schools and Colleges on 2 Thessalonians 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_thessalonians/1.htm" },
  cam_act_17: { text: "Cambridge Bible for Schools and Colleges on Acts 17, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/acts/17.htm" },
  cam_2th_2: { text: "Cambridge Bible for Schools and Colleges on 2 Thessalonians 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_thessalonians/2.htm" },
  ell_2th_3: { text: "Ellicott's Commentary on 2 Thessalonians 3, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/2_thessalonians/3.htm" },
};

export default makeBook({ lang: "Greek", sources, use: ["weima", "green"] }, {
  1: {
    intro: "Paul thanks God that the Thessalonians' faith is growing and their love for each other is increasing, even under persecution. God is just: He will give relief to those who suffer and bring justice when the Lord Jesus is revealed from heaven with His mighty angels. On that day He will be glorified in His saints. Paul prays that God would count them worthy of their calling and fulfill every desire for goodness, \"so that the name of our Lord Jesus will be glorified in you, and you in Him.\"",
    v: [
      ["1:3", "Your faith is growing more and more, and your love for one another is increasing", "Paul thanks God because their faith and love are growing, \"more and more.\""],
      ["1:4", "Your perseverance and faith in the face of all the persecution", "Paul brags to other churches about this church's faithful endurance under persecution."],
      ["1:6", "It is only right for God to repay with affliction those who afflict you", "God sees how His people are treated. He will set things right, so believers do not have to take revenge."],
      ["1:7", "When the Lord Jesus is revealed from heaven", "Relief for the suffering will come when Jesus is revealed from heaven with His mighty angels."],
      ["1:11", "That our God will count you worthy of His calling", "Paul prays that God will make them worthy of His call and complete every good desire and work of faith."],
      ["1:12", "So that the name of our Lord Jesus will be glorified in you", "The goal of everything: that Jesus' name is honored in them, and they in Him."],
    ],
    bg: [
      ["A follow-up letter", "Paul wrote this second letter a few months after the first, around AD 50-51. Persecution had grown worse, and someone had confused the believers by claiming the day of the Lord had already come.", "strong", ["weima", "fee12"]],
      ["Hard times for a new church", "The trouble in Thessalonica began when Paul was there and didn't stop when he left (Acts 17:5-9). Being accused of following \"another king, named Jesus!\" was serious in a Roman city. Paul doesn't tell them to fight back. He praises their faith and leaves justice in God's hands (1:4-7).", "good", ["cam_2th_1", "cam_act_17"]],
    ],
    refs: [["1TH.1", "1 Thessalonians 1:3-6", "Their faith in trouble"], ["ROM.12", "Romans 12:19", "Vengeance is Mine"], ["MAT.25", "Matthew 25:31", "The Son of Man comes in glory"]],
  },
  2: {
    intro: "Some claimed, even with a fake letter from Paul, that the day of the Lord had already come. Paul says not to be shaken: that day will not come until the apostasy comes and the man of lawlessness is revealed, who sets himself up as God. Something is restraining him now, but the Lord Jesus will destroy him by the breath of His mouth and the brightness of His coming. Paul thanks God that He chose them for salvation \"by the sanctification of the Spirit and by faith in the truth.\" \"Brothers, stand firm and cling to the traditions we taught you.\"",
    v: [
      ["2:2", "Not to be easily disconcerted or alarmed", "Someone was saying the day of the Lord had already come. Paul tells them not to be shaken or alarmed."],
      ["2:3", "Let no one deceive you in any way", "Paul says certain things must happen first, including a great rebellion and \"the man of lawlessness.\" Christians differ on the details, but the warning is clear: do not be deceived."],
      ["2:8", "Whom the Lord Jesus will slay with the breath of His mouth", "However powerful evil seems, Jesus will defeat it with a breath when He appears."],
      ["2:13", "God chose you from the beginning", "Paul gives thanks that God chose them for salvation, through the Spirit's work and their belief in the truth."],
      ["2:15", "Stand firm and cling to the traditions we taught you", "\"Traditions\" here means the apostles' teaching, given by word of mouth and by letter. Believers hold on to it."],
      ["2:16", "Given us eternal comfort and good hope", "God loved us and gave eternal comfort and good hope as a gift of grace, not something earned."],
    ],
    why: "Who or what is holding back the man of lawlessness (2:6-7)?",
    views: [
      ["The Holy Spirit", "The Spirit, working through the church, holds evil back. Many who hold this view expect the church to be taken up before the man of lawlessness appears.", ["weima", "green", "fee12"]],
      ["Government and law", "Rulers keep order and punish wrong (Romans 13:1-4). In Paul's day that was the Roman Empire.", ["weima", "green", "fee12"]],
      ["An angel, or the preaching of the good news", "Some point to Michael, who guards God's people in Daniel 12:1. Others say the end waits until the good news has reached every nation (Matthew 24:14).", ["weima", "green", "fee12"]]],
    common: "Paul's readers knew what he meant, but we don't know for sure. All agree that Christ will defeat evil.",
    differ: "The question is what is holding evil back. The answers are the Holy Spirit, government and law, or an angel or the preaching of the good news.",
    bg: [
      ["A letter \"from us\"", "Some in Thessalonica had been upset by a message, perhaps a letter claiming to be from Paul, saying the day of the Lord had already come (2:2). That is why Paul closes by pointing to his own handwriting (3:17).", "good", ["weima", "fee12"]],
      ["Rulers who claimed to be gods", "People who heard this letter knew of rulers who had acted like gods. In 167 BC Antiochus, king of Syria, set up a pagan altar in the temple. In AD 40, only about ten years before this letter, the emperor Caligula ordered his own statue put there, and died before it was done. Who the \"man of lawlessness\" is remains debated.", "good", ["cam_2th_2"]],
    ],
    w: [["ἀποστασία", "apostasia", "G646", "rebellion, falling away", "A turning away from loyalty, the word behind \"apostasy.\" Paul says this will come before the day of the Lord (2:3). Readers differ on the details of these events.", ["bdag", "green"]]],
    refs: [["DAN.7", "Daniel 7:25", "He will speak out against the Most High"], ["DAN.11", "Daniel 11:36", "He will exalt himself"], ["MAT.24", "Matthew 24:4-24", "See to it that no one deceives you"], ["1JN.2", "1 John 2:18", "Many antichrists"]],
  },
  3: {
    intro: "Paul asks them to pray that the word of the Lord will spread rapidly and that he will be rescued from evil people. \"The Lord is faithful, and He will strengthen you and guard you from the evil one.\" Some believers have quit working and become busybodies, perhaps thinking the Lord's return made work pointless. Paul reminds them that he worked night and day to set an example: \"if anyone is unwilling to work, he shall not eat.\" \"Do not grow weary in well-doing.\" He signs it with his own hand: \"The grace of our Lord Jesus Christ be with all of you.\"",
    v: [
      ["3:1", "Pray for us, that the word of the Lord may spread", "Paul asks for prayer, not for his own comfort, but that the Lord's message would spread quickly and be honored."],
      ["3:3", "The Lord is faithful, and He will strengthen you and guard you from the evil one", "People may not be faithful, but the Lord is. He will strengthen His people and guard them from the evil one."],
      ["3:5", "May the Lord direct your hearts into God's love and Christ's perseverance", "Paul prays that the Lord will lead their hearts into God's love and into the patient endurance Christ showed."],
      ["3:10", "If anyone is unwilling to work, he shall not eat", "Work matters. \"If anyone is unwilling to work\" is about people who can work but refuse, not those who cannot work or cannot find work. The same letters call believers to help the weak (1 Thessalonians 5:14)."],
      ["3:13", "Do not grow weary in well-doing", "Some in the church were idle and leaning on others (3:11). Paul tells everyone else not to grow tired of doing what is right."],
      ["3:16", "May the Lord of peace Himself give you peace at all times and in every way", "Paul closes with a blessing: may the Lord of peace give you peace at all times and in every way."],
    ],
    bg: [
      ["Believers who stopped working", "Some believers had stopped working and were living off others. Paul reminds them that he worked for his own food, and gives a simple rule: \"if anyone is unwilling to work, he shall not eat\" (3:10).", "good", ["green", "stottT"]],
      ["A tentmaker's example", "Paul earned his own living with a trade, making tents or working leather, so that no one had to support him (3:8). Greeks who could afford it often left hard work to others. Paul honored it. The word he uses for \"undisciplined\" (3:6) was used of soldiers who broke ranks.", "good", ["ell_2th_3"]],
    ],
    w: [["ἀτάκτως", "ataktōs", "G814", "in an undisciplined way", "Used of a soldier out of step with the ranks. In everyday papers of the time it could describe a worker skipping work, which fits the idle believers here (3:6, 11).", ["bdag", "weima"]]],
    refs: [["1TH.4", "1 Thessalonians 4:11-12", "Work with your hands"], ["GAL.6", "Galatians 6:9", "Let us not grow weary in well-doing"], ["PRO.6", "Proverbs 6:6-11", "Learn from the ant"]],
  },
});

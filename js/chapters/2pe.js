// 2 Peter chapter notes.
import { makeBook } from "./make.js";

const sources = {
  dict_peter: { text: "Bible dictionaries on \"Peter\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/p/peter.htm" },
  com_2_peter_1_14: { text: "Commentaries on 2 Peter 1:14, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/2_peter/1-14.htm" },
  schreinerP: "Thomas R. Schreiner, 1, 2 Peter, Jude, New American Commentary 37 (Broadman and Holman, 2003).",
  green2P: "Gene L. Green, Jude and 2 Peter, Baker Exegetical Commentary on the New Testament (Baker Academic, 2008).",
  bauckham: "Richard J. Bauckham, Jude, 2 Peter, Word Biblical Commentary 50 (Word, 1983).",
  mooP: "Douglas J. Moo, 2 Peter and Jude, NIV Application Commentary (Zondervan, 1996).",
  bdag: "Bauer, Danker, Arndt and Gingrich, A Greek-English Lexicon of the New Testament, 3rd ed. (University of Chicago Press, 2000).",
  cam_2pe_1: { text: "Cambridge Bible for Schools and Colleges on 2 Peter 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_peter/1.htm" },
  cam_2pe_2: { text: "Cambridge Bible for Schools and Colleges on 2 Peter 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_peter/2.htm" },
  cam_2pe_3: { text: "Cambridge Bible for Schools and Colleges on 2 Peter 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_peter/3.htm" },
};

export default makeBook({ lang: "Greek", sources, use: ["schreinerP", "green2P"] }, {
  1: {
    intro: "Simon Peter writes that God's divine power \"has granted to us everything pertaining to life and godliness.\" So add to your faith moral excellence, knowledge, self-control, perseverance, godliness, brotherly kindness and love; if these are yours and growing, you will be useful and fruitful. Peter knows his death is near, as the Lord showed him, so he wants to remind them. He was not following clever stories: \"we were eyewitnesses of His majesty\" on the holy mountain, when the voice said, \"This is My beloved Son.\" And prophecy did not come from human will, \"but men moved by the Holy Spirit spoke from God.\"",
    v: [
      ["1:3", "His divine power has granted to us everything pertaining to life and godliness", "Through knowing Jesus, God has already given believers all they need for living a godly life."],
      ["1:4", "That by them you may become partakers of the divine nature", "Through God's promises believers share in His life and character, and escape the world's corruption. It does not mean becoming God."],
      ["1:5", "Applying all diligence, in your faith supply moral excellence", "Faith is the start, and to it we add goodness, knowledge, self-control, endurance, godliness, kindness and love (1:5-7)."],
      ["1:8", "If these qualities are yours and are increasing, they render you neither useless nor unfruitful", "Growing in these qualities keeps our knowledge of Jesus from being useless or fruitless."],
      ["1:16", "We were eyewitnesses of His majesty", "Peter was there on the mountain when Jesus was transfigured (Matthew 17). The gospel is not a clever myth."],
      ["1:21", "Men moved by the Holy Spirit spoke from God", "Scripture did not come from human ideas. The writers were carried along by the Holy Spirit, like a ship by the wind."],
    ],
    bg: [
      ["Taking down the tent", "Peter calls his body an \"earthly dwelling,\" using a word for a tent, and says that he will soon lay it aside (1:13-14). Jesus had told him how he would die (John 21:18-19). Early Christians remembered that Peter died in Rome while Nero was emperor. He wasn't afraid. He was making sure that they would remember Jesus when he was gone.", "good", ["dict_peter", "com_2_peter_1_14"]],
      ["The mountain he never forgot", "Peter writes as an old man who knows he will die soon. He goes back to one day some thirty years earlier, when he, James and John saw Jesus shining on a mountain and heard God's voice (1:16-18; Matthew 17:1-8). These weren't clever stories, he says. He was there.", "scripture", ["cam_2pe_1"]],
    ],
    w: [["moved", "pherō", "G5342", "to carry, bear along", "The same word Luke uses for a ship driven along by the wind (Acts 27:15, 17). The prophets were carried along by the Spirit as they spoke.", ["bdag", "green2P"]]],
    refs: [["MAT.17", "Matthew 17:1-8", "The transfiguration"], ["JHN.21", "John 21:18-19", "Jesus foretells Peter's death"], ["2TI.3", "2 Timothy 3:16", "God-breathed Scripture"]],
  },
  2: {
    intro: "Just as false prophets arose in Israel, false teachers will arise among believers, bringing destructive ideas and even denying the Master who bought them. In their greed they will exploit people with false words. But God knows how to judge and how to rescue: He did not spare the angels who sinned or the ancient world, but He protected Noah, \"a preacher of righteousness.\" He judged Sodom and Gomorrah but rescued righteous Lot. \"The Lord knows how to rescue the godly from temptation.\" These teachers promise freedom while they themselves are slaves of corruption, like Balaam who loved the wages of wrongdoing.",
    v: [
      ["2:1", "There will also be false teachers among you", "False prophets troubled Israel, and false teachers will trouble the church. They often slip in quietly."],
      ["2:5", "Preserved Noah, a preacher of righteousness", "Noah not only built the ark; he spoke up for what was right. God kept him and his family safe through the Flood."],
      ["2:7", "He rescued righteous Lot", "Lot was troubled by the evil around him in Sodom, and God rescued him. God knows those who are His."],
      ["2:9", "The Lord knows how to rescue the godly from temptation", "The lesson of Noah and Lot: God knows how to rescue His people and how to hold the wicked for judgment."],
      ["2:15", "Balaam... who loved the wages of unrighteousness", "Balaam was willing to curse Israel for money (Numbers 22). False teachers who are in it for money follow his path."],
      ["2:19", "Promising them freedom while they themselves are slaves", "They promise freedom while they are slaves to their own desires. Whatever masters a person is what enslaves them."],
    ],
    bg: [
      ["Tartarus", "In Greek stories, Tartarus was the deepest pit beneath the world, where rebels were kept. Peter borrows the word to say that God put the angels who sinned into dark pits until judgment (2:4).", "good", ["green2P", "bauckham"]],
      ["Stories they already knew", "Peter lists one Old Testament story after another: the flood, Sodom, Lot, and Balaam and his donkey (Numbers 22). He expects his readers to know them. In each one God judged what was wrong and also rescued someone. Much of this chapter is close to the letter of Jude, so one writer may have known the other's letter.", "good", ["cam_2pe_2"]],
    ],
    w: [["ταρταρόω", "tartaroō", "G5020", "to cast into Tartarus", "Found only here in the Bible. Peter uses a word his readers knew to make the point that God judges evil, while He knows how to rescue the godly (2:9).", ["bdag", "schreinerP"]]],
    refs: [["GEN.6", "Genesis 6-8", "Noah and the flood"], ["GEN.19", "Genesis 19", "Sodom and Lot"], ["NUM.22", "Numbers 22", "Balaam's donkey"], ["JUD.1", "Jude 4-16", "Jude's similar warning"]],
  },
  3: {
    intro: "Mockers will come, saying, \"Where is the promise of His coming?\" But they forget that the world was formed by God's word and once destroyed by water. \"With the Lord one day is like a thousand years, and a thousand years like one day. The Lord is not slow about His promise, as some count slowness, but is patient toward you, not wishing for any to perish but for all to come to repentance.\" The day of the Lord will come like a thief, and the elements will be destroyed by fire. \"We are looking for new heavens and a new earth, in which righteousness dwells.\" Peter mentions \"our beloved brother Paul,\" whose letters some twist like the rest of Scripture. \"Grow in the grace and knowledge of our Lord and Savior Jesus Christ.\"",
    v: [
      ["3:4", "Where is the promise of His coming?", "Scoffers say nothing ever changes. Peter answers that God has acted in history before, with the Flood, and will act again."],
      ["3:8", "With the Lord one day is like a thousand years", "Quoting Psalm 90:4. God is not bound by our calendars; what seems slow to us is not slow to Him."],
      ["3:9", "Not wishing for any to perish but for all to come to repentance", "The delay is mercy. God is giving people time to turn back to Him."],
      ["3:10", "The day of the Lord will come like a thief", "The same picture Jesus used (Matthew 24:43) and Paul used (1 Thessalonians 5:2): sudden and unexpected."],
      ["3:13", "New heavens and a new earth, in which righteousness dwells", "Not the end of everything, but a new beginning: a world where everything is right, as Isaiah 65:17 and Revelation 21:1 promise."],
      ["3:16", "As also in all his letters... the rest of the Scriptures", "Peter places Paul's letters beside \"the rest of the Scriptures.\" Even in the first century, Paul's letters were being read as God's word."],
      ["3:18", "Grow in the grace and knowledge of our Lord and Savior Jesus Christ", "Peter's last words: keep growing. Knowing Jesus is not a finish line but a lifelong journey."],
    ],
    bg: [
      ["Paul's letters as Scripture", "Peter mentions Paul's letters, saying some things in them are hard to understand, and puts them alongside \"the rest of the Scriptures\" (3:16). Very early, the church was already treating the apostles' letters as God's word.", "good", ["green2P", "schreinerP"]],
      ["Why hasn't He come yet?", "The first Christians hoped to see Jesus return in their own lifetime. Thirty years or more had passed, many of the first generation had died, and some people were making fun of the promise (3:4). Peter answers that God is not slow. He is patient, giving more people time to come to Him (3:9).", "good", ["cam_2pe_3"]],
    ],
    w: [["μακροθυμέω", "makrothymeō", "G3114", "to be patient", "Literally \"long-tempered,\" slow to anger. God is not slow about His promise but is patient, \"not wishing for any to perish but for all to come to repentance\" (3:9).", ["bdag", "bauckham"]]],
    refs: [["PSA.90", "Psalm 90:4", "A thousand years like a day"], ["ISA.65", "Isaiah 65:17", "New heavens and a new earth"], ["REV.21", "Revelation 21:1", "All things new"], ["MAT.24", "Matthew 24:43", "Like a thief"]],
  },
});

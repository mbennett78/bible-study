// Colossians chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_codexh: { text: "Lost pages of Codex H recovered (2026), University of Glasgow", url: "https://www.gla.ac.uk/news/headline_1263245_en.html" },
  web_laodicea: { text: "Laodicea on the Lycus, Wikipedia (quoting Tacitus, Annals 14.27)", url: "https://en.wikipedia.org/wiki/Laodicea_on_the_Lycus" },
  web_colossae: { text: "Colossae, Wikipedia", url: "https://en.wikipedia.org/wiki/Colossae" },
  com_colossians_2_18: { text: "Commentaries on Colossians 2:18, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/colossians/2-18.htm" },
  dict_scythian: { text: "Bible dictionaries on \"Scythian\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/s/scythian.htm" },
  com_colossians_3_11: { text: "Commentaries on Colossians 3:11, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/colossians/3-11.htm" },
  mooC: "Douglas J. Moo, The Letters to the Colossians and to Philemon, Pillar New Testament Commentary (Eerdmans, 2008).",
  wrightC: "N. T. Wright, Colossians and Philemon, Tyndale New Testament Commentaries (InterVarsity Press, 1986).",
  bruceC: "F. F. Bruce, The Epistles to the Colossians, to Philemon, and to the Ephesians, New International Commentary on the New Testament (Eerdmans, 1984).",
  pao: "David W. Pao, Colossians and Philemon, Zondervan Exegetical Commentary on the New Testament (Zondervan, 2012).",
  bdag: "Bauer, Danker, Arndt and Gingrich, A Greek-English Lexicon of the New Testament, 3rd ed. (University of Chicago Press, 2000).",
  ell_col_1: { text: "Ellicott's Commentary on Colossians 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/colossians/1.htm" },
  cam_col_3: { text: "Cambridge Bible for Schools and Colleges on Colossians 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/colossians/3.htm" },
};

export default makeBook({ lang: "Greek", sources, use: ["mooC", "wrightC"] }, {
  1: {
    intro: "Paul thanks God for the Colossians' faith and love, which they learned from Epaphras. He prays they will be filled with the knowledge of God's will, walk worthy of the Lord, and give thanks to the Father, who rescued us from the domain of darkness and transferred us to the kingdom of His beloved Son. Then a great poem about Christ: \"The Son is the image of the invisible God, the firstborn over all creation. For in Him all things were created... all things were created through Him and for Him. He is before all things, and in Him all things hold together.\" Through His blood on the cross He made peace. The mystery hidden for ages is \"Christ in you, the hope of glory.\"",
    v: [
      ["1:9", "Filled with the knowledge of His will", "Paul's prayer for believers he had never met: to know God's will, live in a way that pleases Him, and grow in strength and joy."],
      ["1:13", "He has rescued us from the dominion of darkness", "Like a king moving people from one land to another, God has rescued believers out of darkness and brought them into His Son's kingdom."],
      ["1:15", "The Son is the image of the invisible God", "Nobody can see God directly, but in Jesus we see exactly what God is like (John 14:9). \"Firstborn\" here means first in rank, not first created."],
      ["1:16", "In Him all things were created", "Everything, seen and unseen, was made through Jesus and for Him (John 1:3). He is not part of creation; He is its Maker."],
      ["1:17", "In Him all things hold together", "Jesus existed before all things, and He keeps the universe from falling apart, right now."],
      ["1:20", "By making peace through the blood of His cross", "The cross does more than forgive individuals. Through it God is bringing peace to everything that sin has broken."],
      ["1:27", "Christ in you, the hope of glory", "A \"mystery\" in Paul means a secret God has now revealed: Christ lives in His people, even Gentiles, and that is their hope."],
    ],
    bg: [
      ["Colossae", "Colossae was a small town in the Lycus Valley in what is now Turkey, near Laodicea and Hierapolis. Paul had never visited; Epaphras, a local man, started the church. A mixed teaching was pressuring them with special rules, angels and secret knowledge.", "strong", ["mooC", "bruceC"]],
      ["A town that was fading", "Colossae had been important centuries earlier, but by Paul's day its neighbors Laodicea and Hierapolis had passed it by. An earthquake struck the region about AD 60. Today it is a bare mound that has hardly been dug. The church there was small, yet Paul wrote it one of the greatest descriptions of Christ in the Bible (1:15-20).", "strong", ["ell_col_1", "web_laodicea"]],
    ],
    w: [["firstborn", "prōtotokos", "G4416", "firstborn, first in rank", "In the Bible, the firstborn held the highest place of honor and inheritance (Psalm 89:27). Paul means Christ is supreme over creation, since all things were made by Him.", ["bdag", "mooC"]]],
    refs: [["JHN.1", "John 1:1-3", "All things made through Him"], ["HEB.1", "Hebrews 1:1-3", "The radiance of God's glory"], ["PSA.89", "Psalm 89:27", "I will make him My firstborn"]],
  },
  2: {
    intro: "Paul wants them to have full assurance and to know Christ, \"in whom are hidden all the treasures of wisdom and knowledge.\" \"Just as you have received Christ Jesus as Lord, continue to walk in Him, rooted and built up in Him.\" Do not be taken captive by empty philosophy. In Christ all the fullness of Deity dwells in bodily form. In Him believers were circumcised without hands, buried with Him in baptism and raised with Him through faith in the working of God. He canceled the record of debt, nailing it to the cross, and disarmed the powers. So do not let anyone judge you over food or festivals, which were only a shadow; the substance belongs to Christ.",
    v: [
      ["2:3", "In whom are hidden all the treasures of wisdom and knowledge", "False teachers in Colossae claimed secret knowledge. Paul says every treasure of wisdom is already found in Christ."],
      ["2:6", "Just as you have received Christ Jesus as Lord, continue to walk in Him", "Keep living the same way you started: trusting Jesus as Lord. The Christian life is not a new trick, but more of Christ."],
      ["2:7", "Rooted and built up in Him", "Two pictures at once: a tree with deep roots and a building rising on a firm foundation, both overflowing with thanks."],
      ["2:9", "In Christ all the fullness of the Deity dwells in bodily form", "Not a part of God, or a lesser spirit, but all of who God is lives in Jesus, in a real human body."],
      ["2:12", "Buried with Him in baptism... you were raised with Him through your faith", "Paul pictures baptism as being buried with Christ and raised with Him, through faith in God's power (compare Romans 6:3-4). Christians differ on just how baptism and faith relate to salvation, but they agree it pictures dying to the old life and rising to a new one."],
      ["2:14", "Having canceled the debt... nailing it to the cross!", "Our sins were like an IOU we could never pay. God canceled it and nailed it to the cross."],
      ["2:17", "These are a shadow of the things to come", "Food laws, festivals and sabbaths were shadows cast ahead of the real thing. Now that Christ has come, hold on to Him."],
    ],
    bg: [["What were the false teachers saying?", "Paul doesn't tell us exactly, so scholars piece it together from his answers. It seems to have mixed rules about food and special days, visions and the worship of angels (2:16-18, 21). Some think that it came mostly from Jewish customs, and others think it was a blend of many beliefs. Paul's answer is clear: in Christ you already have everything you need.", "debated", ["com_colossians_2_18"]]],
    w: [["certificate of debt", "cheirographon", "G5498", "a handwritten IOU", "A record written in a person's own hand acknowledging a debt. Christ took the record against us and nailed it to the cross: paid in full.", ["bdag", "mooC"]]],
    refs: [["ROM.6", "Romans 6:3-4", "Buried with Him"], ["HEB.10", "Hebrews 10:1", "The Law a shadow"], ["JHN.19", "John 19:30", "It is finished"]],
  },
  3: {
    intro: "\"Since you have been raised with Christ, strive for the things above, where Christ is seated at the right hand of God.\" \"Set your minds on things above, not on earthly things.\" Put to death the old ways and put aside anger, slander and lying. Put on the new self, where there is no Greek or Jew, slave or free, \"but Christ is all and is in all.\" \"Clothe yourselves with hearts of compassion, kindness, humility, gentleness, and patience... forgiving each other... Over all these virtues put on love.\" Let the peace of Christ rule and the word of Christ richly dwell within you, with psalms, hymns and spiritual songs. \"Whatever you do, in word or deed, do it all in the name of the Lord Jesus.\" Paul gives instructions for wives, husbands, children, fathers and servants.",
    v: [
      ["3:1", "Strive for the things above, where Christ is seated at the right hand of God", "Because believers have been raised with Christ, their eyes go up to where He is, seated at God's right hand."],
      ["3:2", "Set your minds on things above", "Not daydreaming about clouds, but letting Christ's values shape how we think about everything here and now."],
      ["3:12", "Clothe yourselves with hearts of compassion, kindness, humility, gentleness, and patience", "Paul pictures taking off old clothes (3:9) and putting on new ones. These five qualities are the wardrobe of God's chosen people."],
      ["3:13", "Forgive as the Lord forgave you", "The measure of our forgiveness is how much we have been forgiven. That makes holding a grudge very hard to defend."],
      ["3:14", "Over all these virtues put on love", "Love is the belt that holds the whole outfit together, \"which is the bond of perfect unity.\""],
      ["3:16", "Let the word of Christ richly dwell within you", "Scripture is meant to live in us richly, overflowing in teaching, encouragement and singing \"psalms, hymns, and spiritual songs.\""],
      ["3:23", "Whatever you do, work at it with your whole being, as for the Lord", "Even the most ordinary job becomes service to Christ when it is done wholeheartedly for Him."],
    ],
    bg: [
      ["Who were the Scythians?", "The Scythians were horse-riding people from the wide grasslands north of the Black Sea. Greek writers told of how fierce they were, and people looked down on them. Paul puts even them on the list of people who are one in Christ (3:11). Nobody is too different to belong.", "strong", ["dict_scythian", "com_colossians_3_11"]],
      ["At home in Colossae", "Paul's advice to families is short and goes both ways. In Greek and Roman homes, the father had nearly complete power over wife, children and slaves. Paul tells husbands to love, fathers not to discourage their children, and masters to be fair (3:19-21; 4:1). Philemon, a slave owner, belonged to this same church.", "good", ["cam_col_3"]],
    ],
    refs: [["EPH.4", "Ephesians 4:22-32", "Put off, put on"], ["EPH.5", "Ephesians 5:19-33", "Songs and families"], ["MAT.6", "Matthew 6:19-21", "Treasures in heaven"]],
  },
  4: {
    intro: "Masters must treat servants fairly, knowing they too have a Master in heaven. \"Devote yourselves to prayer, being watchful and thankful, as you pray also for us,\" and pray for an open door for the word. Act wisely toward outsiders, making the most of the opportunity. \"Let your speech always be gracious, seasoned with salt.\" Paul sends greetings from friends: Tychicus, Onesimus, Aristarchus, Mark (Barnabas's cousin), Luke the beloved physician, Demas, and Epaphras, who always labors in prayer for them. They should share this letter with Laodicea. Paul signs it himself: \"Remember my chains.\"",
    v: [
      ["4:2", "Devote yourselves to prayer, being watchful and thankful", "Keep praying, stay awake to what God is doing, and keep thanking Him. Paul joins prayer and thanks again and again (Philippians 4:6)."],
      ["4:3", "That God may open to us a door for the word", "Paul, writing from prison, does not ask for the chains to come off. He asks for an open door to share the message about Christ."],
      ["4:5", "Act wisely toward outsiders", "Outsiders are those who do not yet know Christ. Believers should treat them wisely and make good use of every chance."],
      ["4:6", "Let your speech always be gracious, seasoned with salt", "Salt gives flavor and keeps food from spoiling. Kind, thoughtful words make the message about Jesus welcome."],
      ["4:12", "He is always wrestling in prayer for you", "Epaphras, who first brought the gospel to Colossae (1:7), works hard for them in prayer. Praying for others is real work."],
      ["4:14", "Luke, the beloved physician", "This is how we know Luke was a doctor. He traveled with Paul and wrote the Gospel of Luke and the book of Acts."],
    ],
    bg: [["Onesimus and Mark", "Onesimus is the runaway servant Paul sends home in the letter to Philemon, now called \"our faithful and beloved brother.\" Mark is the young man who once left Paul (Acts 15:38) but is now trusted again. Both show God's grace in giving people a second chance.", "strong", ["mooC", "bruceC"]],
      ["Three towns in one valley", "Colossae, Laodicea and Hierapolis (4:13) were neighbors in the Lycus Valley. Laodicea was about 10 miles from Colossae, so it was easy to trade letters (4:16). Around AD 60 a terrible earthquake hit Laodicea. The Roman writer Tacitus says that it was rebuilt with its own money, without help from Rome. Colossae was known for its wool.", "strong", ["web_laodicea", "web_colossae"]],
      ["A recent find: lost pages of Paul's letters", "Paul asks for this letter to be read and passed on (4:16), and people kept copying his letters for centuries. In 2026 scholars led from Glasgow recovered the text of 42 lost pages from a copy made in the 500s. The pages had been reused inside other books, and special photographs brought back their faint marks. They hold the oldest known chapter lists for Paul's letters.", "strong", ["web_codexh"]],
    ],
    refs: [["PHM.1", "Philemon 10-16", "Onesimus"], ["ACT.15", "Acts 15:37-39", "Paul and Barnabas disagree over Mark"], ["2TI.4", "2 Timothy 4:11", "Mark is useful to me"]],
  },
});

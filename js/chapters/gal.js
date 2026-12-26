// Galatians chapter notes.
import { makeBook } from "./make.js";

const sources = {
  com_galatians_3_28: { text: "Commentaries on Galatians 3:28, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/galatians/3-28.htm" },
  web_toga: { text: "A Roman Boy's Rite of Passage, World History Encyclopedia", url: "https://www.worldhistory.org/article/2564/a-roman-boys-rite-of-passage/" },
  com_galatians_4_2: { text: "Commentaries on Galatians 4:2, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/galatians/4-2.htm" },
  mooG: "Douglas J. Moo, Galatians, Baker Exegetical Commentary on the New Testament (Baker Academic, 2013).",
  bruceG: "F. F. Bruce, The Epistle to the Galatians, New International Greek Testament Commentary (Eerdmans, 1982).",
  schreinerG: "Thomas R. Schreiner, Galatians, Zondervan Exegetical Commentary on the New Testament (Zondervan, 2010).",
  stottG: "John Stott, The Message of Galatians, The Bible Speaks Today (InterVarsity Press, 1968).",
  bdag: "Bauer, Danker, Arndt and Gingrich, A Greek-English Lexicon of the New Testament, 3rd ed. (University of Chicago Press, 2000).",
  ell_gal_1: { text: "Ellicott's Commentary on Galatians 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/galatians/1.htm" },
  cam_gal_1: { text: "Cambridge Bible for Schools and Colleges on Galatians 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/galatians/1.htm" },
  cam_gal_2: { text: "Cambridge Bible for Schools and Colleges on Galatians 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/galatians/2.htm" },
  cam_gal_3: { text: "Cambridge Bible for Schools and Colleges on Galatians 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/galatians/3.htm" },
  cam_gal_5: { text: "Cambridge Bible for Schools and Colleges on Galatians 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/galatians/5.htm" },
  cam_gal_6: { text: "Cambridge Bible for Schools and Colleges on Galatians 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/galatians/6.htm" },
};

export default makeBook({ lang: "Greek", sources, use: ["mooG", "bruceG"] }, {
  1: {
    intro: "Paul skips his usual thanksgiving. He is amazed that the Galatians are so quickly turning to a different gospel, which is really no gospel at all. \"Even if we, or an angel from heaven, should preach to you a gospel contrary to what we have preached to you, he is to be accursed!\" Paul's gospel did not come from people but by a revelation of Jesus Christ. Once he violently persecuted the church; then God, who set him apart from birth, revealed His Son to him. He spent time in Arabia and only later met Peter and James in Jerusalem.",
    v: [
      ["1:4", "Who gave Himself for our sins so that He might rescue us", "In his greeting Paul already gives the heart of the gospel: Christ gave Himself for our sins to rescue us from this evil age."],
      ["1:6", "I am amazed that you are so quickly deserting Him", "Paul skips his usual thanksgiving. He is shocked that the Galatians are turning so quickly to a different message."],
      ["1:8", "Even if we, or an angel from heaven, should preach to you a gospel contrary", "The gospel does not change, no matter who preaches it, even an apostle or an angel. Paul says it twice to make sure (1:9)."],
      ["1:10", "If I were still trying to please men, I would not be a bond-servant of Christ", "Paul's critics said he softened the message to win people. He says if he were living to please people, he could not serve Christ."],
      ["1:12", "I received it through a revelation of Jesus Christ", "Paul did not learn the gospel from other people. The risen Jesus revealed it to him (Acts 9)."],
      ["1:23", "He who once persecuted us is now preaching the faith", "The churches in Judea had only heard about Paul: the man who once persecuted them now preaches the faith. And they praised God (1:24)."],
    ],
    bg: [
      ["Who were the Galatians?", "Galatia was a Roman province in what is now central Turkey. Many scholars think Paul wrote to the churches he started on his first journey (Pisidian Antioch, Iconium, Lystra, Derbe; Acts 13-14). Teachers had arrived saying Gentile believers must be circumcised and keep the Law of Moses to truly belong.", "debated", ["bruceG", "mooG"]],
      ["Three years in Arabia", "After he met Jesus on the Damascus road, Paul went to Arabia, a land that reached from near Damascus down to Mount Sinai (1:17). He didn't visit Jerusalem until three years later, and then he stayed only fifteen days with Peter. He tells them this to show that his message came from Jesus Himself.", "good", ["ell_gal_1", "cam_gal_1"]],
    ],
    refs: [["ACT.9", "Acts 9:1-22", "Paul's conversion"], ["ACT.13", "Acts 13-14", "Churches in Galatia"], ["JER.1", "Jeremiah 1:5", "Set apart before birth"]],
  },
  2: {
    intro: "Fourteen years later Paul went to Jerusalem with Barnabas and Titus, a Gentile believer, and the leaders did not require Titus to be circumcised. James, Peter and John gave Paul the right hand of fellowship. Later in Antioch, Peter stopped eating with Gentile believers out of fear, and Paul opposed him to his face, because it denied the gospel. \"A man is not justified by the works of the Law but through faith in Christ Jesus.\" \"I have been crucified with Christ; and it is no longer I who live, but Christ lives in me.\"",
    v: [
      ["2:5", "So that the truth of the gospel would remain with you", "Paul would not give in to those who said Gentile believers must be circumcised. He held firm so the true gospel would stay with them."],
      ["2:9", "They gave to me and Barnabas the right hand of fellowship", "James, Peter and John, the leaders in Jerusalem, shook hands with Paul and Barnabas as partners in one gospel."],
      ["2:11", "I opposed him to his face", "At Antioch, Peter stopped eating with Gentile believers out of fear of some visitors (2:12). Paul corrected him openly, because the gospel was at stake."],
      ["2:16", "A man is not justified by the works of the Law but through faith in Christ Jesus", "We are made right with God by trusting Christ, not by keeping the Law. Paul says it three times in this one verse."],
      ["2:20", "I have been crucified with Christ; and it is no longer I who live, but Christ lives in me", "The old self died with Christ. Now Christ lives in the believer, and life is lived by faith in the Son of God, who loved me and gave Himself for me."],
      ["2:21", "If righteousness comes through the Law, then Christ died needlessly", "If keeping the Law could make us right with God, Jesus would not have needed to die. The cross shows how much we needed grace."],
    ],
    bg: [
      ["Table fellowship", "Eating together showed you accepted someone as family. When Peter pulled away from Gentile believers, he was saying, without words, that they were second-class. Paul saw this as a denial of the gospel.", "strong", ["mooG", "stottG"]],
      ["James, Peter and John", "These three were called \"pillars\" of the church in Jerusalem (2:9). They shook hands with Paul and Barnabas and agreed to share the work: Peter mainly to Jewish people, Paul to Gentiles. They asked for one thing, that Paul remember the poor, and he spent years doing it.", "scripture", ["cam_gal_2"]],
    ],
    refs: [["ACT.15", "Acts 15", "The Jerusalem meeting"], ["ACT.10", "Acts 10", "Peter and Cornelius"], ["ROM.6", "Romans 6:6", "Our old self crucified"]],
  },
  3: {
    intro: "\"You foolish Galatians, who has bewitched you?\" Did they receive the Spirit by works of the Law or by hearing with faith? Abraham believed God, and it was credited to him as righteousness, so those who believe are Abraham's children. The Law brings a curse on those who break it, but \"Christ redeemed us from the curse of the Law, having become a curse for us.\" The Law came 430 years after God's promise and could not cancel it; it was a guardian to lead us to Christ. \"For all of you who were baptized into Christ have clothed yourselves with Christ. There is neither Jew nor Greek, there is neither slave nor free man, there is neither male nor female; for you are all one in Christ Jesus.\"",
    v: [
      ["3:1", "You foolish Galatians, who has bewitched you?", "Paul is shocked. They had clearly heard about Christ crucified, yet they were turning back to the Law as if under a spell."],
      ["3:6", "Abraham believed God, and it was reckoned to him as righteousness", "Quoting Genesis 15:6. Abraham was counted right with God because he believed, long before the Law was given."],
      ["3:13", "Christ redeemed us from the curse of the Law, having become a curse for us", "Deuteronomy 21:23 says anyone hung on a tree is cursed. Jesus took that curse in our place to set us free."],
      ["3:24", "The Law has become our tutor to lead us to Christ", "The tutor was a household servant who looked after a child until he grew up. The Law guarded God's people until Christ came."],
      ["3:27", "All of you who were baptized into Christ have clothed yourselves with Christ", "Paul pictures baptism as putting on Christ like a garment. Those who belong to Him are wrapped in His life."],
      ["3:28", "You are all one in Christ Jesus", "In Christ, the walls between Jew and Greek, slave and free, male and female do not divide. All are one family in Him."],
    ],
    bg: [
      ["Neither slave nor free", "In Paul's world, people were sorted into groups: Jew or Greek, slave or free, man or woman. The church was to be different. There they all belonged to one family and shared one table (3:28).", "good", ["com_galatians_3_28"]],
      ["A family's guide", "Wealthy Greek and Roman families had a trusted slave who watched over a boy, walked him to school, and saw that he behaved. Paul says that the Law was like that guardian (3:24). The job ended when the boy grew up.", "strong", ["cam_gal_3"]],
    ],
    w: [["tutor", "paidagōgos", "G3807", "guardian, child-minder", "A trusted household slave who walked a child to school, watched over him and kept him in line until he grew up. Not the teacher, but the guardian until the child came of age.", ["bdag", "bruceG"]]],
    refs: [["GEN.15", "Genesis 15:6", "Abraham believed"], ["DEU.21", "Deuteronomy 21:23", "Cursed is everyone who hangs on a tree"], ["GEN.12", "Genesis 12:3", "All nations blessed"], ["ROM.6", "Romans 6:3-4", "Baptized into His death"]],
  },
  4: {
    intro: "An heir who is a child is no different from a slave until the time set by his father. \"When the fullness of the time came, God sent forth His Son, born of a woman, born under the Law, so that He might redeem those who were under the Law, that we might receive the adoption as sons.\" Because we are sons, God sent the Spirit of His Son into our hearts, crying, \"Abba! Father!\" Why go back to weak and worthless rules? Paul remembers how they welcomed him when he was sick, and he is in labor again until Christ is formed in them. He uses Hagar and Sarah as a picture: believers are children of promise and freedom.",
    v: [
      ["4:4", "When the fullness of the time came, God sent forth His Son", "God sent His Son at the moment He had chosen, born of a woman and born under the Law, fully one of us."],
      ["4:5", "That we might receive the adoption as sons", "In Roman law an adopted son had every right of a natural-born son. In Christ, God takes us into His family for good."],
      ["4:6", "Crying, \"Abba! Father!\"", "Abba is the Aramaic word a child used for father. Jesus prayed this way (Mark 14:36), and the Spirit lets us pray it too."],
      ["4:7", "You are no longer a slave, but a son; and if a son, then an heir", "A slave owns nothing, but a son inherits. Through God, believers are heirs of everything He has promised."],
      ["4:19", "Until Christ is formed in you", "Paul feels like a mother in labor. He longs to see Christ's character take shape in them."],
      ["4:28", "You brethren, like Isaac, are children of promise", "Isaac was born because God kept His promise, not by human effort (Genesis 21:1-2). Believers are children of that same kind of promise."],
    ],
    bg: [["When a boy was grown up", "A child from a rich family would own everything someday, but until then grown-ups were in charge of him (4:1-2). A Roman boy had a special day when he put away his childhood clothes and put on the plain white toga of a man. Paul may not have had that very custom in mind, but it helps us picture what he means: in Christ, God's children have come to the day their Father chose.", "good", ["web_toga", "com_galatians_4_2"]]],
    w: [["Abba", "abba", "G5", "Father, dear father", "An Aramaic word a child used for his father, warm and respectful. Jesus prayed this way (Mark 14:36), and the Spirit lets believers pray the same way.", ["bdag", "mooG"]]],
    refs: [["MRK.14", "Mark 14:36", "Jesus prays Abba"], ["ROM.8", "Romans 8:15-17", "The Spirit of adoption"], ["GEN.21", "Genesis 21", "Isaac and Ishmael"]],
  },
  5: {
    intro: "\"It was for freedom that Christ set us free; therefore keep standing firm and do not be subject again to a yoke of slavery.\" If they rely on circumcision for righteousness, they have cut themselves off from Christ. \"In Christ Jesus neither circumcision nor uncircumcision means anything, but faith working through love.\" Freedom is not an excuse for the flesh; rather, \"through love serve one another.\" Walk by the Spirit, and you will not carry out the desire of the flesh. Paul lists the deeds of the flesh, then the fruit of the Spirit: \"love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.\"",
    v: [
      ["5:1", "It was for freedom that Christ set us free", "Christ set us free so we would live free. Do not go back to the heavy yoke of trying to earn God's favor by rules."],
      ["5:6", "Faith working through love", "What counts is not outward marks like circumcision but faith in Christ, and real faith shows itself in love."],
      ["5:13", "Through love serve one another", "Freedom in Christ is not a license to do whatever we want. It is freedom to serve one another in love."],
      ["5:14", "You shall love your neighbor as yourself", "Quoting Leviticus 19:18. Love for neighbor sums up what the Law was always reaching for (Romans 13:8-10)."],
      ["5:16", "Walk by the Spirit, and you will not carry out the desire of the flesh", "The Spirit and our selfish desires pull in opposite directions (5:17). Following the Spirit day by day is how we say no to the flesh."],
      ["5:22", "The fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness", "The fruit of the Spirit. Kids can memorize the fruit of the Spirit as a list of nine, and families can pick one each week to practice together."],
      ["5:25", "If we live by the Spirit, let us also walk by the Spirit", "The word walk here means to march in line. The Spirit gave us life, so we keep in step with Him."],
    ],
    bg: [
      ["Bought to be set free", "At Delphi, not far from Corinth, about 1,300 stone carvings tell how slaves were set free. The slave's price was paid at the temple as if the god had bought him, and from then on no one was allowed to make him a slave again. Some scholars hear an echo of this in Paul's words, \"for freedom that Christ set us free\" (5:1). Whether or not Paul had it in mind, his readers knew what freedom was worth.", "debated"],
      ["Why this mattered so much", "Circumcision had marked God's people since Abraham (Genesis 17). Some teachers told the Gentile believers that Jesus was not enough without it. Taking on that sign meant taking on the whole Law (5:3). Paul says that what counts is \"faith working through love\" (5:6).", "scripture", ["cam_gal_5"]],
    ],
    w: [["fruit", "karpos", "G2590", "fruit", "Singular: one fruit with nine flavors. Fruit grows naturally from a healthy tree; the Spirit grows these qualities in a believer's life over time.", ["bdag", "stottG"]]],
    refs: [["JHN.15", "John 15:1-8", "Abide and bear fruit"], ["ROM.8", "Romans 8:4-14", "Walking by the Spirit"], ["LEV.19", "Leviticus 19:18", "Love your neighbor"]],
  },
  6: {
    intro: "If someone is caught in a sin, you who are spiritual should restore him gently, watching yourself. \"Bear one another's burdens, and thereby fulfill the law of Christ.\" \"Do not be deceived, God is not mocked; for whatever a man sows, this he will also reap.\" \"Let us not lose heart in doing good, for in due time we will reap if we do not grow weary.\" Paul writes the ending in large letters with his own hand: \"May it never be that I would boast, except in the cross of our Lord Jesus Christ.\" What matters is a new creation.",
    v: [
      ["6:1", "Restore such a one in a spirit of gentleness", "When someone stumbles, the spiritually mature help them up gently, remembering they could fall too."],
      ["6:2", "Bear one another's burdens", "Sharing others' heavy loads is how we keep \"the law of Christ,\" His command to love one another (John 13:34)."],
      ["6:7", "Whatever a man sows, this he will also reap", "A farming law that also works in life: what you plant now, you harvest later. God is not fooled."],
      ["6:9", "Let us not lose heart in doing good", "Doing good can be tiring and seem fruitless, but the harvest comes \"in due time.\""],
      ["6:10", "Let us do good to all people, and especially to those who are of the household of the faith", "Do good to everyone, and give special care to the church family."],
      ["6:14", "May it never be that I would boast, except in the cross", "The cross was a symbol of shame in Paul's day, yet it is the only thing he will brag about, because there Jesus saved him."],
      ["6:15", "But a new creation", "Outward marks like circumcision do not make anyone right with God. What matters is the new life God creates (2 Corinthians 5:17)."],
    ],
    bg: [
      ["\"In my own hand\"", "Paul usually spoke his letters aloud to a helper who wrote them down (Romans 16:22), then added a few lines in his own handwriting at the end (2 Thessalonians 3:17). Here he writes with large letters (6:11), perhaps for emphasis, perhaps because of poor eyesight (4:15).", "strong", ["mooG", "bruceG"]],
      ["The marks on Paul's body", "Slaves and soldiers were sometimes branded with a mark that showed who they belonged to. Paul says, \"I bear on my body the brand-marks of Jesus\" (6:17). He means his scars. He had been stoned in Lystra, a city of this very region (Acts 14:19), and some of his readers may have seen it.", "good", ["cam_gal_6"]],
    ],
    w: [["στίγμα", "stigma", "G4742", "mark, brand", "A mark burned or cut into the skin to show who owned a slave. Paul's scars from beatings and stonings marked him as belonging to Jesus (6:17).", ["bdag", "schreinerG"]]],
    refs: [["MAT.18", "Matthew 18:15", "Go to your brother"], ["HOS.8", "Hosea 8:7", "Sow the wind, reap the whirlwind"], ["2CO.5", "2 Corinthians 5:17", "A new creation"]],
  },
});

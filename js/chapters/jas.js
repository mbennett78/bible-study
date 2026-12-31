// James chapter notes.
import { makeBook } from "./make.js";

const sources = {
  mooJ: "Douglas J. Moo, The Letter of James, 2nd ed., Pillar New Testament Commentary (Eerdmans, 2021).",
  mcknight: "Scot McKnight, The Letter of James, New International Commentary on the New Testament (Eerdmans, 2011).",
  davids: "Peter H. Davids, The Epistle of James, New International Greek Testament Commentary (Eerdmans, 1982).",
  blomberg: "Craig L. Blomberg and Mariam J. Kamell, James, Zondervan Exegetical Commentary on the New Testament (Zondervan, 2008).",
  bdag: "Bauer, Danker, Arndt and Gingrich, A Greek-English Lexicon of the New Testament, 3rd ed. (University of Chicago Press, 2000).",
  ell_jas_1: { text: "Ellicott's Commentary on James 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/james/1.htm" },
  cam_jas_1: { text: "Cambridge Bible for Schools and Colleges on James 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/james/1.htm" },
  ell_jas_2: { text: "Ellicott's Commentary on James 2, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/james/2.htm" },
  cam_jas_2: { text: "Cambridge Bible for Schools and Colleges on James 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/james/2.htm" },
  ell_jas_3: { text: "Ellicott's Commentary on James 3, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/james/3.htm" },
  cam_jas_3: { text: "Cambridge Bible for Schools and Colleges on James 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/james/3.htm" },
  cam_jas_4: { text: "Cambridge Bible for Schools and Colleges on James 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/james/4.htm" },
  cam_jas_5: { text: "Cambridge Bible for Schools and Colleges on James 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/james/5.htm" },
};

export default makeBook({ lang: "Greek", sources, use: ["mooJ", "mcknight"] }, {
  1: {
    intro: "James, a bond-servant of God and of the Lord Jesus Christ, writes to believers scattered abroad. \"Consider it pure joy, my brothers, when you encounter trials of many kinds, because you know that the testing of your faith develops perseverance.\" If you lack wisdom, ask God, who gives generously, but ask in faith without doubting. Temptation does not come from God; \"every good and perfect gift is from above, coming down from the Father of the heavenly lights.\" \"Everyone should be quick to listen, slow to speak, and slow to anger.\" \"Be doers of the word, and not hearers only.\" Pure religion is to visit orphans and widows in their distress and keep oneself unstained by the world.",
    v: [
      ["1:2", "Consider it pure joy, my brothers, when you encounter trials of many kinds", "Not joy because trials feel good, but because God uses them to grow endurance and maturity (1:3-4)."],
      ["1:5", "If any of you lacks wisdom, he should ask God, who gives generously", "Need wisdom for a hard situation? Ask God. He gives generously and does not scold us for asking."],
      ["1:12", "Blessed is the man who perseveres under trial", "Those who keep trusting God through testing will receive \"the crown of life\" He promised to those who love Him."],
      ["1:17", "Every good and perfect gift is from above", "Temptation does not come from God (1:13), but every good thing does. Unlike shifting shadows, God never changes."],
      ["1:19", "Quick to listen, slow to speak, and slow to anger", "Three short rules for every conversation and every argument: listen first, speak later, and keep your temper."],
      ["1:22", "Be doers of the word, and not hearers only", "Hearing the Bible without obeying it is like looking in a mirror and forgetting your face (1:23-24)."],
      ["1:27", "To care for orphans and widows in their distress", "True religion is shown in caring for the helpless, like orphans and widows, and keeping oneself unstained by the world."],
    ],
    bg: [
      ["James, the brother of Jesus", "Most scholars think this James is the half-brother of Jesus, who did not believe during Jesus' ministry (John 7:5) but saw the risen Lord (1 Corinthians 15:7) and became a leader of the Jerusalem church (Acts 15). He writes humbly as a servant, not as Jesus' brother.", "strong", ["mooJ", "mcknight"]],
      ["The scattered twelve tribes", "James writes \"to the twelve tribes of the Dispersion\" (1:1). Jews had lived outside the land since the exile, and by now their communities reached from Babylon to Rome. Persecution in Jerusalem had scattered many Jewish believers too (Acts 8:1). This is often thought to be one of the earliest New Testament letters.", "good", ["ell_jas_1", "cam_jas_1"]],
    ],
    refs: [["ROM.5", "Romans 5:3-5", "Tribulation brings perseverance"], ["PRO.2", "Proverbs 2:6", "The LORD gives wisdom"], ["MAT.7", "Matthew 7:24-27", "Hear and do"], ["ACT.15", "Acts 15:13-21", "James speaks"]],
  },
  2: {
    intro: "Do not show favoritism. If a rich man in fine clothes and a poor man in dirty clothes come into your meeting, and you give the rich man the good seat, you have become judges with evil motives. \"Has not God chosen the poor of this world to be rich in faith.\" Keep the royal law: \"Love your neighbor as yourself.\" \"Mercy triumphs over judgment.\" Then: \"What good is it, my brothers, if someone claims to have faith, but has no deeds?\" If a brother is without clothes and food, saying \"Go in peace; stay warm and well fed\" does nothing. \"Faith by itself, if it does not result in action, is dead.\" Abraham's faith was shown by offering Isaac; Rahab's by hiding the spies.",
    v: [
      ["2:1", "As you hold out your faith in our glorious Lord Jesus Christ, do not show favoritism", "Treating the rich better than the poor in church does not fit with faith in Jesus, the glorious Lord who became poor for us."],
      ["2:5", "Has not God chosen the poor of this world to be rich in faith", "The world looks down on the poor, but God has chosen many of them to be rich in faith and heirs of His kingdom."],
      ["2:8", "Love your neighbor as yourself", "Quoting Leviticus 19:18. James calls it \"the royal law,\" the law of the King, which Jesus called the second greatest command."],
      ["2:13", "Mercy triumphs over judgment", "Those who show mercy will find mercy. God's mercy is greater than His judgment for those who trust Him."],
      ["2:17", "Faith by itself, if it does not result in action, is dead", "Faith that never changes how we live is not alive. James and Paul agree: we are saved by faith, and real faith shows up in what we do."],
      ["2:18", "I will show you my faith by my deeds", "You cannot see faith directly, but you can see what it does. Abraham and Rahab showed their faith by acting on it (2:21-25)."],
      ["2:26", "As the body without the spirit is dead, so faith without deeds is dead", "A body without breath is dead, and faith without works is just as lifeless."],
    ],
    why: "Paul says a person is made right with God by faith, apart from works of the Law (Romans 3:28). James says it is by works, and not by faith alone (2:24). Do they disagree?",
    views: [
      ["Works show other people that faith is real", "God already counted Abraham as righteous in Genesis 15. When he offered Isaac years later, everyone could see that his faith was true.", ["mooJ", "mcknight", "davids"]],
      ["Works count in God's final judgment", "A faith that never acts isn't living faith. On this view, God's last word about a person looks at the life that faith produced.", ["mooJ", "mcknight", "davids"]]],
    common: "Paul says that we can't earn God's favor by keeping the Law (Romans 3:28). James says that faith without action is dead (2:17). Both use Abraham, and all agree that true faith works through love.",
    differ: "Both views say James and Paul agree. They part over what James means by \"justified.\" One says our works show other people that our faith is real. The other says God Himself looks at our works in His final judgment.",
    bg: [
      ["Rich and poor in the meeting", "In Roman society the best seats always went to people of wealth and rank. James pictures a man with gold rings walking into the church's gathering and getting the good seat, while the poor man is told to stand. That, he says, is favoritism (2:1-4).", "good", ["mooJ", "davids"]],
      ["Church in a synagogue", "The word James uses for the \"meeting\" in 2:2 is synagogue, and it's the only time the New Testament uses it for a gathering of Christians. It shows how close these believers still were to their Jewish roots. Many were poor day workers, and some rich landowners were treating them badly (2:6; 5:4).", "strong", ["ell_jas_2", "cam_jas_2"]],
    ],
    w: [["συναγωγή", "synagōgē", "G4864", "assembly, gathering", "James calls the believers' gathering their \"meeting,\" literally \"synagogue\" (2:2), the only time the New Testament uses this word for a Christian meeting. It is a sign of how early and how Jewish his letter is.", ["bdag", "mcknight"]]],
    refs: [["LEV.19", "Leviticus 19:15-18", "No partiality; love your neighbor"], ["GEN.22", "Genesis 22", "Abraham offers Isaac"], ["JOS.2", "Joshua 2", "Rahab hides the spies"], ["GAL.5", "Galatians 5:6", "Faith working through love"]],
  },
  3: {
    intro: "Not many should become teachers, since teachers will be judged more strictly. \"We all stumble in many ways.\" The tongue is small, like a horse's bit, a ship's rudder, or a spark that sets a forest on fire. People can tame every kind of animal, \"but no man can tame the tongue.\" \"With the tongue we bless our Lord and Father, and with it we curse men, who have been made in God's likeness... My brothers, this should not be!\" Does a spring give both fresh and bitter water? Wisdom from above is \"first of all pure, then peace-loving, gentle, accommodating, full of mercy and good fruit, impartial, and sincere.\"",
    v: [
      ["3:2", "We all stumble in many ways", "Even teachers, maybe especially teachers, make mistakes. Our words are where we stumble most often."],
      ["3:4", "They are steered by a very small rudder", "A tiny rudder steers a huge ship. The tongue is small but can steer the direction of a whole life."],
      ["3:5", "Consider how small a spark sets a great forest ablaze", "One spark can burn a whole forest. One careless word can do damage that spreads far beyond what we meant."],
      ["3:8", "No man can tame the tongue", "People have tamed every kind of animal, but no one can tame the tongue alone. We need God's help with our words."],
      ["3:10", "Out of the same mouth come blessing and cursing", "Praising God and then cursing people made in His image (3:9) from the same mouth: \"this should not be!\""],
      ["3:17", "The wisdom from above is first of all pure, then peace-loving, gentle", "True wisdom is shown less by cleverness than by character: pure, peaceful, gentle, open to reason, merciful and sincere."],
      ["3:18", "Peacemakers who sow in peace reap the fruit of righteousness", "Peacemakers are like farmers. They plant peace, and a harvest of righteousness grows from it."],
    ],
    bg: [
      ["Bits and rudders", "A small bit in a horse's mouth turns the whole horse, and a small rudder steers a great ship in strong winds. James uses everyday pictures to show how much power the small tongue has (3:3-5).", "good", ["mooJ", "blomberg"]],
      ["Why people wanted to be teachers", "In Jewish life a teacher, or rabbi, was given great honor, sometimes more than a parent. Many wanted to be called one (Matthew 23:7). James, himself a leader in Jerusalem, says that teachers will be judged more strictly, so it's a job to take seriously (3:1).", "good", ["ell_jas_3", "cam_jas_3"]],
    ],
    w: [["χαλινός", "chalinos", "G5469", "bit, bridle", "The metal piece in a horse's mouth. Someone who can bridle the tongue can bridle the whole body (3:2; 1:26).", ["bdag", "davids"]]],
    refs: [["PRO.18", "Proverbs 18:21", "Death and life are in the tongue"], ["PSA.141", "Psalm 141:3", "Set a guard, O LORD, over my mouth"], ["MAT.12", "Matthew 12:34-37", "Out of the overflow of the heart the mouth speaks"]],
  },
  4: {
    intro: "Where do quarrels come from? From desires at war inside you. \"You do not have because you do not ask.\" Friendship with the world is hostility toward God. \"God opposes the proud, but gives grace to the humble. Submit yourselves, then, to God. Resist the devil, and he will flee from you. Draw near to God, and He will draw near to you.\" \"Humble yourselves before the Lord, and He will exalt you.\" Do not speak against one another. And do not boast about tomorrow: \"You are a mist that appears for a little while and then vanishes. Instead, you ought to say, 'If the Lord is willing, we will live and do this or that.'\"",
    v: [
      ["4:2", "You do not have because you do not ask", "Quarrels come from wanting what we do not have. James says the better way is to ask God, and to ask with right motives (4:3)."],
      ["4:6", "God opposes the proud, but gives grace to the humble", "Quoting Proverbs 3:34. God resists the proud, but there is always more grace for those who humble themselves."],
      ["4:7", "Resist the devil and he will flee from you", "First submit to God, then stand against the devil. He is not stronger than God, and he will run."],
      ["4:8", "Draw near to God and He will draw near to you", "God invites us to come near, with clean hands and a pure heart (Psalm 24:3-4), and He promises to meet us."],
      ["4:10", "Humble yourselves before the Lord, and He will exalt you", "The way up is down. Jesus taught the same: whoever humbles himself will be exalted (Luke 14:11)."],
      ["4:14", "You are a mist that appears for a little while and then vanishes", "Like morning mist that disappears as the sun rises. Our lives are short, so we hold our plans loosely."],
      ["4:15", "If the Lord is willing, we will live and do this or that", "Planning is not wrong; leaving God out of our plans is. Saying \"if the Lord is willing\" keeps us humble and trusting."],
    ],
    bg: [
      ["Traveling merchants", "Merchants traveled from city to city to trade and make a profit. James does not condemn business, but warns against planning as if life were ours to control: \"If the Lord is willing, we will live and do this or that\" (4:15).", "good", ["mooJ", "mcknight"]],
      ["Friends with the world", "The prophets often pictured God's people as a bride and the worship of idols as being unfaithful to her husband (Hosea 1-3; Jeremiah 3). That's where the strong word \"adulteresses\" comes from in 4:4. James isn't writing about marriage there. He's calling people back to the God who loves them.", "strong", ["cam_jas_4"]],
    ],
    w: [["δίψυχος", "dipsychos", "G1374", "double-minded", "Literally \"two-souled,\" a person divided between God and the world. James may have coined the word (1:8; 4:8).", ["bdag", "davids"]]],
    refs: [["PRO.3", "Proverbs 3:34", "Gives grace to the humble"], ["PRO.27", "Proverbs 27:1", "Do not boast about tomorrow"], ["1PE.5", "1 Peter 5:5-9", "Humble yourselves; resist the devil"]],
  },
  5: {
    intro: "James warns rich oppressors who held back workers' wages and lived in luxury: the cries of the workers have reached the Lord. \"Be patient, then, brothers, until the Lord's coming,\" like a farmer waiting for the early and late rains. Remember the prophets and Job's endurance, and \"the Lord is full of compassion and mercy.\" Let your yes be yes and your no be no. \"Is any one of you suffering? He should pray. Is anyone cheerful? He should sing praises.\" If anyone is sick, call the elders to pray and anoint him with oil. \"Confess your sins to each other and pray for each other so that you may be healed. The prayer of a righteous man has great power to prevail,\" like Elijah, who was a man just like us.",
    v: [
      ["5:4", "The wages you withheld from the workmen... the wages cry out", "Rich landowners held back workers' wages. James says those unpaid wages cry out, and the Lord of armies hears."],
      ["5:7", "Be patient, then, brothers, until the Lord's coming", "Farmers wait for the early and late rains before harvest. Believers wait for the Lord's coming with the same patience."],
      ["5:11", "You have heard of Job's perseverance", "Job did not understand his suffering, but he did not let go of God, and in the end God showed how compassionate and merciful He is."],
      ["5:12", "Simply let your Yes be yes, and your No, no", "Echoing Jesus (Matthew 5:37). Christians should be so honest that they never need oaths to be believed."],
      ["5:13", "Is any one of you suffering? He should pray", "Whatever is happening, turn to God: pray when things are hard, sing praise when things are good."],
      ["5:16", "The prayer of a righteous man has great power to prevail", "Confess to each other and pray for each other. Prayer is not a last resort; it accomplishes much."],
      ["5:17", "Elijah was a man just like us", "Elijah was an ordinary person with the same weaknesses we have, yet God answered his prayers (1 Kings 17-18)."],
    ],
    bg: [
      ["Early and late rains", "In Israel the early rains came in October and November to soften the soil for planting, and the late rains in March and April to fill out the grain. Farmers could not hurry them; they had to wait.", "strong", ["davids", "mooJ"]],
      ["Wages, moths and oil", "Wealth was often kept as grain, fine clothes and coins, and moths and rust could ruin it (5:2-3). Day workers needed their pay every evening, and the Law said not to hold it overnight (Leviticus 19:13). Olive oil was used as an everyday medicine, and also as a sign of prayer and blessing (5:14; Luke 10:34).", "strong", ["cam_jas_5"]],
    ],
    refs: [["JOB.42", "Job 42:10-17", "The Lord restores Job"], ["1KI.18", "1 Kings 18:41-45", "Elijah prays for rain"], ["MAT.5", "Matthew 5:37", "Let your yes be yes"], ["MRK.6", "Mark 6:13", "Anointing the sick with oil"]],
  },
});

// Ecclesiastes chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_mesha: { text: "Moabite Stone, World History Encyclopedia", url: "https://www.worldhistory.org/Moabite_Stone_%5BMesha_Stele%5D/" },
  longmanE: "Tremper Longman III, The Book of Ecclesiastes, New International Commentary on the Old Testament (Eerdmans, 1998).",
  eaton: "Michael A. Eaton, Ecclesiastes, Tyndale Old Testament Commentaries (InterVarsity Press, 1983).",
  garrett: "Duane A. Garrett, Proverbs, Ecclesiastes, Song of Songs, New American Commentary 14 (Broadman & Holman, 1993).",
  fox: "Michael V. Fox, A Time to Tear Down and a Time to Build Up: A Rereading of Ecclesiastes (Eerdmans, 1999).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  pul_ecc_1: { text: "Pulpit Commentary on Ecclesiastes 1, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/ecclesiastes/1.htm" },
  ell_ecc_1: { text: "Ellicott's Commentary on Ecclesiastes 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/ecclesiastes/1.htm" },
  web_solomonspools: { text: "Solomon's Pools, Wikipedia", url: "https://en.wikipedia.org/wiki/Solomon%27s_Pools" },
  ell_ecc_2: { text: "Ellicott's Commentary on Ecclesiastes 2, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/ecclesiastes/2.htm" },
  cam_ecc_4: { text: "Cambridge Bible for Schools and Colleges on Ecclesiastes 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ecclesiastes/4.htm" },
  ell_ecc_4: { text: "Ellicott's Commentary on Ecclesiastes 4, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/ecclesiastes/4.htm" },
  pul_ecc_5: { text: "Pulpit Commentary on Ecclesiastes 5, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/ecclesiastes/5.htm" },
  bar_ecc_5: { text: "Barnes' Notes on Ecclesiastes 5, Bible Hub", url: "https://biblehub.com/commentaries/barnes/ecclesiastes/5.htm" },
  cam_ecc_7: { text: "Cambridge Bible for Schools and Colleges on Ecclesiastes 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ecclesiastes/7.htm" },
  ell_ecc_7: { text: "Ellicott's Commentary on Ecclesiastes 7, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/ecclesiastes/7.htm" },
  cam_ecc_9: { text: "Cambridge Bible for Schools and Colleges on Ecclesiastes 9, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ecclesiastes/9.htm" },
  pul_ecc_9: { text: "Pulpit Commentary on Ecclesiastes 9, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/ecclesiastes/9.htm" },
  cam_ecc_10: { text: "Cambridge Bible for Schools and Colleges on Ecclesiastes 10, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ecclesiastes/10.htm" },
  ell_ecc_10: { text: "Ellicott's Commentary on Ecclesiastes 10, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/ecclesiastes/10.htm" },
  cam_ecc_11: { text: "Cambridge Bible for Schools and Colleges on Ecclesiastes 11, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/ecclesiastes/11.htm" },
  ell_ecc_11: { text: "Ellicott's Commentary on Ecclesiastes 11, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/ecclesiastes/11.htm" },
  bar_ecc_12: { text: "Barnes' Notes on Ecclesiastes 12, Bible Hub", url: "https://biblehub.com/commentaries/barnes/ecclesiastes/12.htm" },
  pul_ecc_12: { text: "Pulpit Commentary on Ecclesiastes 12, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/ecclesiastes/12.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["eaton", "garrett"] }, {
  1: {
    intro: "\"These are the words of the Teacher, the son of David, king in Jerusalem.\" \"Futility of futilities! Everything is futile!\" What does a man gain from all his work under the sun? Generations come and go; the sun rises and sets; rivers run to the sea and it is never full. \"There is nothing new under the sun.\" The Preacher set out to explore everything by wisdom and found it like striving after wind.",
    v: [
      ["1:2", "Futility of futilities! Everything is futile!", "The Hebrew word hebel means breath or vapor. Life \"under the sun,\" without God in view, is like mist: here, then gone, and hard to grasp."],
      ["1:3", "Under the sun", "Life seen from an earthly viewpoint; the phrase appears 29 times."],
      ["1:9", "There is nothing new under the sun", "What has been will be again; there is nothing new under the sun. Human life goes in circles like the sun, wind and streams (1:5-7)."],
      ["1:18", "With much wisdom comes much sorrow", "The Teacher searched out wisdom and found that the more you know, the more sorrow you see."],
    ],
    bg: [
      ["\"I... the Preacher was king\"", "Kings of the ancient world had their stories carved in stone. One stone, from the 800s BC, begins, \"I am Mesha,\" and goes on to list all that the king of Moab built. The Teacher starts in much the same way, \"I, the Teacher, was king over Israel in Jerusalem\" (1:12). Then he surprises us. He says that all of it was like chasing the wind (1:14).", "good", ["web_mesha"]],
      ["The Preacher's name", "The writer is called Qoheleth in Hebrew. It means someone who gathers people together, or speaks to them. He calls himself a son of David and king in Jerusalem (1:1), and many readers through the years have taken this to be Solomon. Others think that a later wise man wrote it, speaking as Solomon might have.", "debated", ["pul_ecc_1", "ell_ecc_1"]],
    ],
    w: [["הֶבֶל", "hevel", "H1892", "vapor, breath, vanity", "Literally a breath or mist: something that vanishes quickly and cannot be grasped. It appears 38 times in the book. Translations use \"futility,\" \"vanity,\" \"meaningless,\" or \"fleeting.\"", ["halot", "longmanE"]]],
    why: "Ecclesiastes is called the words of \"the Teacher\" (Qoheleth, \"the Preacher\" in many Bibles), \"son of David, king in Jerusalem,\" but never names Solomon. Scholars discuss who wrote it.",
    views: [
      ["Solomon", "Traditionally the book is credited to Solomon, whose wisdom, wealth and building projects (chapter 2) match the description, writing late in life.", ["garrett", "eaton"]],
      ["A later wise teacher", "Many scholars think a later writer spoke in Solomon's voice as a literary persona to explore whether wisdom, pleasure or riches can give life meaning, noting the Hebrew style and that he speaks of Solomon's reign in the past (1:12).", ["longmanE", "fox"]],
    ],
    differ: "One view says Solomon wrote it. The other says a later writer used Solomon's voice to make the point.",
    common: "All agree the book is inspired Scripture that honestly faces life's frustrations and points to fearing God as the answer.",
    refs: [["ROM.8", "Romans 8:20-21", "The creation was subjected to futility"], ["JAS.4", "James 4:14", "You are a mist that appears for a little while"], ["1KI.4", "1 Kings 4:29-34", "Solomon's wisdom"]],
  },
  2: {
    intro: "The Preacher tests pleasure: laughter, wine, great building projects, gardens, servants, silver and gold, singers. \"Anything my eyes desired, I did not deny myself.\" But when he looked at it all, \"everything to be futile, a pursuit of the wind.\" Wise and fool both die. He hated his work because he must leave it to someone else. Yet he sees that to eat, drink and enjoy work is from the hand of God.",
    v: [
      ["2:10", "Anything my eyes desired, I did not deny myself", "The Teacher tried everything: building, gardens, servants, treasure, music, pleasure. He denied himself nothing he wanted."],
      ["2:11", "A pursuit of the wind", "When he looked at all he had done, it was all a chasing after wind. Nothing under the sun satisfied."],
      ["2:24-25", "Is from the hand of God", "There is nothing better than to eat, drink and find joy in our work. Even these simple joys come from God's hand."],
    ],
    bg: [
      ["Gardens, parks and pleasures", "The Preacher built houses, planted vineyards and made gardens and parks with pools to water the trees (2:4-6), like the great royal gardens of the ancient world. He denied himself no pleasure, \"everything to be futile, a pursuit of the wind\" (2:11).", "good", ["longmanE", "eaton"]],
      ["Pools south of Bethlehem", "He built \"reservoirs to water my groves of flourishing trees\" (2:6). South of Bethlehem there are three huge stone pools that people call Solomon's Pools. They once sent water to Jerusalem. Experts date them many centuries later than Solomon, but they show how much work it took to keep a garden green in a dry land.", "strong", ["web_solomonspools", "ell_ecc_2"]],
    ],
    w: [["פַּרְדֵּס", "pardes", "H6508", "park, orchard", "A Persian loanword for an enclosed garden, the source of our word \"paradise.\" Even the finest garden could not satisfy the heart.", ["halot", "fox"]]],
    refs: [["LUK.12", "Luke 12:16-21", "The rich fool"], ["1TI.6", "1 Timothy 6:17", "God richly provides all things for us to enjoy"]],
  },
  3: {
    intro: "\"To everything there is a season... a time to be born and a time to die... a time to weep and a time to laugh; a time to mourn and a time to dance.\" God has made everything beautiful in its time and \"he has also set eternity in the hearts of men.\" Whatever God does lasts forever. People and animals both die and go to dust.",
    v: [
      ["3:1", "To everything there is a season, and a time for every purpose under heaven", "There is a right time for everything. The poem that follows lists fourteen pairs, from birth and death to war and peace (3:2-8)."],
      ["3:4", "A time to weep and a time to laugh", "Weeping and laughing, mourning and dancing: each has its time, and God is present in every season of life."],
      ["3:11", "He has made everything beautiful in its time", "God has made everything beautiful in its time, even when we cannot yet see how."],
      ["3:11", "He has also set eternity in the hearts of men", "God has put a sense of eternity in the human heart. Nothing in this life fully satisfies, because we were made for more."],
    ],
    refs: [["ROM.8", "Romans 8:28", "All things work together for good"], ["GAL.4", "Galatians 4:4", "When the time had fully come"], ["2CO.4", "2 Corinthians 4:18", "Things not seen are eternal"]],
  },
  4: {
    intro: "The Preacher sees the tears of the oppressed with no one to comfort them. Much work comes from envy. A lonely man works endlessly with no one to share it. \"Two are better than one... if one falls down, his companion can lift him up.\" \"A cord of three strands is not quickly broken.\"",
    v: [
      ["4:1", "They had no comforter", "The Teacher saw the tears of the oppressed, with power on the side of their oppressors, and no one to comfort them."],
      ["4:9-10", "Two are better than one", "Two are better than one. If one falls, the other can help them up. Pity the person who falls with no one to help."],
      ["4:12", "A cord of three strands is not quickly broken", "One person can be overpowered, two can defend themselves, and a cord of three strands is not easily broken. Many weddings use this verse, with God as the third strand."],
    ],
    bg: [
      ["Two are better than one", "\"Two are better than one... For if one falls down, his companion can lift him up\" (4:9-10). Travelers sleeping in the cold desert night kept each other warm (4:11). \"A cord of three strands is not quickly broken\" (4:12) is often read at weddings.", "good", ["longmanE", "garrett"]],
      ["The noise of the powerful", "He saw \"all the oppression taking place under the sun\" and the tears of people with no one to comfort them (4:1). In the empires of that age, most people had no say in how they were ruled. They paid taxes to a king they would never see. The writer doesn't look away from it, and neither does God.", "good", ["cam_ecc_4", "ell_ecc_4"]],
    ],
    refs: [["GEN.2", "Genesis 2:18", "It is not good for the man to be alone"], ["GAL.6", "Galatians 6:2", "Carry one another's burdens"]],
  },
  5: {
    intro: "\"Guard your steps when you go to the house of God.\" Listen more than you speak: \"God is in heaven and you are on earth. So let your words be few.\" Keep your vows. He who loves money will not be satisfied with money. \"As a man came from his mother's womb, so he will depart again.\" Enjoying one's work and food is a gift of God.",
    v: [
      ["5:2", "Let your words be few", "Do not rush to speak before God. He is in heaven and you are on earth, so let your words be few."],
      ["5:5", "It is better not to vow than to make a vow and not fulfill it", "It is better not to make a vow than to make one and not keep it. Promises to God are serious."],
      ["5:10", "He who loves money is never satisfied by money", "Whoever loves money never has enough; whoever loves wealth is never satisfied with what they earn."],
      ["5:19", "This is a gift from God", "When God gives someone wealth and the ability to enjoy it, to accept their lot and be happy in their work, that is a gift of God."],
    ],
    bg: [
      ["Let your words be few", "\"God is in heaven and you are on earth. So let your words be few\" (5:2). If you make a vow, keep it (Deuteronomy 23:21-23). It is better not to vow than to vow and not pay (5:5).", "good", ["longmanE", "eaton"]],
      ["Layers of officials", "\"One official is watched by a superior\" (5:8). Large kingdoms were run by governors, and each one had someone above him and wanted his share. The Persian Empire worked that way. A poor farmer at the bottom paid for all of them. The Preacher says not to be shocked at it. Then he praises a king who cares about the fields (5:9).", "good", ["pul_ecc_5", "bar_ecc_5"]],
    ],
    w: [["נֶדֶר", "neder", "H5088", "vow", "A solemn promise to God, often made in time of trouble. Hannah vowed to give her son to the LORD and kept her word (1 Samuel 1:11, 28).", ["halot", "fox"]]],
    refs: [["MAT.6", "Matthew 6:7", "Do not babble on like pagans"], ["1TI.6", "1 Timothy 6:6-10", "Godliness with contentment"]],
  },
  6: {
    intro: "A man may have riches, honor and a hundred children, yet if he cannot enjoy them, a stillborn child is better off. \"All a man's labor is for his mouth, yet his appetite is never satisfied.\" Who knows what is good for a man during his few years, and what will happen after him?",
    v: [
      ["6:2", "God does not allow him to enjoy them", "A person can have riches, possessions and honor, yet God does not let them enjoy it, and a stranger enjoys it instead. Having is not the same as enjoying."],
      ["6:7", "His appetite is never satisfied", "All our work is for our mouths, yet the appetite is never satisfied."],
      ["6:12", "Who knows what is good for a man?", "Who knows what is good for a person during their few, fleeting days? Only God can answer that."],
    ],
    bg: [["Wealth without enjoyment", "The Preacher sees a man to whom God gives riches and honor but not the ability to enjoy them (6:2). Enjoying what we have is itself a gift from God (5:19).", "good", ["longmanE", "garrett"]]],
    refs: [["JHN.6", "John 6:35", "I am the bread of life"]],
  },
  7: {
    intro: "A series of proverbs. \"A good name is better than fine perfume.\" \"It is better to enter a house of mourning than a house of feasting.\" \"Do not say, 'Why were the old days better than these?'\" \"In the day of prosperity, be joyful, but in the day of adversity, consider this: God has made one of these along with the other.\" \"Surely there is no righteous man on earth who does good and never sins.\"",
    v: [
      ["7:2", "It is better to enter a house of mourning", "It is better to go to a funeral than a party. Death is everyone's end, and the living should take it to heart."],
      ["7:10", "Why were the old days better than these?", "Do not ask why the old days were better. That question does not come from wisdom."],
      ["7:14", "God has made one of these along with the other", "When times are good, be glad; when times are bad, consider that God made both. He is present in every kind of day."],
      ["7:20", "Surely there is no righteous man on earth who does good and never sins", "There is no one on earth who always does right and never sins. Paul makes the same point in Romans 3:10-12."],
    ],
    bg: [
      ["\"Better than\" sayings", "Chapter 7 is full of \"better\" sayings: a good name is better than fine perfume, the house of mourning better than the house of feasting (7:1-2). They are short proverbs like those in the book of Proverbs, but with a sober edge.", "good", ["longmanE", "fox"]],
      ["Perfume and a good name", "The verse is a play on words in Hebrew: a good name, shem, is better than good oil, shemen (7:1). Perfumed oil was a treasure. People used it at parties and to prepare a body for burial. When a woman poured it on Jesus, the whole house was filled with the smell (John 12:3).", "strong", ["cam_ecc_7", "ell_ecc_7"]],
    ],
    refs: [["PRO.22", "Proverbs 22:1", "A good name"], ["ROM.3", "Romans 3:23", "All have sinned"]],
  },
  8: {
    intro: "\"A man's wisdom brightens his face.\" Obey the king's command. No one has power over the day of death. Because judgment against evil is not carried out quickly, people's hearts are set on evil. \"Yet I also know that it will go well with those who fear God.\" No one can discover all the work of God.",
    v: [
      ["8:11", "When the sentence for a crime is not speedily executed", "When punishment for a crime does not come quickly, people's hearts are emboldened to do wrong."],
      ["8:12", "It will go well with those who fear God", "Even if a sinner lives long, the Teacher knows it will go well for those who fear God."],
      ["8:17", "Man is unable to comprehend the work that is done under the sun", "No one can fully understand what God is doing under the sun, however hard they try or however wise they claim to be."],
    ],
    bg: [["Under the king's word", "\"Keep the king's command, I say, because of your oath before God\" (8:2). Life at an ancient royal court was dangerous; a wise person knew when and how to speak. Even so, no one can control the day of death (8:8).", "good", ["longmanE", "eaton"]]],
    refs: [["2PE.3", "2 Peter 3:9", "The Lord is not slow"], ["ROM.11", "Romans 11:33", "Unsearchable are His judgments"]],
  },
  9: {
    intro: "The righteous and wise and their deeds are in the hand of God. One fate comes to all. \"A live dog is better than a dead lion.\" \"Go, eat your bread with joy, and drink your wine with a cheerful heart... Enjoy life with your beloved wife.\" \"Whatever you find to do with your hands, do it with all your might.\" The race is not to the swift; time and chance happen to all. A poor wise man saved a city, but no one remembered him.",
    v: [
      ["9:1", "In God's hands", "The righteous and the wise, and all they do, are in God's hands."],
      ["9:7", "Eat your bread with joy", "Go, eat your food with gladness and drink with a joyful heart, for God has already approved what you do."],
      ["9:10", "Whatever you find to do with your hands, do it with all your might", "Whatever you do, do it with all your strength, because life on earth is short (Colossians 3:23)."],
      ["9:11", "Time and chance happen to all", "The race does not always go to the fastest or the battle to the strongest. Time and chance happen to everyone."],
    ],
    bg: [
      ["Eat your bread with joy", "\"Go, eat your bread with joy, and drink your wine with a cheerful heart... Enjoy life with your beloved wife\" (9:7-9). The ancient Epic of Gilgamesh has a tavern keeper give very similar advice. Ecclesiastes adds that God has already approved your works.", "strong", ["longmanE", "fox"]],
      ["White clothes and oil", "\"Let your garments always be white, and never spare the oil for your head\" (9:8). In a hot, dusty place, white clothes were for holidays, and oil kept hair and skin soft. The singers at Solomon's temple wore white linen on its great day (2 Chronicles 5:12). He is saying to enjoy the good days that God gives.", "strong", ["cam_ecc_9", "pul_ecc_9"]],
    ],
    refs: [["COL.3", "Colossians 3:23", "Work at it with your whole being"], ["JOB.21", "Job 21:23-26", "The same end for everyone"]],
  },
  10: {
    intro: "Proverbs on wisdom and folly. \"As dead flies bring a stench to the perfumer's oil, so a little folly outweighs wisdom and honor.\" \"He who digs a pit may fall into it.\" \"If the axe is dull... more strength must be exerted, but skill produces success.\" \"Through laziness the roof caves in.\"",
    v: [
      ["10:1", "As dead flies bring a stench to the perfumer's oil", "As dead flies make perfume stink, a little foolishness can outweigh much wisdom and honor."],
      ["10:10", "If the axe is dull", "If the axe is dull and not sharpened, you must work much harder. Wisdom helps you succeed with less effort."],
      ["10:18", "Through laziness the roof caves in", "Through laziness the roof sags; through idle hands the house leaks. Neglect has consequences."],
    ],
    bg: [
      ["Dead flies in perfume", "\"As dead flies bring a stench to the perfumer's oil\" (10:1). A precious jar of perfumed oil could be ruined by a few flies. In the same way, a little foolishness can spoil a lot of wisdom and honor.", "good", ["longmanE", "garrett"]],
      ["Snakes in the wall", "\"He who breaches a wall may be bitten by a snake\" (10:8). Field walls were made of loose stones with no mortar, and snakes liked to hide in the gaps. The chapter also mentions snake charmers (10:11), who can still be seen in some countries. Work has its dangers, so it pays to think first.", "good", ["cam_ecc_10", "ell_ecc_10"]],
    ],
    refs: [["PRO.26", "Proverbs 26:27", "He who digs a pit"]],
  },
  11: {
    intro: "\"Cast your bread upon the waters, for after many days you will find it again.\" Give generously; you do not know what disaster may come. \"He who watches the wind will fail to sow.\" You do not know the work of God who makes all things, so sow your seed morning and evening. \"Rejoice, O young man... but know that for all these things God will bring you to judgment.\"",
    v: [
      ["11:1", "Cast your bread upon the waters", "Send your bread out on the waters, and after many days you will find it again. Be generous and willing to take risks for good."],
      ["11:4", "He who watches the wind will fail to sow", "Waiting for perfect conditions means never acting."],
      ["11:9", "Rejoice, O young man... know that for all these things God will bring you to judgment", "Young people, enjoy your youth and follow your heart, but know that God will bring you to account for everything you do."],
    ],
    bg: [
      ["Bread on the waters", "\"Cast your bread upon the waters, for after many days you will find it again\" (11:1). Some read it as sending goods by sea in trade, others as generous giving. Either way: since no one knows the future, be bold and generous (11:2, 6).", "good", ["longmanE", "eaton"]],
      ["When not to watch the wind", "Farmers threw seed by hand, so a strong wind could scatter it, and rain could spoil grain at harvest (11:4). But someone who waits for a perfect day will never plant. No one could check a forecast. Farmers just had to trust God and begin.", "good", ["cam_ecc_11", "ell_ecc_11"]],
    ],
    refs: [["2CO.9", "2 Corinthians 9:6-8", "God loves a cheerful giver"], ["GAL.6", "Galatians 6:9", "We will reap"]],
  },
  12: {
    intro: "\"Remember your Creator in the days of your youth, before the days of adversity come.\" A poetic picture of old age: the keepers of the house tremble, the grinders stop because they are few, the windows grow dim, the almond tree blossoms, until the silver cord is broken and the dust returns to the earth and the spirit to God. The conclusion: \"Fear God and keep His commandments, because this is the whole duty of man.\"",
    v: [
      ["12:1", "Remember your Creator in the days of your youth", "Remember your Creator while you are young, before the hard days of old age come. The poem that follows pictures the body growing old (12:2-7)."],
      ["12:3-5", "Those grinding cease because they are few", "Poetic images of aging: teeth, eyes, white hair."],
      ["12:7", "The spirit returns to God who gave it", "At death the body returns to the dust it came from, and the spirit returns to God who gave it (Genesis 2:7)."],
      ["12:13", "Fear God and keep His commandments", "After all his searching, the Teacher's conclusion: fear God and keep His commandments, for this is the whole duty of every person."],
      ["12:14", "God will bring every deed into judgment", "God will bring every deed into judgment, including every hidden thing, whether good or evil. Nothing is truly meaningless to Him."],
    ],
    bg: [
      ["The answer above the sun", "After testing everything \"under the sun,\" the book ends by looking up to God. Many readers find that its honest frustration prepares the heart for the hope of the gospel.", "good", ["eaton", "garrett"]],
      ["A house growing old", "Many readers see an old person's body in this picture of a house (12:3-5). The keepers that tremble are the hands, the grinders are the teeth, and the windows are the eyes. The almond tree blossoms white like an old person's hair. Others see a storm, or a real house when its people are gone. Both are gentle and a little sad.", "good", ["bar_ecc_12", "pul_ecc_12"]],
    ],
    refs: [["2CO.5", "2 Corinthians 5:10", "We must all appear before the judgment seat"], ["DEU.10", "Deuteronomy 10:12-13", "What does the LORD require?"], ["PSA.71", "Psalm 71:17-18", "From my youth to old age"]],
  },
});

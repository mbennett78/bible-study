// Jeremiah chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_aish_covenant: { text: "Jeremiah 31 and the New Covenant, Aish", url: "https://aish.com/jeremiah-31-and-the-new-covenant/" },
  web_mold: { text: "Rare First Temple Period Mold for Producing Figurines (2026), Friends of the Israel Antiquities Authority", url: "https://www.friendsofiaa.org/news-in-antiquities/2026/7/27/rare-first-temple-period-mold-for-producing-figurines-discovered-at-the-tower-of-david-jerusalem-museum-excavations" },
  web_louvre_mesha: { text: "Stele of Mesha, Louvre Museum", url: "https://collections.louvre.fr/en/ark:/53355/cl010120339" },
  bible3: { text: "The Bible itself, in the verses named in this note", url: "https://biblehub.com/jeremiah/3.htm" },
  com_jeremiah_3_16: { text: "Commentaries on Jeremiah 3:16, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/jeremiah/3-16.htm" },
  com_jeremiah_23_6: { text: "Commentaries on Jeremiah 23:6, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/jeremiah/23-6.htm" },
  dict_zedekiah: { text: "Bible dictionaries on \"Zedekiah\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/z/zedekiah.htm" },
  web_bchron: { text: "Nebuchadnezzar Chronicle, Wikipedia", url: "https://en.wikipedia.org/wiki/Nebuchadnezzar_Chronicle" },
  web_bchron2: { text: "The Babylonian Chronicle, Center for Online Judaic Studies", url: "https://cojs.org/the_babylonian_chronicle_-chronicle_5-_nebuchadnezzar_besieges_jerusalem-_597_bce/" },
  com_jeremiah_31_15: { text: "Commentaries on Jeremiah 31:15, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/jeremiah/31-15.htm" },
  dict_ramah: { text: "Bible dictionaries on \"Ramah\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/r/ramah.htm" },
  thompsonJ: "J. A. Thompson, The Book of Jeremiah, New International Commentary on the Old Testament (Eerdmans, 1980).",
  harrison: "R. K. Harrison, Jeremiah and Lamentations, Tyndale Old Testament Commentaries (InterVarsity Press, 1973).",
  huey: "F. B. Huey Jr., Jeremiah, Lamentations, New American Commentary 16 (Broadman & Holman, 1993).",
  lundbom: "Jack R. Lundbom, Jeremiah, 3 vols., Anchor Bible 21A-C (Doubleday, 1999-2004).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_jer_1: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/1.htm" },
  cam_jer_2: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/2.htm" },
  cam_jer_4: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/4.htm" },
  cam_jer_5: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/5.htm" },
  cam_jer_7: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/7.htm" },
  cam_jer_8: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/8.htm" },
  cam_jer_9: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 9, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/9.htm" },
  cam_jer_13: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 13, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/13.htm" },
  cam_jer_14: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 14, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/14.htm" },
  cam_jer_16: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 16, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/16.htm" },
  cam_jer_18: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 18, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/18.htm" },
  web_execration: { text: "Execration texts, Wikipedia", url: "https://en.wikipedia.org/wiki/Execration_texts" },
  cam_jer_19: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 19, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/19.htm" },
  cam_jer_22: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 22, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/22.htm" },
  cam_jer_25: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 25, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/25.htm" },
  cam_jer_26: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 26, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/26.htm" },
  cam_jer_27: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 27, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/27.htm" },
  web_alyahudu: { text: "Al-Yahudu Tablets, Wikipedia", url: "https://en.wikipedia.org/wiki/Al-Yahudu_Tablets" },
  cam_jer_29: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 29, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/29.htm" },
  cam_jer_32: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 32, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/32.htm" },
  cam_jer_33: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 33, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/33.htm" },
  cam_jer_34: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 34, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/34.htm" },
  cam_jer_35: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 35, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/35.htm" },
  cam_jer_36: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 36, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/36.htm" },
  cam_jer_37: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 37, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/37.htm" },
  cam_jer_38: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 38, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/38.htm" },
  cam_jer_39: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 39, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/39.htm" },
  cam_jer_40: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 40, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/40.htm" },
  cam_jer_41: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 41, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/41.htm" },
  cam_jer_43: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 43, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/43.htm" },
  web_elephantine: { text: "Elephantine papyri, Wikipedia", url: "https://en.wikipedia.org/wiki/Elephantine_papyri_and_ostraca" },
  cam_jer_46: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 46, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/46.htm" },
  cam_jer_48: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 48, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/48.htm" },
  web_mesha: { text: "Mesha Stele, Wikipedia", url: "https://en.wikipedia.org/wiki/Mesha_Stele" },
  cam_jer_50: { text: "Cambridge Bible for Schools and Colleges on Jeremiah 50, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/jeremiah/50.htm" },
  web_babylon: { text: "Babylon, Wikipedia", url: "https://en.wikipedia.org/wiki/Babylon" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["thompsonJ", "huey"] }, {
  1: {
    intro: "Jeremiah, a young priest from Anathoth, is called in the thirteenth year of King Josiah (627 BC). God says, \"Before I formed you in the womb I knew you... I set you apart and appointed you as a prophet to the nations.\" Jeremiah protests, \"I am only a child.\" God touches his mouth: \"I have put My words in your mouth.\" Two visions follow: an almond branch (God is watching over His word) and a boiling pot tipped from the north (disaster coming).",
    v: [
      ["1:5", "Before I formed you in the womb I knew you", "God knew Jeremiah and set him apart as a prophet before he was even born. God's plan for a life begins before birth (Psalm 139:13-16)."],
      ["1:6", "I surely do not know how to speak, for I am only a child!", "Jeremiah protests that he is only a youth and cannot speak well. Like Moses (Exodus 4:10), he learns that God uses unlikely people."],
      ["1:8", "Do not be afraid of them, for I am with you", "God does not promise Jeremiah an easy road. He promises, \"I am with you to deliver you.\" God's presence is the answer to fear."],
      ["1:11-12", "I see a branch of an almond tree... I am watching over My word", "A wordplay: almond (shaqed) and watching (shoqed)."],
    ],
    bg: [
      ["Jeremiah's times", "Jeremiah prophesied for about forty years, from 627 BC through the fall of Jerusalem in 586 BC and beyond. He lived through five kings, the rise of Babylon, and the destruction of the temple.", "strong", ["thompsonJ", "kitchen"]],
      ["A boiling pot from the north", "Israel had a sea on one side and desert on the other, so big armies nearly always came down from the north, even from Babylon in the east. That's why Jeremiah sees a pot tipping over from that direction (1:13). The almond tree (1:11) is the first to bloom there, sometimes as early as January.", "strong", ["cam_jer_1"]],
    ],
    refs: [["PSA.139", "Psalm 139:13-16", "Knit together in the womb"], ["GAL.1", "Galatians 1:15", "Set apart from my mother's womb"], ["EXO.4", "Exodus 4:10-12", "Moses: I am slow of speech"]],
  },
  2: {
    intro: "God remembers Israel's early devotion, \"your love as a bride,\" in the wilderness. But now: \"My people have committed two evils: They have forsaken Me, the fountain of living water, and they have dug their own cisterns—broken cisterns that cannot hold water.\" They have changed their glorious God for idols that cannot help.",
    v: [
      ["2:2", "The devotion of your youth", "God remembers Israel's early love, like a bride following her husband through the wilderness. He longs for that first love again (Revelation 2:4)."],
      ["2:13", "The fountain of living water... broken cisterns", "A spring of fresh, flowing water was the best water there was. Cisterns were pits cut in rock to hold rain, and cracked ones held nothing. Israel traded God for what could never satisfy."],
      ["2:32", "Does a maiden forget her jewelry or a bride her wedding sash?... My people have forgotten Me", "No bride forgets her wedding jewelry, yet God's people have forgotten Him \"days without number.\" They forgot what matters most."],
    ],
    bg: [
      ["Broken cisterns", "\"They have forsaken Me, the fountain of living water, and they have dug their own cisterns—broken cisterns that cannot hold water\" (2:13). A cistern was a pit cut in rock and plastered to store rainwater. A cracked one held only stale mud. Trading a flowing spring for that was foolish.", "strong", ["thompsonJ", "lundbom"]],
      ["Two big neighbors", "Judah was a small land on the road between Egypt and the great powers to the north and east. Its kings kept switching sides to stay safe (2:18, 36). When Jeremiah began, Assyria was fading and Egypt and Babylon were reaching for its lands. He saw Judah's trust move from one empire to the next, but not to God.", "strong", ["cam_jer_2"]],
    ],
    refs: [["JHN.4", "John 4:10-14", "Living water"], ["REV.2", "Revelation 2:4", "You have abandoned your first love"]],
  },
  3: {
    intro: "Judah saw what happened to unfaithful Israel and still did not return. Yet God pleads: \"Return, O faithless Israel... I will no longer look on you with anger, for I am merciful.\" \"I will give you shepherds after My own heart.\" One day the ark will not be missed, for Jerusalem will be called the throne of the LORD.",
    v: [
      ["3:12", "Return, O faithless Israel... I am merciful", "Even to faithless Israel in the north, God calls, \"Return... I am merciful.\" The door is still open."],
      ["3:15", "Shepherds after My own heart", "God promises shepherds after His own heart who will feed the people with knowledge and understanding. Good leaders teach."],
      ["3:22", "Return, O faithless children, and I will heal your faithlessness", "\"Return, O faithless children, and I will heal your faithlessness.\" God does more than forgive; He heals the heart that keeps wandering."],
    ],
    bg: [["What happened to the ark?", "Jeremiah says a day will come when no one will miss the ark of the covenant (3:16). After Babylon burned the temple in 586 BC, the Bible's story never tells where the ark went. It is not on the list of things that were carried away (2 Kings 25:13-17). People have told many stories about it, but nobody knows.", "silent", ["bible3", "com_jeremiah_3_16"]]],
    w: [["שׁוּב", "shuv", "H7725", "to turn, return, repent", "One of Jeremiah's key words, used over a hundred times in the book. \"Return, O faithless children, and I will heal your faithlessness\" (3:22). Repenting means turning around and coming back to God.", ["halot", "thompsonJ"]]],
    refs: [["HOS.14", "Hosea 14:1-4", "Return to the LORD"], ["LUK.15", "Luke 15:20", "The father ran"]],
  },
  4: {
    intro: "\"Break up your unplowed ground, and do not sow among the thorns. Circumcise yourselves to the LORD.\" A lion has come out from the north. Jeremiah feels the anguish: \"My anguish, my anguish!\" He sees the land returned to emptiness, \"formless and void,\" as before creation.",
    v: [
      ["4:3", "Break up your unplowed ground", "Fallow ground is hard, unplowed soil. Like a farmer breaking it up before planting, the people must soften their hearts to receive God's word (Hosea 10:12)."],
      ["4:4", "Circumcise yourselves to the LORD", "A changed heart, not just an outward sign."],
      ["4:19", "My anguish, my anguish!", "\"My anguish, my anguish!\" Jeremiah feels in his own body the pain that is coming on his people."],
      ["4:23", "Formless and void", "\"Formless and void\" are the words of Genesis 1:2. Jeremiah pictures judgment as creation coming undone."],
    ],
    bg: [
      ["Circumcise your hearts", "\"Circumcise yourselves to the LORD, and remove the foreskins of your hearts\" (4:4). The outward sign of the covenant meant nothing without an inward change (Deuteronomy 10:16; Romans 2:29). The chapter warns of a destroyer coming from the north, which proved to be Babylon.", "good", ["thompsonJ", "huey"]],
      ["A watchman from Dan", "News of an invasion would come first from Dan, in the far north, then from the hills of Ephraim, and then to Jerusalem (4:15). Trumpets were blown so that farmers could run for the walled towns. Women in that day used dark eye paint, and Jeremiah pictures the city dressing up for lovers who won't come (4:30).", "strong", ["cam_jer_4"]],
    ],
    refs: [["HOS.10", "Hosea 10:12", "Break up your unplowed ground"], ["ROM.2", "Romans 2:29", "Circumcision of the heart"], ["GEN.1", "Genesis 1:2", "Formless and void"]],
  },
  5: {
    intro: "God tells Jeremiah to search the streets of Jerusalem. If he can find even one person who is honest, God will forgive the city. He tries the poor and then the leaders, and finds no one. An army will come from far away. The prophets tell lies and the priests go along with it, and the saddest part is that the people like it that way.",
    v: [
      ["5:1", "If you can find a single person", "God says to search Jerusalem's streets for one person who does justice and seeks truth, and He will pardon the city. It recalls Abraham pleading for Sodom (Genesis 18:22-32)."],
      ["5:22", "The One who set the sand as the boundary for the sea", "God set the sand as a boundary that the sea, for all its roaring, cannot cross. The sea obeys God, but His people do not."],
      ["5:31", "My people love it so!", "The prophets lie, the priests rule by their own power, \"my people love it so.\" People often prefer comfortable lies to hard truth (2 Timothy 4:3)."],
    ],
    bg: [
      ["Looking for one just person", "\"Go up and down the streets of Jerusalem... if you can find a single person, anyone who acts justly\" (5:1). It recalls Abraham pleading for Sodom for the sake of ten righteous people (Genesis 18:32).", "good", ["huey", "thompsonJ"]],
      ["A people from far away", "The army in 5:15 speaks a language no one knows and has emptied quiver after quiver. Babylon was hundreds of miles off by road. Most people in Jerusalem thought it couldn't happen to them (5:12). It did, about twenty years later.", "good", ["cam_jer_5"]],
    ],
    refs: [["GEN.18", "Genesis 18:23-32", "Abraham pleads for Sodom"], ["2TI.4", "2 Timothy 4:3", "Teachers to tickle their ears"]],
  },
  6: {
    intro: "An army is coming from the north, and Jerusalem is told to get ready. The leaders keep saying, \"Peace, peace,\" when there is no peace. God tells the people to stop at the crossroads and ask for the old, good way: \"Then walk in it, and you will find rest for your souls.\" They say that they won't.",
    v: [
      ["6:14", "Peace, peace, when there is no peace at all", "False prophets told the people all was well, \"Peace, peace,\" when there was no peace. Their comfort was like a bandage on a deep wound."],
      ["6:16", "Ask for the ancient paths... you will find rest for your souls", "Stand at the crossroads, look for the ancient paths where the good way is, and walk in it, \"and you will find rest for your souls.\" Jesus echoes these words in Matthew 11:29."],
      ["6:27", "I have appointed you to examine My people like ore", "God made Jeremiah a tester of metals, to test the people the way silver is tested in the fire. The verdict: rejected silver (6:30)."],
    ],
    bg: [["The ancient paths", "False prophets said \"Peace, peace\" when there was no peace (6:14). God told the people to \"ask for the ancient paths: 'Where is the good way?' Then walk in it, and you will find rest for your souls\" (6:16). Jesus echoed these words: \"you will find rest for your souls\" (Matthew 11:29).", "strong", ["thompsonJ", "lundbom"]]],
    refs: [["MAT.11", "Matthew 11:28-29", "Rest for your souls"], ["EZK.13", "Ezekiel 13:10", "Peace when there is no peace"]],
  },
  7: {
    intro: "Jeremiah stands at the temple gate. The people chant, \"This is the temple of the LORD,\" as if the building guarantees safety while they steal, murder, commit adultery and worship Baal. \"Has this house, which bears My Name, become a den of robbers in your sight?\" God reminds them of Shiloh, where the tabernacle once stood and was destroyed.",
    v: [
      ["7:4", "This is the temple of the LORD", "The people kept repeating \"This is the temple of the LORD\" as if the building guaranteed their safety. They trusted a building instead of God."],
      ["7:11", "A den of robbers", "Jesus quoted this when He cleared the temple."],
      ["7:12", "Go now to the place in Shiloh", "Shiloh once held the tabernacle, but God let it be destroyed because of Israel's sin (Psalm 78:60). God's house can be lost when His people turn from Him."],
      ["7:23", "Obey Me, and I will be your God", "\"Obey Me, and I will be your God, and you will be My people.\" That is what God wanted from the beginning, not sacrifices alone."],
    ],
    bg: [
      ["The temple sermon", "Jeremiah stood at the temple gate and warned that the building would not save people who stole, murdered and worshiped idols (7:9-11). God pointed to Shiloh, where the tabernacle once stood and which lay in ruins (7:12). Jesus quoted 7:11, \"a den of robbers,\" when He cleared the temple (Matthew 21:13).", "strong", ["thompsonJ", "huey"]],
      ["\"The temple of the LORD\"", "A hundred years earlier Jerusalem had been saved from Assyria (2 Kings 19). Many decided that no enemy could ever take the city, because the temple was there. They said \"the temple of the LORD\" three times, like a charm (7:4). Jeremiah had the hard job of saying that a building couldn't protect them.", "strong", ["cam_jer_7"]],
      ["A recent find: a mold for clay figures", "Small clay figures of women are often found in homes from Jeremiah's Jerusalem. In July 2026 archaeologists announced the first mold for making their faces ever found in the city. No one is sure what the figures were for. Some link them to a goddess, and others think of a blessing for the home or even toys. Jeremiah speaks of families baking cakes for the Queen of Heaven (7:18).", "good", ["web_mold"]],
    ],
    refs: [["MAT.21", "Matthew 21:13", "A robbers' den"], ["JER.26", "Jeremiah 26", "The response to this sermon"], ["1SA.4", "1 Samuel 4", "Shiloh and the ark lost"]],
  },
  8: {
    intro: "Even the stork knows her seasons, but God's people do not know His ways. They say, \"We are wise,\" but reject the word of the LORD. \"The harvest has passed, the summer has ended, but we have not been saved.\" Jeremiah grieves: \"Is there no balm in Gilead? Is no physician there?\"",
    v: [
      ["8:7", "Even the stork in the sky knows her appointed seasons", "The stork, the turtledove and the swift know the seasons to migrate. Creation obeys its Maker, but God's people do not know His ways."],
      ["8:20", "The harvest has passed, the summer has ended, but we have not been saved", "\"The harvest has passed, the summer has ended, but we have not been saved.\" The season for rescue has passed, and it is too late."],
      ["8:22", "Is there no balm in Gilead?", "The spiritual \"Is there no balm in Gilead?\" answers yes."],
    ],
    bg: [
      ["A balm in Gilead", "\"Is there no balm in Gilead? Is no physician there?\" (8:22). Gilead, east of the Jordan, was famous for a healing resin traded as far as Egypt (Genesis 37:25). The African American spiritual \"Is there no balm in Gilead?\" answers Jeremiah's question with Christ.", "strong", ["thompsonJ", "harrison"]],
      ["Harvest is past", "Grain was gathered from April to June, then grapes, figs and olives through the summer. If the grain failed, people still hoped for the fruit. \"The harvest has passed, the summer has ended, but we have not been saved\" (8:20) means that the last hope was gone. Jeremiah's own heart was breaking as he said it.", "strong", ["cam_jer_8"]],
    ],
    refs: [["ISA.1", "Isaiah 1:3", "The ox knows its owner"], ["LUK.19", "Luke 19:41-44", "Jesus weeps over Jerusalem"]],
  },
  9: {
    intro: "\"Oh, that my head were a spring of water, and my eyes a fountain of tears! I would weep day and night.\" Jeremiah is known as the weeping prophet. Everyone deceives his neighbor. Call the mourning women. \"Let not the wise man boast in his wisdom... but let him who boasts boast in this, that he understands and knows Me, that I am the LORD, who exercises loving devotion, justice and righteousness on the earth.\"",
    v: [
      ["9:1", "I would weep day and night", "Jeremiah wishes his head were a spring of water so he could weep day and night for his people. That is why he is called the weeping prophet."],
      ["9:23-24", "Let him who boasts boast in this, that he understands and knows Me", "Do not boast of wisdom, strength or riches, but that you understand and know God. Paul quotes this in 1 Corinthians 1:31."],
      ["9:24", "Justice and righteousness on the earth", "God delights in lovingkindness, justice and righteousness on the earth. Knowing Him means loving what He loves."],
    ],
    bg: [
      ["What to boast about", "\"Let not the wise man boast in his wisdom... but let him who boasts boast in this, that he understands and knows Me\" (9:23-24). Paul draws on these verses: \"Let him who boasts, boast in the Lord\" (1 Corinthians 1:31; 2 Corinthians 10:17).", "strong", ["thompsonJ", "lundbom"]],
      ["Women who led the crying", "Families hired skilled women to sing and weep at funerals, so that others could let out their grief (9:17-20). They still did in Jesus' day (Matthew 9:23). Jeremiah says to send for them and to teach the songs to their daughters, because there will be so much to mourn.", "strong", ["cam_jer_9"]],
    ],
    refs: [["1CO.1", "1 Corinthians 1:31", "Let him who boasts, boast in the Lord"], ["LAM.1", "Lamentations 1:16", "My eyes flow with tears"]],
  },
  10: {
    intro: "Do not learn the way of the nations. Their idols are like scarecrows in a cucumber field; they cannot speak or walk and must be carried. \"There is none like You, O LORD; You are great.\" God made the earth by His power. \"I know, O LORD, that a man's way is not his own.\"",
    v: [
      ["10:5", "Like scarecrows in a cucumber patch", "Idols are like scarecrows in a cucumber patch: they cannot speak and must be carried. There is no reason to fear them."],
      ["10:10", "The LORD is the true God; He is the living God", "\"The LORD is the true God; He is the living God and eternal King.\" Unlike idols, God is real and alive."],
      ["10:23", "A man's way is not his own", "\"A man's way is not his own.\" We cannot direct our own steps well. We need God's guidance (Proverbs 16:9)."],
    ],
    bg: [["A verse in Aramaic", "Jeremiah 10:11 is written in Aramaic, the international language of the day, probably so it could be said directly to foreigners: \"These gods, who have made neither the heavens nor the earth, will perish.\"", "strong", ["thompsonJ", "lundbom"]]],
    refs: [["ISA.44", "Isaiah 44:9-20", "The folly of idols"], ["PSA.115", "Psalm 115:4-8", "Idols that cannot speak"], ["PRO.16", "Proverbs 16:9", "The LORD determines his steps"]],
  },
  11: {
    intro: "God reminds Judah of His covenant: \"Listen to My voice... and you will be My people, and I will be your God.\" But they broke it, and their gods are as many as their cities. God tells Jeremiah not to pray for them. Then Jeremiah learns that the men of his own hometown, Anathoth, plot to kill him: \"I was like a gentle lamb led to slaughter.\"",
    v: [
      ["11:4", "Obey Me, and do everything I command you", "When God brought Israel out of Egypt, His covenant came down to this: \"Saying, 'Obey Me, and do everything I command you'.\""],
      ["11:14", "Do not pray for these people", "God tells Jeremiah not to pray for the people (also 7:16; 14:11). It is a sobering sign that judgment has been decided."],
      ["11:19", "Like a gentle lamb led to slaughter", "The men of Jeremiah's own hometown, Anathoth, were plotting to kill him (11:21). He was like a gentle lamb led to the slaughter, words echoed in Isaiah 53:7."],
    ],
    bg: [["A plot in his hometown", "Jeremiah learned that men of Anathoth, his own hometown, planned to kill him (11:21). \"I was like a gentle lamb led to slaughter\" (11:19). Jesus too was rejected in His hometown (Luke 4:29).", "good", ["huey", "thompsonJ"]]],
    refs: [["ISA.53", "Isaiah 53:7", "Like a lamb to the slaughter"], ["LUK.4", "Luke 4:24-29", "No prophet is accepted in his hometown"]],
  },
  12: {
    intro: "Jeremiah asks, \"Why does the way of the wicked prosper?\" God answers with a challenge: \"If you have raced with men on foot and they have worn you out, how can you compete with horses?\" Harder days are coming. Yet God promises compassion even to neighboring nations if they learn His ways.",
    v: [
      ["12:1", "Why does the way of the wicked prosper?", "\"Why does the way of the wicked prosper?\" Jeremiah brings his honest question straight to God, as Job and Habakkuk did."],
      ["12:5", "How can you compete with horses?", "God answers: if racing men on foot has tired you, how will you compete with horses? Harder days are coming, and God is strengthening him for them."],
      ["12:15-16", "If they will diligently learn the ways of My people", "Even the nations that harmed Israel will be shown compassion if they learn the ways of God's people. There is hope for the nations."],
    ],
    bg: [["Running with horses", "Jeremiah asked, \"Why does the way of the wicked prosper?\" (12:1). God answered with a harder question: \"If you have raced with men on foot and they have worn you out, how can you compete with horses?\" (12:5). Worse trials were coming, and Jeremiah needed strength for them.", "good", ["thompsonJ", "huey"]]],
    refs: [["PSA.73", "Psalm 73", "The prosperity of the wicked"], ["HAB.1", "Habakkuk 1:2-4", "How long?"]],
  },
  13: {
    intro: "God has Jeremiah buy a linen belt, wear it, then hide it in a rock crevice by the Euphrates. Later it is ruined, \"of no use at all.\" So Judah, which God bound to Himself to be His glory, has become worthless through pride. \"Can the Ethiopian change his skin, or the leopard his spots? Neither are you able to do good—you who are accustomed to doing evil.\"",
    v: [
      ["13:11", "So I have made the whole house of Israel... cling to Me", "A linen waistband clings close to the body. God meant His people to cling to Him that closely, for His praise and glory."],
      ["13:15", "Listen and give heed. Do not be arrogant", "\"Listen and give heed. Do not be arrogant, for the LORD has spoken.\" Pride keeps people from hearing God."],
      ["13:23", "Can the Ethiopian change his skin or the leopard his spots?", "\"Can the Ethiopian change his skin or the leopard his spots?\" People used to doing evil cannot change their own hearts. Only God can give a new heart (31:33)."],
    ],
    bg: [
      ["The ruined linen belt", "God told Jeremiah to hide a linen belt by the Perath and later dig it up, ruined (13:4-7). Perath usually means the Euphrates, a trip of hundreds of miles. Some scholars think it was Parah, a town near Anathoth (Joshua 18:23). Readers differ, but the lesson is the same: a proud people, once close to God, had become useless.", "good", ["thompsonJ", "lundbom", "harrison"]],
      ["The king and his mother", "\"Say to the king and to the queen mother\" (13:18) are probably young King Jehoiachin and his mother Nehushta. A king's mother held a high place at court. He ruled only three months before Babylon took them both away in 597 BC (2 Kings 24:8-15).", "strong", ["cam_jer_13"]],
    ],
    refs: [["EZK.36", "Ezekiel 36:26", "A new heart"], ["ROM.7", "Romans 7:18-25", "Who will rescue me"]],
  },
  14: {
    intro: "A terrible drought: cisterns are empty, the ground is cracked, even the deer abandons her fawn. Jeremiah prays, \"Although our iniquities testify against us, O LORD, act for the sake of Your name... O LORD, and we are called by Your name. Do not forsake us!\" False prophets promise peace. Jeremiah weeps night and day.",
    v: [
      ["14:7", "Act for the sake of Your name", "\"Although our iniquities testify against us, O LORD, act for the sake of Your name.\" The prayer appeals not to their goodness but to God's own character."],
      ["14:9", "We are called by Your name; do not forsake us", "\"We are called by Your name; do not forsake us!\" Belonging to God is the people's only hope."],
      ["14:22", "Can the worthless idols of the nations bring rain?", "During a terrible drought, Jeremiah asks whether any idol can bring rain. Only the LORD sends rain and showers."],
    ],
    bg: [
      ["Do not pray for them", "During a drought, God told Jeremiah, \"Do not pray for the well-being of this people\" (14:11; also 7:16). Judgment was set. Jeremiah kept pleading anyway (14:19-22), and his tears show how much he loved them.", "good", ["huey", "thompsonJ"]],
      ["When the rain stops", "Israel had no great river like the Nile. Everything depended on rain from fall to spring. The rich send servants to dry cisterns, farmers cover their heads, and even a deer leaves her newborn because there is no grass (14:3-5). Jeremiah looks closely at how a drought hurts everyone.", "strong", ["cam_jer_14"]],
    ],
    refs: [["1KI.17", "1 Kings 17:1", "No rain in Elijah's day"], ["DAN.9", "Daniel 9:18-19", "For Your sake, O my God"]],
  },
  15: {
    intro: "God says even Moses and Samuel could not turn His judgment now. Jeremiah laments that he was ever born: everyone curses him. \"Your words were found, and I ate them. Your words became my joy and my heart's delight.\" Yet he feels God has become like a deceptive stream. God answers: \"If you return, I will restore you... I am with you to save you.\"",
    v: [
      ["15:1", "Even if Moses and Samuel should stand before Me", "Even if Moses and Samuel, Israel's greatest intercessors, prayed for this people, God would not turn back judgment."],
      ["15:16", "Your words were found and I ate them", "\"Your words were found, and I ate them. Your words became my joy.\" God's word fed Jeremiah's soul (Ezekiel 3:1-3)."],
      ["15:19", "If you return, I will restore you", "When Jeremiah grows bitter, God says, \"If you return, I will restore you.\" God restores His discouraged servant."],
      ["15:20", "I am with you to save and deliver you", "God renews the promise He made at Jeremiah's call (1:18-19): \"I am with you to save you and deliver you.\""],
    ],
    bg: [["Words that became joy", "\"Your words were found, and I ate them. Your words became my joy\" (15:16). Chapters 11 to 20 contain Jeremiah's personal prayers of complaint, often called his \"confessions.\" They show a prophet who struggled honestly with God.", "good", ["thompsonJ", "lundbom"]]],
    refs: [["EZK.3", "Ezekiel 3:1-3", "Eat this scroll"], ["REV.10", "Revelation 10:9-10", "Sweet as honey"]],
  },
  16: {
    intro: "God tells Jeremiah not to marry or have children, not to attend funerals or feasts, as signs of the coming disaster. Yet hope breaks in: days are coming when people will no longer speak of the exodus from Egypt but of God bringing Israel back from the land of the north. \"O LORD, my strength and my fortress.\"",
    v: [
      ["16:2", "You must not marry or have sons or daughters in this place", "God tells Jeremiah not to marry or have children, because terrible days are coming. Even his lonely life became a sign to the people."],
      ["16:14-15", "A new exodus", "One day people will speak less of the exodus from Egypt than of God bringing Israel home from the north. The return from exile will be a new exodus."],
      ["16:19", "O LORD, my strength and my fortress", "\"O LORD, my strength and my fortress, my refuge in the day of distress.\" Jeremiah also sees nations coming to God from the ends of the earth."],
    ],
    bg: [
      ["A life that preached", "God told Jeremiah not to marry or have children, and not to attend funerals or feasts (16:2, 5, 8). His lonely life was a sign: such joys were about to end in Judah. Yet the chapter also promises a new exodus, greater than the first (16:14-15).", "good", ["huey", "thompsonJ"]],
      ["Food for people in mourning", "After a funeral, neighbors brought bread and a cup of wine to the family, since they had no heart to cook (16:7). Jeremiah was told not to do even that. People would have noticed and asked why. In a small town, staying home from weddings and funerals was a sermon in itself.", "strong", ["cam_jer_16"]],
    ],
    refs: [["1CO.7", "1 Corinthians 7:26-32", "Present distress"], ["ISA.43", "Isaiah 43:18-19", "Do not remember former things"]],
  },
  17: {
    intro: "Judah's sin is written with an iron pen on their hearts. \"Cursed is the man who trusts in mankind... Blessed is the man who trusts in the LORD... He is like a tree planted by the waters.\" \"The heart is deceitful above all things and beyond cure. Who can understand it? I, the LORD, search the heart.\" \"Heal me, O LORD, and I will be healed.\" Keep the Sabbath holy.",
    v: [
      ["17:7-8", "He is like a tree planted by the waters", "The one who trusts the LORD is like a tree planted by the water, with green leaves even in drought (Psalm 1:3). Trust keeps us alive in dry seasons."],
      ["17:9", "The heart is deceitful above all things and beyond cure", "\"The heart is deceitful above all things and beyond cure.\" We cannot fully trust our own hearts."],
      ["17:10", "I, the LORD, search the heart", "God searches the heart and tests the mind. He knows us fully and judges fairly."],
      ["17:14", "Heal me, O LORD, and I will be healed", "\"Heal me, O LORD, and I will be healed; save me and I will be saved.\" Only God can truly heal and save us."],
    ],
    bg: [["The deceitful heart", "\"The heart is deceitful above all things and beyond cure. Who can understand it?\" (17:9). Just before, Jeremiah contrasts the one who trusts in man, like a bush in the desert, with the one who trusts in the LORD, like a tree planted by water (17:5-8; compare Psalm 1).", "strong", ["thompsonJ", "huey"]]],
    refs: [["PSA.1", "Psalm 1:3", "A tree planted by streams of water"], ["PSA.139", "Psalm 139:23", "Search me, O God"], ["MRK.7", "Mark 7:21-23", "From the heart come evil thoughts"]],
  },
  18: {
    intro: "God sends Jeremiah to the potter's house. The clay pot is spoiled, so the potter remakes it into another vessel. \"Can I not treat you as this potter treats his clay?... Just like clay in the potter's hand, so are you in My hand.\" If a nation turns from evil, God relents. But the people say, \"It is hopeless,\" and plot against Jeremiah.",
    v: [
      ["18:4", "So he formed it into another vessel", "When the clay was spoiled in his hands, the potter did not throw it away but shaped it into another pot. God can remake a spoiled life."],
      ["18:6", "Just like clay in the potter's hand", "Like clay in the potter's hand, Israel is in God's hand. God shapes nations and people (Romans 9:21)."],
      ["18:8", "If that nation... turns from its evil, then I will relent", "If a nation God warned turns from its evil, God will relent. God's warnings are invitations to repent (Jonah 3:10)."],
    ],
    bg: [
      ["At the potter's house", "Jeremiah watched a potter remake a spoiled vessel into another (18:1-6). \"Just like clay in the potter's hand, so are you in My hand.\" The 1907 hymn \"Have Thine Own Way, Lord\" by Adelaide Pollard draws on this passage: \"Thou art the Potter, I am the clay.\"", "strong", ["thompsonJ", "harrison"]],
      ["A potter and his wheel", "Potters used two stone wheels joined by a post. The foot turned the lower one, and the upper one held the clay. Clay pots were in every kitchen, and the potters' shops were near the valley south of the city. If a pot went wrong, the clay was still good. The potter pressed it down and began again.", "strong", ["cam_jer_18"]],
    ],
    refs: [["ISA.64", "Isaiah 64:8", "We are the clay"], ["ROM.9", "Romans 9:20-21", "The potter has a right over the clay"], ["JON.3", "Jonah 3:10", "God relented"]],
  },
  19: {
    intro: "Jeremiah buys a clay jar, takes elders to the Valley of Ben-hinnom where children were burned to Baal, and smashes the jar: \"I will shatter this nation and this city, like one shatters a potter's jar that can never again be repaired.\" The valley will be called the Valley of Slaughter.",
    v: [
      ["19:5", "To burn their children in the fire", "In the Valley of Ben-hinnom, people burned their children as offerings to Baal. The later name Gehenna, used for hell, comes from this valley."],
      ["19:11", "Beyond repair", "Jeremiah smashed a clay jar in front of the leaders. A broken jar cannot be mended, and the coming judgment would be just as final."],
    ],
    bg: [
      ["The Valley of Hinnom", "The valley south of Jerusalem, Ge-Hinnom, was where children were sacrificed. Its name became Gehenna, the word Jesus used for hell.", "strong", ["thompsonJ", "lundbom"]],
      ["A broken jar", "Once a clay jar is baked, it can't be reshaped. If it smashes, it's done. Jeremiah broke one in front of the elders at the dump where people threw broken pottery (19:1-2, 10-11). In Egypt, too, people broke pots with enemies' names on them as a way of cursing them, so everyone understood.", "good", ["web_execration", "cam_jer_19"]],
    ],
    refs: [["2KI.23", "2 Kings 23:10", "Josiah defiles Topheth"], ["MAT.10", "Matthew 10:28", "Gehenna"]],
  },
  20: {
    intro: "Pashhur the priest beats Jeremiah and puts him in stocks. Released, Jeremiah renames him \"Terror on every side.\" Then Jeremiah pours out his heart: he is mocked all day. If he says he won't speak God's word anymore, \"his message becomes a fire burning in my heart, shut up in my bones.\" He praises God, then curses the day he was born.",
    v: [
      ["20:7", "I am a laughingstock all day long", "Beaten and put in the stocks by the priest Pashhur (20:2), Jeremiah says he has become a laughingstock. Faithfulness cost him dearly."],
      ["20:9", "His message becomes a fire burning in my heart, shut up in my bones", "Jeremiah tries to stop speaking God's word, but it is like a fire shut up in his bones. He cannot hold it in."],
      ["20:11", "The LORD is with me like a fearsome warrior", "\"The LORD is with me like a fearsome warrior.\" In the middle of his complaint, Jeremiah's courage returns."],
      ["20:14", "Cursed be the day I was born!", "Right after praising God, Jeremiah curses the day he was born (compare Job 3). The Bible is honest about a believer's despair."],
    ],
    bg: [["Fire in his bones", "The priest Pashhur had Jeremiah beaten and put in the stocks overnight (20:2). Afterward Jeremiah said he wanted to stop speaking for God, but \"his message becomes a fire burning in my heart, shut up in my bones\" (20:9). He could not keep quiet.", "good", ["thompsonJ", "lundbom"]]],
    refs: [["JOB.3", "Job 3", "Job curses his birth"], ["ACT.4", "Acts 4:20", "We cannot stop speaking"]],
  },
  21: {
    intro: "During Babylon's siege, King Zedekiah sends to Jeremiah hoping God will work a miracle as in the past. Jeremiah answers that God Himself will fight against the city. \"I set before you the way of life and the way of death\": those who surrender to Babylon will live.",
    v: [
      ["21:2", "Perhaps the LORD will perform for us something like all His past wonders", "Hoping for a miracle without repentance."],
      ["21:8", "The way of life and the way of death", "God sets before the people the way of life and the way of death, just as Moses did (Deuteronomy 30:15). Surrender to Babylon now means life."],
      ["21:1", "Pashhur son of Malchijah", "A different Pashhur from the priest who put Jeremiah in the stocks (20:1-2). This one later wants Jeremiah dead (38:1-4)."],
      ["21:9", "He will retain his life like a spoil of war", "Staying alive is the only prize left. Surrender to Babylon means life."],
      ["21:12", "Administer justice every morning", "Kings heard cases in the morning (2 Samuel 15:2). Even now God calls the king to do justice before it is too late."],
    ],
    bg: [["The siege of 588 BC", "Nebuchadnezzar's army surrounded Jerusalem in Zedekiah's ninth year, about 588 BC (2 Kings 25:1). Letters on pottery found at Lachish, written by a Judean officer during the same campaign, say they can no longer see the signals of Azekah, one of the last cities still standing (Jeremiah 34:7).", "strong", ["kitchen", "lundbom"]]],
    refs: [["DEU.30", "Deuteronomy 30:15-19", "Life and death set before you"], ["2KI.25", "2 Kings 25", "Jerusalem falls"]],
  },
  22: {
    intro: "Jeremiah speaks to the kings of Judah: \"Administer justice and righteousness. Rescue the victim of robbery.\" He rebukes King Jehoiakim for building a palace with unpaid labor and compares him with his father Josiah: \"He took up the cause of the poor and needy, and so it went well with him. Is this not what it means to know Me?\" Jehoiachin (Coniah) will be written down childless as to the throne.",
    v: [
      ["22:13", "Woe to him who builds his palace by unrighteousness", "King Jehoiakim built a grand palace using his neighbors' labor without paying them. His father Josiah cared for the poor, and God says, \"Is this not what it means to know Me?\" (22:16)."],
      ["22:16", "Is this not what it means to know Me?", "Knowing God shows in caring for the needy."],
      ["22:30", "Enroll this man as childless", "No son of his would sit on David's throne."],
    ],
    why: "Jeremiah 22:30 says no descendant of Jehoiachin will rule on David's throne, yet Matthew 1:12 lists Jehoiachin (Jeconiah) in Jesus' ancestry. Scholars discuss how these fit together.",
    views: [
      ["Joseph's legal line, Mary's natural line", "Many note that Matthew traces Joseph's legal line, while Jesus was not Joseph's biological son, and that Luke traces another branch of David's family, so the curse on Jehoiachin's physical descendants is not broken.", ["huey", "harrison"]],
      ["Judgment later softened", "Others point out that the curse applied to Jehoiachin's own sons in his lifetime, and that God later honored his grandson Zerubbabel (Haggai 2:23), showing God's grace beyond judgment.", ["thompsonJ", "lundbom"]],
    ],
    differ: "One view says the curse still stands, and Jesus isn't under it because Joseph was not His father by birth. The other says the curse was only for Jehoiachin's own time, and God later lifted it.",
    common: "All agree that God kept His promise to David through Jesus, and that Jehoiachin's own sons did not reign.",
    bg: [
      ["Enroll this man as childless", "God said of King Jehoiachin (Coniah) that none of his descendants would sit on David's throne (22:30). Matthew's genealogy lists him (Matthew 1:12) in Joseph's line. Many interpreters note that Jesus was Joseph's legal heir but not his physical son, so the curse did not block His kingship.", "good", ["thompsonJ", "harrison"]],
      ["A palace built without pay", "King Jehoiakim built himself a big house with cedar panels and red paint and didn't pay the workers (22:13-14), while the country was paying heavy taxes to Egypt. Jeremiah compares him with his father, Josiah, who lived well too but took care of the poor (22:15-16).", "strong", ["cam_jer_22"]],
    ],
    refs: [["MAT.1", "Matthew 1:11-12", "Jeconiah in Jesus' genealogy"], ["HAG.2", "Haggai 2:23", "Zerubbabel like a signet ring"], ["MIC.6", "Micah 6:8", "To act justly, to love mercy"]],
  },
  23: {
    intro: "\"Woe to the shepherds who destroy and scatter the sheep of My pasture!\" God Himself will gather the remnant. \"Behold, the days are coming... when I will raise up for David a righteous Branch... and this is His name by which He will be called, 'The LORD our righteousness.'\" Then a long warning against false prophets: \"Is not My word like fire?... and like a hammer that smashes a rock?\"",
    v: [
      ["23:5", "A righteous Branch", "A promise of the Messiah from David's line."],
      ["23:6", "The LORD our righteousness", "The coming King, the righteous Branch from David's line, will be called \"The LORD our righteousness,\" in Hebrew Yahweh Tsidqenu. Christians see Jesus as this King (1 Corinthians 1:30)."],
      ["23:24", "Do I not fill the heavens and the earth?", "\"Do I not fill the heavens and the earth?\" No one can hide from God. He is everywhere (Psalm 139:7-10)."],
      ["23:29", "Is not My word like fire... like a hammer?", "God's word is like fire and like a hammer that shatters rock. Unlike the false prophets' dreams, it has real power."],
    ],
    bg: [["A name with a message", "The king at that time was named Zedekiah, which means \"the LORD is my righteousness.\" He did not live up to his name. God promises another King, who will be called \"The LORD our righteousness\" (23:6). It sounds almost the same in Hebrew. This time the King would match the name.", "good", ["com_jeremiah_23_6", "dict_zedekiah"]]],
    w: [["צֶמַח", "tsemach", "H6780", "sprout, branch", "\"When I will raise up for David a righteous Branch, and He will reign wisely as King\" (23:5). His name will be \"The LORD our righteousness\" (23:6). Zechariah also speaks of \"the Branch\" (Zechariah 3:8; 6:12). Christians see this King in Jesus.", ["halot", "huey"]]],
    refs: [["JHN.10", "John 10:11-16", "The good shepherd"], ["ISA.11", "Isaiah 11:1", "A shoot from Jesse"], ["1CO.1", "1 Corinthians 1:30", "Christ our righteousness"]],
  },
  24: {
    intro: "After King Jehoiachin is taken to Babylon in 597 BC, God shows Jeremiah two baskets of figs, one very good and one rotten. The good figs are the exiles in Babylon, whom God will bring back: \"I will give them a heart to know Me... for they will return to Me with all their heart.\" The bad figs are Zedekiah and those who stayed.",
    v: [
      ["24:5", "Like these good figs, so I regard as good the exiles from Judah", "The people already taken to Babylon seemed to be the unlucky ones. God says they are the good figs He will watch over for good. It is surprising grace for the exiles."],
      ["24:7", "I will give them a heart to know Me", "\"I will give them a heart to know Me.\" God promises to change their hearts, not just their circumstances (31:33)."],
      ["24:1", "Two baskets of figs placed in front of the temple of the LORD", "Firstfruits were brought to the temple in baskets (Deuteronomy 26:2). These two baskets picture two groups of people."],
      ["24:8", "Like the bad figs, so bad they cannot be eaten", "Those left in Jerusalem thought they were the lucky ones. God says the opposite, and He includes those who fled to Egypt."],
    ],
    bg: [["Babylon wrote it down too", "A clay tablet in the British Museum, called the Babylonian Chronicle, tells about the same event. It says that in the seventh year of his rule King Nebuchadnezzar gathered his army, captured the city, took its king prisoner, and chose another king for it. That was in 597 BC, and it fits what the Bible says (2 Kings 24:10-17).", "strong", ["web_bchron", "web_bchron2"]]],
    w: [["תְּאֵנָה", "te'enah", "H8384", "fig, fig tree", "Figs and vines are the Old Testament picture of peace and plenty: \"each man will sit under his own vine and under his own fig tree\" (Micah 4:4). Jesus also used a fig tree as a picture of fruitfulness (Mark 11:12-14).", ["halot"]]],
    refs: [["EZK.11", "Ezekiel 11:16-20", "A sanctuary in exile"], ["2KI.24", "2 Kings 24:10-17", "Jehoiachin taken to Babylon"]],
  },
  25: {
    intro: "In 605 BC, after twenty-three years of warnings, Jeremiah announces that Nebuchadnezzar will conquer Judah and the nations around it, and they will serve Babylon seventy years. Then Babylon itself will be judged. God gives Jeremiah \"this cup of the wine of wrath\" for all the nations to drink.",
    v: [
      ["25:3", "Twenty-three years of preaching", "Faithful preaching with little response."],
      ["25:11", "Serve the king of Babylon for seventy years", "Judah would serve the king of Babylon seventy years. Years later Daniel read this prophecy and began to pray for his people (Daniel 9:2)."],
      ["25:15", "This cup of the wine of wrath", "God's judgment is pictured as a cup of wrath the nations must drink. Jesus spoke of drinking a cup when He prayed in Gethsemane (Mark 14:36)."],
    ],
    bg: [
      ["Seventy years", "In 605 BC, the first year of Nebuchadnezzar (25:1), Jeremiah announced that the nations would serve Babylon seventy years (25:11). Decades later, Daniel read this prophecy and began to pray for its fulfillment (Daniel 9:2).", "strong", ["thompsonJ", "kitchen"]],
      ["The year everything changed", "This message is dated to 605 BC. That year Babylon's prince Nebuchadnezzar beat Egypt at Carchemish and then became king. From then on Judah belonged to Babylon's world. Jeremiah had already been preaching for twenty-three years (25:3), and few had listened.", "strong", ["cam_jer_25"]],
    ],
    refs: [["DAN.9", "Daniel 9:2", "Daniel reads Jeremiah's seventy years"], ["2CH.36", "2 Chronicles 36:21", "Seventy years fulfilled"], ["REV.14", "Revelation 14:10", "The cup of His wrath"]],
  },
  26: {
    intro: "When Jeremiah preaches the temple sermon, priests and prophets seize him: \"You must surely die!\" Jeremiah says, \"Here I am in your hands; do to me what you think is good and right. But know for certain that if you put me to death, you will bring innocent blood upon yourselves.\" Elders remind the people that King Hezekiah did not kill the prophet Micah. Ahikam protects Jeremiah. Another prophet, Uriah, is not so fortunate.",
    v: [
      ["26:8", "You must surely die!", "After Jeremiah's temple sermon, the priests, prophets and people seized him and shouted, \"You must surely die!\" Telling the truth can be costly."],
      ["26:14", "I am in your hands", "\"Here I am in your hands; do to me what you think is good and right.\" Jeremiah does not take back God's word. He trusts God with his life."],
      ["26:18", "Micah the Moreshite prophesied", "Some elders remembered that Micah had prophesied Jerusalem's ruin (Micah 3:12), and King Hezekiah repented instead of killing him. History was used to spare Jeremiah."],
      ["26:24", "Ahikam son of Shaphan supported Jeremiah", "Ahikam son of Shaphan protected Jeremiah. Another prophet, Uriah, was killed for the same message (26:20-23). God provided Jeremiah a protector."],
    ],
    bg: [
      ["Saved by an old prophecy", "When priests demanded Jeremiah's death, some elders reminded them that Micah had predicted Jerusalem's fall a century earlier and King Hezekiah had repented instead of killing him (26:17-19, quoting Micah 3:12). Another prophet, Uriah, was not spared (26:20-23).", "good", ["lundbom", "thompsonJ"]],
      ["On trial at the gate", "The trial was held at a gate of the temple, with officials as judges, priests as accusers and the crowd looking on. Jeremiah spoke for himself, and older men brought up a past case. It's one of the clearest pictures we have of a court in ancient Judah. A man named Ahikam, from Shaphan's family, protected him (26:24).", "strong", ["cam_jer_26"]],
    ],
    refs: [["MIC.3", "Micah 3:12", "Zion plowed as a field"], ["JER.7", "Jeremiah 7", "The temple sermon"], ["ACT.5", "Acts 5:34-39", "Gamaliel's advice"]],
  },
  27: {
    intro: "God tells Jeremiah to wear a wooden yoke on his neck and send word to the kings of Edom, Moab, Ammon, Tyre and Sidon: serve Nebuchadnezzar and live. Do not listen to prophets who promise quick freedom. Even the temple vessels will go to Babylon until God brings them back.",
    v: [
      ["27:2", "Make for yourself a yoke", "Jeremiah wore a wooden yoke on his neck, the kind used for oxen. It acted out God's message: submit to Babylon's yoke and live."],
      ["27:6", "Nebuchadnezzar... My servant", "God calls Nebuchadnezzar \"My servant.\" Even a foreign king was a tool in God's hand."],
      ["27:22", "Until the day I attend to them again", "The temple vessels would be carried to Babylon and stay there \"until the day I attend to them again.\" Even in the warning there is a hint of return (Ezra 1:7-11)."],
    ],
    bg: [
      ["A meeting of rebels", "Ambassadors from Edom, Moab, Ammon, Tyre and Sidon came to Jerusalem (27:3), likely around 594 BC, apparently to plan a revolt against Babylon. Jeremiah walked in wearing an ox yoke and told them all to submit to Nebuchadnezzar.", "good", ["thompsonJ", "kitchen"]],
      ["What a yoke meant", "A yoke was a wooden bar across the necks of two oxen, tied with straps, so they could pull a plow. Kings used the word for ruling another country. Assyrian kings boasted of putting nations under their yoke. Jeremiah wore a real one, and it was a strange and hard message to bring: give in, and live (27:12).", "strong", ["cam_jer_27"]],
    ],
    refs: [["EZR.1", "Ezra 1:7-11", "The vessels return"], ["DAN.1", "Daniel 1:2", "Temple vessels taken to Babylon"]],
  },
  28: {
    intro: "The prophet Hananiah breaks Jeremiah's wooden yoke and announces that within two years God will break Babylon's yoke. Jeremiah answers, \"May the LORD do so!\" but warns that only time proves a prophet. God replies: the wooden yoke will be replaced with iron. Jeremiah tells Hananiah he will die that year, and he does.",
    v: [
      ["28:6", "May the LORD do so!", "When Hananiah promised a quick end to exile, Jeremiah said, \"May the LORD do so!\" He wished for good news too, but he would not pretend."],
      ["28:9", "Only if the word comes true", "A prophet who promises peace is proven true only when his word comes to pass (Deuteronomy 18:22). Hananiah died that same year, just as Jeremiah said (28:17)."],
      ["28:13", "Yoke of iron", "Hananiah broke the wooden yoke, but God said He would put an iron yoke in its place. False hope only makes things worse."],
    ],
    bg: [["A false prophet's test", "Hananiah broke the yoke off Jeremiah's neck and promised the exiles would return in two years (28:2-4, 10). Jeremiah answered that a prophet of peace is proven only when his word comes true (28:9; Deuteronomy 18:22). Hananiah died that same year (28:17).", "good", ["huey", "thompsonJ"]]],
    refs: [["DEU.18", "Deuteronomy 18:21-22", "How to know a false prophet"], ["1JN.4", "1 John 4:1", "Test the spirits"]],
  },
  29: {
    intro: "Jeremiah sends a letter to the exiles in Babylon: build houses, plant gardens, marry and have children. \"Seek the prosperity of the city to which I have sent you as exiles... pray to the LORD on its behalf.\" After seventy years God will bring them back. \"For I know the plans I have for you... plans to prosper you and not to harm you, to give you a future and a hope... You will seek Me and find Me when you search for Me with all your heart.\"",
    v: [
      ["29:5-6", "Build houses and settle down", "Jeremiah writes to the exiles in Babylon: build houses, plant gardens, marry and have children. Live faithfully right where God has put you."],
      ["29:7", "Seek the prosperity of the city", "\"Seek the prosperity of the city to which I have sent you as exiles... pray to the LORD on its behalf.\" God's people bless the place they live, even a foreign one."],
      ["29:11", "Plans... to give you a future and a hope", "One of the best-loved promises in the Bible. It was first spoken to exiles who would wait seventy years (29:10). God's good plans can take time."],
      ["29:13", "When you search for Me with all your heart", "\"You will seek Me and find Me when you search for Me with all your heart.\" God is not hiding from those who truly seek Him (Deuteronomy 4:29)."],
    ],
    bg: [
      ["Reading Jeremiah 29:11 in context", "God spoke this promise to the whole exiled community, who would wait seventy years, many dying in Babylon. It teaches that God's good plans include His people through long hardship, not that every individual hope will be fulfilled quickly.", "good", ["thompsonJ", "huey"]],
      ["A letter to Babylon", "The letter was carried by the king's own messengers to people taken in 597 BC (29:1-3). It told them to build houses, plant gardens and pray for the city. Clay tablets show that many Jewish families did just that. They farmed and did business in villages near Babylon for a hundred years or more.", "strong", ["web_alyahudu", "cam_jer_29"]],
    ],
    refs: [["ROM.8", "Romans 8:28", "God works all things for good"], ["1TI.2", "1 Timothy 2:1-2", "Pray for all in authority"], ["DEU.4", "Deuteronomy 4:29", "You will find Him if you search"]],
  },
  30: {
    intro: "The \"Book of Comfort\" begins (chapters 30-33). God tells Jeremiah to write in a book that He will restore Israel and Judah. A time of distress for Jacob, \"but he will be saved out of it.\" \"I will restore your health and heal your wounds.\" \"You will be My people, and I will be your God.\"",
    v: [
      ["30:2", "Write in a book all the words that I have spoken to you", "God tells Jeremiah to write His promises of restoration in a book. They were meant to be kept and read by later generations."],
      ["30:7", "It is the time of Jacob's distress, but he will be saved out of it", "A day of great distress is coming for Jacob, \"but he will be saved out of it.\" God rescues His people through trouble, not always from it. Some readers also see a further fulfillment at the end of the age; Christians differ on this."],
      ["30:17", "I will restore your health", "\"I will restore your health and heal your wounds.\" The people the nations called outcasts, God will heal."],
    ],
    bg: [["The book of comfort", "Chapters 30 to 33 are often called the Book of Consolation, a bright section in a dark book. God tells Jeremiah to write His promises of return in a book (30:2). Readers differ on whether \"the time of Jacob's distress\" (30:7) means the exile, a later trouble, or both.", "good", ["thompsonJ", "lundbom"]]],
    refs: [["ISA.40", "Isaiah 40:1", "Comfort My people"], ["HOS.6", "Hosea 6:1", "He will heal us"]],
  },
  31: {
    intro: "\"I have loved you with an everlasting love; therefore I have drawn you with loving devotion.\" Israel will be rebuilt with dancing. Rachel weeps for her children, but God says, \"Keep your voice from weeping... there is hope for your future.\" Then the great promise: \"I will make a new covenant with the house of Israel... I will put My law in their minds and inscribe it on their hearts... for I will forgive their iniquities and will remember their sins no more.\"",
    v: [
      ["31:3", "I have loved you with an everlasting love", "\"I have loved you with an everlasting love; therefore I have drawn you with loving devotion.\" God's love for His people never runs out."],
      ["31:15", "Rachel weeping for her children", "Matthew 2:18 applies this to Herod's slaughter."],
      ["31:31", "I will make a new covenant", "Jesus spoke of the new covenant at the Last Supper."],
      ["31:33", "I will put My law in their minds", "In the new covenant God will write His law on hearts, not on stone. Hebrews 8:8-12 quotes this whole passage, and Jesus speaks of the new covenant in His blood (Luke 22:20)."],
      ["31:34", "I... will remember their sins no more", "\"Will remember their sins no more.\" God does not forget the way we do; He chooses never to hold our sins against us again (Hebrews 10:17)."],
    ],
    bg: [["Why Ramah?", "Ramah was a town about five miles north of Jerusalem. When Babylon captured the city, the prisoners were gathered there before the long walk to Babylon, and Jeremiah was with them (40:1). Rachel was the mother of Joseph and Benjamin. Jeremiah pictures her crying as her children are led past, and God telling her, \"Then your children will return\" (31:16).", "good", ["com_jeremiah_31_15", "dict_ramah"]]],
    w: [["בְּרִית חֲדָשָׁה", "berit chadashah", "H1285, H2319", "new covenant", "The only place in the Old Testament with this exact phrase. Hebrews 8 quotes it in full, and \"New Testament\" comes from the Latin for \"new covenant.\"", ["halot", "thompsonJ"]]],
    refs: [["LUK.22", "Luke 22:20", "The new covenant in My blood"], ["HEB.8", "Hebrews 8:8-12", "The new covenant quoted"], ["MAT.2", "Matthew 2:18", "Rachel weeping"]],
    views: [
      ["What Jewish teachers say about the new covenant", "A rabbi writing for the Jewish site Aish says that this covenant is with the people of Israel, not with all nations. He says that it renews the covenant God already made with them, and that the Law of Moses stays in force. He says that it will be complete at the end of days. Christians believe that Jesus began the new covenant with His death (Luke 22:20; Hebrews 8:6-13).", ["web_aish_covenant"], true],
    ],
  },
  32: {
    intro: "While Babylon besieges Jerusalem and Jeremiah is in prison, God tells him to buy a field in Anathoth from his cousin. He signs the deed before witnesses and seals it in a clay jar. \"Houses, fields, and vineyards will again be bought in this land.\" Jeremiah prays, \"Nothing is too difficult for You.\" God answers, \"Is anything too difficult for Me?\"",
    v: [
      ["32:9", "I bought the field", "Investing in God's promise during disaster."],
      ["32:14", "Put them in a clay jar", "While Babylon besieged the city, Jeremiah bought a field and stored the sealed deeds in a clay jar to last many years. The Dead Sea Scrolls survived in clay jars much the same way."],
      ["32:17", "Nothing is too difficult for You", "\"Ah Lord GOD! ... Nothing is too difficult for You.\" Jeremiah prays in faith, though buying land in a doomed country seems foolish."],
      ["32:27", "Is anything too difficult for Me?", "God answers with Jeremiah's own words: \"Is anything too difficult for Me?\" Fields will be bought in this land again (32:43)."],
    ],
    bg: [
      ["Clay seal impressions", "Archaeologists have found clay seal impressions (bullae) from Jeremiah's time, including ones naming Baruch son of Neriah, Jeremiah's scribe, and Gemariah son of Shaphan. Some scholars question the Baruch bullae's authenticity, but many seals from this period match names in Jeremiah.", "debated", ["kitchen", "lundbom"]],
      ["Buying land in a war", "The Babylonian army was already camped on this kind of land when Jeremiah bought a field. The sale was done the proper way: silver weighed, witnesses, one sealed copy of the deed and one open copy (32:9-12). They were put in a clay jar to last. Clay jars full of old contracts, each with its copy, have been dug up at Nippur in Babylonia.", "strong", ["cam_jer_32"]],
    ],
    refs: [["GEN.18", "Genesis 18:14", "Is anything too difficult for the LORD?"], ["LUK.1", "Luke 1:37", "No word from God will ever fail"]],
  },
  33: {
    intro: "\"Call to Me, and I will answer and show you great and unsearchable things you do not know.\" God will heal and restore the city; joy, gladness, and the voice of bride and groom will return. A righteous Branch will spring up for David. God's covenant with David is as sure as day and night.",
    v: [
      ["33:3", "Call to Me, and I will answer", "\"Call to Me, and I will answer and show you great and unsearchable things you do not know.\" God invites His people to pray."],
      ["33:11", "Give thanks to the LORD of hosts, for the LORD is good", "The sounds of joy, bride and groom, and the song \"Give thanks to the LORD of hosts, for the LORD is good\" will be heard again in Jerusalem. Worship will be restored."],
      ["33:15", "A righteous Branch", "God promises again a righteous Branch from David's line who will do justice (23:5). Christians see Jesus as this promised King."],
      ["33:20-21", "If you can break My covenant with the day", "If anyone could stop day and night from coming, then God's covenant with David could be broken. God's promises are as sure as sunrise."],
    ],
    bg: [
      ["Call to Me", "While Jeremiah was still shut up in the court of the guard, God said, \"Call to Me, and I will answer and show you great and unsearchable things\" (33:3). The chapter promises healing, joy in Jerusalem's streets again, and a righteous Branch from David (33:15).", "good", ["huey", "thompsonJ"]],
      ["Houses torn down for walls", "During the siege, people pulled down houses, even royal ones, to block the gaps in the city wall (33:4). That's what the streets looked like when God promised joy, weddings and flocks again (33:10-13). Jeremiah was a prisoner in the guards' courtyard when he wrote about it.", "strong", ["cam_jer_33"]],
    ],
    refs: [["JER.23", "Jeremiah 23:5-6", "The righteous Branch"], ["LUK.1", "Luke 1:32-33", "The throne of David"]],
  },
  34: {
    intro: "During the siege, King Zedekiah and the people make a covenant to free their Hebrew slaves, as the law required. But when Babylon's army briefly withdraws, they take them back. God says: you proclaimed freedom and then broke it, so now God proclaims \"freedom to fall by sword, by plague, and by famine!\"",
    v: [
      ["34:7", "The only fortified cities remaining in Judah", "The last fortified cities of Judah still holding out."],
      ["34:8", "To proclaim liberty", "During the siege, King Zedekiah and the people made a covenant to free their Hebrew slaves, as the Law required (Exodus 21:2). For a moment they did right under pressure."],
      ["34:16", "You changed your minds", "When the siege lifted for a while, they took their slaves back. Breaking that promise profaned God's name."],
      ["34:18", "The calf they cut in two", "An ancient covenant rite: may I be cut in two if I break my word."],
    ],
    bg: [
      ["The Lachish Letters", "Pottery letters found at Lachish in 1935 were written by an officer during this very siege. One says, \"we are watching for the signals of Lachish... for we cannot see Azekah,\" which suggests Azekah had just fallen, exactly as Jeremiah 34:7 describes the last two cities.", "strong", ["thompsonJ", "kitchen"]],
      ["Set free, then taken back", "During the siege, King Zedekiah and the people let their Hebrew slaves go free. When Egypt's army came and Babylon pulled back for a while, they took them back again (34:8-11). They had sealed the promise by walking between the halves of a calf, which meant, \"May this happen to me if I break my word\" (34:18).", "strong", ["cam_jer_34"]],
    ],
    refs: [["GEN.15", "Genesis 15:9-18", "God passes between the pieces"], ["EXO.21", "Exodus 21:2", "Freedom in the seventh year"], ["DEU.15", "Deuteronomy 15:12-15", "Release your slaves"]],
  },
  35: {
    intro: "God sends Jeremiah to the Rechabites and offers them wine in the temple. They refuse, because their ancestor Jonadab commanded them not to drink wine or build houses, and they have obeyed for over two hundred years. God contrasts their faithfulness to a human father with Judah's refusal to obey God.",
    v: [
      ["35:6", "We do not drink wine", "The Rechabites refused wine because their ancestor Jonadab (2 Kings 10:15) had told them not to drink it. They stayed faithful to their family's command for generations."],
      ["35:14", "And you have not obeyed Me!", "The contrast is sharp: the Rechabites obeyed a human ancestor, but Judah would not listen to God, though He spoke to them again and again."],
      ["35:19", "Jonadab... never fail to have a man to stand before Me", "God promises Jonadab's family a lasting place serving before Him. God honors faithfulness."],
    ],
    bg: [
      ["The faithful Rechabites", "The Rechabites refused wine because their ancestor Jonadab had told them not to drink it, about two and a half centuries earlier (35:6; 2 Kings 10:15). God held up their obedience to a human ancestor as a rebuke to Judah, which would not obey God.", "good", ["thompsonJ", "harrison"]],
      ["Living in tents", "The Rechabites lived in tents and didn't farm or drink wine, so that they would stay free of the ways of the Canaanite towns. They came inside Jerusalem's walls only because Babylon's army was near (35:11). Their family rule was about 250 years old, and they still kept it.", "good", ["cam_jer_35"]],
    ],
    refs: [["2KI.10", "2 Kings 10:15-23", "Jonadab son of Rechab"]],
  },
  36: {
    intro: "God tells Jeremiah to write all His words on a scroll. Baruch writes as Jeremiah dictates and reads it in the temple. The officials take it to King Jehoiakim. As it is read, the king cuts off columns with a knife and throws them into the fire until the whole scroll is burned. God has Jeremiah write it again, with more added.",
    v: [
      ["36:2", "Take a scroll and write", "How the book of Jeremiah came to be written."],
      ["36:3", "Perhaps each of them will turn", "God has the warnings written down in hope that the people will turn and He can forgive. The purpose of His warnings is repentance."],
      ["36:23", "Jehoiakim would cut them off with a scribe's knife and throw them into the firepot", "In his winter palace, King Jehoiakim cut off the scroll a few columns at a time and burned it in the fire pot. It is a vivid picture of rejecting God's word."],
      ["36:32", "Many similar words were added to them", "Jeremiah dictated the whole scroll again to Baruch, and many more words were added. God's word cannot be destroyed (Isaiah 40:8)."],
    ],
    bg: [
      ["A seal of Gemariah", "Baruch read Jeremiah's scroll in the room of Gemariah son of Shaphan (36:10), and King Jehoiakim later cut it up and burned it piece by piece (36:23). In 1982, excavators in the City of David found a clay seal impression reading \"belonging to Gemaryahu son of Shaphan.\"", "strong", ["kitchen", "lundbom"]],
      ["How a scroll was burned", "It was the ninth month, about December, and cold. The king sat by a pan of burning coals. After every three or four columns, he cut off the strip with a scribe's knife and dropped it in the fire (36:22-23). A scroll took weeks of work. Jeremiah and Baruch simply started over and added more (36:32).", "strong", ["cam_jer_36"]],
    ],
    refs: [["ISA.40", "Isaiah 40:8", "The word of our God stands forever"], ["2TI.3", "2 Timothy 3:16", "All Scripture is inspired"]],
  },
  37: {
    intro: "Zedekiah asks Jeremiah to pray, hoping Egypt's army will save them. Jeremiah says Babylon will return. When Jeremiah tries to go to Benjamin to claim property, he is arrested as a deserter, beaten and put in a dungeon. Zedekiah secretly asks, \"Is there a word from the LORD?\" \"There is!\" You will be handed over to Babylon.",
    v: [
      ["37:3", "Please pray to the LORD our God for us!", "Zedekiah asks Jeremiah to pray for the nation, but he will not obey what God says. He wants prayer without obedience."],
      ["37:17", "Is there a word from the LORD?", "The king brings Jeremiah from prison and asks secretly, \"Is there a word from the LORD?\" He wants to know the truth but is afraid to act on it."],
      ["37:21", "A loaf of bread daily", "Zedekiah orders that Jeremiah get a loaf of bread daily from the bakers' street as long as bread lasts. God cared for His prophet even in prison."],
    ],
    bg: [
      ["A secret question", "King Zedekiah had Jeremiah brought to the palace secretly and asked, \"Is there a word from the LORD?\" (37:17). Jeremiah answered honestly, though it put him at risk: \"There is!... You will be delivered into the hand of the king of Babylon.\"", "good", ["huey", "thompsonJ"]],
      ["A loaf from Bakers' Street", "The siege was lifted for a short time in 588 BC, when Egypt's army came near. Jeremiah was arrested at the gate for looking like a deserter. The king moved him to a better prison and gave him one loaf a day from the bakers' street until the bread ran out (37:21). Shops of one trade often shared a street.", "strong", ["cam_jer_37"]],
    ],
    refs: [["JER.21", "Jeremiah 21", "Zedekiah asks again"]],
  },
  38: {
    intro: "Officials say Jeremiah weakens soldiers' morale, and Zedekiah lets them throw him into a muddy cistern, where he sinks in the mire. Ebed-melech, an Ethiopian servant, pleads with the king and pulls Jeremiah out with ropes and old rags under his arms. Zedekiah meets him secretly, but is too afraid to obey.",
    v: [
      ["38:6", "Jeremiah sank down into the mud", "Jeremiah's enemies lowered him into a cistern with no water, only mud, and he sank into it. He suffered for telling the truth."],
      ["38:12", "Put these worn-out rags and clothes under your arms to pad the ropes", "Ebed-melech, an Ethiopian official, rescued him with ropes and told him to pad them with old rags under his arms. Kindness pays attention to small details."],
      ["38:19", "I am afraid of the Jews who have deserted to the Chaldeans", "Zedekiah admits he is afraid of the Jews who have already surrendered to Babylon. Fear of people keeps him from obeying God."],
    ],
    bg: [
      ["Rescued by a foreigner", "Officials lowered Jeremiah into a muddy cistern to die (38:6). Ebed-melech, a Cushite (Ethiopian) official, pleaded with the king and pulled him out with ropes and old rags to pad his arms (38:7-13). God later promised to save Ebed-melech because he trusted in Him (39:15-18).", "strong", ["thompsonJ", "huey"]],
      ["An empty water tank", "A cistern was a deep pit shaped like a bottle, with a narrow opening, so no one could climb out. This one had no water, only mud, because the city was running dry (38:6). Ebed-melech came from Cush, south of Egypt. He was a foreigner in the palace, and he was the one brave enough to speak up.", "strong", ["cam_jer_38"]],
    ],
    refs: [["PSA.40", "Psalm 40:2", "He lifted me up from the pit of despair, out of the miry clay"], ["JER.39", "Jeremiah 39:15-18", "God rewards Ebed-melech"]],
  },
  39: {
    intro: "In 586 BC Babylon breaks through Jerusalem's wall. Zedekiah flees, is captured, sees his sons killed, and is blinded and taken in chains to Babylon. The city is burned. Nebuchadnezzar orders that Jeremiah be treated well. God promises Ebed-melech, \"I will deliver you on that day... because you have trusted in Me.\"",
    v: [
      ["39:2", "The city was breached", "In Zedekiah's eleventh year, about 586 BC, the Babylonians broke through Jerusalem's wall after a siege of about a year and a half. It was the end of the city."],
      ["39:7", "He put out Zedekiah's eyes", "The last sight he saw was his sons' death."],
      ["39:18", "Because you have trusted in Me", "God promises Ebed-melech that he will escape, \"because you have trusted in Me.\" God remembered his kindness to Jeremiah."],
    ],
    bg: [
      ["Nebuchadnezzar's officials", "A Babylonian tablet now in the British Museum names Nebo-sarsekim, chief official of Nebuchadnezzar, matching \"Nebo-sarsekim the Rabsaris\" in Jeremiah 39:3.", "strong", ["kitchen"]],
      ["A hole in the wall", "After about a year and a half, the Babylonians broke through the wall in the summer of 587 or 586 BC. The generals sat down together in the Middle Gate to show that the city was now theirs. The king ran by night toward Jericho and was caught (39:5). The poorest people were given fields and vineyards (39:10).", "strong", ["cam_jer_39"]],
    ],
    refs: [["2KI.25", "2 Kings 25:1-12", "Jerusalem falls"], ["EZK.12", "Ezekiel 12:13", "He will not see it, and there he will die"]],
  },
  40: {
    intro: "Jeremiah is released and chooses to stay in the land with Gedaliah, whom Babylon appoints governor. Scattered Judeans gather and harvest. Gedaliah is warned that Ishmael plans to kill him, but he does not believe it.",
    v: [
      ["40:4", "Wherever it seems good", "The Babylonian commander freed Jeremiah and let him go wherever he wished. Jeremiah chose to stay with the poor left in the land, under the governor Gedaliah."],
      ["40:9", "Serve the king of Babylon, and it will go well with you", "Gedaliah urged the people to serve the king of Babylon so it would go well with them. It was the same counsel Jeremiah had given."],
    ],
    bg: [
      ["Gedaliah's seal", "A clay seal impression reading \"belonging to Gedaliah, who is over the house\" was found at Lachish, and another with \"Gedaliah son of Pashhur\" in Jerusalem.", "good", ["kitchen"]],
      ["A quiet start after the war", "Gedaliah's family had helped Jeremiah before (26:24). As governor, he told people to bring in the wine, summer fruit and oil and not to be afraid (40:9-10). Jews who had fled to nearby countries came back for the harvest. For a few weeks it looked as if life might begin again.", "strong", ["cam_jer_40"]],
    ],
    refs: [["2KI.25", "2 Kings 25:22-26", "Gedaliah governor"]],
  },
  41: {
    intro: "Ishmael, of the royal family, murders Gedaliah at a meal, along with Judeans and Babylonian soldiers, and takes captives. Johanan pursues him and frees the captives. Afraid of Babylon's revenge, they plan to flee to Egypt.",
    v: [
      ["41:2", "Struck down Gedaliah", "Ishmael, from the royal family, killed Gedaliah while they were eating together at Mizpah. Jews still keep a fast day in memory of Gedaliah."],
      ["41:5", "Cut themselves came from Shechem, Shiloh, and Samaria", "Mourners from the north still came with offerings to the house of the LORD, even with the temple in ruins."],
      ["41:9", "The cistern that King Asa had made", "Ishmael throws the bodies into an old royal cistern at Mizpah."],
      ["41:17", "In order to proceed into Egypt", "After the murder, the survivors stopped near Bethlehem, planning to flee to Egypt. Fear was driving them back to the land God had once brought them out of."],
    ],
    bg: [
      ["Gedaliah and Mizpah", "Mizpah, Gedaliah's headquarters, is usually identified with Tell en-Nasbeh, north of Jerusalem, a town that kept going after Jerusalem fell. A clay seal impression found at Lachish reads \"Belonging to Gedaliah, who is over the house,\" probably the same man before he became governor.", "good", ["thompsonJ", "lundbom"]],
      ["The end of a hope", "Ishmael belonged to the royal family and may have hated seeing a governor chosen by Babylon. He killed Gedaliah at a meal, where a guest should have been safe (41:1-2). Jews still keep a fast each fall to remember it. The people who were left ran toward Egypt, afraid of what Babylon would do.", "strong", ["cam_jer_41"]],
    ],
    refs: [["2KI.25", "2 Kings 25:25-26", "Gedaliah's murder"]],
  },
  42: {
    intro: "The people ask Jeremiah to pray and promise to obey whatever God says. After ten days God answers: stay in the land and I will build you up; do not fear the king of Babylon. But if you go to Egypt, the sword you fear will overtake you there.",
    v: [
      ["42:6", "Whether it is pleasant or unpleasant", "The people promise to obey whatever God says, whether pleasant or not. Within days the promise is broken (43:2)."],
      ["42:10", "I will build you up and not tear you down", "God offers to build them up and not tear them down if they will stay in the land. He would have planted them again."],
      ["42:11", "Do not be afraid of the king of Babylon", "\"Do not be afraid of the king of Babylon... for I am with you.\" God calls them to trust Him instead of their fear."],
    ],
    bg: [["Asking for advice already decided", "The survivors begged Jeremiah to pray for guidance and promised to obey, whatever God said (42:5-6). When God told them to stay and not go to Egypt, they called Jeremiah a liar and went anyway (43:2-7). They wanted approval, not direction.", "good", ["huey", "thompsonJ"]]],
    refs: [["DEU.17", "Deuteronomy 17:16", "Never return to Egypt"], ["ISA.30", "Isaiah 30:1-3", "Woe to those who go to Egypt"]],
  },
  43: {
    intro: "The leaders accuse Jeremiah of lying and take the remnant, including Jeremiah and Baruch, to Egypt, to Tahpanhes. There Jeremiah buries large stones in the pavement at Pharaoh's palace and announces that Nebuchadnezzar will set his throne over them.",
    v: [
      ["43:2", "You are lying!", "When the answer is not what they wanted, the leaders call Jeremiah a liar. They take him with them to Egypt against his will."],
      ["43:10", "I will set his throne over these stones", "At Tahpanhes in Egypt, Jeremiah buried large stones and said Nebuchadnezzar would set his throne over them. A Babylonian record mentions Nebuchadnezzar's campaign against Egypt around 568 BC. Egypt would not be a safe hiding place."],
    ],
    bg: [
      ["Nebuchadnezzar in Egypt", "A Babylonian text records Nebuchadnezzar's campaign against Egypt in his 37th year (568/567 BC), fitting Jeremiah's warning.", "good", ["kitchen", "thompsonJ"]],
      ["Jews in Egypt", "Jeremiah was taken to Tahpanhes, a border town in the Nile Delta. Many Jews settled in Egypt from this time on. A group of Jewish soldiers lived far south, at Elephantine, and left letters on papyrus. They had even built a temple there.", "strong", ["cam_jer_43", "web_elephantine"]],
    ],
    refs: [["JER.42", "Jeremiah 42", "Their promise"]],
  },
  44: {
    intro: "In Egypt the Judeans burn incense to the \"queen of heaven.\" Jeremiah warns them, but they answer that things went well when they worshiped her and badly when they stopped. Jeremiah says the disaster came because of that very idolatry. Only a few will escape to return to Judah.",
    v: [
      ["44:17", "We will burn incense to the Queen of Heaven", "The queen of heaven was probably the goddess known as Ishtar or Astarte. Women baked cakes for her (7:18)."],
      ["44:18", "Ever since we stopped... we have lacked everything", "The people claim that life went badly once they stopped worshiping the queen of heaven. They drew exactly the wrong lesson from their troubles."],
      ["44:28", "Whose word will stand, Mine or theirs", "They \"will know whose word will stand, Mine or theirs.\" In the end, God's word stands."],
    ],
    bg: [["The queen of heaven", "In Egypt, the women said that things had gone well when they burned incense and baked cakes to \"the queen of heaven\" (44:17-19; also 7:18). Many scholars identify her with Ishtar or Astarte, a goddess widely worshiped in the region. They blamed their troubles on stopping idol worship, not on idolatry itself.", "good", ["thompsonJ", "lundbom"]]],
    refs: [["JER.7", "Jeremiah 7:18", "Cakes for the queen of heaven"]],
  },
  45: {
    intro: "A short word for Baruch, Jeremiah's scribe, who feels weary and sorrowful. God says He is tearing down what He built. \"But as for you, do you seek great things for yourself? Stop seeking!... but wherever you go, I will grant your life as a spoil of war.\"",
    v: [
      ["45:1", "In the fourth year of Jehoiakim", "605 BC, the year Baruch wrote Jeremiah's scroll (chapter 36). This word is placed late in the book but was given early."],
      ["45:3", "I am worn out with groaning", "Baruch, Jeremiah's scribe, cries, \"I am worn out with groaning and have found no rest.\" Even faithful helpers grow tired."],
      ["45:5", "Do you seek great things for yourself?", "\"Do you seek great things for yourself? Stop seeking!\" God promises Baruch his life, and that is enough. Contentment trusts God's care."],
    ],
    bg: [["Baruch's seal", "Baruch son of Neriah was a professional scribe from a leading family (his brother Seraiah served the king, 51:59). Clay seal impressions reading \"Belonging to Berekhyahu son of Neriyahu the scribe\" have been published. Some scholars question whether they are genuine, since they came through the antiquities market rather than an excavation.", "debated", ["thompsonJ", "lundbom"]]],
    refs: [["JER.36", "Jeremiah 36:4", "Baruch writes the scroll"], ["MAT.6", "Matthew 6:33", "Seek first the kingdom"], ["PHP.4", "Philippians 4:11-13", "Content in every situation"]],
  },
  46: {
    intro: "The oracles against the nations begin (46-51). Egypt is defeated by Babylon at Carchemish in 605 BC: \"The swift cannot flee.\" Egypt will be judged, \"but you, O Jacob My servant, do not be afraid... for I am with you.\"",
    v: [
      ["46:2", "At Carchemish", "At Carchemish, by the Euphrates River, in 605 BC, Nebuchadnezzar defeated Pharaoh Neco. The battle made Babylon the ruling power of the region."],
      ["46:28", "My servant Jacob, do not be afraid", "\"O Jacob My servant, do not be afraid... for I am with you.\" As great nations fall, God keeps His people."],
    ],
    bg: [
      ["Battle of Carchemish", "The Babylonian Chronicle (British Museum) records Nebuchadnezzar's victory over Egypt at Carchemish in 605 BC, which made Babylon the leading power.", "strong", ["kitchen", "thompsonJ"]],
      ["Egypt and Babylon at war", "Carchemish was a crossing place on the Euphrates, on today's border of Turkey and Syria. Pharaoh Neco had held it for about four years. Nebuchadnezzar crossed the river and crushed his army in 605 BC. Jeremiah describes the shields, helmets and horses, and then men running without looking back (46:3-6).", "strong", ["cam_jer_46"]],
    ],
    refs: [["2KI.24", "2 Kings 24:7", "Egypt did not come out again"], ["ISA.41", "Isaiah 41:10", "Do not fear, for I am with you"]],
  },
  47: {
    intro: "An oracle against the Philistines. Waters rise from the north like a flood. \"O sword of the LORD, how long until you rest?\"",
    v: [
      ["47:1", "Before Pharaoh struck down Gaza", "Egypt also attacked the Philistine coast in these years, so the little Philistine cities were caught between two great powers."],
      ["47:2", "Waters are rising from the north", "Babylon's army is pictured as a flood pouring down the coast."],
      ["47:4", "The remnant from the coasts of Caphtor", "The Philistines had come from Caphtor, usually identified with Crete and the Aegean islands (Amos 9:7)."],
      ["47:6-7", "O sword of the LORD", "Judgment pictured as a sword. It cannot rest, because the LORD Himself has given it its task."],
    ],
    bg: [["Ashkelon falls", "The Babylonian Chronicle records that Nebuchadnezzar captured and destroyed Ashkelon in 604 BC. Excavations at Ashkelon found a thick layer of burned ruins from that same year, with scattered pottery, loose arrowheads and the skeleton of a woman caught in the attack.", "strong", ["lundbom", "kitchen"]]],
    refs: [["EZK.25", "Ezekiel 25:15-17", "Against the Philistines"], ["AMO.9", "Amos 9:7", "The Philistines from Caphtor"], ["ZEP.2", "Zephaniah 2:4-7", "Gaza and Ashkelon"]],
  },
  48: {
    intro: "A long lament over Moab, proud and complacent \"like wine on its dregs.\" Its cities, gods and pride will fall. Even so, God says, \"Yet in the latter days I will restore Moab from captivity.\"",
    v: [
      ["48:7", "Chemosh will go into exile", "Even Moab's god is carried away. The Moabite Stone names Chemosh as Moab's god."],
      ["48:11", "Like wine on its dregs", "Wine left sitting on its dregs keeps its old taste. Moab had never been poured from vessel to vessel, never shaken by exile, and so it never changed."],
      ["48:13", "Moab will be ashamed of Chemosh", "Both trusted false worship and were let down."],
      ["48:29", "We have heard of Moab's pomposity", "\"We have heard of Moab's pomposity.\" Pride is at the root of Moab's fall (Isaiah 16:6)."],
      ["48:47", "I will restore Moab from captivity", "After all the judgment, God says, \"In the latter days I will restore Moab from captivity.\" Mercy reaches beyond judgment."],
    ],
    bg: [
      ["Like wine on its dregs", "Wine was poured from jar to jar to separate it from its sediment. Wine left on its dregs grows thick and sour. Moab had never been \"poured from vessel to vessel\" or sent into exile, so it stayed complacent and unchanged. Zephaniah uses the same picture for careless Judah (Zephaniah 1:12).", "good", ["thompsonJ", "huey"]],
      ["Moab's towns on a map", "Moab was the high, flat land east of the Dead Sea. Many of the towns named here are also on the Moabite Stone, which King Mesha set up about 840 BC. Moab's main god was Chemosh (48:7). The nation disappeared after Babylon's time, though God promises at the end to restore its people (48:47).", "strong", ["cam_jer_48", "web_louvre_mesha", "web_mesha"]],
    ],
    refs: [["ZEP.1", "Zephaniah 1:12", "Men settled in complacency"], ["ISA.16", "Isaiah 16:6", "The pride of Moab"], ["RUT.1", "Ruth 1:22", "Ruth the Moabitess"]],
  },
  49: {
    intro: "Oracles against Ammon, Edom, Damascus, Kedar and Hazor, and Elam. Edom trusted in its rocky heights, but \"though you elevate your nest like the eagle, even from there I will bring you down.\" Even so, God promises to restore the fortunes of Ammon and Elam.",
    v: [
      ["49:11", "Abandon your orphans; I will preserve their lives", "Even in judging Edom, God says, \"Abandon your orphans; I will preserve their lives. Let your widows trust in Me.\" He cares for the helpless of every nation."],
      ["49:16", "Though you elevate your nest like the eagle", "Edom lived in high rocky cliffs and felt safe. \"Though you elevate your nest like the eagle, even from there I will bring you down.\" Obadiah 3-4 says nearly the same."],
      ["49:39", "I will restore Elam from captivity", "Elam lay east of Babylon. God promises to restore its fortunes, and Elamites were among those who heard the gospel at Pentecost (Acts 2:9)."],
    ],
    bg: [["Jeremiah and Obadiah", "The judgment on Edom in 49:14-16 is very close to Obadiah 1-4: \"Though you elevate your nest like the eagle, even from there I will bring you down.\" Scholars differ on which prophet came first or whether both used an earlier saying.", "good", ["thompsonJ", "huey"]]],
    refs: [["OBA.1", "Obadiah 1-4", "Edom brought down"], ["ACT.2", "Acts 2:9", "Elamites at Pentecost"]],
  },
  50: {
    intro: "Babylon, the great conqueror, will itself be conquered by a nation from the north. \"Babylon is captured... her images are disgraced.\" Israel and Judah will come weeping to seek the LORD and join themselves in an everlasting covenant. \"Their Redeemer is strong, the LORD of hosts is His name.\"",
    v: [
      ["50:2", "Babylon is captured", "Fulfilled when Cyrus took Babylon in 539 BC."],
      ["50:5", "An everlasting covenant that will never be forgotten", "God's people will ask the way to Zion and join themselves to the LORD in an everlasting covenant that will not be forgotten."],
      ["50:34", "Their Redeemer is strong", "\"Their Redeemer is strong; the LORD of Hosts is His name. He will fervently plead their case.\" A redeemer was a close relative who stood up for family in trouble."],
    ],
    bg: [
      ["Babylon's turn", "The empire that destroyed Jerusalem would itself fall to a nation \"from the north\" (50:3). The next chapter names the Medes (51:11). In 539 BC Cyrus of Persia, ruling over the Medes, took Babylon, and the exiles were allowed home (Ezra 1:1).", "strong", ["thompsonJ", "kitchen"]],
      ["A city called unbeatable", "Nebuchadnezzar gave Babylon double walls, a wide moat and the famous Ishtar Gate. No one thought it could fall. Bel and Marduk (50:2) are names for the city's chief god. Jeremiah spoke while Babylon was at its strongest, about fifty years before Persia took it.", "strong", ["cam_jer_50", "web_babylon"]],
    ],
    refs: [["ISA.13", "Isaiah 13", "Babylon's fall"], ["REV.18", "Revelation 18", "Babylon the great is fallen"]],
  },
  51: {
    intro: "More on Babylon's fall: \"Babylon was a gold cup in the hand of the LORD,\" but she will suddenly fall and be broken. \"Come out of her, My people!\" Jeremiah writes these words on a scroll and has Seraiah read it in Babylon, tie a stone to it and throw it into the Euphrates: \"In the same way Babylon will sink and never rise again.\"",
    v: [
      ["51:7", "Babylon was a gold cup in the hand of the LORD", "Babylon had been a golden cup in God's hand, used for a time to judge the nations. Revelation 17:4 uses the same picture."],
      ["51:45", "Come out of her, My people!", "\"Come out of her, My people!\" Revelation 18:4 echoes this call to leave Babylon behind."],
      ["51:63-64", "Tie a stone to it and cast it into the Euphrates", "Jeremiah sent a scroll to Babylon with orders to tie a stone to it and throw it into the Euphrates: \"In the same way Babylon will sink and never rise again.\""],
    ],
    bg: [["A scroll in the river", "Jeremiah sent a scroll with Seraiah, Baruch's brother, to Babylon. After reading it aloud, Seraiah was to tie a stone to it and throw it into the Euphrates: \"In the same way Babylon will sink and never rise again\" (51:61-64). The book adds, \"Here end the words of Jeremiah.\"", "good", ["lundbom", "huey"]]],
    refs: [["REV.18", "Revelation 18:4, 21", "Come out of her, My people; a great millstone"], ["ISA.47", "Isaiah 47", "Babylon's humiliation"]],
  },
  52: {
    intro: "A historical appendix, much like 2 Kings 24-25: Zedekiah's rebellion, Jerusalem's fall, the burning of the temple, the bronze pillars broken and carried off, and the numbers taken to Babylon. The book ends with a gleam of hope: in 561 BC, King Evil-merodach releases Jehoiachin from prison and gives him a place at the king's table for the rest of his life.",
    v: [
      ["52:13", "He burned down the house of the LORD", "Nebuzaradan burned the temple, the king's house and every great house in Jerusalem. Jews still mourn the temple's destruction on the fast of the ninth of Av."],
      ["52:31", "Released him from prison", "In the thirty-seventh year of exile, the new king of Babylon released Jehoiachin from prison. Babylonian ration tablets even list oil given to \"Jehoiachin, king of Judah.\" David's line survives."],
      ["52:33", "He dined regularly at the king's table for the rest of his life", "Jehoiachin ate at the king's table for the rest of his life. The book ends with a small sign that God's promise to David is still alive (Matthew 1:11-12)."],
    ],
    bg: [["Jehoiachin's rations", "Clay tablets found in Babylon list oil rations for \"Ya'ukin, king of the land of Yahud\" and his sons, confirming that Jehoiachin lived as a royal captive in Babylon.", "strong", ["kitchen", "thompsonJ"]]],
    refs: [["2KI.25", "2 Kings 25:27-30", "The same ending"], ["2SA.9", "2 Samuel 9:7", "Eating at the king's table"]],
  },
});

// Judges chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_bas_merneptah: { text: "Does the Merneptah Stele Contain the First Mention of Israel?, Biblical Archaeology Society", url: "https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/does-the-merneptah-stele-contain-the-first-mention-of-israel/" },
  block: "Daniel I. Block, Judges, Ruth, New American Commentary 6 (Broadman & Holman, 1999).",
  webb: "Barry G. Webb, The Book of Judges, New International Commentary on the Old Testament (Eerdmans, 2012).",
  younger: "K. Lawson Younger Jr., Judges and Ruth, NIV Application Commentary (Zondervan, 2002).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_jdg_1: { text: "Cambridge Bible for Schools and Colleges on Judges 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/1.htm" },
  web_israelites: { text: "Israelite highland settlement, Wikipedia", url: "https://en.wikipedia.org/wiki/Israelite_highland_settlement" },
  cam_jdg_2: { text: "Cambridge Bible for Schools and Colleges on Judges 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/2.htm" },
  web_merneptah: { text: "Merneptah Stele, Wikipedia", url: "https://en.wikipedia.org/wiki/Merneptah_Stele" },
  cam_jdg_5: { text: "Cambridge Bible for Schools and Colleges on Judges 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/5.htm" },
  cam_jdg_6: { text: "Cambridge Bible for Schools and Colleges on Judges 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/6.htm" },
  cam_jdg_7: { text: "Cambridge Bible for Schools and Colleges on Judges 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/7.htm" },
  cam_jdg_8: { text: "Cambridge Bible for Schools and Colleges on Judges 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/8.htm" },
  cam_jdg_9: { text: "Cambridge Bible for Schools and Colleges on Judges 9, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/9.htm" },
  web_shechem: { text: "Shechem, Wikipedia", url: "https://en.wikipedia.org/wiki/Shechem" },
  cam_jdg_10: { text: "Cambridge Bible for Schools and Colleges on Judges 10, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/10.htm" },
  cam_jdg_12: { text: "Cambridge Bible for Schools and Colleges on Judges 12, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/12.htm" },
  cam_jdg_13: { text: "Cambridge Bible for Schools and Colleges on Judges 13, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/13.htm" },
  cam_jdg_14: { text: "Cambridge Bible for Schools and Colleges on Judges 14, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/14.htm" },
  cam_jdg_15: { text: "Cambridge Bible for Schools and Colleges on Judges 15, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/15.htm" },
  cam_jdg_16: { text: "Cambridge Bible for Schools and Colleges on Judges 16, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/16.htm" },
  cam_jdg_17: { text: "Cambridge Bible for Schools and Colleges on Judges 17, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/17.htm" },
  cam_jdg_18: { text: "Cambridge Bible for Schools and Colleges on Judges 18, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/18.htm" },
  cam_jdg_20: { text: "Cambridge Bible for Schools and Colleges on Judges 20, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/20.htm" },
  cam_jdg_19: { text: "Cambridge Bible for Schools and Colleges on Judges 19, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/19.htm" },
  cam_jdg_21: { text: "Cambridge Bible for Schools and Colleges on Judges 21, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/judges/21.htm" },
  web_jerubbaal: { text: "The Times of Israel, on the five-letter inscription from Khirbet el-Rai (2021)", url: "https://www.timesofisrael.com/five-letter-inscription-inked-3100-years-ago-may-be-name-of-biblical-judge/amp/" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["block", "webb"] }, {
  1: {
    intro: "After Joshua's death, Judah and Simeon fight successfully and Caleb's family takes Hebron and Debir. But tribe after tribe fails to drive out the Canaanites, who stay in the land and live among Israel.",
    v: [
      ["1:2", "Judah shall go up", "God gives Judah, the royal tribe, the lead."],
      ["1:7", "As I have done to them, so God has repaid me", "Adoni-bezek had cut off the thumbs and big toes of seventy kings. When the same was done to him, he admitted: as I have done, so God has repaid me."],
      ["1:19", "Iron chariots", "Judah could not drive out the people of the valleys. The problem was faith, not iron (compare Joshua 17:18)."],
      ["1:27-33", "They did not drive them out", "Repeated again and again. Partial obedience sets up the rest of the book."],
    ],
    bg: [
      ["Unfinished conquest", "Judges begins with the tribes failing to drive out the Canaanites: Jerusalem's Jebusites, the coastal cities, and towns in the valleys with iron chariots (1:19-36). Those who were left became a snare to Israel (2:3).", "good", ["block", "webb"]],
      ["Iron and bronze", "Iron was new and rare in this period, and most tools and weapons were bronze. The people of the plains had chariots strengthened with iron (1:19), which were deadly on flat ground. Israel settled in the hills, where chariots couldn't go. That is where archaeologists have found about 250 small farming villages, most of them new, from around 1200 BC and after.", "strong", ["cam_jdg_1", "web_israelites"]],
    ],
    refs: [["JOS.15", "Joshua 15:13-19", "Caleb, Othniel and Achsah"], ["NUM.33", "Numbers 33:55", "Thorns in your sides"]],
  },
  2: {
    intro: "The angel of the LORD rebukes Israel for making covenants with the Canaanites. After Joshua's generation dies, \"another generation rose up who did not know the LORD.\" The book's cycle is explained: Israel does evil, God gives them to enemies, they cry out, God raises up a judge to save them, then they turn back to sin, even worse.",
    v: [
      ["2:10", "Who did not know the LORD", "Faith was not passed on to the next generation."],
      ["2:16", "The LORD raised up judges", "Judges were deliverers and leaders more than courtroom judges."],
      ["2:18", "The LORD was moved to pity", "Whenever God raised up a judge, He was with that judge and rescued them, because He was moved with pity at their groaning under oppression."],
      ["2:19", "The Israelites became even more corrupt than their fathers", "But when the judge died, the people turned back and acted even worse than their fathers. The cycle in Judges spirals downward."],
    ],
    bg: [
      ["The cycle of Judges", "Chapter 2 gives the pattern the book will repeat: Israel does evil, God gives them over to enemies, they cry out, God raises up a judge to save them, and after the judge dies they turn back to sin (2:11-19).", "strong", ["block", "younger"]],
      ["Who was Baal?", "Baal means \"owner\" or \"lord.\" Many towns had a Baal of their own, and people thought he sent the rain. Ashtoreth was the goddess worshiped along with him. Farmers new to the land were told that crops depended on these gods. Israel's temptation was to worship them alongside the LORD, to be safe.", "strong", ["cam_jdg_2"]],
    ],
    w: [["שֹׁפֵט", "shophet", "H8199", "judge", "More than a courtroom judge: a leader who rescued Israel and ruled for God. The book's name comes from this word.", ["halot", "webb"]]],
    refs: [["JOS.24", "Joshua 24:31", "Israel served the LORD all the days of Joshua"], ["PSA.106", "Psalm 106:34-46", "They mingled with the nations"], ["DEU.6", "Deuteronomy 6:6-7", "Teach them diligently to your children"]],
  },
  3: {
    intro: "God leaves some nations to test Israel. The first judges: Othniel defeats a Mesopotamian king; left-handed Ehud kills fat King Eglon of Moab with a hidden sword and leads Israel to victory; and Shamgar strikes down 600 Philistines with an ox goad.",
    v: [
      ["3:10", "The Spirit of the LORD came upon him", "The judges' power came from God's Spirit."],
      ["3:15", "Ehud, a left-handed man", "A Benjaminite, from the tribe whose name means \"son of the right hand.\" His sword on his right thigh was missed by the guards."],
      ["3:31", "An oxgoad", "A long pointed stick for driving cattle. God uses ordinary tools."],
    ],
    bg: [
      ["Left-handed Ehud", "Ehud, from the tribe of Benjamin (\"son of the right hand\"), was left-handed. He hid a short sword on his right thigh, where guards would not check, and killed the fat King Eglon of Moab (3:15-22). Benjamin was later known for its left-handed fighters (20:16).", "good", ["block", "younger"]],
      ["Israel in an Egyptian inscription", "The oldest known mention of Israel outside the Bible comes from about this time. A stone set up by Pharaoh Merneptah around 1208 BC boasts of his victories in Canaan and names Israel. The writing marks Israel as a people and not a city, which fits tribes spread through the hills without a king. A broken Egyptian stone in Berlin may name Israel even earlier, but scholars don't all agree on how to read it.", "strong", ["web_bas_merneptah", "web_merneptah"]],
    ],
    refs: [["HEB.11", "Hebrews 11:32-34", "Who through faith conquered kingdoms"], ["1CO.1", "1 Corinthians 1:27", "God chose the weak things"]],
  },
  4: {
    intro: "Jabin of Hazor and his general Sisera, with 900 iron chariots, oppress Israel. Deborah, a prophetess judging Israel under a palm tree, calls Barak to fight. He will go only if she goes. The LORD routs Sisera at the Kishon River, and Sisera flees to the tent of Jael, who kills him with a tent peg.",
    v: [
      ["4:4", "Deborah, a prophetess", "A woman who led Israel with wisdom and courage."],
      ["4:8", "If you will go with me", "Barak hesitates; Hebrews 11:32 still lists him among the faithful."],
      ["4:9", "The hand of a woman", "The honor would go to a woman, and Jael is the surprise."],
      ["4:14", "Has not the LORD gone before you?", "Deborah tells Barak: get up, for this is the day the LORD has given Sisera into your hand. Has not the LORD gone out before you?"],
    ],
    bg: [
      ["Deborah and Hazor", "Deborah judged Israel under a palm tree in the hill country (4:5). The enemy was Jabin, king of Hazor, the largest city in Canaan. Excavations at Hazor found a great city destroyed by fire. Jael's tent peg fulfilled Deborah's word that a woman would get the honor (4:9).", "good", ["block", "kitchen"]],
      ["A flood in the valley", "Sisera brought nine hundred iron chariots to the plain by the Kishon River (4:13). The song in the next chapter says that \"the River Kishon swept them away\" (5:21). A sudden storm would turn that flat ground to mud, and the chariots would be stuck. The strongest army in the land lost to men on foot.", "good", ["cam_jdg_5"]],
    ],
    refs: [["JDG.5", "Judges 5", "The Song of Deborah"], ["HEB.11", "Hebrews 11:32", "Barak among the faithful"]],
  },
  5: {
    intro: "Deborah and Barak sing a victory song, one of the oldest poems in the Bible. It praises the tribes who volunteered, rebukes those who stayed home, tells how the stars fought from heaven and the Kishon swept the enemy away, and ends with Sisera's mother waiting in vain at her window.",
    v: [
      ["5:2", "When the people volunteer", "Bless the LORD when leaders lead and people follow willingly."],
      ["5:20-21", "The stars fought", "A storm and flood likely made Sisera's chariots useless in the mud."],
      ["5:31", "Like the sun at its brightest", "\"But may those who love You shine like the sun at its brightest.\" The land had rest forty years."],
    ],
    bg: [
      ["An ancient poem", "The song's Hebrew is very old in style, and many scholars of all views regard it as among the oldest pieces of Hebrew poetry.", "good", ["block", "webb"]],
      ["Offering milk to a guest", "Jael gave Sisera milk, probably the thick, sour milk that desert families still serve to guests. Taking someone into your tent usually meant that you would protect them. The song praises her for ending twenty years of cruel rule. It also lets us see Sisera's mother waiting at her window, a sad picture of what war does.", "strong", ["cam_jdg_5"]],
    ],
    refs: [["EXO.15", "Exodus 15", "The Song of Moses"], ["PSA.68", "Psalm 68:7-10", "God marching through the wilderness"]],
  },
  6: {
    intro: "Midianite raiders strip Israel's land for seven years. The angel of the LORD finds Gideon threshing wheat in a winepress to hide it and calls him \"mighty man of valor.\" Gideon tears down his father's altar to Baal at night. Before battle he asks for signs with a fleece, wet and then dry, and God patiently gives them.",
    v: [
      ["6:12", "The LORD is with you", "Gideon was threshing wheat in a winepress, hiding from the Midianites, when the angel greeted him: the LORD is with you, mighty warrior. God called him what He would make him."],
      ["6:15", "I am the youngest in my father's house", "Gideon protests that his clan is the weakest in Manasseh and he is the least in his family. God often chooses the weak (1 Corinthians 1:27)."],
      ["6:24", "The LORD is Peace", "Gideon built an altar and named it Yahweh Shalom, \"the LORD is peace,\" after God told him not to be afraid."],
      ["6:36-40", "The fleece", "Gideon already had God's word. God was patient with his weak faith, though the passage does not present fleeces as the normal way to learn God's will."],
    ],
    bg: [
      ["Threshing in a winepress", "Gideon was beating out wheat in a winepress, a pit cut in rock, to hide it from the Midianite raiders (6:11). Wheat was normally threshed on an open hilltop. The angel greeted this frightened man, \"The LORD is with you\" (6:12).", "good", ["block", "webb"]],
      ["Raiders on camels", "The Midianites came at harvest time, riding camels, and took everything (6:3-5). Camels can cover long distances without water, so the raiders could strike and vanish into the desert. Israel hid in caves and hid its grain.", "good", ["cam_jdg_6"]],
      ["A recent find: a name on a jug", "Gideon was also called Jerubbaal (6:32). In 2021 archaeologists published a small broken jug from about 1100 BC with a name in ink that they read as Jerubbaal. Other experts say the letters could spell a different name. Even those who found it say they can't tell if it belonged to Gideon.", "debated", ["web_jerubbaal"]],
    ],
    refs: [["1CO.1", "1 Corinthians 1:26-29", "Not many were powerful"], ["HEB.11", "Hebrews 11:32", "Gideon"]],
  },
  7: {
    intro: "Gideon gathers 32,000 men, but God says it is too many, \"lest Israel glorify themselves over Me.\" After sending home the afraid and testing how men drink, only 300 remain. Encouraged by a Midianite's dream, Gideon's men surround the camp at night with trumpets and torches in jars, shout \"A sword for the LORD and for Gideon!\" and the enemy panics and flees.",
    v: [
      ["7:2", "Too many", "God reduces the army so that the glory is clearly His."],
      ["7:5-7", "Those who lapped", "The test simply separated a small group. God's power, not their skill, wins."],
      ["7:20", "Torches in pitchers", "Broken jars and sudden light. Paul speaks of treasure in clay jars (2 Corinthians 4:7)."],
    ],
    bg: [
      ["Three hundred men", "God cut Gideon's army from 32,000 to 300 so Israel could not boast (7:2). At night they surrounded the Midianite camp, broke clay jars to reveal torches, blew trumpets, and shouted, \"A sword for the LORD and for Gideon!\" (7:20).", "good", ["block", "younger"]],
      ["Torches, jars and trumpets", "Night was divided into three watches, and Gideon struck just as the middle guards took their places (7:19), when the new guards were barely in place. Every one of his men had a trumpet and a torch, so three hundred must have looked and sounded like a huge force. The Midianites fought each other in the confusion.", "good", ["cam_jdg_7"]],
    ],
    refs: [["2CO.4", "2 Corinthians 4:7", "This treasure in jars of clay"], ["ZEC.4", "Zechariah 4:6", "Not by might nor by power"], ["ISA.9", "Isaiah 9:4", "As at the battle of Midian"]],
  },
  8: {
    intro: "Gideon calms jealous Ephraim, punishes towns that refused to help, and captures the Midianite kings. Israel asks him to rule; he says, \"The LORD shall rule over you.\" But he makes a golden ephod from the plunder, and it becomes a snare. After his death, Israel turns to Baal again.",
    v: [
      ["8:23", "The LORD shall rule over you", "The people asked Gideon to rule over them. He said: I will not rule over you, nor will my son; the LORD will rule over you."],
      ["8:27", "Soon all Israel prostituted themselves by worshiping it there", "Gideon made an ephod from the gold earrings taken in battle. All Israel worshiped it, and it became a trap for Gideon and his family."],
      ["8:34", "The Israelites failed to remember the LORD their God", "After Gideon died, the Israelites did not remember the LORD who had rescued them from all their enemies. Forgetting is at the root of the cycle."],
    ],
    bg: [
      ["Gideon's ephod", "After his victory Gideon refused to be king, saying, \"The LORD shall rule over you\" (8:23). But he made a gold ephod from the plunder, and \"soon all Israel prostituted themselves by worshiping it there, and it became a snare to Gideon and his household\" (8:27).", "good", ["block", "webb"]],
      ["Crescents on the camels", "The gold ornaments shaped like crescent moons (8:21, 26) were worn on the camels' necks. Women in Jerusalem later wore the same kind of ornament (Isaiah 3:18). The gold earrings Gideon collected weighed somewhere between about thirty and seventy pounds, a sign of how rich the raiders had become.", "strong", ["cam_jdg_8"]],
    ],
    refs: [["1SA.8", "1 Samuel 8:7", "They have rejected Me as their king"], ["PSA.83", "Psalm 83:9-11", "Do to them as You did to Midian"]],
  },
  9: {
    intro: "Abimelech, Gideon's son by a concubine, murders seventy brothers and becomes king at Shechem. The youngest, Jotham, escapes and tells a parable of the trees who chose a bramble as king. Three years later, Shechem and Abimelech turn on each other, and a woman drops a millstone on Abimelech's head.",
    v: [
      ["9:8-15", "Jotham's parable", "The useful trees refuse to rule; only the thornbush accepts, and threatens fire."],
      ["9:23", "God sent a spirit", "God turns the conspirators against each other as judgment."],
      ["9:56", "In this way God repaid the wickedness", "God brought their evil back on their own heads."],
    ],
    bg: [
      ["Jotham's fable", "When Abimelech made himself king at Shechem, his brother Jotham told a fable: the trees asked the olive, fig and vine to be king, but only the useless bramble accepted (9:8-15). Abimelech died when a woman dropped a millstone on his head (9:53).", "good", ["block", "webb"]],
      ["Salt on the ground", "Abimelech tore down Shechem and sowed it with salt (9:45), a sign that it should stay empty. An Assyrian king from around the same period boasted of doing the same kind of thing to a city. Digging at Shechem has uncovered a large, much older temple with walls about sixteen feet thick, built like a tower.", "good", ["cam_jdg_9", "web_shechem"]],
    ],
    refs: [["GAL.6", "Galatians 6:7", "Whatever a man sows"], ["2SA.11", "2 Samuel 11:21", "A woman threw a millstone"]],
  },
  10: {
    intro: "Two minor judges, Tola and Jair, lead Israel. Then Israel serves the gods of seven nations, and the Philistines and Ammonites oppress them. When Israel cries out, God says, \"Go and cry out to the gods you have chosen.\" They put away their foreign gods, and \"He could no longer bear the misery of Israel.\"",
    v: [
      ["10:13-14", "I will no longer save you", "God's rebuke tests whether their repentance is real."],
      ["10:16", "He could no longer bear the misery of Israel", "Literally, \"His soul was shortened.\" God feels His people's pain."],
      ["10:4", "Thirty sons who rode on thirty donkeys", "Riding donkeys was a mark of wealth and rank (Judges 5:10). Jair's family was important in Gilead."],
      ["10:6", "The Ashtoreths, the gods of Aram, Sidon, and Moab", "Seven kinds of gods are listed: a people who will worship anything except the LORD."],
    ],
    bg: [
      ["The minor judges", "Tola, Jair and later Ibzan, Elon and Abdon (12:8-15) are called the minor judges because the book gives only a few lines to each. No battles are recorded for them. They seem to have kept order and settled disputes between the big rescues.", "good", ["block", "webb"]],
      ["Pressed from two sides", "Israel faced the Ammonites from the east and the Philistines from the west at the same time (10:7). The next chapters follow both: Jephthah fights Ammon, and Samson fights the Philistines. Without a king or a standing army, each tribe usually had to face trouble on its own.", "scripture", ["cam_jdg_10"]],
    ],
    refs: [["ISA.63", "Isaiah 63:9", "In all their affliction He was afflicted"], ["HOS.11", "Hosea 11:8", "My heart is turned within Me"]],
  },
  11: {
    intro: "Jephthah, rejected by his half-brothers, becomes a bandit leader. The elders of Gilead ask him to lead against Ammon. He argues Israel's case to Ammon's king from history, then makes a rash vow to sacrifice whatever comes out of his house first if he wins. He wins, and his only daughter comes out to meet him.",
    v: [
      ["11:26", "Three hundred years", "Jephthah's history lesson gives an important clue for dating the exodus.", "debated", ["kitchen", "block"]],
      ["11:29", "The Spirit of the LORD came upon Jephthah", "Before the vow. God's help did not depend on a bargain."],
      ["11:30-31", "Jephthah made this vow to the LORD", "Jephthah vowed to offer whatever first came out of his house if God gave him victory. God never asked for this rash vow. Readers differ on whether his daughter was sacrificed or given to lifelong service (11:37-39)."],
    ],
    why: "Did Jephthah actually sacrifice his daughter (11:39)? The text is restrained.",
    views: [
      ["A real sacrifice", "Many hold he did offer her, a terrible act the law forbade (Deuteronomy 12:31), showing how far Israel had fallen.", ["block", "webb"]],
      ["Lifelong service", "Others note she mourned her virginity, not her death, and suggest she was dedicated to lifelong unmarried service at the tabernacle.", ["younger"]],
    ],
    differ: "One view says Jephthah killed his daughter. The other says she lived, and never married.",
    common: "All agree the story is a warning: God never wanted the vow, His law forbids human sacrifice, and faith does not make bargains with God.",
    bg: [["Jephthah the outcast", "Jephthah was driven from home because his mother was a harlot, and he led a band of rough men (11:1-3). When Ammon attacked, the elders begged him to return. His message to Ammon recounts Israel's history, saying Israel had lived there three hundred years (11:26).", "good", ["block", "webb"]]],
    refs: [["DEU.12", "Deuteronomy 12:31", "They even burn their sons and daughters"], ["ECC.5", "Ecclesiastes 5:2-6", "Do not be hasty in word"], ["HEB.11", "Hebrews 11:32", "Jephthah"]],
  },
  12: {
    intro: "Ephraim's men pick a fight with Jephthah, and Gilead defeats them. At the Jordan crossings, Ephraimites are identified because they cannot say \"Shibboleth\" and say \"Sibboleth.\" Three minor judges follow: Ibzan, Elon and Abdon.",
    v: [
      ["12:1", "We will burn your house down with you inside!", "Ephraim had been just as quick to quarrel with Gideon (8:1)."],
      ["12:6", "Shibboleth", "A dialect difference became a deadly test. The word is still used today for a password or test of belonging."],
      ["12:7", "Six years", "Jephthah judged Israel only six years, then died and was buried in Gilead."],
      ["12:8-15", "Ibzan, Elon and Abdon", "Short notes on three judges; their many children and donkeys show wealth and standing."],
    ],
    bg: [
      ["Tribe against tribe", "Ephraim was proud and quick to take offense. Here Israelites kill fellow Israelites at the Jordan fords, a sign of how far the nation had slipped. Judges ends with even worse civil war (chapters 20-21).", "good", ["block", "webb"]],
      ["One word gave them away", "Israel's tribes spoke the same language with different accents. People from Ephraim said \"sibboleth\" for \"shibboleth\" (12:6), a word that means an ear of grain or a stream. English still uses \"shibboleth\" for a word or habit that shows which group a person belongs to.", "strong", ["cam_jdg_12"]],
    ],
    refs: [["JDG.8", "Judges 8:1-3", "Gideon calms Ephraim"], ["PRO.15", "Proverbs 15:1", "A gentle answer turns away wrath"]],
  },
  13: {
    intro: "The Philistines rule Israel for forty years. The angel of the LORD appears to the barren wife of Manoah and promises a son who will be a Nazirite from birth and begin to deliver Israel. Manoah asks the angel's name: \"it is beyond comprehension.\" The angel ascends in the altar's flame. Samson is born.",
    v: [
      ["13:5", "A Nazirite to God from the womb", "Samson was to be a Nazirite from birth (Numbers 6): no razor on his head, no wine, nothing unclean. He would begin to save Israel from the Philistines."],
      ["13:18", "Beyond comprehension", "The same word used in Isaiah 9:6, \"Wonderful Counselor.\""],
      ["13:22", "We have seen God", "When the angel rose up in the altar's flame, Manoah realized who the visitor was and feared: we will surely die, for we have seen God."],
      ["13:25", "The Spirit of the LORD began to stir him", "The Spirit of the LORD began to stir Samson while he was still young, near Zorah and Eshtaol."],
    ],
    bg: [
      ["A Nazirite from birth", "An angel told Manoah's wife she would have a son who must be a Nazirite from the womb: no wine, nothing unclean, and no razor on his head (13:5; Numbers 6:1-8). Samson's long hair was the sign of his vow.", "good", ["block", "younger"]],
      ["Life on the border", "Samson's hometown, Zorah, stood on a hill about fifteen miles west of Jerusalem, looking across the valley toward Philistine land. His family lived close to the people who ruled over them. The Philistines were skilled builders and metalworkers, and they were the stronger side for forty years (13:1).", "strong", ["cam_jdg_13"]],
    ],
    w: [["נָזִיר", "nazir", "H5139", "Nazirite, one set apart", "From a word meaning \"to separate.\" Samuel and John the Baptist were also set apart from birth (1 Samuel 1:11; Luke 1:15).", ["halot", "webb"]]],
    refs: [["NUM.6", "Numbers 6:1-21", "The Nazirite vow"], ["LUK.1", "Luke 1:13-17", "John the Baptist's birth announced"]],
  },
  14: {
    intro: "Samson wants to marry a Philistine woman of Timnah. On the way he kills a lion with his bare hands and later eats honey from its carcass. At his wedding feast he poses a riddle; his bride pressures him for the answer and tells it to the guests. Samson, furious, kills thirty Philistines to pay his bet.",
    v: [
      ["14:3", "She is pleasing to my eyes", "Literally \"she is pleasing to my eyes,\" the theme of the book's last chapters (21:25)."],
      ["14:4", "This was from the LORD", "God used even Samson's choices to confront the Philistines."],
      ["14:9", "He had taken the honey from the lion's carcass", "Touching a dead body broke his Nazirite vow."],
    ],
    bg: [
      ["Samson's riddle", "At his wedding feast in Timnah, Samson posed a riddle about a lion and honey: \"Out of the eater came something to eat\" (14:14). Riddles were a popular game at feasts. His bride's people got the answer by threatening her.", "good", ["block", "webb"]],
      ["A week-long wedding", "Weddings lasted seven days, with food, music and guessing games (14:12). The groom usually held the feast at his own home, so having it in the bride's Philistine town was unusual. The prize was thirty linen wraps and thirty sets of good clothes, which were costly in a time when every thread was made by hand.", "strong", ["cam_jdg_14"]],
    ],
    w: [["חִידָה", "chidah", "H2420", "riddle", "A puzzling saying. The queen of Sheba came to test Solomon with riddles (1 Kings 10:1).", ["halot", "younger"]]],
    refs: [["JDG.21", "Judges 21:25", "Everyone did what was right in his own eyes"], ["NUM.6", "Numbers 6:6", "He must not go near a dead body"]],
  },
  15: {
    intro: "Samson's bride is given to another man. In revenge he ties torches to the tails of 300 foxes and burns the Philistines' grain. Men of Judah hand him over tied up, but the Spirit comes on him, the ropes melt, and he kills a thousand men with a donkey's jawbone. Thirsty, he cries out to God, who opens a spring.",
    v: [
      ["15:11", "Do you not realize that the Philistines rule over us?", "Three thousand men of Judah came to hand Samson over: do you not know the Philistines rule over us? They had grown used to being oppressed."],
      ["15:14", "The Spirit of the LORD came mightily upon him", "As the Philistines shouted, the Spirit of the LORD rushed on Samson, and the ropes on his arms melted like burned flax. His strength was God's gift."],
      ["15:18-19", "Samson cried out to the LORD", "Very thirsty after the battle, Samson called on the LORD, and God split open a hollow place and water came out. It is his first recorded prayer."],
    ],
    bg: [
      ["A donkey's jawbone", "Bound and handed over to the Philistines, Samson broke the ropes and killed a thousand men with a fresh jawbone of a donkey (15:14-15). Then, thirsty, he cried to the LORD, and God split open a hollow place to give him water (15:18-19).", "good", ["block", "younger"]],
      ["Burning the harvest", "It was wheat harvest, from mid-May to mid-June, and the fields were dry (15:1). Fire then could wipe out a whole year of food, along with the olive trees and vines that took years to grow. Burning crops was a serious act of war, and the Philistines answered it with one of their own.", "strong", ["cam_jdg_15"]],
    ],
    refs: [["JDG.16", "Judges 16:28", "Samson's last prayer"], ["PSA.46", "Psalm 46:1", "God is our refuge and strength"]],
  },
  16: {
    intro: "Samson falls in love with Delilah, and Philistine lords pay her to learn the secret of his strength. Three times he lies; the fourth time he tells her about his uncut hair. She shaves his head, his strength leaves, and the Philistines blind him. In the temple of Dagon, his hair growing again, Samson prays and pushes down the pillars, killing more in his death than in his life.",
    v: [
      ["16:17", "My hair has never been cut", "Worn down by Delilah's nagging, Samson told her everything: no razor has touched my head. He gave away the last sign of his vow."],
      ["16:20", "He did not know that the LORD had departed", "Samson woke and thought he would shake free as before, but he did not know the LORD had left him. One of the saddest lines in Scripture."],
      ["16:22", "The hair of his head began to grow back", "Blinded and grinding grain in prison, Samson's hair began to grow back. A quiet note of hope."],
      ["16:28", "O Lord GOD, please remember me", "Samson prayed: Lord GOD, remember me and strengthen me just once more. God heard even this broken man."],
    ],
    bg: [
      ["Philistine temples", "Philistine temples excavated at Tell Qasile had a roof supported by two central wooden pillars set on stone bases close together, which fits the account.", "good", ["block", "kitchen"]],
      ["Grinding at the mill", "Grinding grain was hard, dull work, usually done by women and slaves. Making a strong man do it was meant to shame him (16:21). Blinding prisoners was a known cruelty of the time, done so that they couldn't escape or fight again. The writer adds one hopeful line: his hair began to grow back (16:22).", "strong", ["cam_jdg_16"]],
    ],
    refs: [["HEB.11", "Hebrews 11:32-34", "From weakness were made strong"], ["1SA.5", "1 Samuel 5:1-5", "Dagon falls before the ark"]],
  },
  17: {
    intro: "A man named Micah steals silver from his mother, returns it, and she uses some to make an idol. Micah builds a shrine, makes his son a priest, then hires a traveling Levite as his own priest: \"Now I know that the LORD will be good to me.\"",
    v: [
      ["17:3", "I wholly dedicate the silver... to make a graven image", "Micah's mother dedicated silver to the LORD and then used it to make an idol. They mixed God's name with idolatry."],
      ["17:6", "Everyone did what was right in his own eyes", "The refrain of the book's final chapters."],
      ["17:13", "Now I know that the LORD will be good to me", "Micah hired a wandering Levite as his priest and said: now I know the LORD will be good to me. He thought religion could buy blessing."],
    ],
    bg: [
      ["\"Everyone did what was right in his own eyes\"", "Micah set up his own shrine with an idol and hired a Levite as his priest. The writer explains: \"In those days there was no king in Israel; everyone did what was right in his own eyes\" (17:6; 21:25). The last chapters of Judges show how dark things became.", "strong", ["block", "webb"]],
      ["A house full of idols", "Eleven hundred pieces of silver was a fortune, since ten pieces a year plus food and clothes was enough to hire a priest (17:10). Micah's shrine shows how mixed up faith had become. He used the LORD's name, broke the command against images, and felt sure that God would now bless him (17:13).", "strong", ["cam_jdg_17"]],
    ],
    refs: [["DEU.12", "Deuteronomy 12:8", "Every man doing whatever is right in his own eyes"], ["EXO.20", "Exodus 20:4", "You shall not make for yourself an idol"]],
  },
  18: {
    intro: "The tribe of Dan, looking for land, sends spies who pass Micah's house. Later 600 Danites steal Micah's idol and priest and attack the peaceful town of Laish, renaming it Dan. They set up the idol, served by a grandson of Moses.",
    v: [
      ["18:19", "Is it better for you to be a priest for the house of one person or a priest for a tribe", "The Danites ask the Levite: would you rather be priest for one man or a whole tribe? He gladly takes Micah's idols and goes with them."],
      ["18:24", "You took the gods I had made", "Micah chases them, crying: you have taken my gods that I made. Gods that can be stolen are no gods at all."],
      ["18:30", "Jonathan son of Gershom, the son of Moses", "Moses' own grandson led idol worship. Some Hebrew copies changed \"Moses\" to \"Manasseh\" out of shame."],
    ],
    bg: [
      ["Dan moves north", "The tribe of Dan took Micah's idol and priest and conquered the quiet town of Laish in the far north, renaming it Dan (18:27-29). Excavations at Tel Dan have uncovered a large city with gates and a worship center from later times, where Jeroboam set up a golden calf (1 Kings 12:29).", "good", ["block", "kitchen"]],
      ["Why Dan went looking", "Dan's land was near the coast, where stronger neighbors had pushed them back into the hills (1:34). Laish was far from any friends who could help it, near one of the springs of the Jordan. From then on, people said \"from Dan to Beersheba\" to mean the whole country, from north to south.", "strong", ["cam_jdg_18", "cam_jdg_20"]],
    ],
    refs: [["1KI.12", "1 Kings 12:29-30", "Jeroboam's calf at Dan"], ["JOS.19", "Joshua 19:47", "Dan takes Leshem"]],
  },
  19: {
    intro: "A Levite and his concubine stay overnight in Gibeah of Benjamin. As in Sodom, the men of the town surround the house. The Levite pushes his concubine out, and she is abused all night and dies. He cuts her body into twelve pieces and sends them through Israel.",
    v: [
      ["19:1", "When there was no king in Israel", "The writer explains how things fell so far."],
      ["19:22", "Worthless fellows", "The scene echoes Genesis 19. Israel has become like Sodom."],
      ["19:30", "Take counsel, and speak up!", "Everyone who saw what happened at Gibeah said nothing like it had been done since Israel left Egypt. Think about it, take counsel, and speak."],
    ],
    bg: [
      ["Like Sodom", "The crime at Gibeah, in the tribe of Benjamin, closely echoes Sodom in Genesis 19: a guest taken in by an old man, and men of the city surrounding the house. Israel had become like the Canaanites it was meant to replace. Hosea still remembered \"the days of Gibeah\" (Hosea 9:9).", "good", ["block", "webb"]],
      ["No inn for the night", "There were few inns. Travelers waited in the town square until someone took them in, and a host was expected to protect them. That's why Gibeah's silence was already a bad sign (19:15). This is one of the saddest chapters in the Bible, and it isn't told as an example. It shows how badly Israel needed a good king.", "strong", ["cam_jdg_19"]],
    ],
    refs: [["GEN.19", "Genesis 19:4-11", "Sodom"], ["HOS.9", "Hosea 9:9", "As in the days of Gibeah"]],
  },
  20: {
    intro: "All Israel gathers at Mizpah and demands that Benjamin hand over the guilty men of Gibeah. Benjamin refuses and goes to war against the rest of Israel. After two days of heavy losses, Israel weeps and asks the LORD, and on the third day nearly destroys the tribe of Benjamin.",
    v: [
      ["20:13", "Hand over the wicked men", "Benjamin protects the guilty rather than justice."],
      ["20:26", "They fasted... and presented burnt offerings", "After two defeats, all Israel went up to Bethel, wept before the LORD, fasted and offered sacrifices. At last they sought God humbly."],
      ["20:28", "Phinehas", "Aaron's grandson still serves, which shows these events happened early in the judges' period."],
    ],
    bg: [["Left-handed slingers", "Benjamin had seven hundred chosen left-handed men who could sling a stone at a hair and not miss (20:16). Slings were deadly weapons; many stone sling balls have been found in ancient battlefields. The civil war nearly wiped out the tribe.", "good", ["block", "younger"]]],
    refs: [["JOS.22", "Joshua 22:10-34", "A civil war avoided"], ["HOS.10", "Hosea 10:9", "The days of Gibeah"]],
  },
  21: {
    intro: "Israel grieves that a whole tribe is almost gone. Having sworn not to give their daughters to Benjamin, they find wives for the survivors by attacking Jabesh-gilead and by letting them carry off girls dancing at Shiloh. The book ends: \"In those days there was no king in Israel; everyone did what was right in his own eyes.\"",
    v: [
      ["21:3", "Why, O LORD God of Israel, they cried out, has this happened in Israel?", "They ask God why, but the answer is their own choices."],
      ["21:25", "Everyone did what was right in his own eyes", "The book's last word sets up 1 Samuel and the need for a faithful king."],
      ["21:8-12", "Jabesh-gilead", "No one from Jabesh-gilead came to the assembly at Mizpah, so the city was punished. Years later Saul, from the tribe of Benjamin, rescued Jabesh-gilead (1 Samuel 11), perhaps because of family ties from this very story."],
      ["21:19", "There is a yearly feast to the LORD in Shiloh", "The tabernacle stood at Shiloh in these years (Joshua 18:1). Hannah later came there to pray for a son (1 Samuel 1)."],
    ],
    bg: [
      ["Shiloh found", "Excavations at Khirbet Seilun, ancient Shiloh, uncovered a town from the time of the judges, with storerooms and large storage jars, and a destruction layer from about 1050 BC that many scholars connect with the Philistine wars (1 Samuel 4; Jeremiah 7:12).", "good", ["kitchen"]],
      ["Dancing in the vineyards", "The feast at Shiloh (21:19) was probably the fall festival at the end of the grape harvest, when families came to give thanks and young women danced in the vineyards. The book closes with people trying to fix one wrong with another. Its last line explains why: everyone did what seemed right to them (21:25).", "good", ["cam_jdg_21"]],
    ],
    refs: [["1SA.8", "1 Samuel 8", "Israel asks for a king"], ["PRO.14", "Proverbs 14:12", "There is a way that seems right to a man"]],
  },
});

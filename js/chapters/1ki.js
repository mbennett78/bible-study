// 1 Kings chapter notes.
import { makeBook } from "./make.js";

const sources = {
  house: "Paul R. House, 1, 2 Kings, New American Commentary 8 (Broadman & Holman, 1995).",
  provan: "Iain W. Provan, 1 and 2 Kings, New International Biblical Commentary (Hendrickson, 1995).",
  wiseman: "Donald J. Wiseman, 1 and 2 Kings, Tyndale Old Testament Commentaries (InterVarsity Press, 1993).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  thiele: "Edwin R. Thiele, The Mysterious Numbers of the Hebrew Kings, new rev. ed. (Kregel, 1983).",
  anet: "James B. Pritchard, ed., Ancient Near Eastern Texts Relating to the Old Testament, 3rd ed. (Princeton University Press, 1969).",
  cam_1ki_1: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/1.htm" },
  cam_1ki_3: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/3.htm" },
  cam_1ki_4: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/4.htm" },
  cam_1ki_5: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/5.htm" },
  cam_1ki_6: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/6.htm" },
  cam_1ki_7: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/7.htm" },
  cam_1ki_8: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/8.htm" },
  cam_1ki_10: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 10, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/10.htm" },
  cam_1ki_12: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 12, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/12.htm" },
  bar_1ki_12: { text: "Barnes' Notes on 1 Kings 12, Bible Hub", url: "https://biblehub.com/commentaries/barnes/1_kings/12.htm" },
  cam_1ki_13: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 13, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/13.htm" },
  cam_1ki_14: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 14, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/14.htm" },
  cam_1ki_16: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 16, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/16.htm" },
  cam_1ki_17: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 17, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/17.htm" },
  jfb_1ki_17: { text: "Jamieson, Fausset and Brown Commentary on 1 Kings 17, Bible Hub", url: "https://biblehub.com/commentaries/jfb/1_kings/17.htm" },
  pul_1ki_18: { text: "Pulpit Commentary on 1 Kings 18, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/1_kings/18.htm" },
  cam_1ki_18: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 18, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/18.htm" },
  cam_1ki_19: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 19, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/19.htm" },
  bar_1ki_19: { text: "Barnes' Notes on 1 Kings 19, Bible Hub", url: "https://biblehub.com/commentaries/barnes/1_kings/19.htm" },
  cam_1ki_20: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 20, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/20.htm" },
  cam_1ki_21: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 21, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/21.htm" },
  web_ivories: { text: "Ahab's ivory palace, ESV Global Study Bible", url: "https://www.esv.org/resources/esv-global-study-bible/facts-1-kings-25" },
  cam_1ki_22: { text: "Cambridge Bible for Schools and Colleges on 1 Kings 22, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_kings/22.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["house", "provan"] }, {
  1: {
    intro: "King David is old and weak. His son Adonijah declares himself king, backed by Joab and Abiathar. Nathan and Bathsheba remind David of his promise that Solomon would reign. David orders Solomon anointed at the Gihon spring, and the city rejoices. Adonijah's supporters scatter, and he clings to the horns of the altar.",
    v: [
      ["1:6", "His father had never once reprimanded him", "David never corrected Adonijah, a pattern in David's family."],
      ["1:30", "Surely your son Solomon will reign after me", "When Adonijah tried to take the throne, the aging David kept his oath to Bathsheba: Solomon your son will be king after me."],
      ["1:39", "Long live King Solomon!", "Zadok anoints him with oil from the tabernacle."],
      ["1:50", "The horns of the altar", "Holding the altar was a plea for sanctuary."],
    ],
    bg: [
      ["Anointed at the Gihon spring", "While Adonijah held his own coronation feast, David had Solomon ride his own mule down to the Gihon spring, Jerusalem's main water source, to be anointed by Zadok and Nathan (1:33-39). Riding the king's mule showed everyone who the chosen heir was.", "good", ["house", "provan"]],
      ["How a king was made", "There was no fixed rule yet about which son came next. A king could be crowned while his father still lived, which settled any argument. Anointing with oil, riding the king's own mule, the trumpet and the shout \"Long live King Solomon!\" (1:39) told the whole city that the choice was made.", "strong", ["cam_1ki_1"]],
    ],
    refs: [["1CH.23", "1 Chronicles 23:1", "David made Solomon king"], ["2SA.7", "2 Samuel 7:12", "I will raise up your descendant"]],
  },
  2: {
    intro: "David charges Solomon: \"Be strong and prove yourself a man. And keep the charge of the LORD your God.\" David dies after reigning forty years. Solomon secures the throne, dealing with Adonijah, Abiathar, Joab and Shimei.",
    v: [
      ["2:2-3", "Keep the charge of the LORD", "David's last advice is to walk in God's ways."],
      ["2:10", "David rested with his fathers", "Buried in the City of David. Acts 2:29 notes his tomb was still known."],
      ["2:27", "Solomon banished Abiathar", "Fulfilling God's word against Eli's house (1 Samuel 2:31-35)."],
      ["2:46", "Thus the kingdom was firmly established in the hand of Solomon", "The chapter ends: the kingdom was now firmly established in Solomon's hands. Old threats to David's throne had been dealt with."],
    ],
    bg: [["Clinging to the altar", "Joab fled to the tent of the LORD and took hold of the horns of the altar, hoping for sanctuary (2:28). The Law said that refuge did not cover someone who murdered on purpose (Exodus 21:14), and Joab had killed Abner and Amasa.", "good", ["house", "wiseman"]]],
    refs: [["ACT.2", "Acts 2:29", "David died and was buried"], ["1SA.2", "1 Samuel 2:31-35", "Judgment on Eli's house"]],
  },
  3: {
    intro: "Solomon loves the LORD. At Gibeon, God appears in a dream: \"Ask, and I will give it to you!\" Solomon asks for an understanding heart to judge God's people. God is pleased and gives him wisdom, plus riches and honor. Then two women claim the same baby, and Solomon's wise command to divide it reveals the true mother.",
    v: [
      ["3:7", "I am only a little child", "Solomon tells God he is like a little child who does not know how to go out or come in. He begins his reign humbly."],
      ["3:9", "An understanding heart", "Solomon asks for an understanding heart, literally \"a listening heart,\" to govern God's people and tell good from evil. God is pleased (3:10)."],
      ["3:13", "What you did not request", "God gives more than Solomon asked (Matthew 6:33)."],
      ["3:28", "The wisdom of God was in him", "When Israel heard how Solomon judged between the two mothers, they stood in awe, seeing that God's wisdom was in him to do justice."],
    ],
    bg: [
      ["A hearing heart", "At Gibeon God told Solomon to ask for anything. He asked for \"an understanding heart to judge Your people\" (3:9), literally \"a hearing heart.\" Soon after, the case of the two mothers showed his God-given wisdom (3:16-28).", "good", ["house", "provan"]],
      ["A marriage between nations", "Kings made peace by marrying each other's daughters. For a pharaoh to give his daughter to a foreign king was a rare honor, and it shows how important Israel had become. She lived in the city of David until her own house was ready. In time, marriages like this one brought foreign gods to Jerusalem (11:1-8).", "good", ["cam_1ki_3"]],
    ],
    w: [["שֹׁמֵעַ", "shomea", "H8085", "hearing, listening", "Solomon's request is for a heart that listens, to God and to the people he judged. Wisdom begins with listening (James 1:19).", ["house", "wiseman"]]],
    refs: [["JAS.1", "James 1:5", "If any of you lacks wisdom, he should ask God"], ["MAT.6", "Matthew 6:33", "Seek first the kingdom"], ["2CH.1", "2 Chronicles 1:7-12", "The same request"]],
  },
  4: {
    intro: "Solomon's officials and district governors are listed. Israel is as numerous as the sand and eats, drinks and rejoices. Solomon rules from the Euphrates to Egypt. His wisdom surpasses all the East: he speaks 3,000 proverbs and 1,005 songs, and teaches about plants and animals.",
    v: [
      ["4:20", "As numerous as the sand", "God's promise to Abraham (Genesis 22:17) fulfilled."],
      ["4:25", "Each man under his own vine and his own fig tree", "A picture of peace and safety that the prophets later use for the age to come (Micah 4:4)."],
      ["4:32", "Solomon composed three thousand proverbs", "Solomon spoke 3,000 proverbs and 1,005 songs. Some of them are preserved in Proverbs, Song of Songs and Psalms 72 and 127."],
    ],
    bg: [
      ["Solomon's wisdom and wealth", "Solomon spoke 3,000 proverbs and 1,005 songs and taught about trees, animals, birds and fish (4:32-33). His court's daily food included thirty oxen and a hundred sheep (4:22-23). \"Judah and Israel were as numerous as the sand... eating and drinking and rejoicing\" (4:20).", "good", ["house", "provan"]],
      ["Feeding a palace", "Solomon split the land into twelve districts, and each one fed the royal court for one month a year (4:7). It was the first time Israel had been organized that way, and it paid for a rich and busy palace. It also cost ordinary families a lot. After Solomon died, that burden helped split the kingdom (12:4).", "strong", ["cam_1ki_4"]],
    ],
    refs: [["MIC.4", "Micah 4:4", "Each under his vine and fig tree"], ["MAT.12", "Matthew 12:42", "One greater than Solomon is here"]],
  },
  5: {
    intro: "Hiram king of Tyre, David's friend, agrees to supply cedar and cypress from Lebanon for the temple in exchange for wheat and oil. Solomon drafts laborers and stonecutters, and great costly stones are cut for the foundation.",
    v: [
      ["5:3", "David, he could not build a house", "Because of his many wars (1 Chronicles 22:8)."],
      ["5:5", "A house for the name of the LORD", "God's \"name\" stands for His presence and reputation."],
      ["5:17", "Costly stones", "Massive cut stones were used, like those still seen at the base of the later Temple Mount walls."],
    ],
    bg: [
      ["Cedar rafts from Lebanon", "Hiram, king of Tyre, sent cedar and cypress logs down from Lebanon, tied into rafts and floated along the coast (5:9). In return Solomon sent wheat and olive oil. Cedar of Lebanon was the prized building wood of the ancient world.", "good", ["house", "wiseman"]],
      ["Builders from Phoenicia", "Israel was a nation of farmers and shepherds. Tyre, on the coast of today's Lebanon, had expert woodcutters, stoneworkers and sailors, and its people traded all over the sea. It had little farmland, so Solomon paid with wheat and oil. Thirty thousand Israelites also took turns working in the mountains (5:13-14).", "strong", ["cam_1ki_5"]],
    ],
    refs: [["1CH.22", "1 Chronicles 22:6-10", "David prepares Solomon"], ["2CH.2", "2 Chronicles 2", "Hiram's help"]],
  },
  6: {
    intro: "In the 480th year after the exodus, Solomon begins the temple. Its stones are cut at the quarry so no hammer is heard at the site. Inside, cedar and gold cover everything, with carved cherubim, palm trees and open flowers. Two great olive-wood cherubim stand in the inner sanctuary. It takes seven years.",
    v: [
      ["6:1", "The 480th year", "A key verse for dating the exodus to about 1446 BC.", "debated", ["kitchen", "house"]],
      ["6:7", "No hammer or chisel or any other iron tool was heard", "The temple stones were finished at the quarry, so no hammer, axe or iron tool was heard at the building site. God's house rose in quiet."],
      ["6:12-13", "I will dwell among the Israelites and will not abandon My people Israel", "God's presence depends on faithfulness, not stones."],
      ["6:29", "Cherubim, palm trees and open flowers", "Images of Eden: the temple pictures a return to God's garden."],
    ],
    bg: [
      ["Four hundred eighty years", "The temple was begun \"in the four hundred and eightieth year after the Israelites had come out of the land of Egypt\" (6:1), about 966 BC. Some take the number as exact, placing the exodus about 1446 BC; others read it as twelve generations of forty years and date the exodus later.", "good", ["house", "kitchen"]],
      ["A quiet building site", "The stones were cut at the quarry, so no hammer was heard as the temple went up (6:7). It was about ninety feet long and thirty feet wide, not large by today's standards. A temple then was a home for God's presence and not a hall for crowds. People gathered to worship outside in the courts.", "strong", ["cam_1ki_6"]],
    ],
    refs: [["2CH.3", "2 Chronicles 3", "The temple built"], ["ACT.7", "Acts 7:47-49", "The Most High does not dwell in houses made by human hands"], ["1CO.3", "1 Corinthians 3:16", "You are a temple of God"]],
  },
  7: {
    intro: "Solomon spends thirteen years building his own palace, including the House of the Forest of Lebanon and a hall of judgment. The bronze worker Huram makes two great bronze pillars named Jachin and Boaz, a huge bronze \"sea,\" ten stands and basins, and all the temple's gold furnishings.",
    v: [
      ["7:1", "Thirteen years", "Longer than the seven years for the temple."],
      ["7:21", "Jachin and Boaz", "\"He establishes\" and \"In Him is strength.\""],
      ["7:23", "The sea of cast metal", "The Sea was a huge cast bronze basin, about 15 feet across, resting on twelve bronze oxen. The priests used it for washing (2 Chronicles 4:6)."],
    ],
    bg: [
      ["Pillars and a sea of bronze", "Two great bronze pillars named Jachin and Boaz stood at the temple porch, and a huge bronze basin called the sea rested on twelve bronze oxen (7:15-26). A temple found at 'Ain Dara in Syria, from about the same era, has a three-room plan much like Solomon's.", "strong", ["house", "kitchen"]],
      ["Solomon's palace", "The palace took thirteen years to build, almost twice as long as the temple. One hall had so many cedar pillars that it was called the House of the Forest of Lebanon, and gold shields hung there (10:16-17). The bronze work was cast in clay molds in the Jordan Valley (7:46), where the soil was right for it.", "strong", ["cam_1ki_7"]],
    ],
    refs: [["2CH.4", "2 Chronicles 4", "The temple furnishings"], ["REV.3", "Revelation 3:12", "A pillar in the temple of My God"]],
  },
  8: {
    intro: "The ark is brought into the temple, and the cloud of the LORD's glory fills the house so the priests cannot stand to minister. Solomon blesses the people and prays a long prayer of dedication: \"The heavens, even the highest heavens, cannot contain You, much less this temple I have built.\" He asks God to hear prayers made toward this place, even from foreigners and exiles.",
    v: [
      ["8:11", "The glory of the LORD filled the house", "When the ark was placed in the temple, a cloud filled the house and the priests could not stand to serve, because the LORD's glory filled it, as at the tabernacle (Exodus 40:34-35)."],
      ["8:27", "Heavens, cannot contain You", "In his prayer Solomon admits: heaven and the highest heaven cannot contain You, how much less this house I have built. God is far greater than any building."],
      ["8:41-43", "The foreigner", "Solomon prays that all the peoples of the earth may know God's name."],
      ["8:46", "There is no one who does not sin", "Paul makes the same point in Romans 3:23."],
      ["8:56", "Not one word has failed", "Of all God's good promises through Moses."],
    ],
    bg: [
      ["Heavens, cannot contain You", "At the temple's dedication, Solomon prayed, \"The heavens, even the highest heavens, cannot contain You, much less this temple I have built\" (8:27). He asked God to hear prayers toward this place, even from foreigners (8:41-43).", "good", ["house", "provan"]],
      ["A feast in the fall", "The dedication came at the Feast of Tabernacles, when the harvest was in and families camped in shelters to remember the wilderness years. People came from the far north to the border of Egypt (8:65). The cloud that filled the temple was the same sign Israel had seen over the tabernacle (Exodus 40:34).", "strong", ["cam_1ki_8"]],
    ],
    refs: [["2CH.6", "2 Chronicles 6", "Solomon's prayer"], ["2CH.7", "2 Chronicles 7:1-3", "Fire falls"], ["DAN.6", "Daniel 6:10", "Daniel prays toward Jerusalem"]],
  },
  9: {
    intro: "God appears to Solomon a second time: if he walks with integrity, his throne will last; if Israel turns away, the temple will become a heap of ruins. Solomon builds cities, uses forced labor, and builds a fleet with Hiram to sail to Ophir for gold.",
    v: [
      ["9:4", "With a heart of integrity and uprightness", "God tells Solomon: if you walk before Me with integrity of heart and uprightness, as David your father did, I will establish your throne forever."],
      ["9:6-7", "If indeed you or your sons turn away", "But if you or your sons turn away to serve other gods, I will cut Israel off from the land and reject this temple. This warning later came true (2 Kings 25)."],
      ["9:15", "Hazor, Megiddo and Gezer", "Archaeologists have found similar six-chambered gates at all three, often linked to Solomon's building.", "debated", ["kitchen"]],
    ],
    bg: [["Hazor, Megiddo and Gezer", "Solomon fortified Hazor, Megiddo and Gezer (9:15). Archaeologists found large city gates with six chambers at all three cities, very similar in design. Many date them to Solomon's time, though some scholars date them a little later.", "strong", ["kitchen", "house"]]],
    refs: [["2CH.7", "2 Chronicles 7:12-22", "God's answer"], ["JER.7", "Jeremiah 7:4-14", "Do not trust in deceptive words, \"the temple of the LORD\""]],
  },
  10: {
    intro: "The queen of Sheba comes with hard questions and great gifts. Solomon answers everything, and she is breathless: \"Not even half was told to me.\" She blesses the LORD. Solomon's wealth grows: gold shields, an ivory throne, ships of Tarshish, horses and chariots from Egypt.",
    v: [
      ["10:1", "The fame of Solomon concerning the name of the LORD", "The queen of Sheba heard of Solomon's fame connected with the name of the LORD, and came to test him with hard questions."],
      ["10:9", "Blessed be the LORD your God", "After seeing Solomon's wisdom, the foreign queen praises Israel's God: blessed be the LORD your God, who delighted in you."],
      ["10:26-29", "Solomon's horses were imported from Egypt and Kue", "Deuteronomy 17:16 warned kings against this."],
    ],
    bg: [
      ["Sheba", "Sheba was most likely in south-west Arabia (modern Yemen), a land rich from the incense trade. Its camel caravans carried frankincense and spices north.", "good", ["kitchen", "wiseman"]],
      ["Testing a wise king", "Rulers in the East enjoyed testing each other with riddles. The queen may also have come to talk about trade, since her country's caravans of spices and gold passed near Solomon's land. The ivory, apes and peacocks (10:22) came by ship from places few in Israel would ever see.", "good", ["cam_1ki_10"]],
    ],
    refs: [["MAT.12", "Matthew 12:42", "The Queen of the South"], ["DEU.17", "Deuteronomy 17:16-17", "Not multiply horses, wives or gold"]],
  },
  11: {
    intro: "Solomon loves many foreign women, 700 wives and 300 concubines, and in his old age they turn his heart after other gods: Ashtoreth, Milcom and Chemosh. God is angry and says the kingdom will be torn away, except one tribe, for David's sake. Adversaries rise, including Jeroboam, to whom the prophet Ahijah gives ten pieces of a torn cloak. Solomon dies after forty years.",
    v: [
      ["11:3", "His wives turned his heart away", "The wisest man was not wise in his own heart."],
      ["11:4", "Not wholeheartedly devoted to the LORD his God", "\"As his father David had been.\""],
      ["11:31", "Ten pieces", "The prophet Ahijah tore his new cloak into twelve pieces and told Jeroboam to take ten. God would give him ten tribes because Solomon turned to other gods."],
      ["11:36", "A lamp before Me in Jerusalem", "God keeps David's line for His promise's sake."],
    ],
    bg: [["A torn cloak", "Solomon's many foreign wives turned his heart to other gods (11:4). The prophet Ahijah met Jeroboam, tore his own new cloak into twelve pieces, and gave him ten: God would tear ten tribes from Solomon's son (11:29-31).", "good", ["house", "provan"]]],
    refs: [["NEH.13", "Nehemiah 13:26", "Did not King Solomon of Israel sin in matters like this?"], ["DEU.17", "Deuteronomy 17:17", "Nor multiply wives"], ["ECC.2", "Ecclesiastes 2:10-11", "Solomon's own look back"]],
  },
  12: {
    intro: "Solomon's son Rehoboam rejects the elders' advice to lighten the people's load and follows his young friends: \"Whereas my father scourged you with whips, I will scourge you with scorpions.\" The ten northern tribes revolt and make Jeroboam king. To keep his people from going to Jerusalem, Jeroboam sets up golden calves at Bethel and Dan.",
    v: [
      ["12:7", "Be a servant to these people", "The older advisers told Rehoboam: if you will be a servant to this people today and speak kindly, they will serve you forever. He rejected their advice."],
      ["12:15", "This turn of events was from the LORD", "The king did not listen to the people. This turn of events came from the LORD, fulfilling His word through Ahijah."],
      ["12:16", "To your tents, O Israel", "The kingdom divides: Israel in the north, Judah in the south."],
      ["12:28", "Here, O Israel, are your gods", "Jeroboam made two golden calves and said: here are your gods, Israel, who brought you up from Egypt. The same words Aaron used (Exodus 32:4)."],
    ],
    bg: [
      ["Calves at Bethel and Dan", "To keep his people from going to Jerusalem to worship, Jeroboam set up golden calves at Bethel in the south and Dan in the north of his kingdom (12:28-29). \"This thing became a sin,\" and later kings are judged by whether they walked in \"the sins of Jeroboam.\"", "good", ["house", "wiseman"]],
      ["The kingdom splits", "After Solomon the country divided, in the 900s BC. The north kept ten tribes, the best farmland and the name Israel. The south, called Judah, kept Jerusalem and the temple. From here on there are two kings to follow. The north lasted about two hundred years and the south almost 350.", "strong", ["cam_1ki_12", "bar_1ki_12"]],
    ],
    refs: [["2CH.10", "2 Chronicles 10", "Rehoboam's choice"], ["MRK.10", "Mark 10:42-45", "Whoever wishes to be great shall be your servant"], ["EXO.32", "Exodus 32:4", "The golden calf"]],
  },
  13: {
    intro: "A man of God from Judah cries out against Jeroboam's altar at Bethel, foretelling a king named Josiah. The altar splits, and Jeroboam's hand withers until the prophet prays. The man of God is told not to eat there, but an old prophet lies to him, he disobeys, and a lion kills him on the road.",
    v: [
      ["13:2", "A son named Josiah", "Fulfilled about 300 years later (2 Kings 23:15-16)."],
      ["13:18", "The old prophet was lying to him", "A warning to test every word, even from religious people."],
      ["13:33", "Jeroboam did not repent of his evil ways", "Even after the altar split apart and his hand withered (13:4-5), Jeroboam did not turn from his evil way and kept appointing priests for the high places."],
    ],
    bg: [
      ["A prophecy about Josiah", "A man of God from Judah cried against the altar at Bethel that a king named Josiah would burn priests' bones on it (13:2). About three hundred years later, Josiah did exactly that (2 Kings 23:15-16).", "strong", ["house", "provan"]],
      ["An altar at Bethel", "Bethel lay on the main road, a few hours' walk north of Jerusalem, so travelers on the way to the temple would pass it. It was also a famous old holy place, where Jacob had dreamed of the ladder (Genesis 28). Jeroboam picked it on purpose. The prophet had to walk into enemy territory to speak there.", "strong", ["cam_1ki_13"]],
    ],
    refs: [["2KI.23", "2 Kings 23:15-18", "Josiah fulfills the prophecy"], ["GAL.1", "Galatians 1:8", "Even if an angel preaches another gospel"], ["1JN.4", "1 John 4:1", "Test the spirits"]],
  },
  14: {
    intro: "Jeroboam's son falls ill, and he sends his wife in disguise to the old prophet Ahijah, who is blind but not fooled. Ahijah announces judgment on Jeroboam's house. In Judah, Rehoboam's people build idol shrines, and Pharaoh Shishak plunders the temple's gold.",
    v: [
      ["14:6", "Why are you disguised?", "Jeroboam's wife came disguised to the blind prophet Ahijah, but God had told him. He greets her: why do you pretend to be someone else?"],
      ["14:13", "Only in him has the LORD... found any good", "God sees the one good child in a bad house."],
      ["14:25-26", "Shishak king of Egypt attacked Jerusalem", "Rehoboam replaces the gold shields with bronze, a sad picture of decline."],
    ],
    bg: [
      ["Shishak's invasion", "Pharaoh Sheshonq I recorded a campaign into Canaan, about 925 BC, on the wall of the temple of Karnak in Egypt, listing towns he captured. A fragment of his victory monument was found at Megiddo.", "strong", ["kitchen", "anet"]],
      ["Bronze for gold", "Shishak carried off Solomon's gold shields, and Rehoboam made bronze ones in their place (14:26-27). His guards still marched to the temple with them, but everyone could see the difference. It was only about five years after Solomon's death, and the golden age was already over.", "strong", ["cam_1ki_14"]],
    ],
    refs: [["2CH.12", "2 Chronicles 12", "Shishak and Rehoboam"]],
  },
  15: {
    intro: "Abijam reigns briefly in Judah. His son Asa does right: he removes idols, even deposing his grandmother for making an Asherah. In Israel, Nadab, Jeroboam's son, is murdered by Baasha, who wipes out Jeroboam's family as Ahijah had said.",
    v: [
      ["15:4", "For the sake of David", "Abijam did evil, yet for David's sake the LORD gave him a lamp in Jerusalem, keeping David's line alive."],
      ["15:11", "Asa did what was right", "King Asa did what was right in the LORD's eyes, as David his father had, and removed idols from the land."],
      ["15:13", "He also removed his grandmother Maacah from her position as queen mother", "Faithfulness reached into his own family."],
      ["15:23", "In his old age, however, he became diseased in his feet", "Chronicles adds that he sought physicians, not the LORD (2 Chronicles 16:12)."],
      ["15:29", "According to the word that the LORD", "God's words through the prophets come true."],
    ],
    bg: [["The queen mother", "In Judah the king's mother (here his grandmother) held an official, honored place, the gebirah or \"great lady.\" Asa removing her for idolatry was a bold public step.", "good", ["house", "wiseman"]]],
    refs: [["2CH.14", "2 Chronicles 14-16", "Asa's reign"]],
  },
  16: {
    intro: "Kings rise and fall quickly in Israel: Baasha, Elah, Zimri (seven days), then Omri, who builds Samaria as his capital. Omri's son Ahab does more evil than all before him. He marries Jezebel of Sidon and builds a temple for Baal in Samaria.",
    v: [
      ["16:24", "Samaria", "Omri buys the hill and builds a strong capital."],
      ["16:30", "More than all who were before him", "Ahab did more evil in the LORD's sight than all who came before him. He married Jezebel and served Baal. His reign is a low point for Israel."],
      ["16:31", "Jezebel", "A Phoenician princess who promotes Baal worship."],
      ["16:34", "Hiel the Bethelite rebuilt Jericho", "At the cost of his sons, as Joshua foretold (Joshua 6:26)."],
    ],
    bg: [
      ["Omri outside the Bible", "The Moabite Stone (about 840 BC) names \"Omri king of Israel,\" and Assyrian records called Israel \"the house of Omri\" long after his dynasty ended.", "strong", ["kitchen", "anet"]],
      ["A new capital at Samaria", "Omri bought a hill and built Samaria, which stayed the northern capital until the end (16:24). It was a strong place, with steep sides and a wide view. He married his son Ahab to Jezebel, a princess from Sidon. She brought the worship of Baal with her and gave it the king's support.", "strong", ["cam_1ki_16"]],
    ],
    refs: [["JOS.6", "Joshua 6:26", "Cursed is the man who rebuilds Jericho"], ["MIC.6", "Micah 6:16", "The statutes of Omri"]],
  },
  17: {
    intro: "Elijah the Tishbite tells Ahab there will be no rain except at his word. God feeds Elijah by ravens at the brook Cherith, then sends him to a widow in Zarephath of Sidon. Her flour and oil do not run out. When her son dies, Elijah prays, and God brings the boy back to life.",
    v: [
      ["17:1", "As the LORD, the God of Israel lives, before whom I stand", "Elijah's name means \"My God is the LORD.\" Baal was worshiped as the rain god; the drought shows who rules the rain."],
      ["17:6", "The ravens would bring him bread", "During the drought, ravens brought Elijah bread and meat morning and evening, and he drank from the brook. God provides in unexpected ways."],
      ["17:16", "The jar of flour was not exhausted", "Jesus mentions this widow in Luke 4:25-26."],
      ["17:24", "Now I know that you are a man of God", "When Elijah brought her son back to life, the widow of Zarephath said: now I know you are a man of God and the LORD's word in your mouth is truth."],
    ],
    bg: [
      ["Drought against the storm god", "Baal was worshiped as the god of storms and rain. Elijah announced there would be no dew or rain except by his word (17:1), striking at Baal's supposed power. God sent him to a widow in Zarephath, near Sidon, Jezebel's homeland. Jesus mentioned her (Luke 4:25-26).", "good", ["house", "provan"]],
      ["A stranger's kitchen", "Zarephath was a small town on the coast between Tyre and Sidon, in Baal's own country. The drought had reached there too, so Baal couldn't help even his own people. A widow with a child had no one to bring in food. God cared for His prophet through one of the poorest people in a foreign land.", "strong", ["cam_1ki_17", "jfb_1ki_17"]],
    ],
    refs: [["LUK.4", "Luke 4:25-26", "A widow in Zarephath"], ["JAS.5", "James 5:17-18", "Elijah prayed earnestly"]],
  },
  18: {
    intro: "After three years, Elijah confronts Ahab and challenges 450 prophets of Baal on Mount Carmel. \"How long will you waver between two opinions?\" Baal's prophets cry and cut themselves all day with no answer. Elijah soaks his altar with water and prays simply. Fire falls from heaven, and the people cry, \"The LORD, He is God!\" Then rain comes.",
    v: [
      ["18:21", "How long will you waver between two opinions?", "Elijah asks the people how long they will limp between two opinions. If the LORD is God, follow Him; if Baal, follow him."],
      ["18:27", "Perhaps he is deep in thought", "When Baal did not answer, Elijah mocked: shout louder; maybe he is busy, traveling or asleep. An idol cannot hear."],
      ["18:37", "Answer me, O LORD", "\"So that this people will know that You, the LORD, are God.\""],
      ["18:39", "The LORD, He is God", "When fire fell from heaven and consumed the sacrifice, the people fell on their faces and cried: the LORD, He is God! The LORD, He is God!"],
      ["18:44", "A cloud as small as a man's hand", "Elijah keeps praying until the rain comes."],
    ],
    bg: [
      ["The contest on Carmel", "Mount Carmel, on the coast, was a place where the rain clouds from the sea first arrive. Elijah mocked the prophets of Baal: maybe their god was busy, traveling, or asleep (18:27), teasing what Baal's worshipers believed. Then the LORD answered with fire.", "good", ["house", "wiseman"]],
      ["Rain after three years", "Mount Carmel rises beside the sea and is usually green, so drought there was serious. A small cloud from the west (18:44) is still how rain begins in that land. Elijah then ran ahead of the king's chariot all the way to Jezreel. Runners went ahead of great men to honor them, a custom travelers still saw in Egypt in the 1800s.", "good", ["pul_1ki_18", "cam_1ki_18"]],
    ],
    refs: [["JAS.5", "James 5:17-18", "He prayed again, and the sky poured rain"], ["JOS.24", "Joshua 24:15", "Choose for yourselves today"]],
  },
  19: {
    intro: "Jezebel threatens Elijah's life, and he runs into the wilderness, asking to die. An angel feeds him twice, and he travels forty days to Horeb. There God passes by: not in the wind, earthquake or fire, but in \"a still, small voice.\" God gives Elijah new work and tells him 7,000 in Israel have not bowed to Baal. Elijah calls Elisha.",
    v: [
      ["19:4", "I have had enough, LORD... Take my life", "After his greatest victory, Elijah's lowest moment."],
      ["19:5-7", "Get up and eat", "God first cares for Elijah's body with sleep and food."],
      ["19:12", "A still, small voice", "God was not in the wind, earthquake or fire, but in a gentle whisper. Older Bibles call it a still small voice. God met His worn-out prophet quietly."],
      ["19:18", "Seven thousand", "Elijah was not alone after all (Romans 11:4)."],
    ],
    bg: [
      ["A gentle whisper at Horeb", "Running from Jezebel, Elijah lay under a broom tree and asked to die, and an angel brought him food (19:4-8). At Horeb, God was not in the wind, earthquake or fire, but in \"a still, small voice\" (19:12). God was not done with him: 7,000 had not bowed to Baal.", "good", ["house", "provan"]],
      ["A long way to go", "Beersheba was at the southern edge of Judah, about a hundred miles from Jezreel, and Horeb was far beyond it. Horeb is another name for Sinai, where Moses met God. Elijah had seen fire on Carmel, but he was worn out. God's first answer was sleep and food, before any words.", "good", ["cam_1ki_19", "bar_1ki_19"]],
    ],
    refs: [["ROM.11", "Romans 11:2-5", "The remnant in Elijah's day and Paul's"], ["EXO.33", "Exodus 33:21-22", "Moses in the cleft of the rock at the same mountain"], ["1KI.18", "1 Kings 18", "The victory just before"]],
  },
  20: {
    intro: "Ben-hadad of Aram besieges Samaria. A prophet promises Ahab victory so he will know the LORD, and Israel wins twice. But Ahab lets Ben-hadad go with a treaty, and a prophet rebukes him with an acted-out parable.",
    v: [
      ["20:11", "The one putting on his armor should not boast", "When the king of Aram boasted, Ahab answered with a proverb: the one putting on his armor should not boast like the one taking it off."],
      ["20:28", "The LORD is a god of the hills and not of the valleys", "The Arameans think God's power has limits; God proves them wrong."],
      ["20:42", "Your life will be exchanged for his life", "Ahab let Ben-hadad go after God had given him into his hand. A prophet tells Ahab his life will be taken in place of the man he spared."],
    ],
    bg: [
      ["Do not boast too early", "When Ben-hadad of Aram boasted, Ahab answered with a proverb: \"The one putting on his armor should not boast like one taking it off\" (20:11). Victory is announced after the battle, not before.", "good", ["house", "wiseman"]],
      ["Gods of the hills", "Aram's advisers said that Israel's God was a god of the hills and would lose on the plains (20:23). Most people believed then that each god had its own area. The kingdom of Aram, with its capital at Damascus, was Israel's closest and strongest rival for about a hundred years.", "strong", ["cam_1ki_20"]],
    ],
    refs: [["PRO.27", "Proverbs 27:1", "Do not boast about tomorrow"]],
  },
  21: {
    intro: "Naboth refuses to sell his family vineyard to King Ahab. Ahab sulks, and Jezebel arranges false witnesses to accuse Naboth of cursing God and the king. Naboth is stoned, and Ahab takes the vineyard. Elijah meets him there with God's judgment. Ahab humbles himself, and God delays the disaster.",
    v: [
      ["21:3", "The inheritance of my fathers", "Family land was a trust from God (Leviticus 25:23)."],
      ["21:20", "You have found me out, my enemy", "\"I have found you out because you have sold yourself to do evil.\""],
      ["21:29", "Because he has humbled himself", "After Elijah's warning, Ahab tore his clothes and fasted. God tells Elijah: because he has humbled himself, I will not bring the disaster in his days. God responds even to Ahab's repentance."],
    ],
    bg: [
      ["Naboth's vineyard", "Naboth refused to sell his vineyard: \"The LORD forbid that I should give you the inheritance of my fathers\" (21:3). Family land was a gift from God not to be sold away (Leviticus 25:23). Jezebel wrote letters in Ahab's name, sealed with his seal, to have Naboth falsely accused and killed.", "good", ["house", "provan"]],
      ["A palace in Jezreel", "Ahab had a second palace at Jezreel, on the edge of a wide, fertile valley. Letters were sealed with a ring or stamp pressed into clay, so Jezebel could give orders in the king's name. The law asked for two witnesses, and she hired two to lie (21:10). It all looked legal from the outside.", "strong", ["cam_1ki_21"]],
    ],
    refs: [["LEV.25", "Leviticus 25:23", "The land belongs to God"], ["2KI.9", "2 Kings 9:25-26, 36-37", "The judgment fulfilled"]],
  },
  22: {
    intro: "Ahab and Jehoshaphat of Judah plan to fight for Ramoth-gilead. Ahab's 400 prophets promise victory; Jehoshaphat asks for a prophet of the LORD. Micaiah, whom Ahab hates, foresees Israel scattered like sheep. Ahab disguises himself, but a random arrow strikes him between his armor, and he dies. Dogs lick his blood, as Elijah said.",
    v: [
      ["22:8", "I hate him", "Ahab hates the prophet who tells the truth."],
      ["22:14", "I will speak whatever the LORD tells me", "Urged to agree with the four hundred prophets, Micaiah answers: as the LORD lives, whatever the LORD tells me, that is what I will speak."],
      ["22:34", "A certain man drew his bow", "Ahab disguised himself for battle, but someone drew a bow without aiming and hit him between pieces of his armor. Nothing is random to God."],
      ["22:38", "The dogs licked up Ahab's blood", "Ahab's chariot was washed at the pool of Samaria and dogs licked up his blood, as the LORD's word through Elijah said (21:19)."],
    ],
    bg: [
      ["Ahab in Assyrian records", "An Assyrian stone, the Kurkh Monolith, records that in 853 BC \"Ahab the Israelite\" brought 2,000 chariots and 10,000 soldiers to fight Shalmaneser III at Qarqar. Ahab was a powerful king, yet the Bible judges him by his faithfulness to God. He died at Ramoth-gilead, as Micaiah said (22:28, 37).", "strong", ["kitchen", "anet"]],
      ["A palace of ivory", "This chapter mentions Ahab's ivory house (22:39). Digging in the ruins of Samaria has turned up hundreds of pieces of carved ivory that once decorated furniture and walls. The prophet Amos later spoke against the rich who lay on \"beds inlaid with ivory\" while others went without (Amos 6:4).", "strong", ["web_ivories", "cam_1ki_22"]],
    ],
    refs: [["2CH.18", "2 Chronicles 18", "The same account"], ["2TI.4", "2 Timothy 4:3", "Teachers in accordance with their own desires"]],
  },
});

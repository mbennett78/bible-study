// 2 Kings chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_waterworks: { text: "Royal Waterworks (2026), City of David", url: "https://cityofdavid.org.il/en/royal-waterworks/" },
  web_beams: { text: "Burnt Wooden Beams from the Destruction of Jerusalem (2026), Friends of the Israel Antiquities Authority", url: "https://www.friendsofiaa.org/news-in-antiquities/2026/7/27/burnt-wooden-beams-from-the-destruction-of-jerusalem-during-the-first-temple-period-discovered-in-the-city-of-david" },
  web_met_senn: { text: "Sennacherib and Jerusalem, Metropolitan Museum of Art", url: "https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/sennacherib-and-jerusalem" },
  house: "Paul R. House, 1, 2 Kings, New American Commentary 8 (Broadman & Holman, 1995).",
  provan: "Iain W. Provan, 1 and 2 Kings, New International Biblical Commentary (Hendrickson, 1995).",
  wiseman: "Donald J. Wiseman, 1 and 2 Kings, Tyndale Old Testament Commentaries (InterVarsity Press, 1993).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  anet: "James B. Pritchard, ed., Ancient Near Eastern Texts Relating to the Old Testament, 3rd ed. (Princeton University Press, 1969).",
  cam_2ki_1: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/1.htm" },
  cam_2ki_2: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/2.htm" },
  cam_2ki_3: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/3.htm" },
  cam_2ki_4: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/4.htm" },
  cam_2ki_5: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/5.htm" },
  pul_2ki_5: { text: "Pulpit Commentary on 2 Kings 5, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/2_kings/5.htm" },
  cam_2ki_6: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/6.htm" },
  cam_2ki_7: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/7.htm" },
  cam_2ki_8: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/8.htm" },
  cam_2ki_9: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 9, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/9.htm" },
  ell_2ki_11: { text: "Ellicott's Commentary on 2 Kings 11, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/2_kings/11.htm" },
  cam_2ki_11: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 11, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/11.htm" },
  cam_2ki_12: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 12, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/12.htm" },
  cam_2ki_13: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 13, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/13.htm" },
  bar_2ki_13: { text: "Barnes' Notes on 2 Kings 13, Bible Hub", url: "https://biblehub.com/commentaries/barnes/2_kings/13.htm" },
  cam_2ki_14: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 14, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/14.htm" },
  ell_2ki_14: { text: "Ellicott's Commentary on 2 Kings 14, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/2_kings/14.htm" },
  cam_2ki_15: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 15, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/15.htm" },
  cam_2ki_16: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 16, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/16.htm" },
  cam_2ki_17: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 17, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/17.htm" },
  cam_2ki_18: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 18, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/18.htm" },
  cam_2ki_19: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 19, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/19.htm" },
  web_sennacherib: { text: "Sennacherib, Wikipedia", url: "https://en.wikipedia.org/wiki/Sennacherib" },
  bar_2ki_18: { text: "Barnes' Notes on 2 Kings 18, Bible Hub", url: "https://biblehub.com/commentaries/barnes/2_kings/18.htm" },
  cam_2ki_20: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 20, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/20.htm" },
  cam_2ki_21: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 21, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/21.htm" },
  cam_2ch_32: { text: "Cambridge Bible for Schools and Colleges on 2 Chronicles 32, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_chronicles/32.htm" },
  cam_2ki_22: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 22, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/22.htm" },
  cam_2ki_23: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 23, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/23.htm" },
  cam_2ki_24: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 24, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/24.htm" },
  cam_2ki_25: { text: "Cambridge Bible for Schools and Colleges on 2 Kings 25, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/2_kings/25.htm" },
  ell_2ki_25: { text: "Ellicott's Commentary on 2 Kings 25, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/2_kings/25.htm" },
  web_siloamdam: { text: "Weizmann Institute of Science, on the dam at Jerusalem's Pool of Siloam (2025)", url: "https://wis-wander.weizmann.ac.il/node/12286" },
  web_hezseal: { text: "Hebrew University of Jerusalem, on King Hezekiah's seal impression, ScienceDaily (2015)", url: "https://www.sciencedaily.com/releases/2015/12/151202132519.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["house", "provan"] }, {
  1: {
    intro: "King Ahaziah of Israel falls through a lattice and sends to ask Baal-zebub, god of Ekron, whether he will recover. Elijah meets the messengers: \"Is it because there is no God in Israel?\" Fire falls on two companies of soldiers sent to seize Elijah; the third captain begs for mercy. Ahaziah dies as Elijah said.",
    v: [
      ["1:3", "Is it because there is no God in Israel?", "The king seeks a foreign god instead of the LORD."],
      ["1:8", "He was a hairy man... with a leather belt around his waist", "John the Baptist dressed like Elijah (Mark 1:6)."],
      ["1:13", "May my life... be precious in your sight", "After fire fell on two captains and their men, a third captain knelt before Elijah and begged: let my life be precious in your sight. His humility received mercy."],
    ],
    bg: [
      ["He was a hairy man... with a leather belt around his waist", "King Ahaziah sent to ask Baal-zebub, god of Ekron, if he would recover. Elijah met the messengers. They described him as \"a hairy man... with a leather belt around his waist\" (1:8). John the Baptist dressed the same way (Mark 1:6), and Jesus said John was the Elijah who was to come (Matthew 11:14).", "good", ["house", "provan"]],
      ["Baal-zebub of Ekron", "Ekron was one of the five Philistine cities. Baal-zebub means \"lord of the flies,\" and it may be a mocking twist on the god's real name. By the time of Jesus the name had become a word for the prince of demons (Matthew 12:24). Asking that god for help meant treating Israel's God as absent.", "good", ["cam_2ki_1"]],
    ],
    refs: [["LUK.9", "Luke 9:54-56", "Shall we command fire to come down?"], ["MRK.1", "Mark 1:6", "John wore a leather belt"]],
  },
  2: {
    intro: "Elijah and Elisha walk from Gilgal to Bethel to Jericho to the Jordan. Elijah strikes the river with his cloak and they cross on dry ground. Elisha asks for a double portion of Elijah's spirit. A chariot of fire appears, and Elijah goes up by a whirlwind into heaven. Elisha takes up the cloak, parts the Jordan, heals Jericho's water, and is mocked by youths at Bethel.",
    v: [
      ["2:2", "I will not leave you", "Three times Elijah told Elisha to stay behind, and three times Elisha answered: as the LORD lives, I will not leave you."],
      ["2:9", "A double portion of your spirit", "The firstborn's share: Elisha asks to be Elijah's true heir."],
      ["2:11", "Elijah went up into heaven in a whirlwind", "Like Enoch, he did not die. He appears with Jesus at the transfiguration (Matthew 17:3)."],
      ["2:14", "Where now is the LORD, the God of Elijah?", "Elisha struck the Jordan with Elijah's cloak and asked: where is the LORD, the God of Elijah? The water parted. The power was God's, not the cloak's."],
    ],
    bg: [
      ["A double portion", "Elisha asked for \"a double portion of your spirit\" (2:9). The firstborn son received a double share of the inheritance (Deuteronomy 21:17), so Elisha was asking to be Elijah's true heir. When Elijah was taken up, Elisha picked up his cloak and struck the Jordan (2:13-14).", "strong", ["house", "wiseman"]],
      ["Fixing the water at Jericho", "Jericho sits in the hot Jordan Valley, far below sea level, and depends on its spring. A large spring there is still called Elisha's Spring. Groups called \"the sons of the prophets\" lived in several of these towns. They were communities of students who learned and worshiped together.", "strong", ["cam_2ki_2"]],
    ],
    refs: [["MAT.17", "Matthew 17:1-3", "Moses and Elijah"], ["MAL.4", "Malachi 4:5", "I am going to send you Elijah"], ["LUK.1", "Luke 1:17", "In the spirit and power of Elijah"]],
  },
  3: {
    intro: "Israel, Judah and Edom march against Moab, which had rebelled. In the desert they run out of water. Elisha, for Jehoshaphat's sake, tells them to dig ditches, and God fills them with water without wind or rain. The Moabites see the water red in the morning sun, think it blood, and attack in confusion.",
    v: [
      ["3:14", "Were it not for my regard for the presence of Jehoshaphat king of Judah", "Elisha tells King Joram of Israel he would not even look at him, if it were not for his respect for Jehoshaphat, Judah's faithful king."],
      ["3:17", "You will not see wind or rain", "God promised water in the dry valley without wind or rain. The next morning the land was filled with water (3:20)."],
      ["3:27", "He took his firstborn son", "In desperation, the king of Moab sacrificed his oldest son on the city wall. Israel withdrew in horror."],
    ],
    bg: [
      ["The Moabite Stone", "King Mesha of Moab set up a stone inscription (about 840 BC) boasting of his revolt against Israel, naming Omri and the LORD (YHWH). It is one of the most important finds for the Bible's history.", "strong", ["kitchen", "anet"]],
      ["A king who raised sheep", "Moab's high grasslands are good for sheep, and the country had to send Israel a huge amount of wool every year (3:4). When Ahab died, its king stopped paying. The army that went to force him took the long way around the south end of the Dead Sea, through dry land, and ran out of water.", "strong", ["cam_2ki_3"]],
    ],
    refs: [["2KI.1", "2 Kings 1:1", "Moab rebelled"]],
  },
  4: {
    intro: "Elisha's miracles of compassion: a prophet's widow fills borrowed jars with oil to pay her debts; a wealthy Shunammite woman builds Elisha a room, receives a son, and when the boy dies, Elisha raises him; poisonous stew is made safe; and twenty loaves feed a hundred men with some left over.",
    v: [
      ["4:6", "The oil stopped", "A poor widow poured her small jar of oil into every jar she could borrow. The oil stopped only when there were no empty jars left."],
      ["4:10", "A table, a chair", "A woman of Shunem asked her husband to build a small upstairs room for Elisha with a bed, table, chair and lamp. Simple hospitality to God's servant."],
      ["4:26", "Everything is all right", "Her son had just died, yet when asked if all was well, the Shunammite answered: it is well. She went straight to the man of God."],
      ["4:42-44", "They ate and had some left over", "Elisha fed a hundred men with twenty barley loaves, and there was some left over, as the LORD said. Jesus did far greater when He fed the crowds (John 6:9-13)."],
    ],
    bg: [
      ["A room on the roof", "A wealthy woman of Shunem and her husband built a small room on their roof for Elisha, with a bed, a table, a chair and a lamp (4:10). Their simple kindness was later answered with the gift of a son, and then his life restored.", "good", ["house", "provan"]],
      ["A mother in debt", "If a man died owing money, the lender could take his children to work off the debt (4:1). Oil was used for food, lamps, medicine and skin, so a houseful of it was worth a lot. Later in the chapter, twenty small barley loaves feed a hundred men, a story that sounds much like one about Jesus (John 6:9-13).", "strong", ["cam_2ki_4"]],
    ],
    refs: [["LUK.7", "Luke 7:11-16", "Jesus raises a widow's son"], ["JHN.6", "John 6:9-13", "Five barley loaves"], ["HEB.11", "Hebrews 11:35", "Women received back their dead"]],
  },
  5: {
    intro: "Naaman, commander of Aram's army, has leprosy. A captive Israelite girl tells of the prophet in Samaria. Elisha sends word to wash seven times in the Jordan. Naaman is angry, but his servants persuade him, and his flesh becomes like a child's. He confesses there is no God but Israel's. Elisha's servant Gehazi greedily takes gifts and is struck with leprosy.",
    v: [
      ["5:3", "If only my master would go to the prophet", "A young Israelite girl, taken captive and serving Naaman's wife, said: if only my master would see the prophet in Samaria. Her kindness and faith started it all."],
      ["5:11", "He would surely come out", "Naaman was angry. He expected Elisha to come out, call on God and wave his hand. Pride almost kept him from being healed."],
      ["5:14", "Like that of a little child", "Naaman dipped seven times in the Jordan, and his skin became like a young boy's. Jesus mentioned Naaman in Luke 4:27."],
      ["5:15", "No God in all the earth except in Israel", "Naaman came back and confessed: now I know there is no God in all the earth except in Israel."],
    ],
    bg: [
      ["Two loads of earth", "After he was healed, Naaman asked for two mule loads of Israel's soil to take home to Aram (5:17), so he could worship the LORD on it. People then often thought a god belonged to his own land. Jesus mentioned Naaman as a foreigner who received God's mercy (Luke 4:27).", "good", ["house", "wiseman"]],
      ["Rivers of Damascus", "The rivers of Damascus are clear and cold, fed by mountain snow, and they turn the desert edge into gardens. The Jordan is often brown with mud. No wonder a proud general was insulted (5:12). It was an enslaved Israelite girl, taken in a raid, who first told his family where help could be found.", "strong", ["cam_2ki_5", "pul_2ki_5"]],
    ],
    refs: [["LUK.4", "Luke 4:27", "None was cleansed but Naaman the Syrian"], ["LUK.17", "Luke 17:15-18", "The foreigner who returned to give thanks"]],
  },
  6: {
    intro: "An axe head floats. Elisha warns Israel's king of every Aramean ambush, so Aram sends an army to capture him. Elisha's servant panics, and Elisha prays, \"Open his eyes that he may see\": the hills are full of horses and chariots of fire. The Arameans are struck blind, led to Samaria, fed and sent home. Later, Samaria endures a terrible siege and famine.",
    v: [
      ["6:16", "Those who are with us are more", "Surrounded by Aramean troops, Elisha told his frightened servant: do not be afraid, those with us are more than those with them."],
      ["6:17", "Chariots of fire", "Elisha prayed, and God opened the servant's eyes. The hills were full of horses and chariots of fire around Elisha."],
      ["6:22", "Set food and water before them", "Instead of killing the captured soldiers, Elisha told the king to give them bread and water and send them home. The raids stopped (6:23). Compare Romans 12:20."],
    ],
    bg: [
      ["A borrowed axe head", "Iron tools were costly, so losing a borrowed axe head in the river meant a debt the young prophet could not pay (6:5). Elisha made the iron float. God cares about small, practical troubles too.", "good", ["house", "provan"]],
      ["A town under siege", "In a siege an army surrounded a walled city and waited for the food to run out. Prices rose until people were eating what they never would have touched before. This is one of the hardest stories in Kings, and it shows what war does to families. The king wore sackcloth under his robes, where few could see (6:30).", "strong", ["cam_2ki_6"]],
    ],
    refs: [["PSA.34", "Psalm 34:7", "The angel of the LORD encamps around those who fear Him"], ["ROM.12", "Romans 12:20", "If your enemy is hungry, feed him"], ["2CO.4", "2 Corinthians 4:18", "The things which are not seen"]],
  },
  7: {
    intro: "Elisha promises food will be cheap in Samaria the next day. An officer scoffs. Four lepers at the gate decide to surrender to Aram and find the camp empty: God had made the Arameans hear the sound of a great army and flee. The lepers say, \"Today is a day of good news,\" and tell the city. The scoffing officer is trampled at the gate.",
    v: [
      ["7:2", "Even if the LORD were to make windows in heaven", "Elisha promised food would be cheap by the next day in starving Samaria. The king's officer scoffed: even if God opened windows in heaven, could this happen?"],
      ["7:6", "The Lord had caused the Arameans to hear the sound of chariots", "The Lord made the Aramean army hear the sound of chariots, horses and a great army. They fled, leaving everything behind. God won without a battle."],
      ["7:9", "We are not doing what is right", "\"Today is a day of good news.\" Good news must be shared."],
    ],
    bg: [
      ["Famine prices in Samaria", "During Aram's siege, a donkey's head sold for eighty shekels of silver (6:25). Elisha promised that by the next day fine flour would sell for a shekel at the gate (7:1). Four lepers found the enemy camp empty and said, \"Today is a day of good news\" (7:9).", "good", ["house", "wiseman"]],
      ["The Hittites and Egypt", "Aram's soldiers thought they heard the kings of the Hittites and of Egypt coming (7:6). For a long time the Hittites were almost unknown outside the Bible. Then Egyptian and Assyrian records, and later their own capital in Turkey, showed that they had been one of the great powers of the ancient world.", "strong", ["cam_2ki_7"]],
    ],
    refs: [["ROM.10", "Romans 10:15", "How beautiful are the feet of those who bring good news"]],
  },
  8: {
    intro: "The Shunammite woman returns after a famine, and the king restores her land as Gehazi is telling him her story. Elisha weeps as he foresees that Hazael will become king of Aram and harm Israel; Hazael murders Ben-hadad. In Judah, Jehoram and Ahaziah follow the ways of Ahab's house.",
    v: [
      ["8:5", "Gehazi was telling the king", "Just as Gehazi was telling the king how Elisha raised the Shunammite's son, she walked in to ask for her land back. God's timing was perfect."],
      ["8:11-12", "The man of God began to weep", "Elisha stared at Hazael until he was ashamed, then wept, knowing the terrible harm Hazael would do to Israel as king of Aram."],
      ["8:19", "A lamp for David and his descendants forever", "God keeps David's line for His promise's sake."],
    ],
    bg: [
      ["Hazael of Damascus", "Elisha wept as he told Hazael he would become king of Aram and do great harm to Israel (8:12-13). Hazael is known from Assyrian records, which call him \"son of a nobody,\" meaning he was not born to the throne. The Tel Dan inscription was probably set up by him.", "strong", ["kitchen", "house"]],
      ["Keeping the family land", "The woman of Shunem left for seven years because of famine, and other people took over her land. The king himself could hear a case like hers, and he ordered it all returned, with the income it had earned (8:6). Land was a family's food, savings and future, all in one.", "strong", ["cam_2ki_8"]],
    ],
    refs: [["2SA.7", "2 Samuel 7:12-16", "The promise to David"]],
  },
  9: {
    intro: "Elisha sends a young prophet to anoint Jehu king of Israel with orders to destroy Ahab's house. Jehu, who drives \"like a madman,\" kills King Joram of Israel and King Ahaziah of Judah, and has Jezebel thrown from a window. Dogs eat her body, as Elijah said.",
    v: [
      ["9:20", "He is driving like a madman!", "The watchman on Jezreel's tower recognized Jehu from far away: he drives like a madman. Jehu's driving was famous."],
      ["9:26", "Will I repay you on this plot of ground", "Joram's body is thrown on Naboth's field."],
      ["9:36", "This is the word of the LORD", "Elijah's prophecy (1 Kings 21:23) comes true."],
    ],
    bg: [
      ["Jehu on the Black Obelisk", "Assyria's Black Obelisk of Shalmaneser III (about 841 BC), now in the British Museum, shows \"Jehu son of Omri\" bowing and paying tribute. It may be the only surviving picture of an Israelite king.", "strong", ["kitchen", "anet"]],
      ["Painted eyes at the window", "Jezebel put paint around her eyes and fixed her hair before facing Jehu (9:30). Eye paint made from a dark mineral was common in Egypt and the East. She meant to meet her death as a queen. Jehu's fast driving was so well known that a watchman spotted him by it (9:20).", "strong", ["cam_2ki_9"]],
    ],
    refs: [["1KI.21", "1 Kings 21:21-24", "Elijah's word against Ahab's house"], ["HOS.1", "Hosea 1:4", "The bloodshed of Jezreel"]],
  },
  10: {
    intro: "Jehu has Ahab's seventy sons killed, then tricks the worshipers of Baal into gathering in their temple and destroys them all, tearing down the temple. Yet Jehu keeps Jeroboam's golden calves and \"yet Jehu was not careful to follow the instruction of the LORD, the God of Israel, with all his heart.\"",
    v: [
      ["10:16", "Come with me and see my zeal for the LORD", "Jehu invited Jehonadab: come with me and see my zeal for the LORD. His zeal was real, but mixed with ambition and violence."],
      ["10:28", "Thus Jehu eradicated Baal from Israel", "Jehu wiped out Baal worship from Israel, a real reform."],
      ["10:31", "With all his heart", "Yet Jehu was not careful to follow the LORD's law with all his heart. He kept Jeroboam's golden calves. His obedience was only partial."],
    ],
    bg: [["Jehu on the Black Obelisk", "The Black Obelisk of the Assyrian king Shalmaneser III, now in the British Museum, shows \"Jehu son of Omri\" bowing to the ground and bringing tribute in 841 BC. It is the only known picture of a king of Israel or Judah.", "strong", ["kitchen", "anet"]]],
    refs: [["HOS.1", "Hosea 1:4", "God judges the bloodshed of Jezreel"]],
  },
  11: {
    intro: "When her son Ahaziah dies, Athaliah, Ahab's daughter, seizes Judah's throne and kills the royal family. But baby Joash is hidden in the temple for six years by his aunt Jehosheba. Then the priest Jehoiada crowns Joash king, and Athaliah is executed. A covenant is made, and the temple of Baal is torn down.",
    v: [
      ["11:2", "But Jehosheba", "One brave woman saves David's line, and the line of the Messiah."],
      ["11:12", "Long live the king!", "Seven-year-old Joash is crowned with the testimony (the law)."],
      ["11:17", "A covenant between the LORD and the king and the people", "After the wicked queen Athaliah was removed, the priest Jehoiada made a covenant between the LORD, the young king and the people that they would be the LORD's people."],
    ],
    bg: [
      ["The hidden prince", "When Athaliah killed the royal family to seize the throne, Jehosheba hid her baby nephew Joash in the temple for six years (11:2-3). Then Jehoiada the priest crowned him. God kept His promise to David through one small child.", "good", ["house", "provan"]],
      ["The only queen who ruled Judah", "Athaliah was from the family of Ahab, who ruled the north, and had married into David's line. She held the throne for six years, the one break in David's family line in Jerusalem. The priest planned the crowning for a Sabbath, when guards were changing shifts and twice as many would be there (11:5-9).", "strong", ["ell_2ki_11", "cam_2ki_11"]],
    ],
    refs: [["2CH.22", "2 Chronicles 22:10-12", "Joash hidden"], ["2SA.7", "2 Samuel 7:16", "Your throne will be established forever"]],
  },
  12: {
    intro: "Joash does right as long as Jehoiada the priest instructs him. He repairs the temple using a chest with a hole in the lid for offerings, and the workmen are so honest no accounts are needed. Later he pays Hazael of Aram with the temple treasures, and his servants kill him.",
    v: [
      ["12:2", "Jehoiada the priest", "A good mentor matters. After Jehoiada died, Joash turned away (2 Chronicles 24:17-22)."],
      ["12:9", "A chest", "To repair the temple, the priest Jehoiada bored a hole in the lid of a chest and set it by the altar. A simple system for giving."],
      ["12:15", "They acted with integrity", "No one asked for an accounting from the men who paid the workers, because they dealt honestly."],
    ],
    bg: [
      ["A chest with a hole in the lid", "Money for temple repairs kept disappearing, so Jehoiada bored a hole in the lid of a chest and set it beside the altar (12:9). The money was counted openly and paid to the workmen, \"because they acted with integrity\" (12:15).", "good", ["house", "wiseman"]],
      ["Paying to save the city", "Joash gave the temple's treasures to Hazael of Aram so that he would leave Jerusalem alone (12:17-18). Several kings of Judah did the same. A small country had few choices when a big army came: fight, pay, or find a stronger friend. Each choice had a price.", "good", ["cam_2ki_12"]],
      ["A recent find: a great dam", "In 2025 scientists reported dating a huge stone dam beside Jerusalem's Pool of Siloam. Bits of straw and twig in its mortar point to about 805 to 795 BC, the time of King Joash or his son Amaziah. It held water for the city through dry years. This is the same pool named in John 9, some 800 years later.", "strong", ["web_siloamdam"]],
    ],
    refs: [["2CH.24", "2 Chronicles 24", "Joash's reign and fall"], ["2CO.8", "2 Corinthians 8:20-21", "Honest handling of gifts"]],
  },
  13: {
    intro: "Jehoahaz and Jehoash reign in Israel. Elisha, dying, tells King Jehoash to strike the ground with arrows; he strikes only three times, so he will defeat Aram only three times. After Elisha's death, a dead man thrown into his grave touches his bones and comes back to life.",
    v: [
      ["13:14", "The chariots and horsemen of Israel!", "The king honors Elisha with the words Elisha spoke of Elijah."],
      ["13:19", "You should have struck the ground five or six times", "Half-hearted faith gets limited results."],
      ["13:21", "The man was revived and stood up on his feet", "God's power continues after the prophet's death."],
      ["13:23", "The LORD was gracious to Israel and had compassion on them", "Because of His covenant with Abraham, Isaac and Jacob."],
    ],
    bg: [
      ["Elisha's bones", "Even after Elisha died, when a dead man was thrown into his grave and touched his bones, the man came back to life (13:21). The power was God's, still at work through His prophet's memory.", "good", ["house", "provan"]],
      ["Arrows through a window", "Aram held land to the east, across the Jordan, so the king shot from the east window (13:17). Elisha put his own hands on the king's hands. It was a picture of God helping him in the war to come. In these same years Assyria was attacking Aram from the other side, which gave Israel room to recover.", "good", ["cam_2ki_13", "bar_2ki_13"]],
    ],
    refs: [["2KI.2", "2 Kings 2:12", "My father, the chariots and horsemen of Israel!"]],
  },
  14: {
    intro: "Amaziah of Judah defeats Edom, then proudly challenges Israel's King Jehoash, who answers with a fable of a thistle and a cedar. Israel wins, breaks Jerusalem's wall and takes the temple treasures. Jeroboam II of Israel restores its borders, as the prophet Jonah had foretold.",
    v: [
      ["14:6", "Each is to die for his own sin", "King Amaziah executed his father's murderers but not their children, following the law of Moses: each person dies for their own sin (Deuteronomy 24:16)."],
      ["14:10", "Your heart has become proud", "After defeating Edom, Amaziah challenged Israel. King Jehoash warned: your heart has become proud; stay home. Amaziah would not listen and was defeated."],
      ["14:25", "Jonah son of Amittai", "The same Jonah who later went to Nineveh."],
    ],
    bg: [
      ["Jonah son of Amittai", "Jeroboam II restored Israel's borders \"according to the word that the LORD, the God of Israel, had spoken through His servant Jonah son of Amittai, the prophet from Gath-hepher\" (14:25). This is the same Jonah sent to Nineveh. He was a real prophet of Israel's history.", "strong", ["house", "wiseman"]],
      ["Good times for some", "Under Jeroboam II, Israel was larger and richer than it had been since Solomon. Aram was weak, and Assyria was busy elsewhere. But the prophets Amos and Hosea, who lived then, saw the poor being cheated and worship that was only for show. Within about thirty years of his death, the kingdom was gone.", "strong", ["cam_2ki_14", "ell_2ki_14"]],
      ["A recent find: a royal water channel", "In December 2026 archaeologists described a stone channel that carried rainwater from the streets and roofs of Jerusalem to a pool behind a dam. It was built by the early 700s BC, and possibly around the time of Joash or his son Amaziah, the king in this chapter. An explorer crawled through it in 1867 without knowing how old it was.", "good", ["web_waterworks"]],
    ],
    refs: [["JON.1", "Jonah 1:1", "Jonah son of Amittai"], ["DEU.24", "Deuteronomy 24:16", "Each for his own sin"]],
  },
  15: {
    intro: "Azariah (Uzziah) reigns fifty-two years in Judah but is struck with leprosy. In Israel, a quick series of kings are murdered: Zechariah, Shallum, Menahem, Pekahiah, Pekah. Assyria's Tiglath-pileser (called Pul) invades and takes captives.",
    v: [
      ["15:5", "The LORD afflicted the king", "2 Chronicles 26:16-21 explains: Uzziah proudly burned incense in the temple."],
      ["15:19", "Pul, king of Assyria", "Pul is another name for Tiglath-pileser III of Assyria, who ruled 745-727 BC. His own records mention receiving tribute from Menahem of Israel."],
      ["15:29", "He took the people as captives to Assyria", "Tiglath-pileser captured northern Israel's towns and Galilee and carried the people to Assyria. These were the first deportations from the north."],
    ],
    bg: [
      ["Tiglath-pileser arrives", "Pul, also called Tiglath-pileser III, king of Assyria, came against Israel, and Menahem paid him a thousand talents of silver (15:19-20). Tiglath-pileser's own records list Menahem of Samaria among those who paid. In 732 BC he took Galilee and carried people captive to Assyria (15:29).", "strong", ["kitchen", "anet"]],
      ["A kingdom falling apart", "After Jeroboam II, the north had six more kings, and four of them were murdered. Assyria, based in what is now northern Iraq, was building the largest empire the world had yet seen. It moved whole populations away from their homes, so that they would be less likely to rebel.", "strong", ["cam_2ki_15"]],
    ],
    refs: [["ISA.6", "Isaiah 6:1", "In the year that King Uzziah died"], ["2CH.26", "2 Chronicles 26", "Uzziah's pride"]],
  },
  16: {
    intro: "Ahaz of Judah does evil, even making his son pass through the fire. When Aram and Israel attack, he sends temple silver and gold to the king of Assyria for help. In Damascus he sees a pagan altar, has a copy built for the temple, and moves the LORD's bronze altar aside.",
    v: [
      ["16:3", "His son in the fire", "Child sacrifice, the worst practice of Canaan."],
      ["16:7", "I am your servant and your son", "Ahaz trusts Assyria rather than God (Isaiah 7)."],
      ["16:10-11", "On seeing the altar in Damascus", "King Ahaz saw an altar in Damascus and had a copy built for God's temple. He copied the worship of the nations instead of following God's pattern."],
    ],
    bg: [
      ["Ahaz copies an altar", "Ahaz paid Tiglath-pileser to rescue him from Aram and Israel (16:7-8). An Assyrian list of kings who paid tribute names \"Jehoahaz of Judah,\" Ahaz's full name. In Damascus Ahaz saw an altar he liked and had a copy built for the temple in Jerusalem (16:10-11).", "strong", ["kitchen", "house"]],
      ["Calling on the wolf for help", "Aram and Israel attacked Judah to force it to join them against Assyria. Ahaz asked Assyria for help instead, against Isaiah's advice (Isaiah 7). It worked for a short time. Damascus fell in 732 BC. But Judah was now under Assyria's thumb and had to pay every year.", "strong", ["cam_2ki_16"]],
    ],
    refs: [["ISA.7", "Isaiah 7", "Isaiah's word to Ahaz"], ["2CH.28", "2 Chronicles 28", "Ahaz's reign"]],
  },
  17: {
    intro: "In 722 BC, after a three-year siege, Assyria captures Samaria and deports Israel. The writer explains why: they feared other gods, rejected God's statutes and prophets, and \"pursued worthless idols and became worthless themselves.\" Assyria resettles foreigners in Samaria, who mix worship of the LORD with their own gods.",
    v: [
      ["17:6", "In the ninth year of Hoshea", "In Hoshea's ninth year, 722 BC, Assyria captured Samaria and carried Israel into exile. The northern kingdom came to an end."],
      ["17:13", "The LORD warned Israel and Judah", "The LORD warned Israel and Judah again and again through every prophet and seer: turn from your evil ways. They would not listen (17:14)."],
      ["17:15", "They pursued worthless idols and became worthless themselves", "We become like what we worship (Psalm 115:8)."],
      ["17:33", "They worshiped the LORD, but they also served their own gods", "The roots of the Samaritans of Jesus' day."],
    ],
    bg: [
      ["Sargon's records", "Sargon II of Assyria boasted that he captured Samaria and carried off 27,290 people. Assyrian deportation was a deliberate policy to break up rebel nations.", "strong", ["anet", "kitchen"]],
      ["Where the Samaritans began", "Assyria brought people from other conquered lands to live in Samaria (17:24). They worshiped the LORD along with their old gods. In later centuries Jews told this story about the Samaritans of their own day, who told their history differently. That long hurt is behind Jesus' story of the good Samaritan (Luke 10).", "good", ["cam_2ki_17"]],
    ],
    refs: [["JHN.4", "John 4:9, 20-22", "Jews and Samaritans"], ["HOS.13", "Hosea 13:16", "Samaria will be held guilty"], ["PSA.115", "Psalm 115:4-8", "Those who make them will become like them"]],
  },
  18: {
    intro: "Hezekiah becomes king of Judah. He trusts the LORD like no king before or after, removes the high places, and breaks the bronze serpent Moses made, because people were burning incense to it. Assyria's King Sennacherib invades, and his officer the Rabshakeh stands outside Jerusalem mocking Hezekiah's trust in God.",
    v: [
      ["18:4", "Nehushtan", "Even a good thing from God can become an idol."],
      ["18:5", "Hezekiah trusted in the LORD", "\"No king of Judah was like him, either before him or after him.\""],
      ["18:22", "We trust in the LORD our God", "Assyria's spokesman, the Rabshakeh, mocks Judah's trust in the LORD, saying Hezekiah removed His altars. He misunderstood Hezekiah's reform."],
      ["18:35", "Who among all the gods of these lands", "He puts the LORD with the idols, a fatal mistake."],
    ],
    bg: [
      ["Hezekiah's tunnel and Sennacherib's prism", "Hezekiah's water tunnel under Jerusalem (2 Kings 20:20) can still be walked today, and its ancient inscription was found in 1880. Sennacherib's own record says he shut Hezekiah up in Jerusalem \"like a bird in a cage,\" but does not claim to have captured it.", "strong", ["kitchen", "anet"]],
      ["Talking so everyone could hear", "The Assyrian officer spoke in Hebrew on purpose, so the people on the wall would hear and be afraid (18:26-28). Aramaic was the language that officials used between countries. He used every kind of pressure: threats, mockery, promises, and even the claim that God had sent him.", "strong", ["cam_2ki_18"]],
      ["A recent find: Hezekiah's seal", "In 2015 archaeologists announced a bit of clay, about the size of a fingernail, stamped by King Hezekiah's own seal. It says, \"Belonging to Hezekiah [son of] Ahaz became king of Judah.\" It was found near the Temple Mount in Jerusalem, and the picture on it is a sun with two wings.", "strong", ["web_hezseal"]],
    ],
    refs: [["NUM.21", "Numbers 21:8-9", "The bronze serpent"], ["ISA.36", "Isaiah 36", "The same account"], ["2CH.32", "2 Chronicles 32", "Hezekiah and Sennacherib"]],
  },
  19: {
    intro: "Hezekiah tears his clothes, goes into the temple, and sends to Isaiah. Sennacherib sends a threatening letter; Hezekiah spreads it out before the LORD and prays. Isaiah brings God's answer. That night the angel of the LORD strikes 185,000 in the Assyrian camp, and Sennacherib goes home to Nineveh, where his sons later kill him.",
    v: [
      ["19:14", "Spread it out before the LORD", "A model of bringing our troubles to God."],
      ["19:19", "That all the kingdoms of the earth may know", "Hezekiah spread Sennacherib's letter before the LORD and prayed: save us, so all the kingdoms of the earth may know that You alone are God."],
      ["19:34", "For My own sake and for the sake of My servant David", "Through Isaiah God answered: I will defend this city to save it, for My own sake and for the sake of My servant David."],
      ["19:37", "His sons Adrammelech and Sharezer put him", "Assyrian records confirm Sennacherib was murdered by a son, in 681 BC."],
    ],
    bg: [
      ["The siege of Lachish in pictures", "Sennacherib camped at Lachish, Judah's second city, while threatening Jerusalem (18:14, 17; 19:8). He later decorated his palace in Nineveh with carved wall panels showing the siege of Lachish: battering rams, archers and families led away. They are now in the British Museum.", "strong", ["kitchen", "anet"]],
      ["How it ended for Sennacherib", "Assyria's own records say that Sennacherib took forty-six towns in Judah and shut Hezekiah up in Jerusalem, but never that he took the city. About twenty years later he was murdered by his own sons (19:37), and Esarhaddon became king. Babylonian and Assyrian writings tell of that murder too.", "strong", ["cam_2ki_19", "web_met_senn", "web_sennacherib", "bar_2ki_18"]],
    ],
    refs: [["ISA.37", "Isaiah 37", "The same account"], ["PSA.46", "Psalm 46", "God is our refuge"], ["PHP.4", "Philippians 4:6", "Let your requests be made known to God"]],
  },
  20: {
    intro: "Hezekiah becomes mortally ill. He prays with tears, and God adds fifteen years to his life, confirming it with the shadow going back ten steps. But when envoys come from Babylon, Hezekiah proudly shows them all his treasures. Isaiah foretells that everything will one day be carried to Babylon.",
    v: [
      ["20:3", "O LORD", "Told he would die, Hezekiah turned his face to the wall and prayed: remember, LORD, how I have walked before You faithfully. And he wept bitterly."],
      ["20:5", "I have heard your prayer, I have seen your tears", "Before Isaiah had left the middle courtyard, God sent him back: I have heard your prayer and seen your tears; I will heal you and add fifteen years."],
      ["20:17", "Carried off to Babylon", "Over a hundred years before it happened."],
      ["20:19", "Peace and security in my lifetime?", "Told that his treasures would go to Babylon, Hezekiah thought: at least there will be peace in my lifetime. It was a self-centered response."],
    ],
    bg: [
      ["Envoys from Babylon", "Merodach-baladan, king of Babylon, sent envoys to Hezekiah after his illness (20:12). Babylonian records show Merodach-baladan fought Assyria for years and was looking for allies. Hezekiah showed them all his treasures, and Isaiah warned that Babylon would one day carry them away (20:17).", "strong", ["kitchen", "house"]],
      ["A cake of figs", "Figs were used as medicine in the ancient world, and a paste of them was put on sores (20:7). The steps of Ahaz may have been a kind of sundial, with a shadow that moved down them during the day. Hezekiah's illness came at about the time of the Assyrian attack.", "good", ["cam_2ki_20"]],
    ],
    refs: [["ISA.38", "Isaiah 38", "Hezekiah's prayer and song"], ["ISA.39", "Isaiah 39", "The Babylonian envoys"], ["2CH.32", "2 Chronicles 32:24-31", "Hezekiah's pride"]],
  },
  21: {
    intro: "Manasseh, Hezekiah's son, reigns fifty-five years and undoes his father's reforms. He rebuilds high places, worships the stars, practices sorcery, makes his son pass through fire, puts an idol in the temple, and sheds much innocent blood. God declares He will wipe Jerusalem as one wipes a dish. Amon follows and is assassinated.",
    v: [
      ["21:9", "That they did greater evil than the nations", "Judah becomes worse than the Canaanites."],
      ["21:13", "As one wipes out a bowl", "Because of King Manasseh's evil, God says He will wipe Jerusalem as one wipes a dish, wiping it and turning it upside down."],
      ["21:16", "Much innocent blood", "Jewish tradition says Isaiah was killed under Manasseh."],
    ],
    bg: [
      ["Manasseh in Assyrian records", "Manasseh reigned fifty-five years, longer than any other king of Judah (21:1). The Assyrian kings Esarhaddon and Ashurbanipal both list \"Manasseh king of Judah\" among the vassal kings who sent them materials and tribute.", "strong", ["kitchen", "anet"]],
      ["A long, dark reign", "Assyria was at the peak of its power in Manasseh's day, and even held part of Egypt for a while. Small kings like him had little freedom. He filled Jerusalem with altars to the stars and other gods, and he shed much innocent blood (21:16). A Jewish tradition says that Isaiah was killed in his time.", "good", ["cam_2ki_21", "cam_2ch_32"]],
    ],
    refs: [["2CH.33", "2 Chronicles 33:10-20", "Manasseh repents late in life"], ["JER.15", "Jeremiah 15:4", "Because of Manasseh"]],
  },
  22: {
    intro: "Josiah becomes king at eight and does right, not turning aside to the right or the left. While the temple is being repaired, Hilkiah the high priest finds the book of the law. When it is read to Josiah, he tears his clothes. The prophetess Huldah says judgment will come, but not in Josiah's day, because his heart was tender.",
    v: [
      ["22:2", "He did what was right in the eyes of the LORD", "\"He did not turn aside to the right or to the left.\""],
      ["22:8", "I have found the book of the law", "God's word had been lost in God's own house."],
      ["22:19", "Your heart was tender", "When King Josiah heard the rediscovered book of the law, he tore his clothes and wept. God said: because your heart was tender and you humbled yourself, I have heard you."],
    ],
    bg: [
      ["Shaphan's family in clay", "Shaphan the scribe read the newly found book of the law to King Josiah (22:8-10). Small clay seal impressions found in Jerusalem bear the name \"Ahikam son of Shaphan,\" and Gemariah son of Shaphan appears in Jeremiah 36:10.", "strong", ["kitchen", "house"]],
      ["A lost book", "Scrolls were few and costly, and a king who hated God's law could make it disappear for years. Workmen found this one while they were repairing the temple. Many think it was Deuteronomy, or part of it, because Josiah's changes follow that book so closely. Josiah tore his clothes when he heard it read.", "good", ["cam_2ki_22"]],
    ],
    refs: [["2CH.34", "2 Chronicles 34", "Josiah's reign"], ["DEU.28", "Deuteronomy 28", "The curses read to Josiah"]],
  },
  23: {
    intro: "Josiah reads the book of the covenant to all the people and renews the covenant. He cleans out the temple, destroys the high places, defiles Topheth where children were sacrificed, and tears down Jeroboam's altar at Bethel, fulfilling the prophecy of 1 Kings 13. He keeps a great Passover. Yet God's anger over Manasseh remains. Josiah dies fighting Pharaoh Neco at Megiddo.",
    v: [
      ["23:3", "With all his heart and all his soul", "Josiah stood by the pillar and made a covenant before the LORD to follow Him with all his heart and soul. All the people joined in."],
      ["23:16", "According to the word of the LORD", "Josiah burned bones on Jeroboam's altar at Bethel, fulfilling the word of a man of God about three hundred years earlier, who had even named Josiah (1 Kings 13:2)."],
      ["23:25", "Neither before nor after Josiah was there any king like him", "Who turned to the LORD with all his heart, soul and might."],
      ["23:29", "Pharaoh Neco", "Josiah's death at Megiddo was mourned for generations (2 Chronicles 35:25)."],
    ],
    bg: [
      ["Josiah's reform", "Josiah removed idols, high places and pagan priests across the land, and kept a Passover like none since the judges (23:21-22). \"Neither before nor after Josiah was there any king like him, who turned to the LORD with all his heart\" (23:25). He died in 609 BC at Megiddo facing Pharaoh Neco (23:29).", "good", ["house", "provan"]],
      ["A king caught between empires", "Assyria was falling. Nineveh had been destroyed in 612 BC, and Pharaoh Neco was marching north to help what was left of its army against Babylon. Josiah tried to stop him at Megiddo, the pass every army had to use, and was killed. Judah was never truly free again.", "strong", ["cam_2ki_23"]],
    ],
    refs: [["1KI.13", "1 Kings 13:2", "Josiah named in advance"], ["DEU.6", "Deuteronomy 6:5", "With all your heart, soul and might"]],
  },
  24: {
    intro: "Nebuchadnezzar of Babylon makes Judah a vassal. Jehoiakim rebels and dies. His son Jehoiachin surrenders after three months in 597 BC, and Nebuchadnezzar takes the king, the leaders, the craftsmen and the temple treasures to Babylon, including Ezekiel. Zedekiah is made king and later rebels too.",
    v: [
      ["24:3", "At the LORD's command", "Babylon is God's instrument of judgment."],
      ["24:14", "All Jerusalem", "In 597 BC Nebuchadnezzar carried off Jerusalem's officials, soldiers and craftsmen, 10,000 people, leaving only the poorest. The prophet Ezekiel was among them."],
      ["24:20", "Zedekiah also rebelled", "Against Jeremiah's advice (Jeremiah 27)."],
    ],
    bg: [
      ["The Babylonian Chronicle", "A Babylonian tablet records that Nebuchadnezzar captured \"the city of Judah\" on 2 Adar (March 16) 597 BC and appointed a king of his choice, matching 2 Kings 24.", "strong", ["kitchen", "anet"]],
      ["First the skilled workers", "In 597 BC Babylon took the young king Jehoiachin, the officials, the soldiers and the craftsmen (24:14-16). Taking a country's leaders and skilled workers left it too weak to rebel, and it gave Babylon builders for its own great city. Ezekiel was in this group (Ezekiel 1:2).", "strong", ["cam_2ki_24"]],
    ],
    refs: [["DAN.1", "Daniel 1:1-2", "Daniel taken to Babylon"], ["JER.52", "Jeremiah 52", "The fall of Jerusalem"], ["EZK.1", "Ezekiel 1:1-2", "Ezekiel among the exiles"]],
  },
  25: {
    intro: "In 586 BC Babylon breaks through Jerusalem's wall after a long siege and famine. Zedekiah is captured, his sons are killed before his eyes, and he is blinded. The temple, palace and houses are burned, and the walls torn down. Most of the people are taken into exile. The book ends with a glimmer of hope: in Babylon, King Jehoiachin is released from prison and given a seat at the king's table.",
    v: [
      ["25:9", "He burned down the house of the LORD", "In 586 BC Babylon's commander burned the LORD's house, the king's palace and every great house in Jerusalem. Solomon's temple was destroyed."],
      ["25:21", "So Judah was taken into exile", "So Judah went into exile out of its land, as Moses (Deuteronomy 28:36) and the prophets had warned. The book still ends with a ray of hope (25:27-30)."],
      ["25:27-30", "He spoke kindly", "David's line survives, waiting for God's promised King."],
    ],
    bg: [
      ["Jehoiachin's rations", "Babylonian ration tablets found in Babylon list oil given to \"Yaukin, king of the land of Yahud\" and his sons, confirming he lived at the Babylonian court.", "strong", ["anet", "kitchen"]],
      ["The fall of Jerusalem", "The siege lasted about a year and a half, until the food was gone. The city and temple were burned in 587 or 586 BC. The book ends about 25 years later with a small sign of hope: a king of David's family is let out of prison and given a seat at a table.", "strong", ["cam_2ki_25", "ell_2ki_25"]],
      ["A recent find: burned beams", "In July 2026 archaeologists in Jerusalem showed large burned wooden beams, found beside the City of David. They think the beams held up the roof of a courtyard and fell when Babylon burned the city (25:9). Hot plaster sealed them, so the wood lasted about 2,600 years. Its growth rings may one day help date the building closely.", "good", ["web_beams"]],
    ],
    refs: [["JER.52", "Jeremiah 52", "The same account"], ["LAM.1", "Lamentations 1", "How lonely lies the city"], ["PSA.137", "Psalm 137", "By the rivers of Babylon"], ["MAT.1", "Matthew 1:11-12", "The deportation to Babylon"]],
  },
});

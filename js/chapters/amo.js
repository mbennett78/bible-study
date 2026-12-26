// Amos chapter notes.
import { makeBook } from "./make.js";

const sources = {
  stuartM: "Douglas Stuart, Hosea-Jonah, Word Biblical Commentary 31 (Word, 1987).",
  smithB: "Billy K. Smith and Frank S. Page, Amos, Obadiah, Jonah, New American Commentary 19B (Broadman & Holman, 1995).",
  garrettH: "Duane A. Garrett, Hosea, Joel, New American Commentary 19A (Broadman & Holman, 1997).",
  hubbardD: "David A. Hubbard, Hosea and Joel and Amos, Tyndale Old Testament Commentaries (InterVarsity Press, 1989).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_amo_1: { text: "Cambridge Bible for Schools and Colleges on Amos 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/1.htm" },
  cam_amo_2: { text: "Cambridge Bible for Schools and Colleges on Amos 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/2.htm" },
  cam_amo_3: { text: "Cambridge Bible for Schools and Colleges on Amos 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/3.htm" },
  cam_amo_4: { text: "Cambridge Bible for Schools and Colleges on Amos 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/4.htm" },
  cam_amo_5: { text: "Cambridge Bible for Schools and Colleges on Amos 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/5.htm" },
  cam_amo_7: { text: "Cambridge Bible for Schools and Colleges on Amos 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/7.htm" },
  cam_amo_8: { text: "Cambridge Bible for Schools and Colleges on Amos 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/8.htm" },
  cam_amo_9: { text: "Cambridge Bible for Schools and Colleges on Amos 9, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/amos/9.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["smithB", "hubbardD"] }, {
  1: {
    intro: "Amos, a shepherd and fig farmer from Tekoa in Judah, prophesies to the northern kingdom of Israel two years before an earthquake, about 760 BC. \"The LORD roars from Zion.\" He begins with Israel's neighbors: \"For three transgressions of Damascus and for four I will not revoke its punishment.\" Gaza, Tyre, Edom and Ammon follow, each judged for cruelty.",
    v: [
      ["1:1", "Who was among the sheepherders from Tekoa", "Amos was not a professional prophet but a shepherd from the small town of Tekoa in Judah. God sent him north to Israel."],
      ["1:2", "The LORD roars from Zion", "The LORD roars from Zion like a lion about to spring. The pastures of the shepherds dry up at His voice."],
      ["1:3", "For three transgressions of Damascus and for four", "\"For three sins, even four\" is a Hebrew way of saying sin piled on sin, more than enough. Amos repeats it for eight nations."],
      ["1:13", "They ripped open the pregnant women", "Ammon ripped open pregnant women to grab more land. God judges cruelty in war, even among nations without His written law."],
    ],
    bg: [
      ["The great earthquake", "Excavations at Hazor and other sites show destruction from a major earthquake around 760 BC. It was remembered for centuries (Zechariah 14:5).", "strong", ["kitchen", "smithB"]],
      ["From a sheep town in Judah", "Amos came from Tekoa, a town on the edge of the desert, about twelve miles south of Jerusalem. He raised sheep and tended fig trees. About 760 BC God sent him north to Israel, to a richer country with its own king and its own temple at Bethel. He was an outsider with a hard message and no training as a prophet.", "strong", ["cam_amo_1"]],
    ],
    refs: [["ZEC.14", "Zechariah 14:5", "The earthquake in Uzziah's days"], ["2KI.14", "2 Kings 14:23-27", "Jeroboam II"]],
  },
  2: {
    intro: "Moab and Judah are judged, and then the surprise: Israel. \"They sell the righteous for money and the needy for a pair of sandals.\" They trample the poor, deny justice to the afflicted, and lie down by every altar on garments taken in pledge. God reminds them that He brought them out of Egypt and gave them prophets, but they told the prophets not to prophesy.",
    v: [
      ["2:4", "They rejected the law of the LORD", "After judging the neighbors, Amos turns to Judah: they rejected the LORD's law and followed the lies their ancestors followed."],
      ["2:6", "The needy for a pair of sandals", "Then Israel: they sold innocent people for silver and the needy for a pair of sandals. People were treated as cheap goods."],
      ["2:7", "These who pant after the very dust of the earth on the head of the helpless", "They trample the heads of the poor into the dust and push the afflicted out of the way."],
      ["2:12", "You commanded the prophets saying, You shall not prophesy!", "God raised up prophets, but Israel told them to stop prophesying. They tried to silence God's voice."],
    ],
    bg: [
      ["The circle closes on Israel", "Amos announced judgment on Israel's neighbors one by one, Damascus, Gaza, Tyre, Edom, Ammon, Moab, and his listeners must have agreed. Then he turned on Judah, and finally on Israel itself (2:6). Their sin: selling the righteous for money and the needy for a pair of sandals.", "good", ["stuartM", "smithB"]],
      ["A poor man's coat again", "The law said that a cloak taken as a promise for a loan must be given back by sunset, because it was the owner's blanket (Exodus 22:26). In Amos's day people lay down on those very cloaks beside the altars (2:8). They also sold people into slavery for debts as small as the price of sandals (2:6).", "strong", ["cam_amo_2"]],
    ],
    w: [["פֶּשַׁע", "pesha", "H6588", "transgression, rebellion", "Not just a mistake but rebellion against an authority. \"For three transgressions... and for four\" means sin piled on sin.", ["halot", "garrettH"]]],
    refs: [["EXO.22", "Exodus 22:26-27", "Return the cloak by sunset"], ["JAS.5", "James 5:1-6", "Woe to the rich who oppress"]],
  },
  3: {
    intro: "\"You only have I chosen among all the families of the earth; therefore I will punish you for all your iniquities.\" A series of questions: Do two walk together unless they have agreed? Does a lion roar when it has no prey? \"Surely the Lord GOD does nothing unless He reveals His secret counsel to His servants the prophets.\" \"A lion has roared! Who will not fear?\"",
    v: [
      ["3:2", "You only have I chosen", "Of all the families of the earth, God chose only Israel. That is exactly why He will hold them accountable. Privilege brings responsibility."],
      ["3:3", "Do two men walk together unless they have made an appointment?", "Amos asks a string of questions where one thing causes another. A lion roars because it has prey; a prophet speaks because God has spoken."],
      ["3:7", "He reveals His secret counsel to His servants the prophets", "The Lord does nothing without first revealing His plan to His servants the prophets. He warns before He acts."],
      ["3:8", "The Lord GOD has spoken! Who can but prophesy?", "When a lion roars, who is not afraid? When the Lord GOD speaks, who can keep from prophesying?"],
    ],
    bg: [
      ["Ivory houses", "Excavations at Samaria found over 500 carved ivory pieces from furniture and wall panels from Amos's era, matching his words about \"houses of ivory\" (3:15).", "strong", ["kitchen", "smithB"]],
      ["A lion's roar in the hills", "Shepherds in Judah's desert knew lions well. If a sheep was killed, the shepherd had to bring back a piece of it to show that he hadn't stolen it (3:12; Exodus 22:13). Amos had done this work himself. That's how little, he says, would be left of the rich houses of Samaria.", "strong", ["cam_amo_3"]],
    ],
    refs: [["LUK.12", "Luke 12:48", "To whom much is given"], ["1KI.22", "1 Kings 22:39", "Ahab's ivory house"]],
  },
  4: {
    intro: "\"Hear this word, you cows of Bashan,\" wealthy women who oppress the poor and say to their husbands, \"Bring now, that we may drink!\" God sent famine, drought, blight, locusts, plague and war, \"yet you have not returned to Me.\" Five times this refrain. \"Prepare to meet your God, O Israel.\"",
    v: [
      ["4:1", "You cows of Bashan", "Bashan was rich grazing land known for fat cattle. Amos calls the wealthy women of Samaria cows of Bashan, pampered while they crush the poor."],
      ["4:6", "Yet you have not returned to Me", "God sent hunger, drought, blight, plague and defeat to wake them. Five times the refrain comes: yet you did not return to Me."],
      ["4:12", "Prepare to meet your God", "Because they would not return, Amos warns: prepare to meet your God, O Israel."],
      ["4:13", "He who forms mountains and creates the wind", "The One they will meet forms the mountains, creates the wind and walks on the heights of the earth. The LORD God of hosts is His name."],
    ],
    bg: [
      ["Cows of Bashan", "Bashan, east of the Sea of Galilee, was famous for its rich pastures and fat cattle. Amos calls the wealthy women of Samaria \"cows of Bashan\" who oppress the poor and say to their husbands, \"Bring now, that we may drink!\" (4:1).", "good", ["stuartM", "hubbardD"]],
      ["Rain on one town and not the next", "Rain in Israel falls in patches, and one valley may be soaked while the next stays dry. Amos lists hunger, drought, mildew, locusts, sickness and war (4:6-11). After each one God says the same sad words: \"Yet you have not returned to Me.\" The troubles were meant to bring them home.", "strong", ["cam_amo_4"]],
    ],
    refs: [["LEV.26", "Leviticus 26:14-39", "Warnings if they do not listen"], ["HAG.2", "Haggai 2:17", "Yet you did not come back to Me"]],
  },
  5: {
    intro: "A funeral song for Israel. \"Seek Me that you may live.\" \"Seek good and not evil, that you may live.\" \"Hate evil, love good, and establish justice in the gate.\" Those who long for the day of the LORD should beware: it will be darkness, not light. God hates their religious feasts and noisy songs. \"But let justice roll down like waters and righteousness like an ever-flowing stream.\"",
    v: [
      ["5:4", "Seek Me that you may live", "God's call is simple: seek Me and live. Do not seek the busy religious shrines of Bethel and Gilgal (5:5)."],
      ["5:14", "Seek good and not evil", "Seek good and not evil, so that you may live, and the LORD will truly be with you as you claim."],
      ["5:18", "Alas, you who are longing for the day of the LORD", "Israel looked forward to the day of the LORD as a day of victory. Amos says it will be darkness for them, not light."],
      ["5:21", "I hate, I reject your festivals", "God hates their festivals and will not accept their offerings or listen to their songs, because their lives are full of injustice."],
      ["5:24", "Let justice roll down like waters", "Instead, let justice roll on like a river and righteousness like a stream that never dries up. Dr. Martin Luther King Jr. often quoted this verse."],
    ],
    bg: [
      ["\"Let justice roll down\"", "\"Let justice roll down like waters and righteousness like an ever-flowing stream\" (5:24). Many streams in Israel dry up in summer; God wants justice that never runs dry. Martin Luther King Jr. quoted this verse in his \"I Have a Dream\" speech in 1963.", "strong", ["stuartM", "smithB"]],
      ["A funeral song for the living", "Amos starts to sing a funeral song, with the slow beat used for the dead, for a country that was still rich and healthy (5:1-2). It would have been a shock. The town gate was the court where the poor could ask for help. There the judges were taking bribes (5:12). God wanted fairness there more than songs in worship.", "strong", ["cam_amo_5"]],
    ],
    w: [["נַחַל", "nachal", "H5158", "stream, wadi", "A stream bed that flows in the rainy season and often dries up. God asks for righteousness that is \"ever-flowing.\"", ["halot", "garrettH"]]],
    refs: [["ISA.1", "Isaiah 1:11-17", "Your worthless offerings"], ["MIC.6", "Micah 6:6-8", "What the LORD requires"], ["ACT.7", "Acts 7:42-43", "Stephen quotes Amos 5"]],
  },
  6: {
    intro: "\"Woe to those who are at ease in Zion.\" They lie on ivory beds, eat the best lambs, sing idle songs, drink wine from bowls and anoint themselves with fine oil, \"yet they have not grieved over the ruin of Joseph.\" They will be first to go into exile.",
    v: [
      ["6:1", "Woe to those who are at ease in Zion", "Woe to those who are comfortable and feel secure in Zion and Samaria, while others suffer."],
      ["6:4", "Those who recline on beds of ivory", "They lounge on beds inlaid with ivory and feast on the best lambs and calves. Archaeologists have found carved ivory from Samaria from this period."],
      ["6:6", "They have not grieved over the ruin of Joseph", "They drink wine by the bowlful and use the finest lotions, but they do not grieve over the coming ruin of their nation."],
    ],
    bg: [["Beds of ivory", "Amos condemned those who \"recline on beds of ivory\" while ignoring their nation's ruin (6:4). Excavations at Samaria uncovered hundreds of carved ivory pieces that once decorated furniture and walls in the royal palace (compare 1 Kings 22:39).", "strong", ["stuartM", "kitchen"]]],
    w: [["שֵׁן", "shen", "H8127", "tooth, ivory", "The word for tooth, used for ivory from elephant tusks, a costly import.", ["halot", "hubbardD"]]],
    refs: [["LUK.16", "Luke 16:19-25", "The rich man and Lazarus"], ["JAS.5", "James 5:5", "Lived luxuriously"]],
  },
  7: {
    intro: "Amos sees visions of locusts and fire; each time he prays, \"Lord GOD, please pardon!\" and God relents. Then a plumb line: God will measure Israel and spare them no longer. The priest Amaziah tells Amos to go home to Judah. Amos answers, \"I am not a prophet, nor am I the son of a prophet; for I am a herdsman and a grower of sycamore figs. But the LORD took me from following the flock.\"",
    v: [
      ["7:2", "Lord GOD, please pardon!", "Shown a vision of locusts, Amos prays: Lord GOD, forgive! How can Jacob survive? He is so small. And the LORD relents (7:3)."],
      ["7:8", "I am about to put a plumb line", "A plumb line is a weight on a string used to check whether a wall is straight. God measures His people by His standard, and they are crooked."],
      ["7:14-15", "The LORD took me from following the flock", "Told to go home and prophesy somewhere else, Amos answers that he was a herdsman and tree farmer until the LORD took him from the flock."],
    ],
    bg: [
      ["A farmer called to prophesy", "When Amaziah, the priest of Bethel, told Amos to go home, Amos answered that he was no professional prophet, but \"a herdsman and a grower of sycamore figs\" whom the LORD took from following the flock (7:14-15). Growers notched sycamore figs to help them ripen.", "good", ["stuartM", "smithB"]],
      ["Sent away from the king's temple", "Bethel was the royal temple of the north, close to the border with Judah. Its priest, Amaziah, reported Amos to King Jeroboam and told him to go home and earn his bread there (7:12). A plumb line (7:7-8) is a string with a weight that shows whether a wall is straight. God was checking Israel's wall.", "strong", ["cam_amo_7"]],
    ],
    w: [["אֲנָךְ", "anak", "H594", "plumb line", "A weight on a string used to check that a wall is straight. Found only in 7:7-8: God measures His people by His standard.", ["halot", "garrettH"]]],
    refs: [["EXO.32", "Exodus 32:11-14", "Moses intercedes"], ["1CO.1", "1 Corinthians 1:27", "God chose the foolish things"]],
  },
  8: {
    intro: "A basket of summer fruit (qayits) means the end (qets) has come. God condemns those who trample the needy, can't wait for the Sabbath to end so they can cheat with false scales, and buy the poor for silver. \"Behold, days are coming... when I will send a famine on the land, not a famine for bread or a thirst for water, but rather for hearing the words of the LORD.\"",
    v: [
      ["8:2", "The end has come", "Amos sees a basket of summer fruit, qayits in Hebrew. God says the end, qets, has come. The wordplay makes the message hard to forget."],
      ["8:5", "To make the bushel smaller and the shekel bigger", "Merchants could not wait for the Sabbath to end so they could cheat again, with smaller measures, heavier prices and rigged scales."],
      ["8:11", "A famine for... hearing the words of the LORD", "God warns of a famine worse than hunger for bread: a famine of hearing the words of the LORD."],
    ],
    bg: [
      ["A basket of summer fruit", "God showed Amos a basket of summer fruit, qayits, and said, \"The end has come for My people Israel\" (8:2), using the word qets. The two words sound alike in Hebrew, a wordplay that made the message hard to forget.", "strong", ["stuartM", "hubbardD"]],
      ["Waiting for the Sabbath to end", "The merchants kept the Sabbath, but they couldn't wait for it to be over so that they could sell again (8:5). They used a small measure for grain, a heavy weight for the buyer's silver, and scales that lied. They even mixed in the sweepings. The law of Moses had named each of these tricks and forbidden it (Leviticus 19:35-36).", "strong", ["cam_amo_8"]],
    ],
    w: [["קֵץ", "qets", "H7093", "end", "The end of a time. Israel's harvest season was over; judgment was ripe.", ["halot", "smithB"]]],
    refs: [["PRO.11", "Proverbs 11:1", "A false balance"], ["MAT.4", "Matthew 4:4", "Man shall not live by bread alone"]],
  },
  9: {
    intro: "Amos sees the Lord standing by the altar. No one can hide from God, not in Sheol, heaven, Carmel or the bottom of the sea. Yet God will not totally destroy the house of Jacob. \"In that day I will raise up the fallen booth of David... and rebuild it as in the days of old.\" The plowman will overtake the reaper; mountains will drip sweet wine; God's people will be planted and never again rooted out.",
    v: [
      ["9:2-3", "Though they dig into Sheol... ascend to heaven", "Whether they dig down to the grave, climb to heaven, or hide on Carmel or the sea floor, no one can hide from God."],
      ["9:11", "I will raise up the fallen booth of David", "James quoted this at the Jerusalem council."],
      ["9:13", "The plowman will overtake the reaper", "The book ends with hope. Harvests will be so huge that the plowman catches up with the reaper, and the mountains drip sweet wine."],
      ["9:15", "They will not again be rooted out", "God will plant His people in their land, never again to be uprooted from the land He gave them."],
    ],
    bg: [
      ["Rebuilding David's booth", "Amos ends with hope: \"In that day I will raise up the fallen booth of David\" (9:11). At the Jerusalem council, James quoted this to show that God always meant to bring Gentiles in (Acts 15:16-17).", "strong", ["stuartM", "smithB"]],
      ["No place to hide", "Amos sees God standing by the altar, probably at Bethel, as the pillars shake (9:1). Caphtor is likely Crete, the old home of the Philistines (9:7). The last verses look past the ruin to a time so fruitful that the plowman catches up with the reaper, and people live in the towns they rebuild (9:13-15).", "good", ["cam_amo_9"]],
    ],
    w: [["סֻכָּה", "sukkah", "H5521", "booth, shelter", "A temporary hut, like the ones Israel lived in during the Feast of Booths. David's royal house had fallen to the state of a broken-down shelter.", ["halot", "garrettH"]]],
    refs: [["ACT.15", "Acts 15:15-17", "James quotes Amos 9"], ["PSA.139", "Psalm 139:7-10", "Where can I flee?"]],
  },
});

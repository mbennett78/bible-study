// Hosea chapter notes.
import { makeBook } from "./make.js";

const sources = {
  com_hosea_4_12: { text: "Commentaries on Hosea 4:12, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/hosea/4-12.htm" },
  stuartM: "Douglas Stuart, Hosea-Jonah, Word Biblical Commentary 31 (Word, 1987).",
  smithB: "Billy K. Smith and Frank S. Page, Amos, Obadiah, Jonah, New American Commentary 19B (Broadman & Holman, 1995).",
  garrettH: "Duane A. Garrett, Hosea, Joel, New American Commentary 19A (Broadman & Holman, 1997).",
  hubbardD: "David A. Hubbard, Hosea and Joel and Amos, Tyndale Old Testament Commentaries (InterVarsity Press, 1989).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_hos_1: { text: "Cambridge Bible for Schools and Colleges on Hosea 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/1.htm" },
  ell_hos_1: { text: "Ellicott's Commentary on Hosea 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/hosea/1.htm" },
  cam_hos_2: { text: "Cambridge Bible for Schools and Colleges on Hosea 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/2.htm" },
  cam_hos_4: { text: "Cambridge Bible for Schools and Colleges on Hosea 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/4.htm" },
  cam_hos_6: { text: "Cambridge Bible for Schools and Colleges on Hosea 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/6.htm" },
  cam_hos_7: { text: "Cambridge Bible for Schools and Colleges on Hosea 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/7.htm" },
  cam_hos_9: { text: "Cambridge Bible for Schools and Colleges on Hosea 9, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/9.htm" },
  cam_hos_10: { text: "Cambridge Bible for Schools and Colleges on Hosea 10, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/10.htm" },
  cam_hos_11: { text: "Cambridge Bible for Schools and Colleges on Hosea 11, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/11.htm" },
  cam_hos_12: { text: "Cambridge Bible for Schools and Colleges on Hosea 12, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/12.htm" },
  cam_hos_14: { text: "Cambridge Bible for Schools and Colleges on Hosea 14, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/hosea/14.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["garrettH", "stuartM"] }, {
  1: {
    intro: "In the days of King Jeroboam II of Israel (about 750 BC), God tells Hosea to marry Gomer, who will be unfaithful, as a picture of Israel's unfaithfulness to God. Their children's names are messages: Jezreel (judgment is coming), Lo-ruhamah (\"no compassion\") and Lo-ammi (\"not My people\"). Yet God promises a day when they will be called \"sons of the living God.\"",
    v: [
      ["1:2", "Take a prostitute as your wife", "Hosea's marriage mirrors God's relationship with Israel."],
      ["1:9", "You are not My people", "Hosea's third child is named Lo-ammi, \"not My people.\" Israel's unfaithfulness had broken the covenant."],
      ["1:10", "Sons of the living God", "Yet in the very place they were called \"not My people,\" they will be called children of the living God. Paul quotes this in Romans 9:26."],
    ],
    why: "Scholars discuss what Hosea's marriage to Gomer was like.",
    views: [
      ["A real marriage", "Most read it as Hosea's actual marriage: either Gomer was already immoral, or (as many think) she became unfaithful later, and \"a prostitute as your wife\" describes how it would turn out.", ["garrettH", "stuartM", "hubbardD"]],
      ["A vision or acted parable", "Some older interpreters thought the marriage happened only in a vision, finding it hard to believe God would command it.", ["hubbardD"]],
    ],
    differ: "One view says Hosea really married Gomer. The other says it happened only in a vision.",
    common: "All agree the main point is God's faithful, suffering love for an unfaithful people.",
    bg: [
      ["Children with message names", "God told Hosea to marry Gomer, and their children's names were messages: Jezreel, Lo-ruhamah (\"not pitied\"), and Lo-ammi (\"not My people\") (1:4-9). Then God promised to reverse them. Paul quotes this about Gentiles becoming God's people (Romans 9:25-26).", "strong", ["stuartM", "garrettH"]],
      ["The last good years", "Hosea preached in the northern kingdom at about the same time as Isaiah and Micah did in Judah, from around 750 BC. The country was rich under Jeroboam II, then fell into murders and quick changes of king. Within about thirty years Assyria had ended it. Hosea is the only writing prophet who came from the north himself.", "good", ["cam_hos_1", "ell_hos_1"]],
    ],
    w: [["רָחַם", "racham", "H7355", "to have compassion", "Tender love, related to the word for womb. Lo-ruhamah means \"no longer have compassion,\" but God promises, \"I will have compassion on 'No Compassion.'\" (2:23).", ["halot", "smithB"]]],
    refs: [["ROM.9", "Romans 9:25-26", "Not My people, now My people"], ["1PE.2", "1 Peter 2:10", "Once not a people, now God's people"], ["2KI.14", "2 Kings 14:23-29", "Jeroboam II"]],
  },
  2: {
    intro: "God speaks of Israel as an unfaithful wife who chased lovers (Baal) and did not know that it was God who gave her grain, wine and oil. He will hedge up her way. Then: \"I will allure her and lead her to the wilderness, and speak to her tenderly.\" She will call Him \"my Husband,\" no longer \"my Baal.\" \"I will betroth you to Me forever... in righteousness and justice, in loving devotion and compassion... in faithfulness, and you will know the LORD.\"",
    v: [
      ["2:8", "She does not acknowledge that it was I who gave her grain", "Israel did not realize that it was the LORD, not the god Baal, who gave her grain, wine, oil and silver. She forgot the Giver."],
      ["2:14", "I will allure her... speak to her tenderly", "Instead of giving up, God will lead His unfaithful people into the wilderness and speak tenderly to them, as when He first loved them."],
      ["2:15", "The Valley of Achor into a gateway of hope", "Achor, \"trouble,\" was where Achan's sin brought disaster (Joshua 7). God will turn the Valley of Trouble into a door of hope."],
      ["2:19-20", "I will betroth you to Me forever", "God will betroth His people to Himself forever, in righteousness, justice, steadfast love, mercy and faithfulness. Then they will know the LORD."],
      ["2:23", "You are My people!", "God reverses the children's names: to Lo-ammi, \"not My people,\" He will say, You are My people, and they will say, You are my God."],
    ],
    bg: [
      ["A door of hope", "Israel had thanked Baal, the Canaanite storm god, for its grain and wine. God says He gave them (2:8), and He will lead her into the wilderness and speak kindly, making the Valley of Achor, the valley of trouble (Joshua 7:26), \"a gateway of hope\" (2:15).", "good", ["stuartM", "hubbardD"]],
      ["Who sends the rain?", "Farmers in Canaan were taught that Baal sent rain and made the crops grow, and his festivals were loud and popular. Many in Israel worshiped the LORD and Baal at the same time, and even called the LORD \"Baali,\" which means \"my master\" (2:16). God wants a closer name: \"Ishi,\" \"my husband.\"", "strong", ["cam_hos_2"]],
    ],
    w: [["בַּעַל", "ba'al", "H1167", "master, husband, Baal", "The word means \"master\" or \"owner\" and was also the name of the Canaanite god. God says Israel will call Him \"my husband\" (Ishi) and no longer \"my master\" (Baali) (2:16).", ["halot", "garrettH"]]],
    refs: [["JOS.7", "Joshua 7:26", "The valley of Achor"], ["EPH.5", "Ephesians 5:25-27", "Christ and His bride"], ["JER.2", "Jeremiah 2:2", "The devotion of your youth"]],
  },
  3: {
    intro: "God tells Hosea, \"Go show love to your wife again, though she is loved by another and is an adulteress. Love her as the LORD loves the Israelites.\" Hosea buys her back for fifteen shekels of silver and some barley. Israel will live many days without king or sacrifice, \"afterward, the people of Israel will return and seek the LORD their God and David their king.\"",
    v: [
      ["3:1", "Go show love to your wife again", "God tells Hosea to go again and love his unfaithful wife, as the LORD loves Israel though they turn to other gods."],
      ["3:2", "So I bought her", "Hosea pays silver and barley to buy her back. Redeeming love costs something."],
      ["3:5", "They will come trembling to the LORD and to His goodness", "Afterward Israel will return, seek the LORD and David their king, and come trembling to the LORD and His goodness in the last days."],
    ],
    bg: [["Bought back", "Hosea bought his unfaithful wife back for fifteen shekels of silver and some barley (3:2), perhaps the price of a slave. It pictures God's love: \"the LORD loves the Israelites, though they turn to other gods\" (3:1).", "good", ["stuartM", "smithB"]]],
    refs: [["ROM.5", "Romans 5:8", "While we were still sinners"], ["1CO.6", "1 Corinthians 6:20", "Bought with a price"], ["LUK.15", "Luke 15:20-24", "The father welcomes the son"]],
  },
  4: {
    intro: "God brings a case against Israel: \"There is no truth, no loving devotion, and no knowledge of God in the land!\" Swearing, lying, murder, stealing and adultery spread. \"My people are destroyed for lack of knowledge.\" The priests have forgotten God's law, and the people consult wooden idols.",
    v: [
      ["4:1", "No knowledge of God in the land!", "The LORD brings a charge against Israel: there is no faithfulness, no love and no knowledge of God in the land. Every other sin follows (4:2)."],
      ["4:6", "My people are destroyed for lack of knowledge", "My people are destroyed for lack of knowledge. The priests rejected God's teaching, and the people perished for not knowing Him."],
      ["4:9", "Like people, like priest", "Like people, like priest. Those who should have led the people to God sinned just as they did, and both will answer for it."],
    ],
    bg: [
      ["Asking a stick for answers", "\"My people consult their wooden idols, and their divining rods inform them\" (4:12). Some people tried to learn the future from idols, or by watching which way sticks fell. Hosea finds this very sad. The living God had given them His own words, and they were asking a piece of wood.", "good", ["com_hosea_4_12"]],
      ["A land without teachers", "Hosea blames the priests first (4:6-9). Their job was to teach God's law, but they earned more from people's sin offerings than from their obedience. Worship moved to hilltops and shady trees (4:13), as the Canaanites did it. When no one teaches what is right, everyone suffers, and even the land seems to mourn (4:3).", "strong", ["cam_hos_4"]],
    ],
    w: [["דַּעַת", "da'at", "H1847", "knowledge", "In Hosea, \"knowledge of God\" is more than facts: it means a close, faithful relationship, like the knowing of husband and wife.", ["halot", "garrettH"]]],
    refs: [["JER.9", "Jeremiah 9:24", "Boast that he knows Me"], ["JHN.17", "John 17:3", "Eternal life is knowing God"]],
  },
  5: {
    intro: "Priests, Israel and the royal house are all judged. Their deeds will not let them return to God. When Ephraim saw his sickness, he went to Assyria for help, but it could not heal him. God says, \"I will return to My place until they admit their guilt and seek My face; in their affliction they will earnestly seek Me.\"",
    v: [
      ["5:4", "Their deeds do not permit them to return to their God", "Their deeds will not let them return to God. A spirit of unfaithfulness has taken hold, and they do not know the LORD."],
      ["5:13", "Ephraim turned to Assyria", "When Israel saw its sickness, it went to Assyria for help. But the king of Assyria could not cure them."],
      ["5:15", "In their affliction they will earnestly seek Me", "God will withdraw until they admit their guilt and seek His face. In their distress they will look for Him."],
    ],
    bg: [["Running to Assyria", "\"When Ephraim saw his sickness... then Ephraim turned to Assyria\" (5:13). King Menahem paid a huge tribute to the Assyrian king (2 Kings 15:19-20), and Tiglath-pileser's own records list \"Menahem of Samaria\" among those who paid.", "strong", ["stuartM", "kitchen"]]],
    refs: [["2KI.15", "2 Kings 15:19-20", "Menahem pays Assyria"], ["PSA.119", "Psalm 119:67", "Before I was afflicted I went astray"]],
  },
  6: {
    intro: "\"Come, let us return to the LORD. For He has torn us to pieces, but He will heal us... After two days He will revive us; on the third day He will raise us up.\" But their loyalty is like a morning cloud that vanishes. \"Not sacrifice, and the knowledge of God rather than burnt offerings.\"",
    v: [
      ["6:1", "Come, let us return to the LORD", "Come, let us return to the LORD. He has torn us, but He will heal us; He has wounded us, but He will bind us up."],
      ["6:2", "On the third day He will raise us up", "Many Christians hear an echo of the resurrection."],
      ["6:3", "Let us press on to know the LORD", "Let us press on to know the LORD. He will come as surely as the dawn, like spring rains that water the earth."],
      ["6:6", "I desire mercy, not sacrifice", "God wants steadfast love more than sacrifice, and knowing Him more than burnt offerings. Jesus quoted this twice (Matthew 9:13; 12:7)."],
    ],
    bg: [
      ["Mercy, not sacrifice", "\"For I desire mercy, not sacrifice, and the knowledge of God rather than burnt offerings\" (6:6). Jesus quoted this twice to the Pharisees (Matthew 9:13; 12:7).", "strong", ["stuartM", "garrettH"]],
      ["Dew that goes away early", "On summer mornings in Israel the dew can be as heavy as light rain, and by breakfast time it's gone. God says their love for Him was like that (6:4). The spring rain in 6:3 was the last one before the dry season. It filled out the grain, so farmers waited and prayed for it.", "strong", ["cam_hos_6"]],
    ],
    refs: [["MAT.9", "Matthew 9:13", "I desire mercy, not sacrifice"], ["MAT.12", "Matthew 12:7", "Jesus quotes Hosea 6:6"], ["1CO.15", "1 Corinthians 15:4", "Raised on the third day"]],
  },
  7: {
    intro: "Israel's sins are like a baker's oven, burning all night. \"Ephraim is an unturned cake,\" burned on one side and raw on the other. Ephraim is like a silly dove, flying to Egypt and Assyria instead of to God. \"They do not cry out to Me from their hearts.\"",
    v: [
      ["7:8", "Ephraim is an unturned cake", "Ephraim is like a flat cake not turned over, burned on one side and raw on the other. Its faith is half-hearted."],
      ["7:11", "Like a silly, senseless dove", "Israel is like a silly dove, flying to Egypt and then to Assyria for help, but never to God."],
      ["7:14", "They do not cry out to Me from their hearts", "They wail on their beds for grain and wine, but they do not cry out to God from their hearts."],
    ],
    bg: [
      ["A half-baked cake", "\"Ephraim is an unturned cake\" (7:8), burned on one side and raw on the other. Israel is also \"like a silly, senseless dove,\" flying back and forth between Egypt and Assyria for help (7:11).", "good", ["stuartM", "hubbardD"]],
      ["Four kings killed", "Hosea says, \"All their kings fall\" (7:7). In about twenty years four kings of Israel were murdered by the men who followed them (2 Kings 15). A baker's oven was a clay jar with a fire in the bottom, and flat bread was slapped on the sides. Left alone, it burned on one side, like the cake in 7:8.", "strong", ["cam_hos_7"]],
    ],
    refs: [["REV.3", "Revelation 3:15-16", "Neither hot nor cold"], ["ISA.31", "Isaiah 31:1", "Woe to those who go down to Egypt for help"]],
  },
  8: {
    intro: "Sound the alarm! Israel made kings without God's approval and idols from silver and gold, including the calf of Samaria. \"They sow the wind, and they shall reap the whirlwind.\" They forgot their Maker and built palaces.",
    v: [
      ["8:4", "They set up kings, but not by Me", "Israel made kings without asking God and made idols from their silver and gold. Both led to ruin."],
      ["8:7", "They sow the wind, and they shall reap the whirlwind", "They plant the wind and harvest a whirlwind. Sin's harvest is always bigger than what was sown."],
      ["8:14", "Israel has forgotten his Maker", "Israel forgot its Maker and built palaces, and Judah built fortified cities. They trusted their buildings instead of God."],
    ],
    bg: [["Sow the wind", "\"They sow the wind, and they shall reap the whirlwind\" (8:7). Israel made kings without God and idols of silver (8:4), and the harvest would be destruction.", "good", ["stuartM", "smithB"]]],
    refs: [["GAL.6", "Galatians 6:7", "Whatever a man sows"], ["1KI.12", "1 Kings 12:28", "Jeroboam's calves"]],
  },
  9: {
    intro: "Israel's festivals will end; the people will return to Egypt in spirit and eat unclean food in Assyria. \"The days of punishment have come.\" The prophet is called a fool. Israel was once like grapes in the wilderness to God, but they turned to Baal.",
    v: [
      ["9:7", "The prophet is called a fool", "The days of punishment are coming. The people mock God's messenger as a fool and call the inspired man mad."],
      ["9:10", "Like grapes in the wilderness", "When God first found Israel, it was like finding grapes in the desert, a delight. But they soon gave themselves to Baal."],
      ["9:17", "They shall be wanderers among the nations", "Because they did not listen to God, they will become wanderers among the nations. This came true when Assyria scattered them."],
    ],
    bg: [
      ["As in the days of Gibeah", "\"They have deeply corrupted themselves as in the days of Gibeah\" (9:9; 10:9). Hosea points back to the terrible crime at Gibeah in Judges 19-21. Israel had fallen as low as its darkest days.", "good", ["stuartM", "garrettH"]],
      ["No more harvest parties", "Harvest was the happiest time of year, with singing at the threshing floors. Hosea walks into such a party and says that it's nearly over (9:1). In Assyria, the people would eat food their law called unclean, with no temple in which to offer the first of it. Memphis was the oldest capital of Egypt, near the pyramids and the tombs of the kings (9:6).", "good", ["cam_hos_9"]],
    ],
    refs: [["NUM.25", "Numbers 25", "Baal-peor"], ["2KI.17", "2 Kings 17:6", "Israel exiled to Assyria"]],
  },
  10: {
    intro: "Israel is a luxuriant vine: the more fruit, the more altars it built. Its heart is divided. \"Sow for yourselves righteousness and reap the fruit of loving devotion; break up your unplowed ground. For it is time to seek the LORD until He comes and sends righteousness upon you like rain.\"",
    v: [
      ["10:2", "Their hearts are devious", "Their heart is divided, half for God and half for idols, and now they must bear their guilt."],
      ["10:8", "They will say to the mountains, Cover us!", "Facing judgment, people will cry to the mountains, Cover us, and to the hills, Fall on us. Jesus (Luke 23:30) and Revelation (6:16) use these words."],
      ["10:12", "Break up your unplowed ground. For it is time to seek the LORD", "Sow righteousness and reap steadfast love. Break up your unplowed ground, for it is time to seek the LORD until He comes and showers righteousness on you."],
    ],
    bg: [
      ["Beth-aven", "Bethel means \"house of God.\" Because Israel worshiped a golden calf there, Hosea calls it Beth-aven, \"house of wickedness\" (10:5). The calf would be carried off to Assyria as tribute (10:6).", "good", ["stuartM", "hubbardD"]],
      ["Weeds in the furrows", "Hosea uses pictures from the farm because his listeners were farmers. \"Break up your unplowed ground\" (10:12) means plowing land that had been left hard, so that seed could get in and rain could soak down. Oxen liked threshing, because they could eat as they walked. Plowing under a yoke was the hard work (10:11).", "strong", ["cam_hos_10"]],
    ],
    refs: [["LUK.23", "Luke 23:30", "Mountains, fall on us"], ["JER.4", "Jeremiah 4:3", "Break up your unplowed ground"], ["REV.6", "Revelation 6:16", "Fall on us"]],
  },
  11: {
    intro: "\"When Israel was a child, I loved him, and out of Egypt I called My son.\" God taught Ephraim to walk, took them in His arms and led them with cords of love. They refused to return. Yet God cries, \"How could I give you up, O Ephraim?... My heart is turned within Me; My compassion is stirred!\" \"I am God and not man—the Holy One among you.\"",
    v: [
      ["11:1", "Out of Egypt I called My son", "When Israel was a child, God loved him and called His son out of Egypt. Matthew 2:15 sees this pattern fulfilled when Jesus came back from Egypt."],
      ["11:3", "It was I who taught Ephraim to walk", "God remembers teaching Israel to walk, taking them by the arms like a parent with a toddler. But they did not realize He healed them."],
      ["11:4", "With cords of kindness, with ropes of love", "God led them with cords of human kindness and bands of love, lifting them like someone lifting a little one to the cheek, and bending down to feed them."],
      ["11:8", "How could I give you up", "How can I give you up, Ephraim? God's heart is stirred within Him and His compassion is aroused. Admah and Zeboiim were destroyed with Sodom."],
      ["11:9", "I am God and not man", "God will not carry out His fierce anger, because He is God and not a man, the Holy One among them. His mercy is greater than human mercy."],
    ],
    bg: [
      ["\"Out of Egypt I called My son\"", "God remembers Israel's childhood: \"When Israel was a child, I loved him, and out of Egypt I called My son\" (11:1). Matthew 2:15 sees it fulfilled when the young Jesus came back from Egypt. \"How could I give you up, O Ephraim?\" (11:8).", "strong", ["stuartM", "garrettH"]],
      ["Teaching a child to walk", "Hosea pictures God as a parent, holding a toddler by the arms and bending down to feed him (11:3-4). Most of Israel's neighbors thought of their gods as kings to be paid. Admah and Zeboiim (11:8) were towns destroyed along with Sodom. God can't bear to let that happen to His child.", "strong", ["cam_hos_11"]],
    ],
    refs: [["MAT.2", "Matthew 2:15", "Out of Egypt I called My Son"], ["LUK.15", "Luke 15:20", "The father ran"], ["DEU.1", "Deuteronomy 1:31", "As a man carries his son"]],
  },
  12: {
    intro: "Ephraim feeds on wind and makes treaties with Assyria and Egypt. God recalls Jacob, who wrestled with the angel, wept and sought His favor. \"But you must return to your God; maintain love and justice, and always wait on your God.\" Ephraim says, \"How rich I have become!\"",
    v: [
      ["12:4", "He struggled with the angel and prevailed; he wept and sought His favor", "Jacob wrestled with the angel and prevailed. He wept and begged for a blessing (Genesis 32:24-30). Hosea calls Israel to seek God the same way."],
      ["12:6", "Maintain love and justice, and always wait on your God", "So return to your God: hold on to love and justice, and wait for your God always."],
      ["12:8", "How rich I have become!", "Ephraim boasts: I am rich, and no one can find any sin in me. Wealth made them proud and blind to their dishonest scales (12:7)."],
    ],
    bg: [
      ["Like Jacob", "Hosea reminds Israel of their ancestor Jacob, who grabbed his brother's heel and wrestled with the angel and wept and sought His favor (12:3-4; Genesis 25:26; 32:24-28). Like Jacob, they need to return to God.", "good", ["stuartM", "smithB"]],
      ["A dishonest scale", "Merchants weighed silver and grain on hand scales, and a cheat kept two sets of stones, one light and one heavy. The word for \"merchant\" in 12:7 is the same as \"Canaanite,\" since Canaan's coast was known for traders. Hosea says Israel had become just like them, and even bragged about it (12:8).", "strong", ["cam_hos_12"]],
    ],
    refs: [["GEN.32", "Genesis 32:24-30", "Jacob wrestles"], ["MIC.6", "Micah 6:8", "Do justice, love kindness"], ["REV.3", "Revelation 3:17", "I am rich"]],
  },
  13: {
    intro: "Ephraim now kisses calves. They will be like morning mist and chaff. \"Yet I am the LORD your God ever since the land of Egypt; you know no God but Me.\" When they were satisfied, their hearts became proud and they forgot God. Yet: \"I will ransom them from the power of Sheol.... O Death, are your plagues? Where, O Sheol, is your sting?\"",
    v: [
      ["13:4", "There is no savior besides Me", "I am the LORD your God ever since Egypt. You know no God but Me, and there is no Savior besides Me."],
      ["13:6", "When they had pasture, they became satisfied... forgot Me", "When God fed them, they were satisfied, became proud and forgot Him. Comfort can make us forget the One who gave it."],
      ["13:14", "Where, O Death, are your plagues?", "Paul quotes this in 1 Corinthians 15:55."],
    ],
    bg: [["\"Where, O Death, are your plagues?\"", "\"I will ransom them from the power of Sheol. ... O Death, are your plagues? Where, O Sheol, is your sting?\" (13:14). Paul quotes this in his great chapter on the resurrection (1 Corinthians 15:55).", "strong", ["stuartM", "garrettH"]]],
    refs: [["1CO.15", "1 Corinthians 15:55", "Where, O Death, is your sting?"], ["DEU.8", "Deuteronomy 8:11-14", "When you eat and are satisfied"]],
  },
  14: {
    intro: "\"Return, O Israel, to the LORD your God.\" Take words with you: \"Take away all our iniquity and receive us graciously.\" God answers, \"I will heal their apostasy; I will freely love them.\" Israel will blossom like the lily, spread roots like the cedars of Lebanon, and smell like the olive tree. \"Whoever is wise, let him understand these things... for the ways of the LORD are right.\"",
    v: [
      ["14:2", "Bring your confessions and return to the LORD", "God even gives them the words to pray: take away all our sin, receive us graciously, and we will offer the praise of our lips."],
      ["14:4", "I will heal their apostasy; I will freely love them", "God promises: I will heal their unfaithfulness and love them freely, for My anger has turned away."],
      ["14:5", "I will be like the dew to Israel", "God will be like dew to Israel, quiet and refreshing. Israel will blossom like a lily and put down roots like the cedars of Lebanon."],
      ["14:9", "The ways of the LORD are right", "Whoever is wise will understand these things. The ways of the LORD are right; the righteous walk in them, but rebels stumble."],
    ],
    bg: [
      ["Like the dew", "Hosea ends with an invitation to return and God's promise: \"I will heal their apostasy; I will freely love them... I will be like the dew to Israel\" (14:4-5). In the dry summer, heavy morning dew kept plants alive.", "good", ["stuartM", "hubbardD"]],
      ["Orchards and cedars", "Lebanon, to the north, was the greenest place that Israel knew, with snow, springs, cedars and good wine. Olive trees live for hundreds of years, and their roots go deep. Israel had trusted Assyria's horses. Here they put that trust down, and God promises them shade, fruit and flowers like a garden (14:5-7).", "good", ["cam_hos_14"]],
    ],
    refs: [["LUK.15", "Luke 15:18-24", "I will get up and go back to my father"], ["JER.3", "Jeremiah 3:22", "I will heal your faithlessness"]],
  },
});

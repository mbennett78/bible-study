// Numbers chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_yu_titus: { text: "The Arch of Titus Project, Yeshiva University", url: "https://www.yu.edu/cis/activities/arch-of-titus" },
  web_louvre_mesha: { text: "Stele of Mesha, Louvre Museum", url: "https://collections.louvre.fr/en/ark:/53355/cl010120339" },
  com_numbers_6_18: { text: "Commentaries on Numbers 6:18, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/numbers/6-18.htm" },
  bible6: { text: "The Bible itself, in the verses named in this note", url: "https://biblehub.com/numbers/6.htm" },
  web_tekhelet: { text: "Tekhelet, Wikipedia", url: "https://en.wikipedia.org/wiki/Tekhelet" },
  web_tzitzit: { text: "Tzitzit, Wikipedia", url: "https://en.wikipedia.org/wiki/Tzitzit" },
  dict_new_moon: { text: "Bible dictionaries on \"New moon\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/n/new_moon.htm" },
  dict_calendar: { text: "Bible dictionaries on \"Calendar\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/c/calendar.htm" },
  com_numbers_29_39: { text: "Commentaries on Numbers 29:39, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/numbers/29-39.htm" },
  ashley: "Timothy R. Ashley, The Book of Numbers, New International Commentary on the Old Testament (Eerdmans, 1993).",
  wenham: "Gordon J. Wenham, Numbers, Tyndale Old Testament Commentaries (InterVarsity Press, 1981).",
  cole: "R. Dennis Cole, Numbers, New American Commentary 3B (Broadman & Holman, 2000).",
  milgrom: "Jacob Milgrom, Numbers, JPS Torah Commentary (Jewish Publication Society, 1990).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_num_1: { text: "Cambridge Bible for Schools and Colleges on Numbers 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/1.htm" },
  pul_num_1: { text: "Pulpit Commentary on Numbers 1, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/1.htm" },
  web_homan: { text: "Michael Homan, The Divine Warrior in His Tent, Biblical Archaeology Society", url: "https://library.biblicalarchaeology.org/images/bsbr160602200ljpg/" },
  cam_num_2: { text: "Cambridge Bible for Schools and Colleges on Numbers 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/2.htm" },
  cam_num_4: { text: "Cambridge Bible for Schools and Colleges on Numbers 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/4.htm" },
  ell_num_4: { text: "Ellicott's Commentary on Numbers 4, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/4.htm" },
  cam_num_7: { text: "Cambridge Bible for Schools and Colleges on Numbers 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/7.htm" },
  pul_num_7: { text: "Pulpit Commentary on Numbers 7, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/7.htm" },
  cam_num_8: { text: "Cambridge Bible for Schools and Colleges on Numbers 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/8.htm" },
  cam_num_10: { text: "Cambridge Bible for Schools and Colleges on Numbers 10, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/10.htm" },
  web_tuttrumpets: { text: "Tutankhamun's trumpets, Wikipedia", url: "https://en.wikipedia.org/wiki/Tutankhamun%27s_trumpets" },
  cam_num_11: { text: "Cambridge Bible for Schools and Colleges on Numbers 11, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/11.htm" },
  web_quail: { text: "Common quail, Wikipedia", url: "https://en.wikipedia.org/wiki/Common_quail" },
  cam_num_13: { text: "Cambridge Bible for Schools and Colleges on Numbers 13, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/13.htm" },
  ell_num_13: { text: "Ellicott's Commentary on Numbers 13, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/13.htm" },
  cam_num_14: { text: "Cambridge Bible for Schools and Colleges on Numbers 14, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/14.htm" },
  ell_num_14: { text: "Ellicott's Commentary on Numbers 14, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/14.htm" },
  cam_num_16: { text: "Cambridge Bible for Schools and Colleges on Numbers 16, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/16.htm" },
  ell_num_16: { text: "Ellicott's Commentary on Numbers 16, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/16.htm" },
  cam_num_17: { text: "Cambridge Bible for Schools and Colleges on Numbers 17, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/17.htm" },
  pul_num_17: { text: "Pulpit Commentary on Numbers 17, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/17.htm" },
  cam_num_18: { text: "Cambridge Bible for Schools and Colleges on Numbers 18, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/18.htm" },
  jfb_num_18: { text: "Jamieson, Fausset and Brown Commentary on Numbers 18, Bible Hub", url: "https://biblehub.com/commentaries/jfb/numbers/18.htm" },
  web_kingshighway: { text: "King's Highway (ancient), Wikipedia", url: "https://en.wikipedia.org/wiki/King%27s_Highway_(ancient)" },
  pul_num_20: { text: "Pulpit Commentary on Numbers 20, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/20.htm" },
  web_timna: { text: "Archaeology in Israel: Timna, Jewish Virtual Library", url: "https://jewishvirtuallibrary.org/history-wing/ancient-jewish-history/miscellaneous/timna" },
  cam_num_21: { text: "Cambridge Bible for Schools and Colleges on Numbers 21, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/21.htm" },
  cam_num_23: { text: "Cambridge Bible for Schools and Colleges on Numbers 23, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/23.htm" },
  pul_num_22: { text: "Pulpit Commentary on Numbers 22, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/22.htm" },
  web_matovu: { text: "Ma Tovu, Wikipedia", url: "https://en.wikipedia.org/wiki/Ma_Tovu" },
  cam_num_24: { text: "Cambridge Bible for Schools and Colleges on Numbers 24, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/24.htm" },
  cam_num_25: { text: "Cambridge Bible for Schools and Colleges on Numbers 25, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/25.htm" },
  ell_num_25: { text: "Ellicott's Commentary on Numbers 25, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/25.htm" },
  cam_num_27: { text: "Cambridge Bible for Schools and Colleges on Numbers 27, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/27.htm" },
  pul_num_27: { text: "Pulpit Commentary on Numbers 27, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/27.htm" },
  cam_num_31: { text: "Cambridge Bible for Schools and Colleges on Numbers 31, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/31.htm" },
  ell_num_31: { text: "Ellicott's Commentary on Numbers 31, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/31.htm" },
  web_mesha: { text: "Mesha Stele, Wikipedia", url: "https://en.wikipedia.org/wiki/Mesha_Stele" },
  cam_num_32: { text: "Cambridge Bible for Schools and Colleges on Numbers 32, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/32.htm" },
  cam_num_33: { text: "Cambridge Bible for Schools and Colleges on Numbers 33, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/33.htm" },
  pul_num_33: { text: "Pulpit Commentary on Numbers 33, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/numbers/33.htm" },
  cam_num_34: { text: "Cambridge Bible for Schools and Colleges on Numbers 34, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/34.htm" },
  web_canaan: { text: "Canaan, Wikipedia", url: "https://en.wikipedia.org/wiki/Canaan" },
  cam_num_35: { text: "Cambridge Bible for Schools and Colleges on Numbers 35, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/numbers/35.htm" },
  ell_num_35: { text: "Ellicott's Commentary on Numbers 35, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/numbers/35.htm" },
  web_ketef: { text: "Ketef Hinnom scrolls, encyclopedia article (Wikiwand)", url: "https://www.wikiwand.com/en/articles/Ketef_Hinnom_scrolls" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["wenham", "ashley"] }, {
  1: {
    intro: "In the Sinai wilderness, a year after the exodus, God tells Moses to count the men twenty years and older who could go to war, tribe by tribe. The total is 603,550. The Levites are not counted with them, because they are set apart to care for the tabernacle.",
    v: [
      ["1:2", "Take a census", "The book's English name, Numbers, comes from its two censuses (chapters 1 and 26). Its Hebrew name, \"In the wilderness,\" describes its setting."],
      ["1:46", "603,550", "The same number as the ransom money in Exodus 38:26."],
      ["1:50", "Over the tabernacle", "The Levites camp around the tabernacle as a guard, \"so that no wrath will fall on the congregation of Israel.\""],
    ],
    why: "Numbers counts over 600,000 fighting men, suggesting a nation of two million or more in the desert. Scholars discuss how to read the Hebrew word 'eleph (\"thousand\").",
    views: [
      ["As counted", "Many take the totals at face value, noting that the figures add up carefully and that God miraculously fed the people for forty years.", ["cole"]],
      ["Clans or units", "Others suggest 'eleph sometimes means a family unit or a military squad, which would give a much smaller total. They note the small number of firstborn in 3:43.", ["wenham", "ashley", "kitchen"]],
    ],
    differ: "One view says there were more than 600,000 soldiers. The other says the word for \"thousand\" can mean a clan, so there were far fewer.",
    common: "Both views agree that God organized and counted His people carefully, that every tribe and family mattered, and that He provided for them all.",
    bg: [
      ["Why it is called Numbers", "The English name comes from the two counts of the people (chapters 1 and 26). The Hebrew name is Bemidbar, \"In the wilderness.\" The count gives 603,550 fighting men (1:46). Some scholars think the Hebrew word eleph, usually \"thousand,\" can also mean a clan or military unit, which would make the numbers smaller. Readers differ.", "good", ["ashley", "wenham", "cole"]],
      ["Counting people long ago", "A count like this is called a census. Rulers have used them for thousands of years, for taxes and for war. Israel's count was for men who could fight, twenty years old and up (1:3). Each one was listed by family, and one leader from every tribe helped, so nobody was only a number (1:4-16).", "good", ["cam_num_1", "pul_num_1"]],
    ],
    refs: [["NUM.26", "Numbers 26", "The second census"], ["EXO.38", "Exodus 38:26", "603,550 men"]],
  },
  2: {
    intro: "God arranges the camp: the tabernacle in the center, the Levites around it, and three tribes on each side under a banner. Judah camps on the east, toward the sunrise, and leads the march.",
    v: [
      ["2:2", "Each man under his standard", "Every tribe had its place and its banner."],
      ["2:3", "On the east side", "The royal tribe goes first, by the entrance of the tabernacle."],
      ["2:34", "They camped", "Israel camped by tribes on all four sides of the tabernacle, each under its banner. God's dwelling stood at the center of the camp."],
    ],
    bg: [
      ["A camp around God", "The twelve tribes camped in four groups of three on each side of the tabernacle, with the Levites closest (2:2, 17). Judah, the tribe of the future kings, camped on the east, facing the sunrise and the tabernacle entrance. God was literally at the center of His people.", "good", ["wenham", "ashley"]],
      ["An army camp and a holy tent", "Each tribe camped by its own flag or sign (2:2). The Bible doesn't describe the flags. One scholar compares this camp with the army camp of Ramesses II of Egypt, which was carved on temple walls after a battle around 1275 BC. In Israel's camp, the tent at the center belonged to God.", "debated", ["web_homan", "cam_num_2"]],
    ],
    refs: [["REV.21", "Revelation 21:12-13", "Twelve gates, three on each side"], ["1CO.14", "1 Corinthians 14:33, 40", "God is not a God of disorder"]],
  },
  3: {
    intro: "The family of Aaron and the duties of the Levites. God takes the Levites as His own in place of Israel's firstborn sons, whom He spared in Egypt. The extra 273 firstborn are redeemed with five shekels each.",
    v: [
      ["3:4", "Nadab and Abihu, however, died", "Aaron's sons Nadab and Abihu died before the LORD when they offered unauthorized fire (Leviticus 10:1-2). Eleazar and Ithamar served as priests instead."],
      ["3:12-13", "The Levites belong to Me", "God claims the firstborn because He spared them at Passover."],
      ["3:46-48", "Redeemed with silver", "When there were more firstborn than Levites, the extra were bought back with money."],
    ],
    bg: [["Levites in place of the firstborn", "God claimed every firstborn son since the night He spared Israel's firstborn in Egypt, and He took the Levites in their place (3:12-13). There were 273 more firstborn than Levites, and each was redeemed for five shekels (3:46-47).", "good", ["ashley", "milgrom"]]],
    refs: [["EXO.13", "Exodus 13:2, 13", "Sanctify every firstborn"], ["1PE.1", "1 Peter 1:18-19", "Redeemed not with silver"]],
  },
  4: {
    intro: "The duties of the three Levite clans for moving the tabernacle. The Kohathites carry the holy furniture, but only after the priests have covered it, \"but they must not touch the holy objects, or they will die.\" The Gershonites carry the curtains, and the Merarites the frames.",
    v: [
      ["4:15", "They must not touch the holy objects", "Uzzah died for touching the ark centuries later (2 Samuel 6:6-7)."],
      ["4:19", "Each man his task and what he is to carry", "Aaron and his sons were to assign each Levite his task and what he would carry, so no one came near the holy things carelessly and died."],
      ["4:49", "Each one was assigned his work and burden", "Each Levite was counted and given his service and his load. No task in God's house was too small."],
    ],
    bg: [
      ["Carried, not touched", "The Kohathites carried the holy objects on their shoulders but were not to touch them, or they would die (4:15). Generations later, David moved the ark on a cart and Uzzah died after touching it (2 Samuel 6:6-7). The second time, it was carried properly (1 Chronicles 15:15).", "good", ["wenham", "cole"]],
      ["Movers for a holy tent", "Moving the tabernacle was hard work, and three families of Levites shared it. Kohath carried the holy things, Gershon the curtains, and Merari the heavy frames (4:4, 24-26, 31). Two families had carts pulled by oxen, but Kohath carried everything on foot (7:7-9). Blue, scarlet and purple cloths covered the holy things.", "scripture", ["cam_num_4", "ell_num_4"]],
    ],
    refs: [["2SA.6", "2 Samuel 6:6-7", "Uzzah and the ark"], ["1CO.12", "1 Corinthians 12:18-22", "Every member has a role"]],
  },
  5: {
    intro: "Unclean people are kept outside the camp so they do not defile it \"where I dwell among them.\" Confession and repayment are required for wrongs done to others. A test is given for a wife suspected of unfaithfulness.",
    v: [
      ["5:3", "Where I dwell", "God's presence makes the whole camp holy."],
      ["5:6-7", "Confess and make restitution", "Wronging a person is also a wrong against God: the person \"acts unfaithfully against the LORD\" (5:6)."],
      ["5:12-31", "This is the law of jealousy", "This ritual put the matter in God's hands and protected an innocent wife from a jealous husband's violence."],
    ],
    bg: [["The test of bitter water", "A husband who suspected his wife of unfaithfulness had to bring her to the priest rather than act on his own (5:11-31). Many scholars note that this protected women from rash punishment, because the outcome was left to God and needed no human witness. It is the only test of its kind in the Law.", "good", ["wenham", "ashley"]]],
    refs: [["LEV.6", "Leviticus 6:1-7", "Restitution plus a fifth"], ["MAT.5", "Matthew 5:23-24", "Be reconciled first"]],
  },
  6: {
    intro: "The Nazirite vow: a man or woman could take a special vow of separation to God, avoiding wine and grapes, leaving their hair uncut, and staying away from dead bodies. The chapter ends with the priestly blessing.",
    v: [
      ["6:2", "A Nazirite", "From nazir, \"set apart.\" Samson, Samuel and John the Baptist were Nazirites from birth (Judges 13:5; 1 Samuel 1:11; Luke 1:15)."],
      ["6:5", "No razor", "During a Nazirite vow, no razor touched the person's head. The uncut hair showed everyone they were set apart to the LORD."],
      ["6:24-26", "The LORD bless you and keep you", "The priestly blessing. It is one of the oldest parts of the Bible found outside it: two small silver scrolls from about 600 BC, found at Ketef Hinnom in Jerusalem, carry these words.", "strong", ["cole", "milgrom"]],
      ["6:27", "They shall put My name on the Israelites", "After the priestly blessing (6:24-26), God says: so they will put My name on the people of Israel, and I will bless them. To be blessed is to belong to Him."],
    ],
    bg: [
      ["Cutting the hair at the end", "When the vow was finished, the Nazirite brought offerings, cut off the long hair, and put it on the fire under the peace offering (6:18). Other peoples long ago offered hair to their gods too. In Israel it marked the end of a special time given to the LORD.", "good", ["com_numbers_6_18"]],
      ["Paul and a vow", "More than a thousand years later Jewish believers still made vows like this. Paul had his hair cut because of a vow (Acts 18:18), and he paid the costs for four other men who were finishing theirs (Acts 21:23-26).", "good", ["bible6"]],
      ["The blessing on silver", "In 1979 archaeologists opened a tomb at Ketef Hinnom, just outside old Jerusalem, and found two tiny rolled sheets of silver. Scratched on them are words from the blessing in 6:24-26. They date to about 600 BC, which makes them the oldest known writing that has words also found in the Bible.", "strong", ["web_ketef"]],
    ],
    w: [["נָזִיר", "nazir", "H5139", "one consecrated, separated", "A Nazirite made a vow to belong to God in a special way for a time: no wine or grapes, no haircut and no contact with the dead (6:3-6). Samson (Judges 13:5) and probably Samuel and John the Baptist were set apart like this from birth, and Paul joined men completing a vow (Acts 21:23-26).", ["halot", "milgrom"]]],
    refs: [["JDG.13", "Judges 13:5", "Samson, a Nazirite"], ["LUK.1", "Luke 1:15", "John will drink no wine"], ["ACT.21", "Acts 21:23-26", "Paul and the men under a vow"]],
  },
  7: {
    intro: "At the tabernacle's dedication, the tribal leaders bring wagons and oxen for the Levites. Then each of the twelve leaders brings an identical offering, one per day for twelve days. Moses goes into the tent and hears the voice speaking to him from above the mercy seat.",
    v: [
      ["7:9", "On their shoulders", "The Kohathites received no wagons, because the holy things were to be carried by hand. David later forgot this (1 Chronicles 15:13-15)."],
      ["7:12-83", "Identical gifts", "The longest chapter in the Pentateuch repeats the same gift twelve times. Every tribe's gift was recorded and valued equally."],
      ["7:89", "He heard the voice", "The purpose of it all: God speaking with His people."],
    ],
    bg: [
      ["The same gift, twelve times", "Each tribal leader brought identical gifts on twelve separate days, and the list is repeated in full each time (7:12-83). It is the longest chapter in the Pentateuch. The repetition shows that every tribe's gift was noticed and honored equally.", "good", ["ashley", "cole"]],
      ["What the gifts were worth", "Each leader gave a silver dish and bowl, a gold pan full of incense, and animals (7:13-17). There were no coins yet, so the metal was weighed. A dish and a bowl together came to two hundred shekels, about five pounds of silver. The list reads like a careful record kept by a treasurer, with a total at the end (7:84-88).", "good", ["cam_num_7", "pul_num_7"]],
    ],
    refs: [["1CH.15", "1 Chronicles 15:13-15", "Carrying the ark properly"], ["EXO.25", "Exodus 25:22", "There I will meet with you"]],
  },
  8: {
    intro: "Aaron sets up the seven lamps of the lampstand. The Levites are cleansed and presented to the LORD as a wave offering from the people, to serve from age twenty-five until fifty.",
    v: [
      ["8:2", "They are to light the area in front of the lampstand", "Aaron was to set up the seven lamps so they lit the area in front of the lampstand. They were the only light in the holy place."],
      ["8:10", "The Israelites lay their hands upon them", "The whole nation took part in setting them apart."],
      ["8:25-26", "At the age of fifty, they must retire", "Older Levites still helped and guided the younger ones."],
    ],
    bg: [
      ["Starting at twenty-five", "Levites served from age twenty-five to fifty (8:24-25), though chapter 4 counts those from thirty (4:3). Many interpreters suggest the first five years were a kind of training. After fifty, older Levites still helped their brothers (8:26).", "good", ["ashley", "wenham"]],
      ["A lamp made of beaten gold", "The lampstand was hammered out of gold with flowers on its branches (8:4). It burned olive oil, and it was the only light inside the tent, which had no windows. A carving in Rome, on the Arch of Titus, shows soldiers carrying off the lampstand from the later temple in AD 70.", "strong", ["cam_num_8", "web_yu_titus"]],
    ],
    refs: [["EXO.25", "Exodus 25:31-40", "The lampstand"], ["ACT.6", "Acts 6:6", "They laid their hands on them"]],
  },
  9: {
    intro: "Israel keeps the second Passover at Sinai. Men who were unclean from touching a dead body ask to take part, and God allows a second Passover a month later. The cloud over the tabernacle guides them: when it lifts they set out, and when it settles they camp.",
    v: [
      ["9:10-11", "A second chance", "God makes room for those who missed the feast through no fault of their own."],
      ["9:14", "The same statute to both the foreigner and the native", "Foreigners who joined Israel could keep the Passover."],
      ["9:18", "At the LORD's command they camped", "Repeated seven times in 9:18-23. Whether the cloud stayed two days or a year, they followed."],
    ],
    bg: [["A second Passover", "Some men were unclean from touching a dead body and could not keep Passover. God gave a second date a month later for anyone unclean or traveling (9:10-11). God made room for those who wanted to worship but could not come at the regular time.", "good", ["wenham", "cole"]]],
    refs: [["EXO.40", "Exodus 40:36-38", "The cloud led them"], ["PSA.32", "Psalm 32:8", "I will give you counsel and watch over you"]],
  },
  10: {
    intro: "God commands two silver trumpets for calling the people and sounding alarms. Then, in the second year, the cloud lifts and Israel leaves Sinai for the first time, tribe by tribe. Moses invites his brother-in-law Hobab to guide them. Whenever the ark set out, Moses prayed, \"Rise up, O LORD!\"",
    v: [
      ["10:9", "And you will be remembered before the LORD your God", "The trumpets were also a kind of prayer."],
      ["10:29", "Come with us, and we will treat you well", "An invitation for an outsider to share in God's blessing."],
      ["10:35-36", "Rise up, O LORD", "When the ark set out, Moses said: rise up, LORD, and scatter Your enemies. When it rested: return, LORD, to the countless thousands of Israel. Psalm 68:1 begins with these words."],
    ],
    bg: [
      ["Leaving Sinai", "Israel set out from Sinai in the second year, about eleven months after arriving (10:11). Two silver trumpets signaled the march (10:2). Each time the ark set out, Moses prayed, \"Rise up, O LORD! May Your enemies be scattered\" (10:35), words that open Psalm 68.", "good", ["ashley", "milgrom"]],
      ["Signals from silver trumpets", "These two trumpets were straight metal tubes, not rams' horns (10:2). Trumpets like that were found in the tomb of King Tutankhamun of Egypt, one of silver and one of bronze or copper. With so many people in camp, a trumpet was the way to say come, move out or get ready (10:3-9).", "strong", ["cam_num_10", "web_tuttrumpets"]],
    ],
    refs: [["PSA.68", "Psalm 68:1", "Let God arise"], ["1TH.4", "1 Thessalonians 4:16", "With the trumpet of God"]],
  },
  11: {
    intro: "The people complain, and fire breaks out at the camp's edge. Then the mixed multitude and Israel crave meat and remember Egypt's fish and onions. Moses, worn out, asks God to take his life. God gives seventy elders His Spirit to share the load and sends quail, but a plague follows the greed.",
    v: [
      ["11:5", "We remember the fish we ate freely in Egypt", "They remember the food and forget the slavery."],
      ["11:14", "I cannot carry all these people by myself", "Tired of the people's complaining, Moses tells God honestly: I cannot carry all these people by myself; it is too heavy for me. God gives him seventy elders to help."],
      ["11:23", "Is the LORD's arm too short?", "God answers Moses' doubt about feeding so many."],
      ["11:29", "I wish that all the LORD's people were prophets", "Joel 2:28 and Acts 2 see this wish fulfilled when the Spirit is poured out on all."],
    ],
    bg: [
      ["Graves of craving", "The people grew tired of manna and craved meat. God sent so many quail that the place was named Kibroth-hattaavah, \"graves of craving\" (11:31-34). In the same chapter, when two elders prophesied in the camp, Moses said, \"I wish that all the LORD's people were prophets\" (11:29), a wish fulfilled at Pentecost (Acts 2:17).", "good", ["wenham", "ashley"]],
      ["Tired quail", "Quail are small, plump birds. Every spring and fall they fly between Africa and Europe, and great flocks cross Sinai. When they are tired they fly low, only about waist high, and many drop to the ground. People on Egypt's coast still catch them in nets by the million. This chapter says that God sent the wind that brought them (11:31).", "strong", ["cam_num_11", "web_quail"]],
    ],
    refs: [["PSA.78", "Psalm 78:18-31", "They tested God by asking food"], ["1CO.10", "1 Corinthians 10:6", "To keep us from craving evil things as they did"], ["ACT.2", "Acts 2:17-18", "I will pour out My Spirit"]],
  },
  12: {
    intro: "Miriam and Aaron criticize Moses because of his Cushite wife and question whether God speaks only through him. God defends Moses as His faithful servant, to whom He speaks \"face to face.\" Miriam becomes leprous, Moses prays for her, and she is healed after seven days outside the camp.",
    v: [
      ["12:3", "Very humble", "Moses does not defend himself; God does."],
      ["12:7", "He is faithful in all My house", "Hebrews 3:2-6 compares Moses the faithful servant with Christ the faithful Son."],
      ["12:13", "O God, please heal her!", "Miriam spoke against Moses and was struck with a skin disease. Moses, the one she hurt, cried out: O God, please heal her."],
    ],
    bg: [["The humblest man", "When Miriam and Aaron spoke against Moses, the text notes that Moses was \"a very humble man, more so than any man on the face of the earth\" (12:3). He did not defend himself; God did, saying He spoke with Moses \"face to face\" (12:8), literally \"mouth to mouth\". Moses then prayed for Miriam's healing (12:13).", "good", ["cole", "ashley"]]],
    refs: [["HEB.3", "Hebrews 3:1-6", "Moses was faithful in all God's house"], ["MAT.5", "Matthew 5:44", "Pray for those who persecute you"]],
  },
  13: {
    intro: "Twelve spies, one from each tribe, explore Canaan for forty days. They bring back a cluster of grapes so large two men carry it on a pole. The land flows with milk and honey, they say, but the people are strong and the cities fortified. Caleb says, \"We must go up,\" but ten spies spread a bad report: \"We seemed like grasshoppers in our own sight.\"",
    v: [
      ["13:16", "Joshua", "Moses renames Hoshea (\"salvation\") Joshua (\"the LORD saves\"). The Greek form of Joshua is Jesus."],
      ["13:23", "The valley of Eshcol", "In the Valley of Eshcol, meaning \"cluster,\" the spies cut a single cluster of grapes so big two men carried it on a pole."],
      ["13:30", "We can certainly conquer it!", "Caleb sees the same giants but measures them against God."],
      ["13:33", "Like grasshoppers", "Fear shrinks them and enlarges the enemy."],
    ],
    bg: [
      ["One cluster of grapes", "The spies brought back a cluster of grapes from the valley of Eshcol so large that two men carried it on a pole (13:23). Israel's Ministry of Tourism uses this picture as its emblem today. Ten spies saw giants; Joshua and Caleb saw God's promise.", "good", ["cole", "wenham"]],
      ["Hebron and its age", "The spies came to Hebron, high in the hills (13:22). The verse adds that it was built seven years before Zoan, a city in Egypt. The hills near it were known for fine grapes for a very long time. Its strong walls frightened ten of the men. Later the city was given to Caleb (Joshua 14:13-14).", "good", ["cam_num_13", "ell_num_13"]],
    ],
    refs: [["DEU.1", "Deuteronomy 1:19-33", "Moses recalls the spies"], ["HEB.3", "Hebrews 3:16-19", "They could not enter because of unbelief"]],
  },
  14: {
    intro: "The people weep all night and plan to choose a leader to take them back to Egypt. Joshua and Caleb plead: \"The LORD is with us. Do not be afraid of them!\" God threatens to destroy the people; Moses intercedes, quoting God's own words of mercy. God forgives, but that generation will die in the wilderness during forty years. Only Caleb and Joshua will enter.",
    v: [
      ["14:9", "Do not rebel against the LORD", "Joshua and Caleb name the real problem: not giants, but unbelief."],
      ["14:18-19", "Pardon, I pray", "Moses prays God's self-description from Exodus 34:6-7 back to Him."],
      ["14:24", "Because My servant Caleb has a different spirit", "Because Caleb had a different spirit and followed the LORD fully, God promised to bring him into the land he had explored."],
      ["14:34", "A year for each day", "Forty days of spying become forty years of wandering."],
    ],
    bg: [
      ["A year for each day", "Because the people refused to enter the land, God said they would wander forty years, a year for each of the forty days the spies explored it (14:34). Only Caleb, who had \"a different spirit,\" and Joshua would enter (14:24, 30). Hebrews 3:7-19 uses this as a warning against unbelief.", "strong", ["ashley", "wenham"]],
      ["Bread, not people", "\"They will be like bread for us\" is \"our bread\" in Hebrew (14:9). Joshua and Caleb meant that the enemy could be beaten as easily as eating bread. Tearing clothes was the way to show deep sorrow in those days (14:6). When the people wanted to go back to Egypt, Joshua and Caleb said not to be afraid, because the LORD was with them.", "good", ["cam_num_14", "ell_num_14"]],
    ],
    refs: [["HEB.3", "Hebrews 3:7-19", "Today, do not harden your hearts"], ["PSA.95", "Psalm 95:10-11", "For forty years I was angry with that generation"], ["JOS.14", "Joshua 14:6-14", "Caleb receives Hebron"]],
  },
  15: {
    intro: "God gives laws for offerings \"when you enter the land,\" a promise that the next generation will arrive. Unintentional sins can be atoned for, but sins done \"defiantly\" (with a high hand) cut a person off. A Sabbath-breaker is judged, and Israel is told to wear tassels to remember God's commands.",
    v: [
      ["15:2", "After you enter the land", "Right after the judgment, God speaks of the future."],
      ["15:30", "Defiantly", "Literally \"with a high hand,\" a shaking fist at God."],
      ["15:38-39", "Tassels", "Blue cords on the corners of garments, \"for you to look at, so that you may remember all the commandments of the LORD.\" Jesus wore them (Matthew 9:20, where \"fringe\" is this tassel)."],
    ],
    bg: [
      ["Blue from the sea", "The blue for the tassels' cord most likely came from a sea snail found along the coast of Israel and Lebanon. The dye was expensive, and kings wore blue (Esther 8:15). Every Israelite wore a thread of it, as part of a people who belonged to God.", "good", ["web_tekhelet"]],
      ["Tassels today", "Many Jewish people still wear tassels, called tzitzit, on a prayer shawl or on a garment under the shirt. They are there for the reason God gave: to look at and remember His commands (15:39).", "strong", ["web_tzitzit"]],
    ],
    w: [["צִיצִת", "tsitsit", "H6734", "tassel, fringe", "Israelites wore tassels with a blue cord on the corners of their clothes to remember God's commands (15:38-39). Jews still wear them on prayer shawls. The woman who was healed touched \"the fringe\" of Jesus' cloak (Matthew 9:20).", ["halot", "milgrom"]]],
    refs: [["MAT.9", "Matthew 9:20", "She touched the fringe of His cloak"], ["HEB.10", "Hebrews 10:26", "Sinning willfully"]],
  },
  16: {
    intro: "Korah, a Levite, with Dathan, Abiram and 250 leaders, rebels against Moses and Aaron: \"Everyone in the entire congregation is holy... Why then do you exalt yourselves above the assembly of the LORD?\" Moses proposes a test with censers of incense. The ground opens and swallows the rebels' households, and fire consumes the 250. When the people blame Moses, a plague breaks out, and Aaron runs with incense to stand between the dead and the living.",
    v: [
      ["16:3", "You have taken too much upon yourselves!", "Korah's words sound humble, but he wants the priesthood (16:10)."],
      ["16:13", "A land flowing with milk and honey", "Dathan and Abiram call Egypt the promised land."],
      ["16:48", "He stood between the living and the dead", "Aaron, the high priest, stops the plague, a picture of Christ's work."],
    ],
    bg: [
      ["The sons of Korah", "Korah led a rebellion against Moses and Aaron, and the ground swallowed the rebels (16:31-33). Yet \"the line of Korah did not die out\" (26:11). Their descendants became temple singers, and eleven psalms carry their name, including Psalm 42, \"As the deer pants for streams of water.\"", "strong", ["ashley", "cole"]],
      ["The way down to Sheol", "People in Israel spoke of the place of the dead as Sheol, somewhere down below the earth. Korah's group \"went down alive into Sheol\" (16:33). Their bronze fire pans were hammered flat and used to cover the altar (16:38-39). Everyone who came to worship could see them and remember.", "good", ["cam_num_16", "ell_num_16"]],
    ],
    refs: [["JUD.1", "Jude 1:11", "Perished in the rebellion of Korah"], ["NUM.26", "Numbers 26:11", "The line of Korah did not die out"]],
  },
  17: {
    intro: "To end the grumbling, God tells each tribe's leader to bring a staff, with Aaron's name on Levi's. They are left overnight before the ark. In the morning Aaron's staff has sprouted, budded, blossomed and produced ripe almonds. It is kept before the ark as a sign.",
    v: [
      ["17:5", "The staff belonging to the man I choose will sprout", "Life from a dead stick shows God's choice."],
      ["17:8", "Ripe almonds", "The almond is the first tree to bloom in spring. Its Hebrew name sounds like \"watchful.\""],
      ["17:10", "A sign for the rebellious", "Hebrews 9:4 says Aaron's staff was kept in the ark."],
    ],
    bg: [
      ["The rod that budded", "God settled who was His chosen priest: overnight Aaron's staff sprouted, blossomed and bore ripe almonds (17:8). It was kept before the ark as a sign (17:10; Hebrews 9:4). A dead stick bringing forth life showed God's choice.", "good", ["wenham", "ashley"]],
      ["A leader's staff", "Every man who led a tribe had a staff, a sign of his place, and his name could be written on it (17:2). The Hebrew word for staff also means tribe. Almond trees are the first to bloom in Israel, while other trees still sleep. Their Hebrew name is close to a word for watching or waking up.", "strong", ["cam_num_17", "pul_num_17"]],
    ],
    refs: [["HEB.9", "Hebrews 9:4", "Aaron's rod which budded"], ["JER.1", "Jeremiah 1:11-12", "A rod of almond; I am watching"]],
  },
  18: {
    intro: "God sets out the duties and portions of priests and Levites. They receive no land: \"I am your portion and your inheritance.\" The Levites receive the tithes of Israel and give a tenth of them to the priests.",
    v: [
      ["18:7", "A gift", "The priesthood is a gift, not a right to grab."],
      ["18:20", "I am your portion", "Their inheritance was God Himself. Psalm 16:5: \"The LORD is my chosen portion.\""],
      ["18:26", "A tithe of the tithe", "The Levites received Israel's tithes, but they too were to give a tenth of what they received as an offering to the LORD."],
    ],
    bg: [
      ["God as their inheritance", "The priests and Levites received no land. God told Aaron, \"I am your portion and your inheritance\" (18:20). They lived on the tithes of the people, and they in turn gave a tenth of what they received (18:26).", "good", ["ashley", "milgrom"]],
      ["Salt and promises", "\"It is a permanent covenant of salt\" (18:19) means a promise that lasts. Salt keeps food from spoiling, and people who ate salt together were bound as friends. Even a tiny bite of someone's food and salt meant that the two of you would not harm each other.", "good", ["cam_num_18", "jfb_num_18"]],
    ],
    refs: [["PSA.16", "Psalm 16:5", "The LORD is my portion"], ["1CO.9", "1 Corinthians 9:13-14", "Those who serve at the altar"]],
  },
  19: {
    intro: "The ashes of a red heifer, burned outside the camp with cedar, hyssop and scarlet, are mixed with water to cleanse anyone who has touched a dead body.",
    v: [
      ["19:2", "An unblemished red heifer", "A rare rite. Jewish tradition counted only a handful in all of history."],
      ["19:3", "Outside the camp", "Hebrews 13:12 notes Jesus suffered outside the gate."],
      ["19:11", "Touches the corpse", "Death is the great defilement. Jesus touched the dead and raised them (Luke 7:14)."],
    ],
    bg: [["The red heifer", "A red cow without defect was burned, and its ashes were mixed with water to cleanse anyone who had touched a dead body (19:2-9). Hebrews 9:13-14 contrasts these ashes, which cleansed the body, with the blood of Christ, which cleanses the conscience.", "good", ["wenham", "milgrom"]]],
    refs: [["HEB.9", "Hebrews 9:13-14", "The ashes of a heifer; how much more the blood of Christ"], ["LUK.7", "Luke 7:14", "He touched the coffin"]],
  },
  20: {
    intro: "Miriam dies at Kadesh. With no water, the people quarrel again. God tells Moses to speak to the rock, but Moses, angry, strikes it twice. Water comes out, but God tells Moses and Aaron they will not lead Israel into the land. Edom refuses Israel passage, and Aaron dies on Mount Hor.",
    v: [
      ["20:8", "Speak to the rock", "At Rephidim God told Moses to strike (Exodus 17:6); now He says speak."],
      ["20:10", "Must we bring you water", "God told Moses to speak to the rock. Instead Moses shouted: must we bring water out of this rock for you? and struck it twice, as if the power were his."],
      ["20:12", "You did not trust Me to show My holiness", "The sin was unbelief and dishonoring God before the people."],
      ["20:28", "Aaron died there on top of the mountain", "On Mount Hor, Moses removed Aaron's priestly garments and put them on his son Eleazar. Then Aaron died there on the mountaintop."],
    ],
    bg: [
      ["Why Moses could not enter", "God told Moses to speak to the rock, but he struck it twice and said, \"must we bring you water out of this rock?\" (20:10-11). God said he had not treated Him as holy (20:12). Readers differ on the main fault: disobeying, anger, or taking the credit. The same chapter records the deaths of Miriam and Aaron.", "good", ["ashley", "wenham", "cole"]],
      ["The King's Highway", "Moses asked Edom to let the people pass along \"the king's highway\" (20:17). This was a real trade road that ran north and south, east of the Dead Sea and the Jordan. Traders used it for thousands of years, and the Romans later paved a road along much of it. Edom said no.", "strong", ["web_kingshighway", "pul_num_20"]],
    ],
    refs: [["PSA.106", "Psalm 106:32-33", "Trouble came to Moses because of them"], ["DEU.32", "Deuteronomy 32:51-52", "Both of you broke faith with Me"]],
  },
  21: {
    intro: "Israel defeats the Canaanite king of Arad. Growing impatient, they complain about the manna, and God sends fiery serpents. When they confess, God tells Moses to make a bronze serpent on a pole: whoever looks at it lives. Israel then defeats Sihon king of the Amorites and Og king of Bashan.",
    v: [
      ["21:5", "We detest this wretched food!", "The people complained against God and Moses: there is no bread or water, and we detest this miserable food. They called God's daily gift of manna worthless."],
      ["21:8-9", "Looks at it, he will live", "Jesus said, \"Just as Moses lifted up the snake in the wilderness, so the Son of Man must be lifted up\" (John 3:14-15)."],
      ["21:14", "The Book of the Wars of the LORD", "An ancient book, now lost, that the writer quotes."],
    ],
    bg: [
      ["The bronze serpent", "When people bitten by snakes looked at the bronze serpent on a pole, they lived (21:8-9). Centuries later King Hezekiah destroyed it because people were burning incense to it, calling it Nehushtan (2 Kings 18:4). Jesus said, \"Just as Moses lifted up the snake in the wilderness... so the Son of Man must be lifted up\" (John 3:14).", "strong", ["wenham", "ashley"]],
      ["Copper country", "Israel was passing near the Arabah, a dry valley with old copper mines. At Timna, north of the Red Sea, archaeologists found a small copper snake with a gold-covered head in the ruins of a shrine. It isn't the snake that Moses made, but it shows that such things were made in that very area.", "strong", ["web_timna", "cam_num_21"]],
    ],
    refs: [["JHN.3", "John 3:14-15", "Moses lifted up the snake"], ["2KI.18", "2 Kings 18:4", "Hezekiah breaks the bronze serpent, which had become an idol"], ["1CO.10", "1 Corinthians 10:9", "Killed by snakes"]],
  },
  22: {
    intro: "Balak king of Moab, afraid of Israel, hires the prophet Balaam to curse them. God tells Balaam not to go, then allows him to go but say only what God says. On the way, Balaam's donkey sees the angel of the LORD with a sword and turns aside three times. God opens the donkey's mouth, and then Balaam's eyes.",
    v: [
      ["22:12", "You are not to curse this people, for they are blessed", "God's word to Abraham (Genesis 12:3) protects Israel."],
      ["22:28", "The LORD opened the donkey's mouth", "The animal sees more than the famous seer. 2 Peter 2:16 mentions it."],
      ["22:38", "The word that God puts in my mouth", "Balaam tells King Balak he has come, but he can only speak the word God puts in his mouth."],
    ],
    bg: [["Balaam outside the Bible", "An inscription found at Deir Alla in Jordan, written about 800 BC, tells of a vision of \"Balaam son of Beor, a seer of the gods.\" It is one of the few Bible figures named in a text from that region.", "strong", ["kitchen", "milgrom"]]],
    refs: [["2PE.2", "2 Peter 2:15-16", "Balaam loved the wages of unrighteousness"], ["REV.2", "Revelation 2:14", "The teaching of Balaam"]],
  },
  23: {
    intro: "Balak takes Balaam to high places to look at Israel's camp and curse them. Twice Balaam blesses instead: \"How can I curse those whom God has not cursed?\" and \"God is not a man, that He should lie.\"",
    v: [
      ["23:8", "How can I curse those whom God has not cursed?", "Balak hired Balaam to curse Israel. Balaam says: how can I curse those whom God has not cursed? No one can undo God's blessing."],
      ["23:19", "God is not a man, that He should lie", "God is not a human being, that He should lie, or a son of man, that He should change His mind. Has He said, and will He not do it?"],
      ["23:21", "The shout of the King is among them", "God sees no wrong He will punish in Israel. The LORD their God is with them, and the shout of a King is among them."],
    ],
    bg: [
      ["God does not change His mind", "Balak paid Balaam to curse Israel, but every time Balaam opened his mouth, a blessing came out. \"God is not a man, that He should lie\" (23:19). What God has promised, no one can reverse (23:20).", "good", ["ashley", "cole"]],
      ["Seven altars and a hired prophet", "A curse was thought to have real power, so a king might pay for one before a war. Balak built seven altars and moved Balaam from hill to hill, hoping for a better answer (23:1, 13, 27). A sevenfold gift was thought to please a god. Balaam could only say what God gave him.", "good", ["cam_num_23", "pul_num_22"]],
    ],
    refs: [["ROM.8", "Romans 8:31", "If God is for us, who can be against us?"], ["TIT.1", "Titus 1:2", "God, who cannot lie"]],
  },
  24: {
    intro: "The Spirit of God comes on Balaam and he blesses Israel a third time: \"How lovely are your tents, O Jacob.\" Balak is furious, but Balaam gives a fourth oracle: \"A star will come forth from Jacob, and a scepter will arise from Israel.\"",
    v: [
      ["24:5", "How lovely are your tents", "Seen from God's view, Israel is beautiful."],
      ["24:9", "Blessed are those who bless you and cursed are those who curse you", "Balaam's blessing repeats God's promise to Abraham (Genesis 12:3): blessed is everyone who blesses you, and cursed is everyone who curses you."],
      ["24:17", "A star will come forth from Jacob", "Fulfilled first in King David, and seen by many as pointing to the Messiah. Some connect it with the star of Bethlehem (Matthew 2:2)."],
    ],
    bg: [
      ["A star out of Jacob", "\"A star will come forth from Jacob, and a scepter will arise from Israel\" (24:17). Jewish readers long took this as pointing to a coming king, and in AD 132 the rebel leader Simon was called Bar Kokhba, \"son of the star.\" Christians connect it to the star at Jesus' birth (Matthew 2:2).", "good", ["wenham", "cole"]],
      ["A blessing over the tents", "Balaam looked down from the hills on the tribes camped below, and said, \"How lovely are your tents, O Jacob\" (24:5). Jewish people still say these words at the start of morning prayers in the synagogue. It is a surprise that a prayer used for so long came from a man who was hired to curse them.", "good", ["web_matovu", "cam_num_24"]],
    ],
    refs: [["MAT.2", "Matthew 2:2", "We saw His star"], ["REV.22", "Revelation 22:16", "The bright morning star"]],
  },
  25: {
    intro: "At Peor, Israelite men sin with Moabite women and join in worshiping their god, Baal of Peor. A plague kills 24,000. Phinehas, Aaron's grandson, stops it with zeal for God, and God gives him a covenant of peace and a lasting priesthood.",
    v: [
      ["25:1-3", "Israel joined in worshiping Baal of Peor", "What Balaam's curses could not do, temptation did. Revelation 2:14 says Balaam taught Balak this plan (see Numbers 31:16)."],
      ["25:11", "He was zealous for My sake among them", "Phinehas shared God's concern for His honor."],
      ["25:12", "My covenant of peace", "When Israel sinned with Moabite women and their gods, Phinehas acted to stop it. God gave him a covenant of peace, and Psalm 106:30-31 remembers his zeal."],
    ],
    bg: [
      ["Balaam's other plan", "Balaam could not curse Israel, but Numbers 31:16 says he advised the Midianites to lead Israel into idolatry and immorality at Peor. Revelation 2:14 recalls \"the teaching of Balaam.\" Phinehas's zeal stopped the plague (25:7-8).", "good", ["ashley", "wenham"]],
      ["Baal of Peor", "Peor was a mountain in Moab, and people there worshiped a god they called Baal, a name that means \"lord\" or \"master.\" Eating at a god's feast was a way of joining in the worship (25:2). Israel was camped at Shittim, across the Jordan from Jericho, almost at the end of the journey.", "good", ["cam_num_25", "ell_num_25"]],
    ],
    refs: [["1CO.10", "1 Corinthians 10:8", "Twenty-three thousand fell in one day"], ["PSA.106", "Psalm 106:28-31", "Phinehas stood up"], ["REV.2", "Revelation 2:14", "Balaam taught Balak"]],
  },
  26: {
    intro: "A second census of the new generation on the plains of Moab, by tribe: 601,730 men. None of those counted at Sinai remain except Caleb and Joshua. The land will be divided by tribe size and by lot.",
    v: [
      ["26:11", "The line of Korah did not die out", "Their descendants later wrote many Psalms (Psalms 42-49, 84-85, 87-88)."],
      ["26:64-65", "Not one was left except Caleb son of Jephunneh and Joshua son of Nun", "In the second census, not one man was left from the first count except Caleb and Joshua. God's word in 14:29-30 had come true."],
    ],
    why: "1 Corinthians 10:8 says 23,000 fell in one day, while Numbers 25:9 says 24,000 died in the plague. Readers ask how these fit.",
    views: [
      ["Different counts", "Most note that Paul says \"in one day,\" while Numbers gives the total of the whole plague.", ["cole"]],
      ["Rounded numbers", "Others suggest both are round figures for a number between 23,000 and 24,000.", ["ashley"]],
    ],
    differ: "One view says both numbers are exact, because Paul counts one day and Numbers counts the whole plague. The other says both are rounded.",
    common: "Both agree on the lesson Paul draws: these things happened as examples for us, so that we would not crave evil things.",
    bg: [["A new generation", "The second count gives 601,730 men (26:51), nearly the same as forty years before. But not one of the men counted at Sinai remained except Caleb and Joshua (26:64-65). God kept both His warning and His promise.", "good", ["ashley", "cole"]]],
    refs: [["NUM.1", "Numbers 1", "The first census"], ["NUM.14", "Numbers 14:29-30", "Your bodies will fall in this wilderness"]],
  },
  27: {
    intro: "The five daughters of Zelophehad ask for their father's land, since he had no sons. Moses brings their case to God, who says, \"The daughters of Zelophehad speak correctly,\" and makes a new law of inheritance. God then shows Moses the land from a mountain, and Joshua is commissioned as Moses' successor.",
    v: [
      ["27:4", "Why should the name of our father", "Mahlah, Noa, Hoglah, Milcah and Tirzah are each named."],
      ["27:7", "The daughters of Zelophehad speak correctly", "God sides with them and changes the inheritance law."],
      ["27:16-17", "Like sheep without a shepherd", "Moses' concern is for the people. Jesus uses the same words (Matthew 9:36)."],
      ["27:18", "A man with the Spirit in him", "God tells Moses to take Joshua, a man with the Spirit in him, and lay his hand on him before the priest and the people as the next leader."],
    ],
    bg: [
      ["The daughters of Zelophehad", "Five sisters asked for their father's land because he had no sons (27:1-4). Moses took the case to God, who said, \"The daughters of Zelophehad speak correctly\" (27:7), and made it law. The chapter ends with Joshua commissioned to lead after Moses.", "strong", ["wenham", "ashley"]],
      ["Daughters and land", "Land passed from father to sons. The five sisters were afraid that their father's name would be lost (27:4). The law that followed is short and clear: when there is no son, the daughter inherits (27:8). Then the order goes on to brothers and uncles, so that every farm stayed in the family it began with (27:9-11).", "good", ["cam_num_27", "pul_num_27"]],
    ],
    refs: [["JOS.17", "Joshua 17:3-6", "The daughters receive land"], ["MAT.9", "Matthew 9:36", "Like sheep without a shepherd"]],
  },
  28: {
    intro: "God sets out the regular offerings: daily morning and evening lambs, extra Sabbath offerings, the new-moon offerings, Passover and Unleavened Bread, and the Feast of Weeks.",
    v: [
      ["28:2", "At its appointed time", "Worship was steady and regular, not only when people felt like it."],
      ["28:3", "A regular burnt offering", "Each day two lambs were offered, one in the morning and one at evening. A daily rhythm of worship framed Israel's life."],
      ["28:26", "On the day of firstfruits", "The Feast of Weeks, later called Pentecost."],
    ],
    bg: [
      ["A calendar in the sky", "Israel's months followed the moon. When the thin new moon showed, a new month began, with trumpets and special offerings (10:10; 28:11). Anyone could look up and know that it was time to worship.", "strong", ["dict_new_moon", "dict_calendar"]],
      ["Adding it all up", "Count the daily, Sabbath, monthly and holiday offerings in chapters 28 and 29, and it comes to about 1,100 lambs a year. God was asking a people still living in tents to believe that they would one day have farms and big flocks in their own land.", "good", ["com_numbers_29_39"]],
    ],
    w: [["תָּמִיד", "tamid", "H8548", "continual, regular", "A lamb was offered every morning and every evening as \"a burnt offering\" (28:3-6). Later Jewish writings call this daily sacrifice simply \"the Tamid.\" Daniel speaks of its being taken away (Daniel 8:11).", ["halot", "milgrom"]]],
    refs: [["EXO.29", "Exodus 29:38-42", "The daily offering"], ["HEB.10", "Hebrews 10:11-12", "One sacrifice forever"]],
  },
  29: {
    intro: "The offerings for the seventh month: the Feast of Trumpets, the Day of Atonement and the eight days of the Feast of Booths, with a decreasing number of bulls each day, seventy in all.",
    v: [
      ["29:1", "A day for you to sound the trumpets", "Later called Rosh Hashanah, the Jewish New Year."],
      ["29:7", "Humble yourselves", "On the tenth day of the seventh month, the Day of Atonement, Israel was to hold a holy assembly, humble themselves and do no work (Leviticus 16)."],
      ["29:12-34", "Seventy bulls", "Some Jewish teachers connected the seventy bulls with the seventy nations of Genesis 10."],
    ],
    bg: [["Seventy bulls", "During the Feast of Booths, the number of bulls offered went down from thirteen on the first day to seven on the seventh, seventy in all (29:12-34). Jewish teachers later linked the seventy bulls with the seventy nations of Genesis 10, praying for the whole world.", "good", ["milgrom", "ashley"]]],
    refs: [["LEV.23", "Leviticus 23:23-43", "The fall feasts"], ["JHN.7", "John 7:2, 37", "The Feast of Booths"]],
  },
  30: {
    intro: "Rules about vows. A man must keep his word. A woman's vow could be cancelled by her father or husband on the day he heard it; if he said nothing, it stood.",
    v: [
      ["30:2", "He must not break his word", "Jesus later taught, \"Simply let your 'Yes' be 'Yes,' and your 'No,' No\" (Matthew 5:37)."],
      ["30:5", "The LORD will absolve her", "The law protected a woman who made a rash vow."],
      ["30:9", "Every vow a widow or divorced woman", "A woman heading her own home answered for her own vows."],
      ["30:15", "He will bear her iniquity", "A husband who cancels a vow late, not on the day he hears it, carries the blame himself."],
    ],
    bg: [["Vows in Israel", "A vow was a promise to God, often made in trouble: Hannah vowed a son to the LORD (1 Samuel 1:11), and Jephthah's rash vow ended in grief (Judges 11). These rules kept vows serious while protecting a household from a promise its head had not agreed to.", "good", ["wenham", "ashley"]]],
    w: [["neder", "NEH-der", "H5088", "vow, a promise made to God", "Used for promises of gifts, service or self-denial. A vow was voluntary, but once made it was binding.", ["halot"]]],
    refs: [["MAT.5", "Matthew 5:33-37", "Not to swear at all"], ["ECC.5", "Ecclesiastes 5:4-5", "Pay what you vow"]],
  },
  31: {
    intro: "Israel goes to war against Midian for leading them into sin at Peor. Balaam is killed. Moses rebukes the officers for sparing those who caused the sin. The plunder is divided between soldiers and the community, with a share given to God. Not one Israelite soldier is lost, and the officers bring a thank offering.",
    v: [
      ["31:8", "Balaam son of Beor with the sword", "The prophet who blessed Israel dies with Israel's enemies."],
      ["31:16", "Through the counsel of Balaam", "Moses says the Midianite women led Israel into sin by Balaam's advice. Revelation 2:14 remembers \"the teaching of Balaam.\""],
      ["31:49", "Not one of us is missing", "After the battle, the officers counted their men: not one was missing. In thanks they brought gold jewelry as an offering to the LORD."],
    ],
    bg: [
      ["The end of Balaam", "In the war against Midian, Israel killed Balaam son of Beor (31:8). The man who had blessed Israel with his mouth had worked against them in secret (31:16). 2 Peter 2:15 says he \"loved the wages of wickedness.\"", "good", ["ashley", "cole"]],
      ["Sharing what was won", "What was taken in the war was split in half between the ones who fought and the ones who stayed, with a part for God and the Levites (31:27-30). David made the same kind of rule later (1 Samuel 30:24-25). This is a hard chapter, and readers have long found it so.", "good", ["cam_num_31", "ell_num_31"]],
    ],
    refs: [["REV.2", "Revelation 2:14", "The teaching of Balaam"], ["NUM.25", "Numbers 25", "The sin at Peor"]],
  },
  32: {
    intro: "The tribes of Reuben and Gad, with half of Manasseh, ask to settle east of the Jordan, good land for their livestock. Moses fears a repeat of the spies' failure, but they promise to cross and fight with their brothers until the land is won. Moses agrees.",
    v: [
      ["32:7", "Why are you discouraging?", "Moses remembers what happened at Kadesh."],
      ["32:23", "Be assured that your sin will find you out", "A famous line. Failing to keep their word would be sin against the LORD."],
      ["32:31", "As the LORD has spoken to your servants, so we will do", "They keep their promise (Joshua 22:1-6)."],
    ],
    bg: [
      ["Your sin will find you out", "Reuben and Gad wanted to settle east of the Jordan. Moses agreed only if their men crossed over to fight with the other tribes, warning, \"Be assured that your sin will find you out\" (32:23). They kept their word (Joshua 22:1-4).", "good", ["wenham", "ashley"]],
      ["Good land for cattle", "Reuben and Gad had many animals, and the high land east of the Jordan was some of the best for grazing (32:1). A stone set up by King Mesha of Moab around 840 BC says that the men of Gad had lived in the land of Ataroth \"from of old.\" Ataroth is on the list in this chapter (32:34).", "strong", ["web_louvre_mesha", "web_mesha", "cam_num_32"]],
    ],
    refs: [["JOS.22", "Joshua 22:1-6", "The eastern tribes go home"], ["JOS.1", "Joshua 1:12-16", "They cross to fight"]],
  },
  33: {
    intro: "A list of Israel's journeys from Egypt to the plains of Moab, written down by Moses at God's command, about forty stopping places. God tells Israel to drive out the Canaanites and destroy their idols, or they will become \"thorns in your sides.\"",
    v: [
      ["33:2", "Moses recorded the stages of their journey", "A travel record, like the itineraries kept in other ancient kingdoms.", "good", ["kitchen"]],
      ["33:38", "In the fortieth year", "At 123 years old, on the first day of the fifth month."],
      ["33:55", "Thorns in your sides", "If Israel did not drive out the land's inhabitants, they would be like thorns in their eyes and sides. Judges 2:3 shows that it happened."],
    ],
    bg: [
      ["The journey written down", "Moses recorded every stage of the journey from Egypt to the plains of Moab, about forty stopping places (33:2). Many of the names cannot be located today, but the list shows a real journey remembered step by step, with God leading at every stop.", "good", ["kitchen", "ashley"]],
      ["Lists of a journey", "This chapter is a travel list, camp by camp. The old Greek Bible calls each stop a \"station.\" A list like this helped people remember, and each name could bring back a story. Some of the places are known, such as Rameses in Egypt and Ezion-geber on the Red Sea (33:3, 35). Many others are still being looked for.", "good", ["cam_num_33", "pul_num_33"]],
    ],
    refs: [["JDG.2", "Judges 2:1-3", "They will become thorns"], ["DEU.8", "Deuteronomy 8:2", "Remember all the way the LORD has led you"]],
  },
  34: {
    intro: "God describes the borders of the promised land on every side and names one leader from each tribe to help Eleazar and Joshua divide it.",
    v: [
      ["34:2", "The land of Canaan according to its borders", "God gives precise boundaries for His promise."],
      ["34:3", "The Salt Sea", "The Dead Sea, so salty nothing lives in it."],
      ["34:5", "The brook of Egypt", "Usually identified with the Wadi el-Arish in northern Sinai, the traditional border with Egypt."],
      ["34:17", "Eleazar the priest and Joshua", "God named Eleazar the priest and Joshua to divide the land for Israel, the new generation of leaders."],
      ["34:19", "Caleb", "Caleb, now about 80, is named for Judah."],
    ],
    bg: [
      ["Borders and promise", "These borders stretch from the Wadi of Egypt to Lebanon and the land near Hamath. Israel held land this wide only under David and Solomon. The boundaries describe what God gave, even when the people did not fully take it.", "good", ["wenham", "ashley"]],
      ["An old border", "Before Israel was a nation, Egypt ruled this land for hundreds of years and called it Canaan too. The \"brook of Egypt\" is a dry riverbed south of Gaza (34:5). The \"Salt Sea\" is the Dead Sea, and the \"Great Sea\" is the Mediterranean (34:3, 6).", "good", ["cam_num_34", "web_canaan"]],
    ],
    refs: [["1KI.4", "1 Kings 4:21, 25", "Solomon's kingdom"], ["EZK.47", "Ezekiel 47:13-21", "The borders in Ezekiel's vision"], ["JOS.14", "Joshua 14:1", "Eleazar and Joshua divide the land"]],
  },
  35: {
    intro: "The Levites receive forty-eight towns with pasturelands throughout Israel. Six of them are cities of refuge, where someone who killed a person by accident could flee and be safe from the avenger until a fair trial. Murder, proven by more than one witness, must be punished, because blood defiles the land.",
    v: [
      ["35:11", "Cities of refuge", "Three on each side of the Jordan, so that none was too far away."],
      ["35:25", "Until the death of the high priest", "The high priest's death set the manslayer free, which many see as a picture of Christ."],
      ["35:30", "More than one witness", "Deuteronomy 19:15 and Jesus (Matthew 18:16) repeat this principle."],
    ],
    bg: [
      ["Cities of refuge", "Six cities were set apart where someone who killed another by accident could flee from the avenger (35:11-15). He was safe there until the death of the high priest (35:25, 28). Hebrews 6:18 speaks of believers who \"have taken refuge\" in God's hope.", "strong", ["wenham", "cole"]],
      ["A time before police", "There were no police then. If someone was killed, the closest relative was expected to act, and an accident could start a long fight between families. These towns gave everyone time to cool down until there was a trial (35:12). Two witnesses or more were needed, and money could not buy a killer's way out (35:30-31).", "good", ["cam_num_35", "ell_num_35"]],
    ],
    refs: [["JOS.20", "Joshua 20", "The cities of refuge named"], ["HEB.6", "Hebrews 6:18", "We who have fled to take hold of the hope set before us"], ["DEU.19", "Deuteronomy 19:1-13", "Cities of refuge"]],
  },
  36: {
    intro: "The leaders of Manasseh point out that if Zelophehad's daughters marry outside the tribe, the land will pass to another tribe. God rules that heiresses marry within their father's tribe, and the daughters do so. The book ends on the plains of Moab by the Jordan, opposite Jericho.",
    v: [
      ["36:5", "The tribe of the sons of Joseph speaks correctly", "God hears both sides and refines the law."],
      ["36:10", "As the LORD had commanded Moses", "Zelophehad's daughters did just as the LORD commanded Moses and married men from their father's tribe, so their land stayed in the tribe."],
      ["36:13", "By the Jordan across from Jericho", "The book ends at the edge of the promise."],
    ],
    bg: [["Keeping land in the tribe", "Leaders of Zelophehad's tribe worried that the land would pass to another tribe if the daughters married outside it. Moses ruled that they marry within their tribe, and they did (36:6-12). The book ends with the people on the edge of the promised land.", "good", ["ashley", "wenham"]]],
    refs: [["NUM.27", "Numbers 27:1-11", "The daughters' first request"], ["JOS.17", "Joshua 17:3-6", "They receive their land"]],
  },
});

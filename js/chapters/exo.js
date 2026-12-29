// Exodus chapter notes (Exodus 14 has full notes in notes.js).
import { makeBook } from "./make.js";

const sources = {
  web_haggadah: { text: "I Was Redeemed From Egypt, My Jewish Learning", url: "https://www.myjewishlearning.com/article/i-was-redeemed-from-egypt/" },
  com_exodus_12_39: { text: "Commentaries on Exodus 12:39, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/exodus/12-39.htm" },
  dict_passover: { text: "Bible dictionaries on \"Passover\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/p/passover.htm" },
  com_exodus_12_22: { text: "Commentaries on Exodus 12:22, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/exodus/12-22.htm" },
  dict_hyssop: { text: "Bible dictionaries on \"Hyssop\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/h/hyssop.htm" },
  stuart: "Douglas K. Stuart, Exodus, New American Commentary 2 (Broadman & Holman, 2006).",
  cole: "R. Alan Cole, Exodus, Tyndale Old Testament Commentaries (InterVarsity Press, 1973).",
  durham: "John I. Durham, Exodus, Word Biblical Commentary 3 (Word, 1987).",
  hoffmeier: "James K. Hoffmeier, Israel in Egypt: The Evidence for the Authenticity of the Exodus Tradition (Oxford University Press, 1997).",
  kitchen: "K. A. Kitchen, On the Reliability of the Old Testament (Eerdmans, 2003).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  anet: "James B. Pritchard, ed., Ancient Near Eastern Texts Relating to the Old Testament, 3rd ed. (Princeton University Press, 1969).",
  web_hyksos: { text: "Hyksos, Wikipedia", url: "https://en.wikipedia.org/wiki/Hyksos" },
  bar_exo_1: { text: "Barnes' Notes on Exodus 1, Bible Hub", url: "https://biblehub.com/commentaries/barnes/exodus/1.htm" },
  cam_exo_2: { text: "Cambridge Bible for Schools and Colleges on Exodus 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/2.htm" },
  ben_exo_3: { text: "Benson Commentary on Exodus 3, Bible Hub", url: "https://biblehub.com/commentaries/benson/exodus/3.htm" },
  cam_exo_3: { text: "Cambridge Bible for Schools and Colleges on Exodus 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/3.htm" },
  cam_exo_4: { text: "Cambridge Bible for Schools and Colleges on Exodus 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/4.htm" },
  cam_exo_5: { text: "Cambridge Bible for Schools and Colleges on Exodus 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/5.htm" },
  web_absences: { text: "British Museum on Google Arts & Culture, Limestone ostrakon with a register of workmen's absences", url: "https://artsandculture.google.com/asset/limestone-ostrakon-with-a-register-of-workmen-s-absences/NQH9qIBqeBg6Pg" },
  cam_exo_6: { text: "Cambridge Bible for Schools and Colleges on Exodus 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/6.htm" },
  cam_exo_7: { text: "Cambridge Bible for Schools and Colleges on Exodus 7, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/7.htm" },
  cam_exo_8: { text: "Cambridge Bible for Schools and Colleges on Exodus 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/8.htm" },
  pul_exo_9: { text: "Pulpit Commentary on Exodus 9, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/exodus/9.htm" },
  cam_exo_10: { text: "Cambridge Bible for Schools and Colleges on Exodus 10, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/10.htm" },
  cam_exo_11: { text: "Cambridge Bible for Schools and Colleges on Exodus 11, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/11.htm" },
  cam_exo_13: { text: "Cambridge Bible for Schools and Colleges on Exodus 13, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/13.htm" },
  cam_exo_15: { text: "Cambridge Bible for Schools and Colleges on Exodus 15, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/15.htm" },
  cam_exo_16: { text: "Cambridge Bible for Schools and Colleges on Exodus 16, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/16.htm" },
  cam_exo_17: { text: "Cambridge Bible for Schools and Colleges on Exodus 17, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/17.htm" },
  cam_exo_18: { text: "Cambridge Bible for Schools and Colleges on Exodus 18, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/18.htm" },
  cam_exo_19: { text: "Cambridge Bible for Schools and Colleges on Exodus 19, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/19.htm" },
  cam_exo_21: { text: "Cambridge Bible for Schools and Colleges on Exodus 21, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/21.htm" },
  cam_exo_22: { text: "Cambridge Bible for Schools and Colleges on Exodus 22, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/22.htm" },
  web_yavne: { text: "Yavne-Yam ostracon, Wikipedia", url: "https://en.wikipedia.org/wiki/Yavne-Yam_ostracon" },
  cam_exo_23: { text: "Cambridge Bible for Schools and Colleges on Exodus 23, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/23.htm" },
  ell_exo_23: { text: "Ellicott's Commentary on Exodus 23, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/exodus/23.htm" },
  cam_exo_24: { text: "Cambridge Bible for Schools and Colleges on Exodus 24, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/24.htm" },
  cam_exo_25: { text: "Cambridge Bible for Schools and Colleges on Exodus 25, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/25.htm" },
  cam_exo_26: { text: "Cambridge Bible for Schools and Colleges on Exodus 26, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/26.htm" },
  cam_exo_27: { text: "Cambridge Bible for Schools and Colleges on Exodus 27, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/27.htm" },
  cam_exo_28: { text: "Cambridge Bible for Schools and Colleges on Exodus 28, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/28.htm" },
  cam_exo_29: { text: "Cambridge Bible for Schools and Colleges on Exodus 29, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/29.htm" },
  pul_exo_29: { text: "Pulpit Commentary on Exodus 29, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/exodus/29.htm" },
  cam_exo_30: { text: "Cambridge Bible for Schools and Colleges on Exodus 30, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/30.htm" },
  cam_exo_31: { text: "Cambridge Bible for Schools and Colleges on Exodus 31, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/31.htm" },
  cam_exo_32: { text: "Cambridge Bible for Schools and Colleges on Exodus 32, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/32.htm" },
  cam_exo_33: { text: "Cambridge Bible for Schools and Colleges on Exodus 33, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/33.htm" },
  pul_exo_34: { text: "Pulpit Commentary on Exodus 34, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/exodus/34.htm" },
  cam_exo_34: { text: "Cambridge Bible for Schools and Colleges on Exodus 34, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/34.htm" },
  jfb_exo_31: { text: "Jamieson, Fausset and Brown Commentary on Exodus 31, Bible Hub", url: "https://biblehub.com/commentaries/jfb/exodus/31.htm" },
  cam_exo_35: { text: "Cambridge Bible for Schools and Colleges on Exodus 35, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/35.htm" },
  cam_exo_36: { text: "Cambridge Bible for Schools and Colleges on Exodus 36, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/36.htm" },
  bar_exo_38: { text: "Barnes' Notes on Exodus 38, Bible Hub", url: "https://biblehub.com/commentaries/barnes/exodus/38.htm" },
  cam_exo_40: { text: "Cambridge Bible for Schools and Colleges on Exodus 40, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/exodus/40.htm" },
  web_purple: { text: "N. Sukenik and others, a study of dyed cloth from Timna, PLOS ONE (2021)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7842898" },
  web_sinaiticus: { text: "Codex Sinaiticus, Smithsonian National Museum of Asian Art", url: "https://asia-archive.si.edu/exhibition/codex-sinaiticus/" },
  web_sinailib: { text: "The oldest continuously operating library in the world, Aleteia (2019)", url: "https://aleteia.org/2019/08/19/the-oldest-continuously-operating-library-in-the-world-is-in-an-egyptian-monastery/" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["stuart", "cole"] }, {
  1: {
    intro: "Jacob's family of seventy grows into a great people in Egypt. A new king who did not know Joseph enslaves them, forcing them to build store cities. When they keep multiplying, he orders the Hebrew midwives to kill the baby boys. The midwives fear God and refuse, so Pharaoh orders every Hebrew boy thrown into the Nile.",
    v: [
      ["1:7", "Fruitful and increased rapidly; they multiplied", "The words of God's blessing at creation (Genesis 1:28) and to Abraham are coming true, even in slavery."],
      ["1:8", "A new king, who did not know Joseph", "A change of dynasty. The new ruler sees Israel as a threat, not a gift."],
      ["1:11", "Pithom and Raamses", "Store cities in the eastern Nile Delta, built with forced labor."],
      ["1:17", "The midwives feared God", "Shiphrah and Puah are named, while the mighty Pharaoh is not. God blesses them with families of their own (1:21)."],
    ],
    bg: [
      ["Bricks and forced labor", "Egyptian tomb paintings, such as the tomb of Rekhmire (about 1450 BC), show foreign workers making bricks under taskmasters. The city of Pi-Ramesses in the Delta matches the name Raamses.", "strong", ["hoffmeier", "kitchen"]],
      ["A king who didn't know Joseph", "Foreign rulers called the Hyksos, who came from the lands around Canaan, had once controlled northern Egypt. When Egyptian kings drove them out, about 1550 BC, foreigners in the Delta were looked on with fear. Many think this is the background to a new king who worried that Israel might join Egypt's enemies (1:10). The Bible doesn't name him.", "good", ["web_hyksos", "bar_exo_1"]],
    ],
    why: "When did the exodus happen? The Bible gives clues that point to different centuries, and scholars weigh them differently.",
    views: [
      ["About 1446 BC", "1 Kings 6:1 says Solomon began the temple 480 years after the exodus, which points to about 1446 BC. Judges 11:26 gives a long time in the land as well.", ["stuart"]],
      ["About 1260 BC", "Others note that the city of Raamses (1:11) was built under Ramesses II in the 1200s BC, and read the 480 years as twelve generations of 40 years.", ["kitchen", "hoffmeier"]],
    ],
    differ: "The two dates are almost 200 years apart. One view counts the 480 years in 1 Kings 6:1 as exact. The other goes by the city named in Exodus 1:11 and reads 480 as a round number.",
    common: "Both views hold that Israel really was enslaved in Egypt and that God really brought them out. The date changes the setting, not the story.",
    refs: [["ACT.7", "Acts 7:17-19", "The people increased and multiplied in Egypt"], ["GEN.15", "Genesis 15:13-14", "Your descendants will be enslaved"], ["HEB.11", "Hebrews 11:23", "By faith Moses was hidden by his parents"]],
  },
  2: {
    intro: "A Levite mother hides her baby boy, then places him in a basket among the reeds of the Nile. Pharaoh's daughter finds him, his sister Miriam arranges for his own mother to nurse him, and the princess names him Moses. Grown up, Moses kills an Egyptian who was beating a Hebrew and flees to Midian, where he marries Zipporah. Meanwhile Israel cries out, and God hears.",
    v: [
      ["2:3", "A papyrus basket", "The same Hebrew word as Noah's ark (tevah). Again God saves through the waters."],
      ["2:10", "Moses", "The name sounds like the Hebrew for \"drawn out\" and is also an Egyptian name element meaning \"born of,\" as in Thutmose."],
      ["2:11-12", "He struck down the Egyptian", "Moses acts on his own strength and has to run. God will later send him in His strength."],
      ["2:24-25", "God heard... He remembered His covenant... God saw... God saw the Israelites and took notice", "Four verbs show God is about to act on His covenant with Abraham, Isaac and Jacob."],
    ],
    bg: [
      ["A basket on the river", "Moses' mother made a basket of papyrus reeds and sealed it with tar and pitch (2:3). A Mesopotamian legend tells of King Sargon of Akkad being set adrift in a reed basket as a baby too, so the custom of saving a child this way was known. In Moses' case, God was at work through a mother's courage and a princess's pity.", "strong", ["hoffmeier", "kitchen"]],
      ["Moses in Midian", "Midian was a land of shepherds, east of the Gulf of Aqaba and perhaps in Sinai. The Midianites came from Abraham too, through Keturah (Genesis 25:2). Moses had grown up at a palace and now watered sheep. Forty years with flocks in the desert taught him the land that he would later lead Israel through (Acts 7:30).", "good", ["cam_exo_2"]],
    ],
    w: [["תֵּבָה", "tevah", "H8392", "basket, ark", "The same word is used for Noah's ark and found only in these two stories. In both, God saves through a sealed vessel on the water.", ["halot", "stuart"]]],
    refs: [["HEB.11", "Hebrews 11:24-27", "By faith Moses, when he was grown, refused to be called the son of Pharaoh's daughter"], ["ACT.7", "Acts 7:20-29", "Stephen tells Moses' early life"]],
  },
  3: {
    intro: "Moses, now a shepherd for forty years, sees a bush burning but not burned up on Horeb, the mountain of God. God calls to him from the bush, tells him to remove his sandals, and sends him to Pharaoh to bring Israel out. When Moses asks God's name, God answers, \"I AM WHO I AM.\"",
    v: [
      ["3:5", "Holy ground", "The ground is holy because God is there."],
      ["3:7", "I have indeed seen the affliction of My people in Egypt", "God sees, hears, knows and comes down to rescue."],
      ["3:11-12", "Who am I?", "Moses' question about himself gets an answer about God: \"I will surely be with you.\""],
      ["3:14", "I AM WHO I AM", "God names Himself as the One who simply is, unchanging and needing no one. Jesus says, \"Before Abraham was born, I am\" (John 8:58)."],
      ["3:21-22", "You will not go away empty-handed", "Israel will leave with the Egyptians' silver and gold, as God told Abraham (Genesis 15:14)."],
    ],
    bg: [
      ["Take off your sandals", "Servants came before a master barefoot, and people took off their shoes in a holy place, as many still do. The name God gives, \"I AM WHO I AM\" (3:14), is linked with the Hebrew verb \"to be.\" In Egypt, gods had many names and images. Israel's God gives a name that no image could picture.", "strong", ["ben_exo_3", "cam_exo_3"]],
      ["The oldest whole New Testament", "The monastery at the foot of the traditional Mount Sinai has one of the oldest libraries in the world. In the 1800s a Bible copied by hand in the 300s became known there, called Codex Sinaiticus. It has the oldest complete New Testament we know of. Most of it is now in London, and a few pages are still at the monastery.", "strong", ["web_sinaiticus", "web_sinailib"]],
    ],
    w: [["יהוה", "YHWH (often written Yahweh; \"the LORD\" in most Bibles)", "H3068", "the LORD, God's personal name", "Connected to the verb \"to be\" in 3:14. Out of reverence Jews read it aloud as Adonai, \"Lord,\" which is why many Bibles print LORD in small capitals.", ["halot", "durham"]]],
    why: "What does God's name \"I AM WHO I AM\" mean exactly? The Hebrew verb can be read as present or future.",
    views: [
      ["The self-existent One", "Many read it as God's eternal, self-existent being: He is, and depends on no one.", ["cole"]],
      ["I will be who I will be", "Others stress the future sense: God will show who He is by what He does, and He will be with His people (3:12).", ["durham", "stuart"]],
    ],
    differ: "One view says the name tells us what God is: He has always been, and He needs no one. The other says it is a promise: He will be with His people, and they will see who He is.",
    common: "All agree that God reveals His personal name to Israel, and that He is both beyond everything and present with His people.",
    refs: [["JHN.8", "John 8:58", "Before Abraham was born, I am"], ["ACT.7", "Acts 7:30-34", "The angel in the flame of fire in the bush"], ["MRK.12", "Mark 12:26", "The God of Abraham, Isaac and Jacob"]],
  },
  4: {
    intro: "Moses still objects. God gives him signs (a staff that becomes a snake, a hand made leprous and healed, water turned to blood) and answers his excuse about speech. When Moses asks God to send someone else, God sends Aaron to speak for him. On the way to Egypt, a strange episode happens with Zipporah and circumcision. The elders of Israel believe and worship.",
    v: [
      ["4:11", "Who gave man his mouth?", "God made Moses' mouth, and He will be with it."],
      ["4:13", "Please, Lord, send someone else", "Moses' real problem is unwillingness, and God's anger burns, yet He still provides Aaron."],
      ["4:21-23", "Israel is My firstborn son", "God calls the whole nation His firstborn son. If Pharaoh will not let God's son go, Pharaoh's firstborn will die."],
      ["4:31", "They bowed down and worshiped", "When the people hear that God has seen their affliction, they believe."],
    ],
    why: "God says, \"I will harden his heart\" (4:21), yet elsewhere Pharaoh hardens his own heart (8:15). Readers ask how both can be true.",
    views: [
      ["Both together", "Many note that the first plagues say Pharaoh hardened his own heart, and only later that God hardened it. God confirmed the choice Pharaoh kept making.", ["cole", "stuart"]],
      ["God's sovereign purpose", "Others stress that God announced the hardening beforehand to show His power (Romans 9:17-18), while Pharaoh remained fully responsible.", ["durham"]],
    ],
    differ: "The question is who acted first. One view says Pharaoh hardened himself, and God then confirmed it. The other says God had planned it from the start, and Pharaoh was still to blame.",
    common: "All agree that Pharaoh was responsible for his actions and that God used even his stubbornness to show His glory and save His people.",
    bg: [
      ["A staff and a snake", "Moses' shepherd's staff becomes a snake and then a staff again (4:2-4). Pharaoh wore the cobra on his crown as a sign of royal power. In Moses' hand, the snake is under God's control.", "good", ["hoffmeier", "stuart"]],
      ["God's rescue plan has a spokesman", "Moses says that he is slow of speech (4:10), so his brother Aaron will speak for him. A king's messenger in the ancient world spoke his master's exact words and carried a staff as a sign of authority. Moses goes to Pharaoh the same way, with God's words and God's staff. Israel is called God's firstborn son (4:22).", "good", ["cam_exo_4"]],
    ],
    w: [["מַטֶּה", "matteh", "H4294", "staff, rod", "An ordinary shepherd's stick that becomes \"the staff of God\" (4:20), used to bring the plagues and part the sea.", ["halot", "durham"]]],
    refs: [["ROM.9", "Romans 9:17-18", "For this very purpose I raised you up"], ["EXO.8", "Exodus 8:15", "Pharaoh hardened his heart"], ["HOS.11", "Hosea 11:1", "Out of Egypt I called My son"]],
  },
  5: {
    intro: "Moses and Aaron ask Pharaoh to let Israel go worship in the wilderness. Pharaoh answers, \"Who is the LORD that I should obey His voice?\" and makes the work harder: the slaves must find their own straw but make the same number of bricks. The Hebrew foremen blame Moses, and Moses complains to God.",
    v: [
      ["5:2", "Who is the LORD?", "The rest of the plagues answer Pharaoh's question (7:5)."],
      ["5:7", "Straw for making bricks", "Straw helped mud bricks hold together. Gathering their own straw made the quota nearly impossible."],
      ["5:22-23", "Why have You brought trouble upon this people?", "Things get worse before they get better. Moses brings his honest complaint to God."],
    ],
    bg: [
      ["Brick quotas", "An Egyptian leather scroll from the reign of Ramesses II records brick quotas for work teams, and letters complain of missing straw.", "strong", ["kitchen", "hoffmeier"]],
      ["Time off to worship", "Moses first asks for three days in the wilderness to hold a feast (5:1-3). A work record from Egypt, written about 1250 BC, lists why each man was away: sickness, a death in the family, even \"his festival.\" So it wasn't a strange request. Pharaoh was treated as a god himself. His question, \"Who is the LORD?\" (5:2), is the one the plagues will answer.", "strong", ["cam_exo_5", "web_absences"]],
    ],
    refs: [["EXO.6", "Exodus 6:1", "Now you shall see what I will do"], ["PSA.13", "Psalm 13:1-2", "How long, O LORD?"]],
  },
  6: {
    intro: "God answers Moses: \"Now you will see what I will do to Pharaoh.\" He repeats His covenant name and gives seven \"I will\" promises: to bring out, deliver, redeem, take Israel as His people, be their God, bring them in and give them the land. The people are too crushed to listen. A family record of Moses and Aaron follows.",
    v: [
      ["6:3", "By My name the LORD I did not make Myself known to them", "The patriarchs used the name LORD, so many take this to mean they had not yet experienced all that the name means: God keeping His promise in action.", "debated", ["cole", "stuart"]],
      ["6:6-7", "I will redeem you with an outstretched arm", "Redeem means to buy back or rescue a relative. God acts as Israel's kinsman."],
      ["6:9", "Broken spirits and cruel bondage", "Crushed spirits cannot always hear good news at first. God keeps working."],
    ],
    bg: [
      ["\"By My name the LORD\"", "God tells Moses that the patriarchs knew Him as God Almighty, \"but by My name the LORD I did not make Myself known to them\" (6:3). Yet Genesis uses the name often. Many explain that the patriarchs knew the name but had not yet seen all it meant, which God would now show by rescuing Israel.", "good", ["stuart", "durham"]],
      ["Moses and Aaron's family", "The family list in this chapter stops the story to tell us who Moses and Aaron are: men from the tribe of Levi. Israel's priests would all come from Aaron. Family lists did the work that papers do today. They showed who had the right to speak and serve.", "strong", ["cam_exo_6"]],
    ],
    w: [["יְהוָה", "YHWH", "H3068", "the LORD", "God's personal name, linked to \"I AM WHO I AM\" (3:14). Most English Bibles print it as LORD in capital letters, following the Jewish custom of not pronouncing it aloud.", ["halot", "cole"]]],
    refs: [["JER.31", "Jeremiah 31:33", "I will be their God, and they will be My people"], ["2CO.6", "2 Corinthians 6:16", "I will be their God"]],
  },
  7: {
    intro: "God sends Moses, now 80, and Aaron, 83, back to Pharaoh. Aaron's staff becomes a serpent and swallows the magicians' staffs. Then the first plague: Aaron strikes the Nile and the water turns to blood. The magicians copy it, and Pharaoh's heart is hardened.",
    v: [
      ["7:5", "The Egyptians will know that I am the LORD", "The plagues are not only judgment; they are revelation, even for Egypt."],
      ["7:12", "But Aaron's staff swallowed up the other staffs", "The serpent was a symbol of Pharaoh's own power on his crown."],
      ["7:20", "The Nile, and all the water was turned to blood", "The river that was Egypt's life, and where Israel's babies were drowned, becomes death."],
    ],
    bg: [
      ["The plagues and Egypt's gods", "Egypt worshiped the Nile's flooding (Hapi), frogs (Heqet), cattle (Apis, Hathor) and the sun (Ra). Exodus 12:12 says God executed judgment \"against all the gods of Egypt.\"", "good", ["hoffmeier", "stuart"]],
      ["The river everyone needed", "Nearly all of Egypt's people lived along the Nile. They drank from it, fished in it, traveled on it and watered their fields with it. When it turned to blood and the fish died (7:20-21), every home was touched. The magicians could copy the sign, but they couldn't undo it.", "strong", ["cam_exo_7"]],
    ],
    refs: [["EXO.12", "Exodus 12:12", "Against all the gods of Egypt"], ["REV.16", "Revelation 16:4", "The rivers became blood"], ["2TI.3", "2 Timothy 3:8", "Jannes and Jambres opposed Moses"]],
  },
  8: {
    intro: "Three more plagues: frogs, then gnats from the dust, then swarms of flies. The magicians can copy the frogs but not the gnats, and they say, \"This is the finger of God.\" From the flies on, God makes a distinction: the land of Goshen, where Israel lives, is spared. Pharaoh promises to let the people go, then changes his mind.",
    v: [
      ["8:10", "Tomorrow", "Pharaoh chooses one more night with the frogs, so that he will know \"there is no one like the LORD our God.\""],
      ["8:19", "The finger of God", "The magicians admit defeat. Jesus later says He casts out demons \"by the finger of God\" (Luke 11:20)."],
      ["8:22-23", "A distinction", "God separates His people from Egypt in the plagues."],
    ],
    bg: [
      ["Judgment on Egypt's gods", "God said the plagues would judge \"all the gods of Egypt\" (12:12). Egyptians honored the Nile as life-giving, and a frog-headed goddess, Heqet, was linked with birth. Frogs swarming every house became a curse, not a blessing.", "good", ["hoffmeier", "stuart"]],
      ["\"This is the finger of God\"", "Egypt's magicians were learned priests who read old books of spells. They copied the first two plagues but failed at the third, and told Pharaoh, \"This is the finger of God\" (8:19). From the fourth plague on, Goshen, where Israel lived, was left alone (8:22). No one could call it chance.", "scripture", ["cam_exo_8"]],
    ],
    refs: [["LUK.11", "Luke 11:20", "By the finger of God"], ["PSA.105", "Psalm 105:30-31", "Their land teemed with frogs"]],
  },
  9: {
    intro: "A deadly disease strikes Egypt's livestock, then boils break out on people and animals, then the worst hailstorm in Egypt's history. Israel's animals and land are spared. Some Egyptians who fear the word of the LORD bring their servants and cattle indoors. Pharaoh admits, \"This time I have sinned,\" but hardens his heart again.",
    v: [
      ["9:16", "That I might display My power to you", "Paul quotes this in Romans 9:17: God raised Pharaoh up so His name would be proclaimed in all the earth."],
      ["9:20", "Those who feared the word of the LORD", "Some Egyptians believe God's warning and are protected."],
      ["9:27", "I have sinned", "Words of confession without real change."],
    ],
    bg: [
      ["Livestock and hail", "Egyptians held some animals sacred, such as the Apis bull. The plague on livestock struck Egypt's herds but not Israel's (9:6). Heavy hail is rare in Egypt, so \"the worst hail that has ever fallen on Egypt\" (9:18) would be terrifying.", "good", ["hoffmeier", "kitchen"]],
      ["When did this happen?", "The hail ruined the flax and the barley but not the wheat, which comes up later (9:31-32). In Egypt that points to about January or February. It's a small detail from someone who knew the farming year there. The plagues seem to have stretched over several months, ending in spring at Passover.", "good", ["pul_exo_9"]],
    ],
    w: [["כָּבֵד", "kaved", "H3513", "to be heavy, hardened", "Pharaoh's heart was \"heavy.\" Egyptians pictured a person's heart being weighed after death; a heavy heart was a guilty one. Exodus says Pharaoh hardened his heart, and God hardened it too.", ["halot", "hoffmeier"]]],
    refs: [["ROM.9", "Romans 9:17", "For this very purpose I raised you up"], ["REV.16", "Revelation 16:21", "Huge hailstones from heaven"]],
  },
  10: {
    intro: "Locusts cover Egypt and eat every green thing the hail left. Then a thick darkness lies over Egypt for three days, but all Israel has light in their homes. Pharaoh offers to let the men go, then the families, but not the flocks. Moses refuses: \"Not a hoof will be left behind.\" Pharaoh threatens to kill Moses if he sees him again.",
    v: [
      ["10:2", "Tell your children and grandchildren", "The plagues are to be told to future generations."],
      ["10:21-23", "A palpable darkness", "A blow against Ra, Egypt's sun god. \"Yet all the Israelites had light in their dwellings.\""],
      ["10:26", "Not a hoof", "Pharaoh offered to let the people go if they left their animals. Moses refuses: not a hoof will be left behind. He will not accept half-obedience."],
    ],
    bg: [
      ["Darkness over the sun god's land", "Egypt's chief god was Ra, the sun, and Pharaoh was called the son of Ra. Three days of darkness so thick it could be felt (10:21-23) showed that the sun was under the LORD's command, while Israel had light in their homes.", "good", ["hoffmeier", "stuart"]],
      ["What locusts can do", "A great swarm of locusts can darken the sky and eat every green thing in its path. Travelers in Egypt in the 1700s and 1800s watched swarms blow in from the desert. The hail had already ruined the barley (9:31), so losing the wheat too meant a hungry year for everyone.", "strong", ["cam_exo_10"]],
    ],
    refs: [["JOL.2", "Joel 2:1-11", "A day of darkness and gloom"], ["REV.9", "Revelation 9:3", "Locusts came upon the earth"]],
  },
  11: {
    intro: "God tells Moses one more plague is coming: at midnight every firstborn in Egypt will die, from Pharaoh's son to the slave girl's and the cattle. Israel is to ask their neighbors for silver and gold, and God gives them favor. Moses leaves Pharaoh in hot anger.",
    v: [
      ["11:3", "Moses himself was highly regarded", "The LORD gave the Israelites favor with the Egyptians, and Moses was highly respected even by Pharaoh's officials and the people."],
      ["11:5", "From the firstborn", "Pharaoh ordered Israel's sons drowned (1:22); God had warned that Pharaoh's firstborn would pay (4:23)."],
      ["11:7", "Not even a dog will snarl at man or beast", "So quiet will Israel's camp be that the difference between the two peoples will be plain."],
    ],
    bg: [
      ["A great cry", "Israel had cried out under slavery (3:7). Now \"a great cry will go out over all the land of Egypt\" (11:6). The last plague would reach from Pharaoh's own firstborn, the heir to the throne, to the slave at the mill.", "good", ["stuart", "durham"]],
      ["Pharaoh's son", "The kings of Egypt were thought to be gods, and the oldest son would take his father's place on the throne. The last plague struck at that line. Years before, another Pharaoh had ordered Israel's baby boys thrown into the river (1:22). God had warned about this from the beginning (4:22-23).", "good", ["cam_exo_11"]],
    ],
    refs: [["EXO.4", "Exodus 4:22-23", "Israel is My firstborn"], ["PSA.105", "Psalm 105:36-37", "He struck all the firstborn in their land"]],
  },
  12: {
    intro: "God gives Israel the Passover: each household is to kill an unblemished lamb, put its blood on the doorposts, and eat it in haste with unleavened bread and bitter herbs. At midnight the LORD strikes Egypt's firstborn but passes over the houses marked with blood. Pharaoh sends Israel out, and about 600,000 men, plus families and a mixed multitude, leave after 430 years.",
    v: [
      ["12:2", "The first month", "Israel's calendar starts with redemption."],
      ["12:5", "An unblemished year-old male", "Paul writes, \"For Christ, our Passover lamb, has been sacrificed\" (1 Corinthians 5:7). Jesus died at Passover."],
      ["12:13", "When I see the blood I will pass over you", "Israel was saved not by their worth but by the blood of the lamb."],
      ["12:26-27", "What does this service mean to you?", "Passover is built for children's questions. Jewish families still answer them at the Seder."],
      ["12:46", "You may not break any of the bones", "John 19:36 applies this to Jesus on the cross."],
    ],
    bg: [
      ["Bread in a hurry", "Bread dough needs time to rise. Israel left Egypt so fast that the dough had no time, so they baked flat bread without yeast (12:39). Jewish families still eat flat bread, called matzah, at Passover to remember that night.", "strong", ["com_exodus_12_39", "dict_passover"]],
      ["Hyssop, a little paintbrush", "The people dipped a bunch of hyssop to put the blood on their doorframes (12:22). It may have been a small, bushy plant like marjoram, though no one is certain. It could grow out of a wall (1 Kings 4:33). A bunch of it worked like a brush.", "good", ["com_exodus_12_22", "dict_hyssop"]],
    ],
    w: [["פֶּסַח", "pesach", "H6453", "Passover", "From the verb pasach, to pass or leap over, or possibly to hover over in protection.", ["halot", "durham"]]],
    why: "Exodus 12:37 counts about 600,000 men on foot, which would mean two million people or more. Scholars discuss how to read the Hebrew word for \"thousand.\"",
    views: [
      ["As counted", "Many take the number at face value, pointing to God's miraculous care in the wilderness and the census totals in Numbers 1 and 26 that agree.", ["stuart"]],
      ["Units or clans", "Others note that the Hebrew 'eleph can mean a clan or military unit, not only a thousand, which would give a smaller total.", ["kitchen", "cole"]],
    ],
    differ: "One view says there were 600,000 men, so about two million people. The other says the Hebrew word can mean a clan, so the group was much smaller.",
    common: "All agree that a whole people left Egypt, that God fed and guided them, and that the exodus was the great saving event of the Old Testament.",
    refs: [["1CO.5", "1 Corinthians 5:7", "Christ our Passover"], ["JHN.19", "John 19:36", "Not a bone of Him shall be broken"], ["LUK.22", "Luke 22:7-20", "Jesus' last Passover"], ["1PE.1", "1 Peter 1:18-19", "Redeemed with precious blood, as of a lamb"]],
  },
  13: {
    intro: "God claims every firstborn as His, and Israel is to keep the Feast of Unleavened Bread as a reminder. God leads them not by the short coast road through Philistine land but toward the Red Sea, going before them in a pillar of cloud by day and a pillar of fire by night. Moses takes Joseph's bones with him.",
    v: [
      ["13:2", "Consecrate to Me every firstborn male", "Firstborn sons were redeemed with a price (13:13), remembering how God spared them. Jesus was presented at the temple for this reason (Luke 2:22-23)."],
      ["13:17", "They might change their minds", "God knows His people's weakness and chooses the longer road."],
      ["13:19", "Moses took the bones of Joseph with him", "Joseph's dying request (Genesis 50:25) is honored about four centuries later."],
      ["13:21-22", "The pillar of fire", "God's visible presence led them every day and night."],
    ],
    why: "The Hebrew is Yam Suph. Does it mean the Red Sea, or a \"Sea of Reeds\" closer to Egypt?",
    views: [
      ["The Red Sea", "Yam Suph means the Red Sea or its Gulf of Aqaba arm in 1 Kings 9:26, and the Greek translation and the New Testament call it the Red Sea (Acts 7:36; Hebrews 11:29).", ["stuart"]],
      ["A sea of reeds", "Suph means reeds (Exodus 2:3). Some place the crossing at one of the lakes on Egypt's eastern border, such as the Bitter Lakes or Lake Timsah, which were still deep and wide enough to drown an army.", ["hoffmeier", "kitchen"]],
      ["\"What the LORD did for me\" (13:8)", "Jewish families still tell this story every spring at the Passover meal, called the Seder. Verse 8 tells parents what to say to their children. The book read at the meal teaches that each person should see themselves as though they had come out of Egypt too.", ["web_haggadah"], true],
    ],
    differ: "One view says Israel crossed the Red Sea itself. The other says it was a lake of reeds near Egypt's border.",
    common: "Both views hold that God parted real waters and Israel crossed on dry ground. The question is where, not whether.",
    bg: [
      ["Not the way of the Philistines", "God did not lead Israel along the coast road, the shortest route, for \"if the people face war, they might change their minds and return to Egypt\" (13:17). Egyptian records describe that road, the \"Ways of Horus,\" lined with Egyptian forts. Remains of forts along it have been excavated in northern Sinai.", "strong", ["hoffmeier", "kitchen"]],
      ["Joseph's promise", "Moses carried Joseph's bones out of Egypt (13:19). Joseph had asked for that centuries earlier, sure that God would bring his people home (Genesis 50:25). He was finally buried at Shechem (Joshua 24:32). Many Jewish people still wear small leather boxes with verses from this chapter when they pray (13:9, 16).", "strong", ["cam_exo_13"]],
    ],
    refs: [["LUK.2", "Luke 2:22-23", "Every firstborn male shall be called holy"], ["1CO.10", "1 Corinthians 10:1-2", "Under the cloud and through the sea"], ["NEH.9", "Nehemiah 9:12", "A pillar of cloud by day"]],
  },
  15: {
    intro: "On the far shore Moses and Israel sing a victory song to the LORD: \"The LORD is a warrior.\" Miriam leads the women with tambourines and dancing. Three days into the wilderness the water at Marah is bitter. God shows Moses a tree that makes it sweet and promises, \"I am the LORD who heals you.\" They camp at the oasis of Elim.",
    v: [
      ["15:2", "The LORD is my strength and my song", "Isaiah 12:2 and Psalm 118:14 repeat these words."],
      ["15:11", "Who is like You?", "God is majestic in holiness and working wonders."],
      ["15:24", "The people grumbled", "Three days after the greatest miracle, Israel complains. The pattern repeats throughout the wilderness."],
      ["15:26", "Jehovah-Rapha", "At Marah God turned bitter water sweet and gave His name Jehovah-Rapha: I am the LORD who heals you."],
    ],
    bg: [
      ["The Song of the Sea", "Moses' song after the Red Sea crossing (15:1-18) is among the oldest poetry in the Bible, with old word forms that scholars recognize. Miriam led the women with tambourines and dancing (15:20-21). Revelation 15:3 pictures the saints singing \"the song of Moses.\"", "strong", ["stuart", "kitchen"]],
      ["Bitter water", "After the sea came three days without water. Marah means \"bitter,\" and wells in that dry land are often too salty to drink. Then they reached Elim, with twelve springs and seventy palms, perhaps the green valley called Wadi Gharandel. Their joy turned to complaining in three days, and God still gave them water.", "good", ["cam_exo_15"]],
    ],
    w: [["זִמְרָה", "zimrah", "H2176", "song", "\"The LORD is my strength and my song, and He has become my salvation\" (15:2). The same line is sung again in Psalm 118:14 and Isaiah 12:2.", ["halot", "durham"]]],
    refs: [["REV.15", "Revelation 15:3", "The song of Moses and of the Lamb"], ["PSA.118", "Psalm 118:14", "The LORD is my strength and my song"], ["ISA.12", "Isaiah 12:2", "He also has become my salvation"]],
  },
  16: {
    intro: "In the Wilderness of Sin, the people grumble for the food of Egypt. God sends quail in the evening and manna in the morning, bread from heaven. Each family is to gather just what they need each day, and twice as much on the sixth day, because the seventh day is a Sabbath rest. Some disobey, and the extra manna rots. A jar of manna is kept as a reminder.",
    v: [
      ["16:4", "Bread from heaven", "God tests whether they will trust Him one day at a time."],
      ["16:15", "What is it?", "In Hebrew, man hu, which gives manna its name."],
      ["16:18", "No excess... no shortfall", "Paul uses this for generous sharing in 2 Corinthians 8:15."],
      ["16:23", "A holy Sabbath", "The first time the Sabbath is commanded, before Sinai."],
    ],
    bg: [
      ["Manna", "When the Israelites first saw the flakes on the ground, they asked, \"Man hu?\", \"What is it?\" (16:15). An omer, the amount gathered per person each day, was about two quarts. A jar of manna was kept before the testimony for later generations (16:33-34; Hebrews 9:4).", "good", ["stuart", "durham"]],
      ["Quail on the move", "Quail fly over Sinai in large flocks each spring and fall, and land so tired that people can pick them up by hand. The manna was something different: it came every day but the Sabbath, for forty years, and stopped when they reached Canaan (Joshua 5:12). They learned to trust God for one day at a time.", "good", ["cam_exo_16"]],
    ],
    w: [["מָן", "man", "H4478", "manna", "From the question \"What is it?\" Jesus called Himself the true bread from heaven, greater than the manna (John 6:31-35).", ["halot", "cole"]]],
    refs: [["JHN.6", "John 6:31-35", "I am the bread of life"], ["DEU.8", "Deuteronomy 8:3", "Man does not live on bread alone"], ["MAT.6", "Matthew 6:11", "Give us this day our daily bread"]],
  },
  17: {
    intro: "At Rephidim there is no water, and the people quarrel with Moses. God tells Moses to strike the rock at Horeb, and water flows out. Then Amalek attacks. Joshua leads the fighting, while on the hilltop Moses raises his hands, held up by Aaron and Hur. Israel wins, and Moses builds an altar called \"The LORD is My Banner.\"",
    v: [
      ["17:6", "Strike the rock", "Paul writes that \"that rock was Christ\" (1 Corinthians 10:4)."],
      ["17:7", "Massah and Meribah", "\"Testing\" and \"quarreling\": \"Is the LORD among us, or not?\" Psalm 95:8 warns not to harden hearts as there."],
      ["17:11-12", "As long as Moses held up his hands", "Victory depended on God, not on Israel's swords, and Moses needed friends to hold him up."],
      ["17:15", "Jehovah-Nissi", "After defeating Amalek while Moses' hands were held up, Moses built an altar and called it Jehovah-Nissi: the LORD is my banner."],
    ],
    bg: [
      ["Amalek at Rephidim", "The Amalekites were desert raiders who attacked Israel's stragglers from behind (Deuteronomy 25:17-18). As long as Moses held up his hands, Israel prevailed, so Aaron and Hur held them up until sunset (17:11-12).", "good", ["stuart", "cole"]],
      ["Water in the desert", "A person walking in that heat needs a great deal of water each day, and so do sheep and goats. No water at Rephidim (17:1) meant real danger, not a small complaint. The place got two sad names: Massah, \"testing,\" and Meribah, \"quarreling.\" Later writers used them as a warning (Psalm 95:8).", "strong", ["cam_exo_17"]],
    ],
    w: [["נֵס", "nes", "H5251", "banner, standard", "A pole raised as a rallying point for an army. Moses named his altar \"The LORD is My Banner\" (17:15).", ["halot", "durham"]]],
    refs: [["1CO.10", "1 Corinthians 10:4", "That rock was Christ"], ["PSA.95", "Psalm 95:8-9", "Do not harden your hearts as you did at Meribah"], ["DEU.25", "Deuteronomy 25:17-19", "Remember what Amalek did"]],
  },
  18: {
    intro: "Jethro, Moses' father-in-law, brings Zipporah and Moses' sons to the camp. Hearing all that God did, Jethro rejoices and offers sacrifices. Seeing Moses judge the people from morning to evening, he gives wise advice: choose capable, God-fearing, honest men to handle smaller cases, and bring only the hard cases to Moses.",
    v: [
      ["18:11", "Now I know", "A Midianite priest confesses that the LORD is greater than all the gods."],
      ["18:18", "You will wear yourselves out", "Even Moses needs help. Leadership is meant to be shared."],
      ["18:21", "Trustworthy men who are averse to dishonest gain", "Character first: men of truth who hate dishonest gain."],
    ],
    bg: [
      ["Jethro's advice", "Jethro, Moses' father-in-law and a priest of Midian, saw Moses judging the people from morning to evening and said, \"What you are doing is not good\" (18:17). He advised choosing able, honest men to judge the smaller cases, a pattern of shared leadership (compare Acts 6:1-6).", "good", ["stuart", "cole"]],
      ["A visit from a father-in-law", "Jethro brought Moses' wife and two sons to the camp (18:5). The boys' names tell his story: Gershom, \"a stranger there,\" and Eliezer, \"my God is help.\" The shared meal \"before God\" (18:12) was a sign of fellowship with God and with each other. Moses was wise enough to take advice from someone outside Israel.", "strong", ["cam_exo_18"]],
    ],
    refs: [["ACT.6", "Acts 6:1-6", "Seven men chosen to serve"], ["DEU.1", "Deuteronomy 1:9-18", "Moses recalls appointing judges"]],
  },
  19: {
    intro: "Three months after leaving Egypt, Israel camps before Mount Sinai. God says, \"How I carried you on eagles' wings and brought you to Myself,\" and offers them a covenant: they will be His treasured possession, a kingdom of priests and a holy nation. The people prepare for three days. Then, with thunder, lightning, a thick cloud, fire, smoke and a very loud trumpet, the LORD comes down on the mountain.",
    v: [
      ["19:4", "On eagles' wings", "God rescued them first; then He gave the law. Grace comes before command."],
      ["19:5-6", "A kingdom of priests and a holy nation", "Peter applies these words to the church (1 Peter 2:9)."],
      ["19:12", "Set bounds around the mountain", "God's holiness is dangerous. Hebrews 12:18-24 contrasts Sinai with the welcome of Mount Zion in Christ."],
      ["19:18", "The whole mountain quaked", "Mount Sinai was covered in smoke because the LORD came down in fire, and the whole mountain shook. God's presence is awesome and holy."],
    ],
    why: "Where is Mount Sinai? The Bible names it but gives no map coordinates.",
    views: [
      ["In the southern Sinai Peninsula", "The traditional site, Jebel Musa, has been honored since at least the 300s AD, and the travel stages in Numbers 33 fit a southern route.", ["hoffmeier", "kitchen"]],
      ["Elsewhere in Sinai or in Arabia", "Others suggest a northern Sinai site, or a mountain in north-west Arabia, since Paul places Sinai \"in Arabia\" (Galatians 4:25) and Moses met God near Midian.", ["stuart"]],
    ],
    differ: "One view puts the mountain in the south of the Sinai Peninsula, at Jebel Musa. The other puts it farther north or across the water in Arabia.",
    common: "All agree that God met Israel at a real mountain, gave His covenant there, and that the place matters less than the meeting.",
    bg: [
      ["Where is Mount Sinai?", "The traditional site is Jebel Musa in the south of the Sinai Peninsula, where St. Catherine's Monastery has stood since the 500s. Scholars have suggested other mountains, in northern Sinai or in Arabia, and no one can be sure. What matters is what God spoke there.", "good", ["hoffmeier", "kitchen"]],
      ["Getting ready to meet a king", "Israel reached Sinai in the third month and stayed almost a year (Numbers 10:11). They washed their clothes and kept back from the mountain, as people prepared to come before a great king. God calls them \"My treasured possession\" (19:5), a word used for a king's private treasure. They're a kingdom of priests, meant to help others know God.", "strong", ["cam_exo_19"]],
    ],
    w: [["סְגֻלָּה", "segullah", "H5459", "treasured possession", "A king's personal treasure. \"You will be My treasured possession out of all the nations\" (19:5). Peter applies it to the church (1 Peter 2:9).", ["halot", "stuart"]]],
    refs: [["1PE.2", "1 Peter 2:9", "A royal priesthood, a holy nation"], ["HEB.12", "Hebrews 12:18-24", "You have not come to a mountain that can be touched"], ["DEU.32", "Deuteronomy 32:11", "As an eagle stirs up its nest"]],
  },
  20: {
    intro: "God speaks the Ten Commandments to all Israel: no other gods, no idols, not misusing His name, keeping the Sabbath, honoring parents, no murder, no adultery, no stealing, no false witness and no coveting. The people are terrified and ask Moses to speak to them instead. God gives instructions for a simple altar.",
    v: [
      ["20:2", "I am the LORD your God, who brought you out", "The commandments begin with what God has done. Obedience answers grace."],
      ["20:3", "No other gods before Me", "Literally \"before My face.\" Nothing may share God's place."],
      ["20:8-11", "Remember the Sabbath", "Rest is rooted in creation. Deuteronomy 5:15 adds the exodus as a reason."],
      ["20:12", "Honor your father and mother", "Paul calls it \"the first commandment with a promise\" (Ephesians 6:2)."],
      ["20:20", "Do not be afraid... that the fear of Him may be before you, to keep you from sinning", "Not terror, but a reverence that keeps us from sin."],
    ],
    refs: [["DEU.5", "Deuteronomy 5:6-21", "The Ten Commandments repeated"], ["MAT.22", "Matthew 22:37-40", "The two great commandments"], ["ROM.13", "Romans 13:8-10", "Love is the fulfillment of the law"]],
  },
  21: {
    intro: "Laws for daily life in Israel begin, often called the Book of the Covenant (chapters 21-23): laws about Hebrew servants, which limit service to six years, and about violence, injury, and damages caused by people and animals, including \"eye for eye, tooth for tooth.\"",
    v: [
      ["21:2", "Six years, then free", "Hebrew servanthood was a way to pay off debt, with a set end."],
      ["21:5-6", "I love my master", "A servant could choose to stay for life, marked by an awl through the ear at the doorpost."],
      ["21:23-25", "Eye for eye", "A rule for judges, limiting punishment to fit the harm, not a license for personal revenge (Matthew 5:38-39)."],
    ],
    bg: [
      ["Other ancient law codes", "Babylon's Code of Hammurabi (about 1750 BC) has similar case laws, but it punished by class: harming a nobleman cost more than harming a commoner. Israel's laws protect slaves and treat human life as beyond price.", "strong", ["anet", "stuart"]],
      ["Servants for debt", "In that world, a person who couldn't pay what was owed might sell himself or a child to work it off. Israel's law set a limit: a Hebrew servant went free after six years (21:2). \"Eye for eye\" (21:24) was also a limit. It meant that punishment should fit the harm and never go past it.", "strong", ["cam_exo_21"]],
    ],
    refs: [["MAT.5", "Matthew 5:38-42", "You have heard, an eye for an eye"], ["DEU.15", "Deuteronomy 15:12-18", "Releasing a Hebrew servant"]],
  },
  22: {
    intro: "Laws about theft and repayment, property damage, borrowing, and moral and religious duties: do not wrong a stranger, a widow or an orphan, do not charge interest to the poor, and return a poor man's cloak by sunset.",
    v: [
      ["22:1", "Repay five oxen for one", "Restitution, not prison, was the main response to theft. Zacchaeus offered fourfold (Luke 19:8)."],
      ["22:21", "You yourselves were foreigners in the land of Egypt", "Israel's own past is the reason to be kind to foreigners."],
      ["22:22-24", "You must not mistreat any widow or orphan", "Do not mistreat any widow or orphan. If they cry out to God, He Himself will hear them and act."],
      ["22:26-27", "Return it to him by sunset", "A poor man's cloak was his blanket. \"I am compassionate.\""],
    ],
    bg: [
      ["Laws like other ancient laws", "Several of Israel's laws on oxen, theft and damages look like laws in the Code of Hammurabi, written in Babylon about 1750 BC. But Israel's laws stand out for their care for the stranger, the widow and the orphan, \"for you yourselves were foreigners in the land of Egypt\" (22:21-22).", "strong", ["stuart", "anet"]],
      ["A poor man's coat", "A person's cloak was also his blanket. If a poor man gave it as a promise to repay a loan, the lender had to give it back by sunset (22:26-27). Around 630 BC a farm worker in Judah wrote a complaint on a piece of pottery that someone had taken his cloak and not returned it.", "strong", ["cam_exo_22", "web_yavne"]],
    ],
    refs: [["LUK.19", "Luke 19:8", "I will give back four times as much"], ["JAS.1", "James 1:27", "Visit orphans and widows"]],
  },
  23: {
    intro: "Laws for justice in court, kindness even to an enemy's animal, the Sabbath year for the land, and three yearly feasts: Unleavened Bread, Harvest and Ingathering. God promises to send His angel before Israel to guard them and bring them into the land, little by little.",
    v: [
      ["23:2", "You shall not follow the crowd in wrongdoing", "Justice must not bend to majority opinion or to pity for the rich or poor."],
      ["23:4-5", "Your enemy's stray ox or donkey", "Love for enemies starts with helping their animals."],
      ["23:14-17", "Three feasts", "Passover with Unleavened Bread, the Feast of Harvest (later Pentecost), and Ingathering (Booths)."],
      ["23:20", "I am sending an angel before you", "God's presence will lead them, and they must obey Him."],
    ],
    bg: [
      ["Three feasts a year", "Every man was to come before the LORD three times a year: the Feast of Unleavened Bread, the Feast of Harvest (later called Weeks or Pentecost) and the Feast of Ingathering (Booths) (23:14-17). The command \"You must not cook a young goat in its mother's milk\" (23:19) is not fully understood; it may have been aimed at a pagan custom.", "good", ["stuart", "durham"]],
      ["Rest for land, animals and workers", "Every seventh year the fields were to lie unplanted so the poor could eat what grew by itself (23:10-11). The weekly day of rest covered oxen, donkeys, servants and foreigners too (23:12). The people with the least power, and even the animals, were given time to rest.", "strong", ["cam_exo_23", "ell_exo_23"]],
    ],
    refs: [["MAT.5", "Matthew 5:44", "Love your enemies"], ["LEV.23", "Leviticus 23", "The feasts of the LORD"]],
  },
  24: {
    intro: "Moses reads the Book of the Covenant to the people, and they answer, \"All that the LORD has spoken we will do.\" He sprinkles blood on the altar and on the people: \"the blood of the covenant.\" Moses, Aaron, his sons and seventy elders see the God of Israel and eat a meal in His presence. Then Moses goes up the mountain for forty days.",
    v: [
      ["24:7", "We will do", "A sincere promise they will quickly break (chapter 32)."],
      ["24:8", "The blood of the covenant", "Jesus echoes these words at the Last Supper: \"This is My blood of the covenant\" (Mark 14:24)."],
      ["24:10-11", "They saw Him, and they ate and drank", "Under His feet was something like sapphire, clear as the sky. A covenant meal in God's presence."],
      ["24:18", "Forty days and forty nights", "Moses went up into the cloud on the mountain and stayed forty days and forty nights, receiving God's instructions."],
    ],
    bg: [
      ["The blood of the covenant", "Moses sprinkled the people with blood and said, \"This is the blood of the covenant\" (24:8). Then the elders ate and drank in God's presence (24:11). At the Last Supper Jesus said, \"This is My blood of the covenant\" (Matthew 26:28).", "strong", ["stuart", "durham"]],
      ["A meal to seal the promise", "A covenant in the ancient world was often confirmed with a sacrifice, a reading of the terms, and a meal shared by both sides. All three are here. Moses reads \"the book of the covenant\" aloud, the people answer that they will obey, and seventy elders eat on the mountain in God's presence (24:7-11).", "strong", ["cam_exo_24"]],
    ],
    w: [["בְּרִית", "berit", "H1285", "covenant", "A binding agreement that creates a relationship, sealed with an oath or sacrifice. At Sinai God bound Himself to Israel and Israel to Him.", ["halot", "cole"]]],
    refs: [["MRK.14", "Mark 14:24", "My blood of the covenant"], ["HEB.9", "Hebrews 9:18-22", "Not even the first covenant was made without blood"]],
  },
  25: {
    intro: "God asks Israel for a willing offering to build a sanctuary \"that I may dwell among them,\" built exactly after the pattern He shows Moses. He describes the ark of the covenant with its mercy seat and cherubim, the table for the bread of the Presence, and the golden lampstand.",
    v: [
      ["25:2", "From every man whose heart compels him", "The tabernacle is built by glad, voluntary giving."],
      ["25:8", "That I may dwell among them", "The heart of the tabernacle. John 1:14 says the Word \"made His dwelling among us,\" literally \"tabernacled.\""],
      ["25:17-22", "The mercy seat", "The gold lid of the ark, where blood was sprinkled on the Day of Atonement. Romans 3:25 uses the Greek word for it of Christ."],
      ["25:31", "The lampstand", "A golden tree-like lamp with seven branches, giving light in the holy place."],
    ],
    bg: [
      ["The ark of the covenant", "The ark was a box of acacia wood covered with gold, about 45 inches long and 27 inches wide and high. Its gold lid, with two cherubim, was called the mercy seat, where God would meet with Moses (25:22).", "good", ["stuart", "kitchen"]],
      ["Where the gold came from", "People who had been slaves gave gold, silver, bronze, fine linen and dyed yarn. Much of it was what the Egyptians had handed them as they left (12:35-36). Blue and purple dye came from sea snails and was very costly. Acacia is one of the few trees in Sinai with wood hard enough for furniture.", "good", ["cam_exo_25"]],
    ],
    w: [["כַּפֹּרֶת", "kapporet", "H3727", "mercy seat, atonement cover", "From the word for atonement. On the Day of Atonement blood was sprinkled on it (Leviticus 16:14). Romans 3:25 uses the Greek word for it of Christ.", ["halot", "durham"]]],
    refs: [["JHN.1", "John 1:14", "The Word dwelt among us"], ["HEB.8", "Hebrews 8:5", "A copy and shadow of what is in heaven"], ["HEB.9", "Hebrews 9:1-5", "The tabernacle and its furniture"]],
  },
  26: {
    intro: "Instructions for the tabernacle tent itself: curtains of fine linen with cherubim woven in, coverings of goat hair and skins, a frame of boards set in silver sockets, and a veil that divides the holy place from the holy of holies, where the ark will sit.",
    v: [
      ["26:1", "Curtains with cherubim", "Cherubim guarded Eden (Genesis 3:24). The tabernacle pictures a way back into God's presence."],
      ["26:30", "According to the pattern shown you on the mountain", "The tabernacle was to be set up exactly as God had shown Moses on the mountain. Every detail followed His pattern (Hebrews 8:5)."],
      ["26:33", "The veil", "Only the high priest went behind it, once a year. When Jesus died, the temple veil was torn from top to bottom (Matthew 27:51)."],
    ],
    bg: [
      ["A tent for God", "The tabernacle was a portable shrine of wooden frames and woven curtains. Egyptian records show that portable, framed tents were known, such as the war tent of Pharaoh Ramesses II in his battle camp. God chose to live in a tent among a traveling people.", "good", ["kitchen", "hoffmeier"]],
      ["Layers of a tent", "From the inside, the ceiling was blue, purple and scarlet cloth with cherubim woven in. Over it went goat hair, the material that desert families still use for tents, and then tough skins to keep off the weather. From outside it looked plain. The beauty was inside, near God.", "strong", ["cam_exo_26"]],
    ],
    w: [["מִשְׁכָּן", "mishkan", "H4908", "dwelling, tabernacle", "From \"to dwell.\" John 1:14 says the Word \"made His dwelling among us,\" literally \"pitched His tent.\"", ["halot", "stuart"]]],
    refs: [["MAT.27", "Matthew 27:51", "The veil of the temple was torn"], ["HEB.10", "Hebrews 10:19-20", "A new and living way through the veil, His flesh"]],
  },
  27: {
    intro: "Instructions for the bronze altar of burnt offering with horns on its four corners, the courtyard around the tabernacle with its linen hangings and gate, and the clear olive oil to keep the lamp burning continually.",
    v: [
      ["27:1-2", "The altar must be square", "The first thing a worshiper met inside the gate: there is no approach to God without sacrifice."],
      ["27:16", "The gate", "The courtyard had only one gate, on the east side, with a curtain of blue, purple and scarlet. There was one way in to God's presence."],
      ["27:20-21", "To keep the lamps burning continually", "The light was tended from evening to morning, a sign of God's ongoing presence."],
    ],
    bg: [
      ["The courtyard and the altar", "The tabernacle courtyard was about 150 feet by 75 feet (100 by 50 cubits), enclosed by linen curtains. Inside the entrance stood the bronze altar, so every worshiper's way to God passed first by sacrifice.", "good", ["stuart", "cole"]],
      ["A lamp that burned every night", "Clear oil for the lamp came from olives beaten by hand, the purest kind (27:20). There were no windows in the tabernacle, so the lampstand was its light. The four raised corners of the altar were called horns. Later, people in danger ran to hold on to them (1 Kings 1:50).", "strong", ["cam_exo_27"]],
    ],
    refs: [["JHN.10", "John 10:9", "I am the door"], ["HEB.13", "Hebrews 13:10", "We have an altar"]],
  },
  28: {
    intro: "God appoints Aaron and his sons as priests and describes their holy garments \"to give him glory and splendor\": the ephod with two onyx stones engraved with the tribes' names, the breastpiece with twelve gems and the Urim and Thummim, the blue robe with bells and pomegranates, and the gold plate on the turban engraved \"Holy to the LORD.\"",
    v: [
      ["28:12, 29", "Names on his shoulders and heart", "The high priest carries the people before God, a picture of Christ who always lives to intercede (Hebrews 7:25)."],
      ["28:30", "Place the Urim and Thummim", "Objects kept in the breastpiece for learning God's will. Scripture does not say exactly what they were or how they worked.", "silent"],
      ["28:36", "Holy to the LORD", "Engraved on a gold plate on Aaron's forehead."],
    ],
    bg: [
      ["The high priest's breastpiece", "The high priest wore a breastpiece set with twelve precious stones, each engraved with the name of a tribe, so he carried the people on his heart before God (28:29). Inside it were the Urim and Thummim, used to learn God's will.", "good", ["stuart", "durham"]],
      ["Bells and a gold plate", "Little gold bells hung on the hem of the high priest's robe, so people outside could hear him moving as he served in the holy place (28:35). On his forehead was a gold plate with the words \"Holy to the LORD.\" His clothes were made of the same cloth and colors as the tabernacle itself.", "strong", ["cam_exo_28"]],
    ],
    w: [["אוּרִים", "Urim", "H224", "Urim", "Possibly meaning \"lights.\" Together with the Thummim, it was a means God gave for answering questions, though exactly how it worked is not known.", ["halot", "cole"]]],
    refs: [["HEB.7", "Hebrews 7:25-28", "A high priest who always lives to intercede"], ["HEB.4", "Hebrews 4:14-16", "A great high priest"]],
  },
  29: {
    intro: "The seven-day ordination of Aaron and his sons: washing, clothing, anointing, a sin offering, a burnt offering and an ordination ram whose blood is put on the right ear, thumb and big toe. God also commands the daily burnt offering of two lambs, morning and evening, and promises, \"I will dwell among the Israelites and be their God.\"",
    v: [
      ["29:4", "Wash them with water", "Priests had to be cleansed before they could serve."],
      ["29:20", "Ear, thumb and toe", "Their hearing, their work and their walk were set apart for God."],
      ["29:38-42", "This burnt offering", "Every morning and evening a lamb was offered, the steady heartbeat of Israel's worship."],
      ["29:45-46", "I will dwell among the Israelites and be their God", "The purpose of the exodus: God brought them out so He could live with them."],
    ],
    bg: [
      ["Ear, thumb and toe", "At the ordination of the priests, blood was put on the right ear, right thumb and right big toe (29:20). Many see the whole person set apart: ears to hear God, hands to serve Him, feet to walk in His ways.", "good", ["stuart", "cole"]],
      ["A seven-day beginning", "Aaron and his sons were washed, dressed, anointed with oil and set apart for a whole week (29:35). Egypt's priests washed several times a day too, so a priest's washing was a sign people understood. Israel's priests owned no land of their own. A lamb was offered every morning and every evening after that, for as long as the temple stood.", "strong", ["cam_exo_29", "pul_exo_29"]],
    ],
    refs: [["LEV.8", "Leviticus 8", "Aaron and his sons ordained"], ["HEB.10", "Hebrews 10:11-14", "One sacrifice for sins for all time"]],
  },
  30: {
    intro: "Instructions for the gold altar of incense in front of the veil, a half-shekel ransom paid equally by every man counted in a census, the bronze basin for priests to wash, the holy anointing oil and the holy incense, which were not to be copied for common use.",
    v: [
      ["30:7-8", "Fragrant incense... every morning", "Psalm 141:2: \"May my prayer be set before You like incense.\""],
      ["30:15", "The same amount for rich and poor", "Every life is ransomed at the same price."],
      ["30:18-21", "Bronze basin", "Priests washed hands and feet before serving, so that they would not die."],
    ],
    bg: [
      ["Holy incense", "The incense for the golden altar was a special blend of spices, and no one was to make it for personal use (30:34-38). It was burned morning and evening, a picture of prayer rising to God (Psalm 141:2).", "good", ["stuart", "durham"]],
      ["A half shekel each", "Rich and poor each gave the same half shekel (30:15), about a fifth of an ounce of silver. It was weighed out, since there were no coins yet. This is the root of the temple tax that Jesus was asked about (Matthew 17:24). Before serving, the priests washed their hands and feet at a bronze basin.", "strong", ["cam_exo_30"]],
    ],
    refs: [["PSA.141", "Psalm 141:2", "My prayer as incense"], ["REV.8", "Revelation 8:3-4", "Incense, together with the prayers of the saints"], ["1PE.1", "1 Peter 1:18-19", "Redeemed not with silver or gold"]],
  },
  31: {
    intro: "God has filled Bezalel of Judah with His Spirit, wisdom and skill for every craft, and gives him Oholiab as a helper to make everything for the tabernacle. God then repeats the Sabbath command as the sign of His covenant, and gives Moses the two stone tablets written by the finger of God.",
    v: [
      ["31:3", "Filled him with the Spirit of God", "The first person said to be filled with God's Spirit is an artist."],
      ["31:13", "A sign between Me and you", "The Sabbath showed Israel that the LORD makes them holy."],
      ["31:18", "By the finger of God", "God gave Moses two stone tablets written by the finger of God. The commandments are His own words."],
    ],
    bg: [
      ["Bezalel, filled with the Spirit", "The first person in the Bible described as filled with the Spirit of God is a craftsman, Bezalel, given skill in metal, stone and wood (31:2-5). God values artistry and good work done for Him.", "good", ["stuart", "cole"]],
      ["A sign between God and Israel", "The Sabbath rule comes right after the plans for the tabernacle. Even that holy work had to stop one day in seven. Keeping it marked Israel as God's own people. The two tablets were written on both sides (32:15), like many legal documents of the time.", "good", ["cam_exo_31"]],
    ],
    w: [["שָׁבַת", "shavat", "H7673", "to rest, cease", "The root of \"Sabbath.\" \"In six days the LORD made the heavens and the earth, but on the seventh day He rested and was refreshed\" (31:17). The Sabbath was a sign of the covenant (31:13).", ["halot", "durham"]]],
    refs: [["EXO.35", "Exodus 35:30-35", "Bezalel and Oholiab begin work"], ["2CO.3", "2 Corinthians 3:3", "Written not on tablets of stone but on hearts"]],
  },
  32: {
    intro: "While Moses is on the mountain, the people ask Aaron to make gods, and he makes a golden calf. They worship and feast. God tells Moses to go down, and Moses pleads for the people. Seeing the calf, Moses breaks the tablets, burns the calf, and grinds it to powder. The Levites side with the LORD. Moses offers to be blotted out of God's book for the people's sake.",
    v: [
      ["32:4", "These, O Israel, are your gods", "They likely meant the calf to represent the LORD (32:5), but God had forbidden any image of Himself."],
      ["32:11-14", "Moses pleads", "Moses appeals to God's glory and His promises, and God relents."],
      ["32:24", "Out came this calf", "Aaron made the golden calf with a tool (32:4), but he tells Moses he just threw the gold into the fire and out came this calf. A famous excuse."],
      ["32:32", "Please blot me out of the book", "Moses would give himself for the people, as Paul later wishes for Israel (Romans 9:3)."],
    ],
    bg: [
      ["The golden calf", "Bull and calf images stood for strength and fertility in Egypt and Canaan. Aaron said, \"Tomorrow shall be a feast to the LORD\" (32:5), so the people may have thought they were still worshiping the LORD, but in a forbidden way. Jeroboam later set up two golden calves (1 Kings 12:28).", "good", ["stuart", "durham"]],
      ["Forty days without Moses", "The people had left a land full of gods they could see. Now their leader had been gone for almost six weeks on a mountain covered in cloud (32:1). They wanted something in front of them. The gold came from their own earrings. Breaking the tablets was like tearing up a contract: the covenant had been broken.", "good", ["cam_exo_32"]],
    ],
    refs: [["PSA.106", "Psalm 106:19-23", "They made a calf in Horeb"], ["ACT.7", "Acts 7:39-41", "They made a calf"], ["1CO.10", "1 Corinthians 10:7", "Do not be idolaters"]],
  },
  33: {
    intro: "God says He will send an angel ahead but will not go with Israel Himself, and the people mourn. Moses meets God in the tent of meeting \"face to face, as a man speaks to his friend.\" Moses pleads, \"If Your Presence does not go with us... do not lead us up from here,\" and God agrees. Moses asks to see God's glory, and God hides him in a rock and passes by.",
    v: [
      ["33:11", "As a man speaks to his friend", "Not that Moses saw God's full being (33:20), but that God spoke with him openly and personally."],
      ["33:15", "If Your presence does not go with us", "Moses wants God Himself, not just the land."],
      ["33:19", "I will have mercy on whom I have mercy", "Moses asks to see God's glory. God will show him His goodness and proclaim His name, and says His mercy is His to give. Paul quotes this in Romans 9:15."],
      ["33:22", "In a cleft of the rock", "No one can see God's face and live. God puts Moses in a cleft in the rock and covers him with His hand as His glory passes by."],
    ],
    bg: [
      ["The tent outside the camp", "Moses pitched a tent outside the camp, and when he went in, the pillar of cloud stood at its door, and \"thus the LORD would speak to Moses face to face, as a man speaks to his friend\" (33:11). Then Moses asks to see God's glory, and God hides him in the cleft of a rock (33:22).", "good", ["stuart", "cole"]],
      ["Taking off their jewelry", "The people took off their ornaments as a sign of sorrow (33:4-6), much as others tore their clothes. God had said that an angel would go with them but that He would not. Moses would not accept that. He says that God's presence is the one thing that makes Israel different from every other nation (33:15-16).", "scripture", ["cam_exo_33"]],
    ],
    refs: [["JHN.1", "John 1:18", "No one has seen God at any time; the only begotten God has explained Him"], ["2CO.4", "2 Corinthians 4:6", "The glory of God in the face of Jesus Christ"]],
  },
  34: {
    intro: "God renews the covenant. Moses cuts two new tablets, and the LORD passes by proclaiming His name: \"The LORD, the LORD God, is compassionate and gracious, slow to anger.\" After forty more days, Moses comes down, and his face shines, so he wears a veil.",
    v: [
      ["34:6-7", "God's own description of Himself", "The most quoted verse in the Old Testament, repeated in Numbers, Nehemiah, the Psalms, Joel, Jonah and Nahum."],
      ["34:14", "The LORD, whose name is Jealous", "God's jealousy is the rightful love of a husband for his wife."],
      ["34:29", "His face had become radiant", "Moses did not know it. Paul writes about this veil in 2 Corinthians 3."],
    ],
    bg: [
      ["God describes Himself", "\"The LORD, the LORD God, is compassionate and gracious, slow to anger\" (34:6). These words are repeated again and again in the Old Testament (Numbers 14:18; Psalm 86:15; 103:8; Joel 2:13; Jonah 4:2). They are the Bible's own summary of God's character.", "strong", ["stuart", "durham"]],
      ["Warnings about the neighbors", "The people of Canaan worshiped Baal for rain and Asherah, a goddess whose sign was a sacred tree or wooden pole. That is what 34:13 tells Israel to cut down. Marrying into those families usually meant joining in their worship. The three feasts in this chapter kept Israel's farming year tied to the God who truly gave the harvest.", "strong", ["pul_exo_34", "cam_exo_34"]],
    ],
    refs: [["PSA.103", "Psalm 103:8", "Compassionate and gracious"], ["JON.4", "Jonah 4:2", "I knew that You are a gracious and compassionate God"], ["2CO.3", "2 Corinthians 3:7-18", "The glory on Moses' face"]],
  },
  35: {
    intro: "Moses repeats the Sabbath law and invites everyone with a willing heart to bring offerings for the tabernacle. Men and women bring gold, jewelry, yarn, skins, wood, oil and spices, and skilled women spin. Bezalel and Oholiab are named as the master craftsmen, gifted by God to teach others.",
    v: [
      ["35:5", "Let everyone whose heart is willing", "For the tabernacle, Moses asks for gifts from everyone whose heart is willing. Giving to God starts in the heart."],
      ["35:21", "Everyone whose heart stirred him", "The same people who gave gold to a calf now give it to God's house."],
      ["35:34", "To teach", "God gave the craftsmen the ability to teach as well as to do."],
    ],
    bg: [
      ["Gifts from willing hearts", "Moses asked for offerings from \"everyone whose heart is willing\" (35:5). Men and women brought gold, yarn, skins, wood and spices, and women spun goat's hair with skill (35:26).", "good", ["stuart", "cole"]],
      ["Skilled hands", "Israel had lived for generations in Egypt, a country famous for its craftsmen. Bezalel and others may well have learned their trades there. In Egypt that skill went into palaces, temples and tombs. Now it goes into a tent where God will live among ordinary people.", "good", ["jfb_exo_31", "cam_exo_35"]],
      ["A recent find: real purple cloth", "In 2021 scientists reported on scraps of wool from Timna, in the desert of southern Israel, dyed with sea snails and about 3,000 years old. They are the oldest cloth of this kind known from the region. The scraps are later than Moses, but they show what costly purple (35:6) looked like.", "strong", ["web_purple"]],
    ],
    w: [["נְדִיב", "nadiv", "H5081", "willing, generous", "Giving freely from the heart, not under pressure. God loves a cheerful giver (2 Corinthians 9:7).", ["halot", "durham"]]],
    refs: [["2CO.9", "2 Corinthians 9:7", "God loves a cheerful giver"], ["1CH.29", "1 Chronicles 29:9", "The people rejoiced because they gave willingly"]],
  },
  36: {
    intro: "The craftsmen begin work. The people bring so much that the workers tell Moses, and Moses has to tell the people to stop giving. Then the tabernacle's curtains, coverings, boards and veil are made exactly as God commanded.",
    v: [
      ["36:5", "More than enough", "The craftsmen told Moses the people were bringing much more than enough for the work."],
      ["36:6", "So the people were restrained from bringing more", "Moses had to send word through the camp to stop bringing gifts. Their generosity overflowed."],
      ["36:8", "Skillful workmen", "Chapters 36-39 repeat the instructions of 25-31 almost word for word, now as obedience."],
    ],
    bg: [
      ["\"More than enough\"", "The people kept bringing gifts every morning until the craftsmen told Moses they had more than enough, and Moses had to tell them to stop (36:5-7). Generous hearts had outrun the need.", "good", ["stuart", "cole"]],
      ["How it all fit together", "The walls were upright wooden frames covered with gold, standing in heavy silver bases and joined by bars. The curtains hooked together with loops and clasps. All of it could be taken down, carried and put up again. The whole tent was about 45 feet long and 15 feet wide, smaller than many houses today.", "strong", ["cam_exo_36", "cam_exo_26"]],
    ],
    refs: [["EXO.26", "Exodus 26", "The instructions for the tent"], ["2CO.8", "2 Corinthians 8:1-5", "Overflowing generosity"]],
  },
  37: {
    intro: "Bezalel makes the ark of acacia wood overlaid with gold, the mercy seat with two cherubim, the table, the golden lampstand, the altar of incense, and the holy anointing oil and incense.",
    v: [
      ["37:1", "Bezalel went on to construct the ark", "The master craftsman makes the most holy object himself."],
      ["37:9", "Cherubim facing each other", "The cherubim look down toward the mercy seat, where God meets His people."],
      ["37:17", "Of pure gold", "The lampstand was hammered from one talent of gold, about 75 pounds.", "good", ["stuart"]],
    ],
    bg: [
      ["Done just as commanded", "Chapters 35-40 repeat many details from chapters 25-31 almost word for word, now as things done rather than commands. The repetition shows that Bezalel and the people did exactly what God had said.", "good", ["stuart", "durham"]],
      ["Light, bread and incense", "Three pieces of furniture stood in the holy place: a gold lampstand hammered from one piece, a table for twelve loaves, and a small altar for incense. The Arch of Titus in Rome still shows Roman soldiers carrying off the lampstand and table of a later temple, after they destroyed Jerusalem in AD 70.", "strong", ["cam_exo_25"]],
    ],
    refs: [["EXO.25", "Exodus 25:10-40", "The instructions"], ["HEB.9", "Hebrews 9:3-5", "The ark and the cherubim of glory"]],
  },
  38: {
    intro: "The bronze altar, the bronze basin made from the mirrors of the women who served at the tent's door, and the courtyard are made. An account is given of the gold, silver and bronze used, counted under Ithamar the priest.",
    v: [
      ["38:8", "Mirrors of the women", "Polished bronze mirrors were given up to make the basin."],
      ["38:22-23", "Bezalel... with him was Oholiab son of Ahisamach", "Skilled craftsmen filled with God's Spirit for the work (31:1-6)."],
      ["38:24", "All the gold... was 29 talents", "A great treasure, given freely by the people (35:21)."],
      ["38:25-26", "Silver from the census", "The half-shekel ransom of 603,550 men became the silver bases of the tabernacle. It literally stood on redemption money."],
    ],
    bg: [
      ["Ancient mirrors", "Mirrors in this period were polished bronze, not glass. Many have been found in Egypt. The women gave up something personal and precious so it could become the basin where the priests washed.", "strong", ["stuart", "hoffmeier"]],
      ["Counting what was given", "This chapter adds up the metal: more than a ton of gold, about four tons of silver, and about three tons of bronze. A careful record was made under Moses' orders (38:21), so everyone could see where the gifts went. The bronze altar stood nearest the entrance, where people came with their offerings.", "strong", ["bar_exo_38"]],
    ],
    refs: [["EXO.30", "Exodus 30:11-16", "The ransom money"], ["NUM.1", "Numbers 1:46", "603,550 counted"]],
  },
  39: {
    intro: "The priests' garments are made: the ephod, the breastpiece with twelve stones for the twelve tribes, the robe, tunics and the gold plate engraved \"Holy to the LORD.\" The finished work is brought to Moses. He sees that they have done everything just as the LORD commanded, and he blesses them.",
    v: [
      ["39:30", "Holy to the LORD", "A plate of pure gold on the high priest's turban was engraved Holy to the LORD. He carried the people's worship before God (28:38)."],
      ["39:32", "Just as the LORD had commanded Moses", "The phrase is repeated again and again in chapters 39-40."],
      ["39:43", "Moses blessed them", "Like God viewing creation, Moses inspects the finished work and blesses it."],
    ],
    bg: [["\"Just as the LORD had commanded Moses\"", "This phrase comes seven times in chapter 39 and seven times again in chapter 40. Moses inspected the work and blessed the people, much as God saw all He had made and called it very good (39:43; Genesis 1:31).", "strong", ["stuart", "durham"]]],
    refs: [["GEN.1", "Genesis 1:31", "God saw all that He had made"], ["EXO.28", "Exodus 28", "The instructions for the garments"]],
  },
  40: {
    intro: "On the first day of the second year, Moses sets up the tabernacle, puts everything in place and anoints it. When the work is finished, the cloud covers the tent and the glory of the LORD fills the tabernacle, so that even Moses cannot enter. From then on, the cloud leads Israel on all their journeys.",
    v: [
      ["40:2", "The first day of the first month", "The tabernacle was set up on the first day of the first month, almost a year after leaving Egypt. Then God's glory filled it (40:34)."],
      ["40:33", "Moses finished the work", "Echoing Genesis 2:2, where God finished His work of creation."],
      ["40:34-35", "The glory of the LORD filled the tabernacle", "The book that began with Israel enslaved ends with God living among them."],
      ["40:38", "All their journeys", "God's presence goes with them all the way."],
    ],
    bg: [
      ["The glory fills the tabernacle", "On the first day of the first month of the second year after leaving Egypt, the tabernacle was set up (40:17). Then the cloud covered it and the glory of the LORD filled it so that even Moses could not enter (40:34-35). Exodus begins in slavery and ends with God living among His people.", "good", ["stuart", "cole"]],
      ["Nine months of work", "The tabernacle went up almost a year after the first Passover (12:2; 40:17), and nine months after Israel reached Sinai. Kings of that time lived in stone palaces. Israel's King chose a tent, in the middle of His people's tents. Centuries later the same cloud filled Solomon's temple (1 Kings 8:10-11).", "good", ["cam_exo_40"]],
    ],
    refs: [["1KI.8", "1 Kings 8:10-11", "The glory fills Solomon's temple"], ["JHN.1", "John 1:14", "We saw His glory"], ["REV.21", "Revelation 21:3", "The dwelling place of God is with man"]],
  },
});

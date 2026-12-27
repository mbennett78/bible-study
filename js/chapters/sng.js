// Song of Songs chapter notes.
import { makeBook } from "./make.js";

const sources = {
  dict_seal: { text: "Bible dictionaries on \"Seal\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/s/seal.htm" },
  com_songs_8_6: { text: "Commentaries on Song of Songs 8:6, Bible Hub (Barnes, Ellicott, Pulpit and others)", url: "https://biblehub.com/commentaries/songs/8-6.htm" },
  longmanS: "Tremper Longman III, Song of Songs, New International Commentary on the Old Testament (Eerdmans, 2001).",
  carr: "G. Lloyd Carr, The Song of Solomon, Tyndale Old Testament Commentaries (InterVarsity Press, 1984).",
  garrett: "Duane A. Garrett, Proverbs, Ecclesiastes, Song of Songs, New American Commentary 14 (Broadman & Holman, 1993).",
  duguid: "Iain M. Duguid, The Song of Songs, Tyndale Old Testament Commentaries 19 (InterVarsity Press, 2015).",
  halot: "Koehler and Baumgartner, The Hebrew and Aramaic Lexicon of the Old Testament (Brill, 1994-2000).",
  cam_sng_1: { text: "Cambridge Bible for Schools and Colleges on Song of Songs 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/songs/1.htm" },
  pul_sng_1: { text: "Pulpit Commentary on Song of Songs 1, Bible Hub", url: "https://biblehub.com/commentaries/pulpit/songs/1.htm" },
  cam_sng_2: { text: "Cambridge Bible for Schools and Colleges on Song of Songs 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/songs/2.htm" },
  ell_sng_2: { text: "Ellicott's Commentary on Song of Songs 2, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/songs/2.htm" },
  bar_sng_3: { text: "Barnes' Notes on Song of Songs 3, Bible Hub", url: "https://biblehub.com/commentaries/barnes/songs/3.htm" },
  dict_crown: { text: "Bible dictionaries on \"Crown\", Bible Hub (Easton, Smith, ISBE and others)", url: "https://biblehub.com/topical/c/crown.htm" },
  cam_sng_4: { text: "Cambridge Bible for Schools and Colleges on Song of Songs 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/songs/4.htm" },
  cam_sng_6: { text: "Cambridge Bible for Schools and Colleges on Song of Songs 6, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/songs/6.htm" },
  ell_sng_6: { text: "Ellicott's Commentary on Song of Songs 6, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/songs/6.htm" },
  cam_sng_8: { text: "Cambridge Bible for Schools and Colleges on Song of Songs 8, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/songs/8.htm" },
  ell_sng_8: { text: "Ellicott's Commentary on Song of Songs 8, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/songs/8.htm" },
};

export default makeBook({ lang: "Hebrew", sources, use: ["carr", "duguid"] }, {
  1: {
    intro: "\"This is Solomon's Song of Songs.\" A young woman longs for her beloved: \"Your love more than wine.\" She is dark from working in the vineyards. The two praise each other in the language of shepherds and gardens: \"How beautiful you are, my darling.\" Friends join in.",
    v: [
      ["1:1", "Song of Songs", "\"Song of Songs\" is a Hebrew way of saying the greatest song, like \"King of kings.\" The book celebrates love between a bride and groom."],
      ["1:2", "Your love is more delightful than wine", "The bride opens with longing: his love is better than wine. The Song is honest about the delight of married love."],
      ["1:15", "How beautiful you are, my darling", "He tells her she is beautiful, and her eyes are like doves. Words of praise and honor are part of love."],
    ],
    why: "The Song of Songs celebrates love between a man and a woman and never mentions God directly. Readers through history have understood it in different ways.",
    views: [
      ["A celebration of married love", "Many today read it first as poetry honoring the love of husband and wife as God's good gift, consistent with Genesis 2, while also seeing it reflect the greater love of God for His people.", ["longmanS", "garrett", "carr"]],
      ["A picture of God and His people", "For much of history, Jewish readers saw it as a picture of God's love for Israel and Christians as Christ's love for the church, and many still emphasize this reading alongside the plain one.", ["duguid"]],
    ],
    differ: "One view says the Song is about a husband and wife. The other says it is about God's love for His people.",
    common: "All agree love and faithfulness in marriage are good gifts of God, and that human love at its best points to God's own love.",
    bg: [
      ["Dark like the tents of Kedar", "\"I am dark, yet lovely... like the tents of Kedar\" (1:5). Kedar was a tribe of desert herders whose tents were woven from black goat hair. Working outdoors in the vineyards had darkened her skin (1:6).", "good", ["longmanS", "carr"]],
      ["Pharaoh's horses", "He compares her to a mare among Pharaoh's chariots (1:9). That sounds strange to us, but it was high praise. Egypt's horses were famous, and Solomon bought many of them (1 Kings 10:28). Old Arab love poems make the same comparison. In the next verse he praises her own beads and jewelry (1:10).", "strong", ["cam_sng_1", "pul_sng_1"]],
    ],
    w: [["דּוֹד", "dod", "H1730", "beloved, love", "The bride's name for the groom, used over thirty times in the Song: \"My beloved is mine, and I am his\" (2:16). The name David may come from the same root.", ["halot", "garrett"]]],
    refs: [["GEN.2", "Genesis 2:23-25", "The first marriage"], ["EPH.5", "Ephesians 5:25-32", "Christ and the church"], ["HOS.2", "Hosea 2:19-20", "I will betroth you to Me"]],
  },
  2: {
    intro: "\"I am a rose of Sharon, a lily of the valley.\" \"His banner over me is love.\" Winter is past: \"Arise, my darling. Come away with me, my beautiful one. For now the winter is past; the rain is over and gone. The flowers have appeared in the countryside.\" \"Catch for us the foxes—the little foxes that ruin the vineyards.\" \"My beloved is mine, and I am his.\"",
    v: [
      ["2:4", "His banner over me is love", "He brought her to the banquet hall, and his banner over her is love. Like a flag over an army, his love is openly shown."],
      ["2:7", "Do not arouse or awaken love until the time is right", "A refrain urging patience: wait for the right time."],
      ["2:11-12", "The winter is past", "Winter is over, the rain has gone, and flowers appear. He invites her to come away in the springtime of love."],
      ["2:15", "The little foxes that ruin the vineyards", "Little foxes could ruin a vineyard in bloom. Small problems left alone can spoil love, so deal with them early."],
      ["2:16", "My beloved is mine, and I am his", "She says: my beloved is mine, and I am his. Love means belonging to each other. The line returns, reversed, in 6:3."],
    ],
    bg: [
      ["The rose of Sharon", "The Sharon was the fertile coastal plain of Israel, covered with wildflowers in spring. The \"rose of Sharon\" (2:1) was probably a crocus or similar bulb flower rather than a rose. She calls herself a simple wildflower; he calls her a lily among thorns (2:2).", "good", ["longmanS", "carr"]],
      ["Spring in Israel", "\"The winter is past, the rain is over and gone\" (2:11). It rains in Israel mostly in the cool months, and then hardly at all until fall. For a few weeks in spring the hills are covered with flowers. Turtledoves are away for the winter and come back in early April, so their voice meant that spring was here (2:12).", "strong", ["cam_sng_2", "ell_sng_2"]],
    ],
    w: [["חֲבַצֶּלֶת", "chavatselet", "H2261", "crocus, meadow flower", "A spring flower. Isaiah 35:1 uses the same word: the desert will \"it will bloom profusely.\"", ["halot", "duguid"]]],
    refs: [["SNG.8", "Song of Songs 8:4", "The refrain repeated"], ["1CO.13", "1 Corinthians 13:4-7", "Love is patient"]],
  },
  3: {
    intro: "At night the young woman searches for the one her soul loves through the city streets, asks the watchmen, and finds him: \"I held him and would not let go.\" Then a royal procession comes up from the wilderness: Solomon's carriage, guarded by sixty mighty men, on his wedding day.",
    v: [
      ["3:1", "I sought the one I love", "In a dream-like night scene she searches the city for him. Real love goes looking; it will not sit still."],
      ["3:4", "I held him and would not let go", "Once she finds him, she will not let go. Many readers hear in this how a believer clings to the Lord (Genesis 32:26)."],
      ["3:11", "On the day of his wedding", "His mother crowns him \"the day of his heart's rejoicing.\" A wedding is meant to be a day of deep joy."],
      ["3:5", "Do not arouse or awaken love until the time is right", "A refrain repeated three times (2:7; 3:5; 8:4): love has its right time, so do not rush it."],
    ],
    bg: [
      ["A royal wedding procession", "Royal weddings included a procession with music and guards. Solomon's carried couch (3:9-10) is made of timber from Lebanon, with posts of silver, a back of gold and a seat of purple cloth, the finest materials in his kingdom.", "good", ["longmanS", "garrett"]],
      ["Crowned on the wedding day", "Solomon wears a crown that his mother gave him for his wedding (3:11). It wasn't only for kings. Brides and grooms in Israel wore crowns or fancy headpieces on their wedding day too, and Isaiah speaks of a groom dressed like that (Isaiah 61:10). Some crowns in the Bible were wreaths of flowers or leaves. A wedding was a day to feel like royalty.", "good", ["bar_sng_3", "dict_crown"]],
    ],
    refs: [["JHN.20", "John 20:15-17", "Mary seeks Jesus at the tomb"]],
  },
  4: {
    intro: "The groom praises his bride in poetic pictures from nature: eyes like doves, hair like a flock of goats, a neck like the tower of David. \"You are altogether beautiful, my darling; in you there is no flaw.\" She is \"a garden locked,\" a spring sealed up, kept pure for him.",
    v: [
      ["4:1", "Your eyes are like doves", "He praises her beauty from head to toe, using pictures from their world: doves, a flock of goats, sheep fresh from washing."],
      ["4:7", "You are altogether beautiful", "You are altogether beautiful, my darling; there is no flaw in you. Love looks with delight."],
      ["4:12", "My sister, my bride, you are a garden locked up", "She is like a locked garden and a sealed spring, kept for him alone. The picture speaks of faithfulness and purity."],
    ],
    bg: [
      ["Ancient love poetry", "Egyptian love songs from about 1300-1100 BC use similar images: gardens, gazelles, \"my sister\" as a term of affection. The Song fits this tradition of poetry.", "strong", ["longmanS", "carr"]],
      ["Shields on the tower", "Her neck is \"like the tower of David... on it hang a thousand shields\" (4:4). Soldiers hung their shields on towers and walls, and Ezekiel says that it made the city of Tyre beautiful (Ezekiel 27:11). He is thinking of rows of beads or coins on her necklace.", "good", ["cam_sng_4"]],
    ],
    refs: [["EPH.5", "Ephesians 5:27", "Holy and blameless"]],
  },
  5: {
    intro: "The beloved knocks at night, but she is slow to open; when she does, he is gone. She searches, and the watchmen mistreat her. The daughters of Jerusalem ask what makes her beloved better than others, and she describes him: \"My beloved is dazzling and ruddy, outstanding among ten thousand... This is my beloved and this is my friend.\"",
    v: [
      ["5:2", "My heart is awake", "In a dream-like scene, she is asleep but her heart is awake, and she hears her beloved knocking."],
      ["5:6", "My beloved, but he had turned and gone", "She is slow to open, and when she does he has gone. Love missed by delay leads her to search the city."],
      ["5:10", "Outstanding among ten thousand", "Asked what makes him special, she says he stands out among ten thousand. To her, no one compares."],
      ["5:16", "This is my beloved and this is my friend", "This is my beloved, and this is my friend. Romance and friendship belong together in marriage."],
    ],
    bg: [["A night of searching", "In a dream-like scene, she hesitates to open the door, and when she does, he is gone (5:2-6). Searching the city at night, she is struck by the watchmen (5:7). Then she describes him with love to the daughters of Jerusalem: \"This is my beloved and this is my friend\" (5:16).", "good", ["longmanS", "garrett"]]],
    refs: [["REV.3", "Revelation 3:20", "I stand at the door and knock"]],
  },
  6: {
    intro: "The daughters ask where the beloved has gone. She knows: to his garden. \"I belong to my beloved and he belongs to me.\" He praises her again: \"My dove, my perfect one, is unique.\" Even queens praise her. \"Who is this who shines like the dawn, as fair as the moon, as bright as the sun.\"",
    v: [
      ["6:3", "I belong to my beloved and he belongs to me", "After a time apart (5:6), they belong to each other again. The vow from 2:16 comes back with its order turned around."],
      ["6:9", "My dove, my perfect one, is unique", "Even among sixty queens and eighty concubines (6:8), she is the only one for him. Faithful love sees one person as one of a kind."],
      ["6:10", "Who is this who shines like the dawn", "Dawn, moon and sun: her beauty is described with the brightest things in the sky."],
      ["6:4", "You are as beautiful, my darling, as Tirzah, as lovely as Jerusalem", "Tirzah, whose name means \"pleasant,\" was a lovely city that later became a royal capital of the northern kingdom (1 Kings 16:23)."],
    ],
    bg: [
      ["The Shulammite", "The bride is called \"the Shulammite\" (6:13). Some think it means a woman from Shunem; others see it as a feminine form of Solomon's name, \"Solomon's bride.\"", "good", ["longmanS", "carr"]],
      ["As lovely as Tirzah", "\"You are as beautiful, my darling, as Tirzah, as lovely as Jerusalem\" (6:4). Tirzah was a town in the northern hills, and its name means something like \"pleasing.\" It was the first capital of the northern kingdom, until King Omri moved to Samaria (1 Kings 16:23-24). So he compares her to the loveliest towns of the north and the south.", "good", ["cam_sng_6", "ell_sng_6"]],
    ],
    w: [["שׁוּלַמִּית", "Shulammit", "H7759", "Shulammite", "Found only in 6:13. The word sounds like shalom, peace, and like Shelomo, Solomon.", ["halot", "garrett"]]],
    refs: [["SNG.2", "Song of Songs 2:16", "The earlier vow"]],
  },
  7: {
    intro: "Friends call out to the young woman as she dances. Her beloved praises her beauty from her feet to her head. She answers, \"I belong to my beloved, and his desire is for me,\" and invites him to go out to the countryside together where the vines have budded.",
    v: [
      ["7:1", "How beautiful are your sandaled feet", "He praises her from her feet up, the reverse of 4:1-5. In the Song, love is honest, kind and full of delight."],
      ["7:10", "I belong to my beloved, and his desire is for me", "After the fall, the woman's desire is for a husband who rules over her (Genesis 3:16). Here his desire is for her. Many see love being healed."],
      ["7:12", "Let us go early to the vineyards", "Love makes time. The couple plan a day in the countryside among the vines and blossoms."],
    ],
    bg: [["The pools of Heshbon", "\"Your eyes are like the pools of Heshbon\" (7:4). Heshbon lay east of the Jordan. Excavations at Tell Hesban have uncovered a large ancient water reservoir cut into the rock.", "good", ["longmanS", "carr"]]],
    refs: [["GEN.3", "Genesis 3:16", "Desire after the fall; here love is restored"]],
  },
  8: {
    intro: "\"Set me as a seal over your heart... for love is as strong as death... Its sparks are fiery flames, the fiercest blaze of all. Mighty waters cannot quench love; rivers cannot sweep it away.\" Love cannot be bought. The Song ends with the lovers calling to each other.",
    v: [
      ["8:4", "Do not arouse or awaken love until the time is right", "For the third time she warns: do not stir up or awaken love until the right time (2:7; 3:5)."],
      ["8:6", "Love is as strong as death", "Set me as a seal over your heart. Love is as strong as death and its jealousy as fierce as the grave. Its flames are the very flame of the LORD."],
      ["8:6", "The fiercest blaze of all", "Possibly the only mention of God's name in the Song."],
      ["8:7", "Mighty waters cannot quench love", "Floods cannot put out love, and rivers cannot sweep it away. Even all of a person's wealth could not buy it."],
    ],
    bg: [
      ["A seal over the heart", "A seal was a small carved stone that made its owner's mark in clay. People wore it on a cord or on the hand, and they prized it (8:6). She is asking to be kept close always, like the thing he would never lose.", "strong", ["dict_seal", "com_songs_8_6"]],
      ["A vineyard for hire", "Solomon had a vineyard that was so good that its fruit was worth a thousand shekels of silver (8:11). He let farmers care for it, and they earned a share (8:12). Jesus told a story about a vineyard rented out like that (Mark 12:1). She says that her own vineyard is hers to give.", "good", ["cam_sng_8", "ell_sng_8"]],
    ],
    w: [["שַׁלְהֶבֶתְיָה", "shalhevetyah", "H7957", "flame of the LORD, mighty flame", "The word ends with \"-yah,\" a short form of God's name. It may mean \"a mighty flame\" or \"the flame of the LORD,\" suggesting that true love comes from God.", ["halot", "longmanS"]]],
    refs: [["ROM.8", "Romans 8:35-39", "Nothing can separate us from the love of God"], ["1CO.13", "1 Corinthians 13:7-8", "Love never fails"], ["1JN.4", "1 John 4:7-8", "Love comes from God"]],
  },
});

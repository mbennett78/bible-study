// Songs that grew out of the Bible, for Songs and radio in Reference & Resources: old hymns, a cappella
// singing, songs of today, a few everyone knows from the radio, and songs for young children.
//
// Each song has:
//   id, title, by, year   who wrote the words (or who made the song known), and when
//   at                    the passages it goes with, main one first: "LAM.3.22"
//   note                  one plain line on how the song and the passage connect
//   topics                which of the TOPICS below it is listed under
//   listen                videos that play in the app's own player: [YouTube code, who is singing]
//   kids                  true for songs sung with young children
//   words                 true when the words are in song-words.js
//   find                  what to search a music store for, when the title and name wouldn't find it
//
// The rules for this list:
//   1. The passage is really what the song is about, or its words come from there. The note says which.
//   2. Words are shown in the app only for hymns old enough to be free for everyone (published in the
//      United States before 1931). They are in song-words.js. For the rest there is only a link.
//   3. Everyone is listed the same plain way, and nobody is recommended. Not every church sings with
//      instruments, so a recording that is voices only comes first and says so.
//   4. Check that the video still plays in other apps, and use the artist's own channel when there is one.

// Voices only: one man singing every part.
const HYMNS = "A Cappella Hymns, voices only";
const ELDRIDGE = "Acapeldridge, voices only";
const ROGERS = "John Rogers, voices only";
const CEDARMONT = "Cedarmont Kids";

export const TOPICS = [
  ["baptism", "Baptism"],
  ["christmas", "Christmas"],
  ["comfort", "Comfort in hard times"],
  ["creation", "Creation"],
  ["cross", "The cross"],
  ["following", "Following Jesus"],
  ["word", "God's word"],
  ["grace", "Grace and forgiveness"],
  ["heaven", "Heaven"],
  ["love", "Love and friendship"],
  ["praise", "Praise and thanks"],
  ["resurrection", "The resurrection"],
  ["trust", "Trust and courage"],
];

export const SONGS = [
  /* ---------- Hymns ---------- */
  { id: "abide", title: "Abide with Me", by: "Henry Francis Lyte", year: 1847, at: ["LUK.24.29"], note: "Takes its first line from what two disciples asked Jesus on the road to Emmaus. Lyte wrote it in the last months of his life.", topics: ["comfort", "resurrection"], listen: [["1wS0o7HMJiQ", HYMNS]], words: true },
  { id: "creatures", title: "All Creatures of Our God and King", by: "Francis of Assisi; English by William Draper", year: 1919, at: ["PSA.148"], note: "Like the psalm, it calls the sun, moon, wind and water to praise God. Francis wrote the first version about 1225.", topics: ["creation", "praise"], listen: [["9K4k9OvJz6s", HYMNS]] },
  { id: "oldhundredth", title: "All People That on Earth Do Dwell", by: "William Kethe", year: 1561, at: ["PSA.100"], note: "Psalm 100 put into rhyme. Its tune is known as the Old Hundredth.", topics: ["praise"], listen: [["TiX3kVxm5Ks", "Choir of King's College, Cambridge"]], words: true },
  { id: "amazing", title: "Amazing Grace", by: "John Newton", year: 1779, at: ["1CH.17.16", "JHN.9.25", "EPH.2.8"], note: "Newton, who once captained slave ships, wrote it to go with a New Year's sermon on David's prayer in 1 Chronicles 17. \"Was blind, but now I see\" comes from John 9.", topics: ["grace"], listen: [["YXd-FyGMVto", HYMNS]], words: true },
  { id: "breadoflife", title: "Break Thou the Bread of Life", by: "Mary Lathbury", year: 1877, at: ["JHN.6.35", "MAT.14.19"], note: "Remembers Jesus breaking the loaves by the sea, and asks Him to feed us from the Scriptures.", topics: ["word"], listen: [["NQpj4TSe-Ec", ELDRIDGE]], words: true },
  { id: "sheaves", title: "Bringing in the Sheaves", by: "Knowles Shaw", year: 1874, at: ["PSA.126.5"], note: "From the psalm's promise that those who sow in tears will come home singing with the harvest.", topics: ["comfort"], listen: [["xYagTrjtpPE", ROGERS]], words: true },
  { id: "fount", title: "Come, Thou Fount of Every Blessing", by: "Robert Robinson", year: 1758, at: ["1SA.7.12"], note: "\"Here I raise my Ebenezer\" is the stone Samuel set up and named \"stone of help.\"", topics: ["grace", "praise"], listen: [["llPoc5wAgYQ", HYMNS]], words: true },
  { id: "crown", title: "Crown Him with Many Crowns", by: "Matthew Bridges", year: 1851, at: ["REV.19.12"], note: "From John's vision of Jesus wearing many crowns.", topics: ["praise", "resurrection"], listen: [["rvgX_WGsdrI", HYMNS]], words: true },
  { id: "victory", title: "Faith Is the Victory", by: "John Yates", year: 1891, at: ["1JN.5.4"], note: "The chorus is John's own line about the faith that overcomes the world.", topics: ["trust"], listen: [["DWvadf5S0OI", HYMNS]], words: true },
  { id: "faithfulness", title: "Great Is Thy Faithfulness", by: "Thomas Chisholm", year: 1923, at: ["LAM.3.22"], note: "The title and \"morning by morning new mercies I see\" come from this chapter.", topics: ["comfort", "praise", "trust"], listen: [["Soh9WKhmZa4", HYMNS]], words: true },
  { id: "guideme", title: "Guide Me, O Thou Great Jehovah", by: "William Williams", year: 1745, at: ["EXO.13.21", "EXO.16.4", "JOS.3.17"], note: "A Welsh hymn that walks with Israel through the wilderness: the cloud and fire, the bread from heaven, and the Jordan.", topics: ["trust", "heaven"], listen: [["5FRURGCTnqA", HYMNS]], words: true },
  { id: "haveown", title: "Have Thine Own Way, Lord", by: "Adelaide Pollard", year: 1907, at: ["JER.18.6"], note: "\"Thou art the Potter, I am the clay\" is Jeremiah's visit to the potter's house.", topics: ["following"], listen: [["n5gZq3AOTZ8", ROGERS]], words: true },
  { id: "higher", title: "Higher Ground", by: "Johnson Oatman Jr.", year: 1898, at: ["PHP.3.14"], note: "\"I'm pressing on the upward way\" follows Paul's words about pressing on toward the goal.", topics: ["following"], listen: [["9I0FokwlsFE", HYMNS]], words: true },
  { id: "sparrow", title: "His Eye Is on the Sparrow", by: "Civilla Martin", year: 1905, at: ["MAT.10.29"], note: "From Jesus' words that not one sparrow falls without the Father. A friend who had been sick in bed for years gave Martin the idea.", topics: ["comfort", "trust"], listen: [["pat5Ns-h5Cg", HYMNS]], words: true },
  { id: "holy", title: "Holy, Holy, Holy", by: "Reginald Heber", year: 1826, at: ["REV.4.8", "ISA.6.3"], note: "The song of the living creatures around God's throne, which Isaiah heard too.", topics: ["praise"], listen: [["lsQQRZaTerE", HYMNS]], words: true },
  { id: "foundation", title: "How Firm a Foundation", by: "Unknown; first printed as by \"K\"", year: 1787, at: ["ISA.43.2", "HEB.13.5"], note: "Its middle verses are God's promises in Isaiah to be with His people through deep waters and fire.", topics: ["comfort", "trust", "word"], listen: [["SYKpBQZpRGU", ROGERS]], words: true },
  { id: "howgreat", title: "How Great Thou Art", by: "Carl Boberg; English by Stuart Hine", year: 1949, at: ["PSA.8.3"], note: "Began as a Swedish poem in 1885. Like the psalm, it looks at the stars and wonders at God.", topics: ["creation", "praise"], listen: [["BllDD7zpHbg", ELDRIDGE]] },
  { id: "young", title: "How Shall the Young Secure Their Hearts", by: "Isaac Watts", year: 1719, at: ["PSA.119.9"], note: "Watts turned the psalm's question to young people into a song.", topics: ["word"], listen: [["tskp0wUPCvs", HYMNS]] },
  { id: "redeemerlives", title: "I Know That My Redeemer Lives", by: "Samuel Medley", year: 1775, at: ["JOB.19.25"], note: "Begins with Job's words of hope in the middle of his suffering.", topics: ["comfort", "resurrection"], listen: [["UDs3i11qrrM", ROGERS]], words: true },
  { id: "believed", title: "I Know Whom I Have Believed", by: "Daniel Whittle", year: 1883, at: ["2TI.1.12"], note: "The whole chorus is this verse, nearly word for word from the King James Bible.", topics: ["trust"], listen: [["ZsFoFVRRYPk", "Fountainview Academy"]], words: true },
  { id: "garden", title: "In the Garden", by: "C. Austin Miles", year: 1912, at: ["JHN.20.11"], note: "Miles wrote it after reading about Mary Magdalene meeting Jesus at the tomb. She is the one singing.", topics: ["resurrection"], listen: [["i9LxvTZy5gE", HYMNS]], words: true },
  { id: "itiswell", title: "It Is Well with My Soul", by: "Horatio Spafford", year: 1873, at: ["ISA.66.12"], note: "Spafford wrote it after losing his four daughters at sea. \"Peace like a river\" is a picture from Isaiah.", topics: ["comfort", "trust"], listen: [["wy3HWKyBteg", HYMNS]], words: true },
  { id: "joy", title: "Joy to the World", by: "Isaac Watts", year: 1719, at: ["PSA.98.4"], note: "Watts wrote it from Psalm 98, not from the Christmas story, though it is now sung at Christmas.", topics: ["christmas", "praise"], listen: [["hHzb0ilsvgg", HYMNS]], words: true },
  { id: "justasiam", title: "Just As I Am", by: "Charlotte Elliott", year: 1835, at: ["JHN.6.37"], note: "Elliott, who was ill for much of her life, wrote it on Jesus' promise never to turn away anyone who comes to Him.", topics: ["grace"], listen: [["XOEtLtpCXP8", HYMNS]], words: true },
  { id: "leaning", title: "Leaning on the Everlasting Arms", by: "Elisha Hoffman and Anthony Showalter", year: 1887, at: ["DEU.33.27"], note: "Showalter wrote the chorus from this verse while comforting two friends whose wives had died.", topics: ["comfort", "trust"], listen: [["lneA46frKT4", HYMNS]], words: true },
  { id: "arose", title: "Low in the Grave He Lay", by: "Robert Lowry", year: 1874, at: ["LUK.24.6", "MAT.28.6"], note: "Lowry wrote it on the angels' words at the empty tomb.", topics: ["resurrection"], listen: [["4ExVIvNvXZs", HYMNS]], words: true },
  { id: "tempest", title: "Master, the Tempest Is Raging", by: "Mary Ann Baker", year: 1874, at: ["MRK.4.38"], note: "The disciples' cry in the storm, and the \"Peace, be still\" that answered it.", topics: ["comfort", "trust"], listen: [["nlpSl3yadO4", ELDRIDGE]], words: true },
  { id: "mighty", title: "A Mighty Fortress Is Our God", by: "Martin Luther; English by Frederick Hedge", year: 1529, at: ["PSA.46.1"], note: "Luther's hymn on Psalm 46, God as our refuge and strength.", topics: ["trust"], listen: [["rNXxkVuwxY0", HYMNS]], words: true },
  { id: "solidrock", title: "My Hope Is Built on Nothing Less", by: "Edward Mote", year: 1834, at: ["MAT.7.24", "1CO.3.11"], note: "Solid rock and sinking sand, as in Jesus' story of the two builders.", topics: ["grace", "trust"], listen: [["4p4OrSEPGvI", HYMNS]], words: true },
  { id: "nearer", title: "Nearer, My God, to Thee", by: "Sarah Flower Adams", year: 1841, at: ["GEN.28.12"], note: "Tells Jacob's night at Bethel: the stone for a pillow and the steps up to heaven.", topics: ["comfort"], listen: [["CJHZz2VzmIY", HYMNS]], words: true },
  { id: "ninety", title: "The Ninety and Nine", by: "Elizabeth Clephane", year: 1868, at: ["LUK.15.4"], note: "Jesus' story of the shepherd who left ninety-nine sheep to find one.", topics: ["grace"], listen: [["VqRjmVp4cR8", ELDRIDGE]], words: true },
  { id: "blood", title: "Nothing but the Blood of Jesus", by: "Robert Lowry", year: 1876, at: ["HEB.9.22", "1JN.1.7"], note: "Lowry printed it with Hebrews 9:22, on forgiveness and the shedding of blood.", topics: ["cross", "grace"], listen: [["vKA3pTQmCwE", ROGERS]], words: true },
  { id: "emmanuel", title: "O Come, O Come, Emmanuel", by: "Latin hymn; English by John Mason Neale", year: 1851, at: ["ISA.7.14", "MAT.1.23"], note: "Emmanuel, the name Isaiah gave, means \"God with us.\"", topics: ["christmas"], listen: [["XscjCSH2Oog", HYMNS]] },
  { id: "agespast", title: "O God, Our Help in Ages Past", by: "Isaac Watts", year: 1719, at: ["PSA.90.1"], note: "Psalm 90 in rhyme: people come and go, but God is from everlasting.", topics: ["comfort", "trust"], listen: [["iJU8u9tf5dk", "Hymns of Grace"]], words: true },
  { id: "praisemysoul", title: "Praise, My Soul, the King of Heaven", by: "Henry Francis Lyte", year: 1834, at: ["PSA.103.1"], note: "Lyte's own telling of Psalm 103.", topics: ["grace", "praise"], listen: [["BAn66HtnuCw", "Choir of King's College, Cambridge"]], words: true },
  { id: "rejoice", title: "Rejoice, the Lord Is King", by: "Charles Wesley", year: 1744, at: ["PHP.4.4"], note: "The refrain, \"again I say, rejoice,\" is Paul's line from prison.", topics: ["praise"], listen: [["HlMx8tJgr3I", "Southwestern Seminary Oratorio Chorus"]], words: true },
  { id: "rockofages", title: "Rock of Ages", by: "Augustus Toplady", year: 1776, at: ["EXO.33.22", "1CO.10.4"], note: "The \"cleft\" rock is where God sheltered Moses. Paul calls Christ the spiritual rock.", topics: ["cross", "grace"], listen: [["Ro-KdXSNHdM", HYMNS]], words: true },
  { id: "savior", title: "Savior, Like a Shepherd Lead Us", by: "Credited to Dorothy Thrupp", year: 1836, at: ["JHN.10.11", "PSA.23.1"], note: "A prayer to the Good Shepherd, first printed for children.", topics: ["following", "trust"], listen: [["9gz7blJO61s", HYMNS]], words: true },
  { id: "sendlight", title: "Send the Light", by: "Charles Gabriel", year: 1890, at: ["ACT.16.9"], note: "\"The Macedonian call\" is the man in Paul's dream asking for help.", topics: ["following"], listen: [["4RjmtL7nmw0", ELDRIDGE]], words: true },
  { id: "river", title: "Shall We Gather at the River", by: "Robert Lowry", year: 1864, at: ["REV.22.1"], note: "The river of life that John saw flowing from God's throne. It is often sung at baptisms.", topics: ["baptism", "heaven"], listen: [["ZPobHmyHC-A", ROGERS]], words: true },
  { id: "softly", title: "Softly and Tenderly", by: "Will Thompson", year: 1880, at: ["MAT.11.28"], note: "\"Ye who are weary, come home\" answers Jesus' call to the weary.", topics: ["comfort", "grace"], listen: [["C_Z5kXjvR2E", HYMNS]], words: true },
  { id: "firmament", title: "The Spacious Firmament on High", by: "Joseph Addison", year: 1712, at: ["PSA.19.1"], note: "Psalm 19 in rhyme: the sky tells the glory of God.", topics: ["creation", "praise"], listen: [["qLOzTEVxfVU", HYMNS]], words: true },
  { id: "standup", title: "Stand Up, Stand Up for Jesus", by: "George Duffield", year: 1858, at: ["EPH.6.13"], note: "Sings of putting on the gospel armor from Paul's letter.", topics: ["following", "trust"], listen: [["wgRudMZvrjA", HYMNS]], words: true },
  { id: "standing", title: "Standing on the Promises", by: "R. Kelso Carter", year: 1886, at: ["2PE.1.4"], note: "Built on Peter's words about God's great and precious promises.", topics: ["trust", "word"], listen: [["-yc6iH-HW-A", HYMNS]], words: true },
  { id: "takemylife", title: "Take My Life and Let It Be", by: "Frances Havergal", year: 1874, at: ["ROM.12.1"], note: "Offers hands, feet, voice and heart, as Paul asks us to offer our whole selves.", topics: ["following"], listen: [["BaIVfncipO0", ROGERS]], words: true },
  { id: "churchs", title: "The Church's One Foundation", by: "Samuel Stone", year: 1866, at: ["1CO.3.11", "EPH.2.20"], note: "Its first line is Paul's: no foundation but Jesus Christ.", topics: ["following"], listen: [["rq1r9mQEZPA", HYMNS]], words: true },
  { id: "lightofworld", title: "The Light of the World Is Jesus", by: "Philip Bliss", year: 1875, at: ["JHN.8.12", "JHN.9.5"], note: "Jesus' own name for Himself, and the blind man who came to see.", topics: ["following"], listen: [["gaBqBwqoux8", "Temple Baptist Church"]], words: true },
  { id: "numbers6", title: "The Lord Bless You and Keep You", by: "Music by Peter Lutkin", year: 1900, at: ["NUM.6.24"], note: "The words are the blessing God gave Moses for the priests to say over Israel.", topics: ["love", "praise"], listen: [["jTSDc5Ls8Dw", HYMNS]] },
  { id: "shepherd", title: "The Lord's My Shepherd", by: "Scottish Psalter", year: 1650, at: ["PSA.23.1"], note: "Psalm 23 in rhyme, so that a whole church could sing it.", topics: ["comfort", "trust"], listen: [["lTHr9UcvWko", ELDRIDGE]], words: true },
  { id: "fountain", title: "There Is a Fountain", by: "William Cowper", year: 1772, at: ["ZEC.13.1"], note: "From Zechariah's promise of a fountain opened for sin. Cowper struggled with deep sadness all his life.", topics: ["cross", "grace"], listen: [["583sRsRd7lE", HYMNS]], words: true },
  { id: "showers", title: "There Shall Be Showers of Blessing", by: "Daniel Whittle", year: 1883, at: ["EZK.34.26"], note: "The title is God's promise to His flock in this chapter.", topics: ["praise"], listen: [["IrDwO0TQWjM", "Gaither, with Sue Dodge"]], words: true },
  { id: "fathersworld", title: "This Is My Father's World", by: "Maltbie Babcock", year: 1901, at: ["PSA.24.1", "GEN.1.31"], note: "The earth is the Lord's, as the psalm says. Babcock, a pastor, loved long walks outdoors.", topics: ["creation", "praise"], listen: [["8uF6iXkR7fA", HYMNS]], words: true },
  { id: "trustobey", title: "Trust and Obey", by: "John Sammis", year: 1887, at: ["1JN.1.7"], note: "\"When we walk with the Lord in the light\" is John's picture of walking in the light.", topics: ["following", "trust"], listen: [["n4U-yx6cFb0", HYMNS]], words: true },
  { id: "werethere", title: "Were You There?", by: "African American spiritual", year: 1899, at: ["JHN.19.18", "LUK.23.33"], note: "Asks us to stand at the cross and the tomb. It was sung for years before it was printed.", topics: ["cross", "resurrection"], listen: [["0xVR70BjFK8", HYMNS]] },
  { id: "friend", title: "What a Friend We Have in Jesus", by: "Joseph Scriven", year: 1855, at: ["JHN.15.15"], note: "Jesus called His disciples friends. Scriven wrote it to comfort his mother.", topics: ["comfort", "love"], listen: [["LarFhGeE-ac", ELDRIDGE]], words: true },
  { id: "wondrous", title: "When I Survey the Wondrous Cross", by: "Isaac Watts", year: 1707, at: ["GAL.6.14", "JHN.19.34"], note: "\"Forbid it, Lord, that I should boast\" is Paul's line about the cross.", topics: ["cross"], listen: [["57JY8sX-vL4", HYMNS]], words: true },
  { id: "rollcalled", title: "When the Roll Is Called Up Yonder", by: "James Black", year: 1893, at: ["1TH.4.16"], note: "Begins with the trumpet of the Lord, from Paul's letter.", topics: ["heaven", "resurrection"], listen: [["JteXuQXjFMY", HYMNS]], words: true },
  { id: "shepherds", title: "While Shepherds Watched Their Flocks", by: "Nahum Tate", year: 1700, at: ["LUK.2.8"], note: "Luke 2:8-14 in rhyme, nearly verse by verse.", topics: ["christmas"], listen: [["eSyUvOUZwxQ", "Love to Sing"]], words: true },
  { id: "whiter", title: "Whiter Than Snow", by: "James Nicholson", year: 1872, at: ["PSA.51.7"], note: "David's prayer to be washed clean, put to music.", topics: ["grace"], listen: [["ORslb2Tw3ws", HYMNS]], words: true },

  /* ---------- Spirituals and songs of today ---------- */
  { id: "downriver", title: "Down to the River to Pray", by: "Traditional; sung by Alison Krauss", year: 2000, at: ["MAT.3.6", "ACT.16.13"], note: "An old American song about going to the river to pray. A film scene of a river baptism made it known again.", topics: ["baptism"], listen: [["4SZv7JJqcNY", "Alison Krauss, voices only"]], find: "Down to the River to Pray Alison Krauss" },
  { id: "water", title: "Take Me to the Water", by: "African American spiritual", year: "", at: ["ACT.8.36"], note: "Long sung at baptisms. In Acts 8 a traveler sees water and asks to be baptized.", topics: ["baptism"], listen: [["_7h_ZWV4JTY", "Deborah Joy Winans"]], find: "Take Me to the Water Deborah Joy Winans" },
  { id: "reasons", title: "10,000 Reasons (Bless the Lord)", by: "Matt Redman and Jonas Myrin", year: 2011, at: ["PSA.103.1"], note: "The chorus opens like the psalm, telling our own soul to bless the Lord.", topics: ["praise"], listen: [["CzEvkFR1DeA", HYMNS], ["XtwIT8JjddM", "Matt Redman"]], find: "10,000 Reasons Matt Redman" },
  { id: "deer", title: "As the Deer", by: "Martin Nystrom", year: 1984, at: ["PSA.42.1"], note: "The psalm's thirsty deer, longing for water as we long for God.", topics: ["praise"], listen: [["CgxbiDWluI0", HYMNS], ["t9LoiE1gzeU", "Marty Nystrom"]], find: "As the Deer Martin Nystrom" },
  { id: "helives", title: "Because He Lives", by: "Bill and Gloria Gaither", year: 1971, at: ["JHN.14.19"], note: "From Jesus' promise that because He lives, we will live too.", topics: ["comfort", "resurrection"], listen: [["adKzNr6G2os", HYMNS], ["spa7WkwjwGw", "The Gaithers"]], find: "Because He Lives Gaither" },
  { id: "blessedbe", title: "Blessed Be Your Name", by: "Matt and Beth Redman", year: 2002, at: ["JOB.1.21"], note: "\"You give and take away\" is Job's answer on the worst day of his life.", topics: ["comfort", "praise"], listen: [["0fudMFN9M8s", "Matt Redman"]], find: "Blessed Be Your Name Matt Redman" },
  { id: "drybones", title: "Come Alive (Dry Bones)", by: "Lauren Daigle", year: 2014, at: ["EZK.37.4"], note: "Ezekiel's valley, where God told him to speak to the dry bones.", topics: ["trust"], listen: [["e7PUW1olxx8", "Lauren Daigle"]], find: "Come Alive Dry Bones Lauren Daigle" },
  { id: "cleanheart", title: "Create in Me a Clean Heart", by: "Sung by Keith Green", year: 1984, at: ["PSA.51.10"], note: "The words are David's prayer, almost exactly.", topics: ["grace"], listen: [["BFe4r3qe1x0", "Keith Green"]], find: "Create in Me a Clean Heart Keith Green" },
  { id: "everlasting", title: "Everlasting God", by: "Brenton Brown and Ken Riley", year: 2005, at: ["ISA.40.28"], note: "Strength for those who wait on the Lord, from the end of this chapter.", topics: ["trust"], listen: [["JSHRThrP1O0", "Chris Tomlin"]], find: "Everlasting God Chris Tomlin" },
  { id: "worthy", title: "Is He Worthy?", by: "Andrew Peterson and Ben Shive", year: 2018, at: ["REV.5.2"], note: "Asks and answers the question from John's vision: who is worthy to open the scroll?", topics: ["praise"], listen: [["OIahc83Kvp4", "Andrew Peterson"]], find: "Is He Worthy Andrew Peterson" },
  { id: "livinghope", title: "Living Hope", by: "Phil Wickham and Brian Johnson", year: 2018, at: ["1PE.1.3"], note: "Peter's name for what the resurrection gives us.", topics: ["cross", "resurrection"], listen: [["u-1fwZtKJSM", "Phil Wickham"]], find: "Living Hope Phil Wickham" },
  { id: "alive", title: "Our God, He Is Alive", by: "A. W. Dicus", year: 1966, at: ["ACT.17.24", "GEN.1.1"], note: "Well known among Churches of Christ. Like Paul in Athens, it sings of the God who made everything and is living.", topics: ["creation", "praise"], listen: [["8ZOycliNiTk", ELDRIDGE]], find: "Our God He Is Alive a cappella" },
  { id: "seekye", title: "Seek Ye First", by: "Karen Lafferty", year: 1972, at: ["MAT.6.33"], note: "Jesus' words from the Sermon on the Mount, set to music.", topics: ["following", "trust"], listen: [["JInofnk7OX0", "Karen Lafferty"]], find: "Seek Ye First Karen Lafferty" },
  { id: "blessing", title: "The Blessing", by: "Kari Jobe, Cody Carnes and Elevation Worship", year: 2020, at: ["NUM.6.24"], note: "Begins with the priests' blessing, word for word, and prays it over children and grandchildren.", topics: ["love"], listen: [["Zp6aygmvzM4", "Elevation Worship"]], find: "The Blessing Kari Jobe" },
  { id: "thyword", title: "Thy Word", by: "Amy Grant and Michael W. Smith", year: 1984, at: ["PSA.119.105"], note: "The chorus is this verse: a lamp for our feet and a light for our path.", topics: ["word"], listen: [["a6LC8cu03Ig", "Amy Grant"]], find: "Thy Word Amy Grant" },
  { id: "beautifulname", title: "What a Beautiful Name", by: "Ben Fielding and Brooke Ligertwood", year: 2016, at: ["JHN.1.1", "PHP.2.9"], note: "Opens with \"the Word at the beginning,\" as John's Gospel does.", topics: ["praise", "resurrection"], listen: [["nQWFzMvCfLE", "Hillsong Worship"]], find: "What a Beautiful Name Hillsong Worship" },

  /* ---------- Songs many know from the radio ---------- */
  { id: "forty", title: "40", by: "U2", year: 1983, at: ["PSA.40.1"], note: "The rock band U2 took most of the words from the start of Psalm 40, and the title too.", topics: ["trust"], listen: [["rt0TTa9R09k", "U2"]], find: "40 U2" },
  { id: "imagine", title: "I Can Only Imagine", by: "Bart Millard, for MercyMe", year: 1999, at: ["REV.21.3"], note: "Wonders what it will be like to stand before Jesus. Millard wrote it after his father died.", topics: ["comfort", "heaven"], listen: [["N_lrrq_opng", "MercyMe"]], find: "I Can Only Imagine MercyMe" },
  { id: "blacktrain", title: "Long Black Train", by: "Josh Turner", year: 2003, at: ["JAS.1.14"], note: "A country song that pictures temptation as a train, and says to hold to the Lord instead.", topics: ["trust"], listen: [["PyRZTAmcW7c", "Josh Turner"]], find: "Long Black Train Josh Turner" },
  { id: "babylon", title: "Rivers of Babylon", by: "The Melodians", year: 1970, at: ["PSA.137.1", "PSA.19.14"], note: "A reggae song from Jamaica. Most of its words are from Psalm 137, with the last verse of Psalm 19.", topics: ["comfort"], listen: [["BXf1j8Hz2bU", "The Melodians"]], find: "Rivers of Babylon The Melodians" },
  { id: "inthewater", title: "Something in the Water", by: "Carrie Underwood", year: 2014, at: ["ACT.22.16", "ROM.6.4"], note: "A country song about a baptism and a changed life. It ends with lines from \"Amazing Grace.\"", topics: ["baptism"], listen: [["mH9kYn4L8TI", "Carrie Underwood"]], find: "Something in the Water Carrie Underwood" },
  { id: "mancomes", title: "The Man Comes Around", by: "Johnny Cash", year: 2002, at: ["REV.6.1"], note: "One of the last songs Cash wrote. It is full of pictures from Revelation, and he reads from chapter 6.", topics: ["heaven"], listen: [["tu5EBMgf4D8", "Johnny Cash"]], find: "The Man Comes Around Johnny Cash" },
  { id: "turnturn", title: "Turn! Turn! Turn!", by: "Pete Seeger; sung by The Byrds", year: 1965, at: ["ECC.3.1"], note: "A number one song whose words are nearly all from this chapter.", topics: ["comfort"], listen: [["xVOJla2vYx8", "The Byrds"]], find: "Turn Turn Turn The Byrds" },

  /* ---------- For young children ---------- */
  { id: "manger", title: "Away in a Manger", by: "Unknown", year: 1885, at: ["LUK.2.7"], note: "Baby Jesus, asleep on the hay.", topics: ["christmas"], listen: [["h4Jcl_ax2OE", CEDARMONT]], kids: true, words: true },
  { id: "daniel", title: "Dare to Be a Daniel", by: "Philip Bliss", year: 1873, at: ["DAN.6.10", "DAN.1.8"], note: "Daniel did what was right, even when it was hard.", topics: ["trust"], listen: [["3k7wqHUpJOI", CEDARMONT]], kids: true, words: true },
  { id: "bonesong", title: "Dry Bones", by: "African American spiritual", year: "", at: ["EZK.37.7"], note: "The bones Ezekiel saw came together, one by one.", topics: ["word"], listen: [["-AhAdII3yAc", CEDARMONT]], kids: true },
  { id: "abraham", title: "Father Abraham", by: "Traditional", year: "", at: ["GEN.17.4"], note: "God promised Abraham a family too big to count. This one has motions!", topics: ["trust"], listen: [["j21aPIbmIts", CEDARMONT]], kids: true },
  { id: "fishers", title: "I Will Make You Fishers of Men", by: "Harry D. Clarke", year: 1927, at: ["MAT.4.19"], note: "What Jesus told Peter and Andrew by the sea.", topics: ["following"], listen: [["HT-fry-aRos", "Sing Hosanna"]], kids: true },
  { id: "wholeworld", title: "He's Got the Whole World in His Hands", by: "African American spiritual", year: "", at: ["PSA.95.4"], note: "The deep places and the mountains are all in God's hand.", topics: ["creation", "trust"], listen: [["b4uNT8a4Q1s", CEDARMONT]], kids: true },
  { id: "peaceriver", title: "I've Got Peace Like a River", by: "African American spiritual", year: "", at: ["ISA.66.12"], note: "God promises peace that flows like a river.", topics: ["comfort"], listen: [["A9xOG-v0LzU", CEDARMONT]], kids: true },
  { id: "lovesme", title: "Jesus Loves Me", by: "Anna Warner", year: 1860, at: ["MRK.10.16"], note: "Jesus took the children in His arms and blessed them.", topics: ["love"], listen: [["f1JbSvhw43I", CEDARMONT], ["MBEPrI36lZE", HYMNS]], kids: true, words: true },
  { id: "littlechildren", title: "Jesus Loves the Little Children", by: "C. Herbert Woolston", year: "", at: ["MAT.19.14"], note: "Jesus said to let the children come to Him.", topics: ["love"], listen: [["gWXGubEi8hY", CEDARMONT]], kids: true },
  { id: "jericho", title: "Joshua Fought the Battle of Jericho", by: "African American spiritual", year: "", at: ["JOS.6.20"], note: "The people shouted, and the walls came down.", topics: ["trust"], listen: [["MdQy2l8BegA", CEDARMONT]], kids: true },
  { id: "sobig", title: "My God Is So Big", by: "Traditional", year: "", at: ["JER.32.17"], note: "Nothing is too hard for God.", topics: ["creation", "trust"], listen: [["V41_nlfRWBA", CEDARMONT]], kids: true },
  { id: "boydavid", title: "Only a Boy Named David", by: "Arthur Arnott", year: 1931, at: ["1SA.17.49"], note: "One boy, one sling and one very big giant.", topics: ["trust"], listen: [["A4MllsfDecM", "Trueway Kids"]], kids: true },
  { id: "arky", title: "Rise and Shine (Arky, Arky)", by: "Traditional", year: "", at: ["GEN.6.14", "GEN.7.9"], note: "Noah builds the ark, and the animals come two by two.", topics: ["trust"], listen: [["56QWeYtHW0k", CEDARMONT]], kids: true },
  { id: "silvergold", title: "Silver and Gold Have I None", by: "Traditional", year: "", at: ["ACT.3.6"], note: "Peter and John meet a man who can't walk. Then he leaps!", topics: ["praise"], listen: [["rMkzWOqGLCk", CEDARMONT]], kids: true },
  { id: "bible", title: "The B-I-B-L-E", by: "Traditional", year: "", at: ["PSA.119.105"], note: "Spell it, sing it and stand on God's word.", topics: ["word"], listen: [["8a1amee1gW0", CEDARMONT]], kids: true },
  { id: "wiseman", title: "The Wise Man and the Foolish Man", by: "Ann Omley", year: "", at: ["MAT.7.24"], note: "One house on the rock and one on the sand. The rain came down!", topics: ["following"], listen: [["3HVdbULOVHA", CEDARMONT]], kids: true },
  { id: "commandment", title: "This Is My Commandment", by: "Traditional", year: "", at: ["JHN.15.12"], note: "Jesus told us to love one another.", topics: ["love"], listen: [["KpZ5blHudsI", CEDARMONT]], kids: true },
  { id: "littlelight", title: "This Little Light of Mine", by: "Traditional", year: "", at: ["MAT.5.16"], note: "Jesus said to let our light shine.", topics: ["following"], listen: [["yRhDi2aK5ac", CEDARMONT]], kids: true },
  { id: "twelve", title: "Twelve Disciples", by: "Traditional", year: "", at: ["MRK.3.16", "MAT.10.2"], note: "A tune for learning all twelve names.", topics: ["following"], listen: [["IS7H1ieY1k4", CEDARMONT]], kids: true },
  { id: "ladder", title: "We Are Climbing Jacob's Ladder", by: "African American spiritual", year: "", at: ["GEN.28.12"], note: "Jacob dreamed of steps that reached all the way to heaven.", topics: ["heaven"], listen: [["QPslNUmZb_4", CEDARMONT]], kids: true },
  { id: "jonah", title: "Who Did Swallow Jonah?", by: "Traditional", year: "", at: ["JON.1.17"], note: "Who did? A great big fish!", topics: ["trust"], listen: [["UZ5UeNOXbOQ", CEDARMONT]], kids: true },
  { id: "zacchaeus", title: "Zacchaeus Was a Wee Little Man", by: "Traditional", year: "", at: ["LUK.19.4"], note: "He climbed a tree to see Jesus, and Jesus came to his house.", topics: ["grace"], listen: [["C8GJXE7e5s0", CEDARMONT]], kids: true },
];

// Free radio stations, A to Z. Each opens its own live player, outside the app.
export const STATIONS = [
  { name: "Abiding Radio", plays: "Quiet hymns, with a kids' stream", url: "https://www.abidingradio.org/listen/" },
  { name: "BBN", plays: "Hymns and Bible teaching", url: "https://bbn1.bbnradio.org/english/listen-now/" },
  { name: "GBN Radio", plays: "Bible teaching", url: "https://gbntv.org/listen/live-radio/" },
  { name: "K-LOVE", plays: "Christian music of today", url: "https://listen.klove.com/live" },
  { name: "Moody Radio", plays: "Bible teaching, talk and music", url: "https://www.moodyradio.org/" },
];

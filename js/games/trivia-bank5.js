// The challenging questions, for people who know the Bible well. They're hard because the facts are
// less known, never because of trick wording. Same shape as the other banks: the first choice is
// the right one (the game shuffles them). Every answer was read beside its verses in the Berean
// Standard Bible, and quotes are that Bible's words. trivia-levels.js counts all of these as hard.
import { BOOK_BY_ID } from "../core/books.js";

// ["people", "2SA.23", "20", "Who...?", "Benaiah", ...] becomes a question citing "2 Samuel 23:20".
const readRow = ([topic, ref, verses, q, right, ...wrong]) => {
  const [book, chapter] = ref.split(".");
  const name = book === "PSA" ? "Psalm" : BOOK_BY_ID[book].name;
  // The id comes from the wording, so it stays the same when questions are added around it.
  let h = 5381;
  for (const c of q) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return { id: `h-${h.toString(36)}`, refs: [ref], kind: "fact", topic, q, choices: [right, ...wrong], a: 0, why: `${name} ${chapter}:${verses}` };
};

// prettier-ignore
export const TRIVIA5 = [
  // People
  ["people", "2SA.23", "20", "Which of David's mighty men went down into a pit on a snowy day and killed a lion?", "Benaiah", "Joab", "Abner", "Eleazar"],
  ["people", "JDG.3", "31", "Which judge saved Israel with an oxgoad?", "Shamgar", "Ehud", "Tola", "Jair"],
  ["people", "2KI.22", "14", "Which prophetess did King Josiah's men visit after the Book of the Law was found?", "Huldah", "Deborah", "Noadiah", "Anna"],
  ["people", "GEN.25", "1", "Besides Sarah and Hagar, which wife of Abraham does Genesis name?", "Keturah", "Zilpah", "Adah", "Basemath"],
  ["people", "GEN.41", "45", "Who was Joseph's Egyptian wife?", "Asenath", "Zipporah", "Tahpenes", "Dinah"],
  ["people", "EXO.6", "20", "What was the name of Moses' mother?", "Jochebed", "Elisheba", "Puah", "Zilpah"],
  ["people", "1SA.16", "6", "Which of Jesse's sons did Samuel first think the LORD had chosen?", "Eliab", "Abinadab", "Shammah", "Jonadab"],
  ["people", "2SA.15", "12", "Which of David's advisers joined Absalom's rebellion?", "Ahithophel", "Hushai", "Zadok", "Ittai"],
  ["people", "ACT.23", "16", "Who found out about the plot against Paul and warned him?", "His sister's son", "A temple guard", "His friend Silas", "A Roman soldier"],
  ["people", "ROM.16", "22", "Who wrote down the letter to the Romans for Paul?", "Tertius", "Silas", "Timothy", "Luke"],
  ["people", "COL.4", "10", "Mark was the cousin of which of Paul's coworkers?", "Barnabas", "Silas", "Aquila", "Apollos"],
  ["people", "ACT.13", "8-11", "Which sorcerer on Cyprus was struck blind for opposing Paul?", "Elymas", "Simon", "Demetrius", "Sceva"],
  ["people", "JHN.18", "10", "What was the name of the servant whose ear Peter cut off?", "Malchus", "Alphaeus", "Cleopas", "Rufus"],
  ["people", "MRK.15", "21", "Simon of Cyrene was the father of which two men?", "Alexander and Rufus", "James and Joses", "Jason and Silas", "Gaius and Erastus"],
  ["people", "NUM.27", "1-7", "Whose five daughters asked Moses for their father's inheritance?", "Zelophehad's", "Jethro's", "Laban's", "Caleb's"],
  ["people", "JER.36", "4", "Who wrote down Jeremiah's words on a scroll as he spoke them?", "Baruch", "Shaphan", "Ezra", "Gedaliah"],
  ["people", "JER.38", "7-13", "Who rescued Jeremiah from the muddy cistern?", "Ebed-melech", "Baruch", "Pashhur", "Zedekiah"],
  ["people", "2KI.5", "20-22", "Which servant of Elisha ran after Naaman to get gifts for himself?", "Gehazi", "Obadiah", "Ziba", "Hazael"],
  ["people", "2KI.11", "2", "Who hid baby Joash from Queen Athaliah?", "Jehosheba", "Huldah", "Abigail", "Michal"],
  ["people", "NEH.2", "10", "Which two men were upset that Nehemiah had come to help Israel?", "Sanballat and Tobiah", "Haman and Zeresh", "Hophni and Phinehas", "Jannes and Jambres"],
  ["people", "2TI.3", "8", "Whom does Paul name as the men who opposed Moses?", "Jannes and Jambres", "Korah and Dathan", "Nadab and Abihu", "Eldad and Medad"],
  ["people", "LEV.10", "1", "Which two sons of Aaron offered unauthorized fire before the LORD?", "Nadab and Abihu", "Eleazar and Ithamar", "Hophni and Phinehas", "Gershom and Eliezer"],
  ["people", "NUM.11", "26-29", "Which two men prophesied in the camp while the other elders were at the Tent of Meeting?", "Eldad and Medad", "Joshua and Caleb", "Nadab and Abihu", "Korah and Dathan"],
  ["people", "1KI.18", "3-4", "Which official in Ahab's palace hid a hundred prophets in caves?", "Obadiah", "Naboth", "Micaiah", "Gehazi"],
  ["people", "1KI.22", "8", "Which prophet did Ahab hate because he never prophesied anything good about him?", "Micaiah", "Zedekiah", "Nathan", "Obadiah"],
  ["people", "PHP.2", "25-27", "Whom did the Philippians send to help Paul, though he became so sick he nearly died?", "Epaphroditus", "Tychicus", "Onesimus", "Erastus"],
  ["people", "GEN.35", "8", "What was the name of Rebekah's nurse?", "Deborah", "Bilhah", "Zilpah", "Dinah"],
  ["people", "ACT.21", "10-11", "Which prophet tied himself up with Paul's belt as a warning?", "Agabus", "Ananias", "Philip", "Barnabas"],
  ["people", "LUK.8", "3", "Which woman who helped support Jesus was married to Herod's household manager?", "Joanna", "Susanna", "Salome", "Martha"],
  ["people", "2SA.12", "25", "What other name did the LORD give Solomon through the prophet Nathan?", "Jedidiah", "Jeshurun", "Jonadab", "Jehoiada"],
  ["people", "DAN.1", "7", "What Babylonian name was Daniel given?", "Belteshazzar", "Belshazzar", "Shadrach", "Nebuzaradan"],
  ["people", "EST.2", "7", "What was Esther's other name?", "Hadassah", "Keturah", "Zeresh", "Huldah"],
  ["people", "ACT.4", "36", "What was Barnabas's name before the apostles gave him that one?", "Joseph", "Judas", "Simeon", "Matthias"],
  ["people", "JOS.9", "3-15", "Who tricked Joshua into a treaty with worn-out sandals and moldy bread?", "The Gibeonites", "The Jebusites", "The Philistines", "The Moabites"],
  ["people", "1KI.13", "4", "Which king's hand withered when he pointed at a man of God?", "Jeroboam", "Ahab", "Rehoboam", "Uzziah"],
  ["people", "2SA.6", "11", "At whose house did the ark stay for three months before David brought it to Jerusalem?", "Obed-edom's", "Zadok's", "Jesse's", "Nathan's"],
  ["people", "2SA.24", "18-24", "Whose threshing floor did David buy to build an altar?", "Araunah's", "Barzillai's", "Nabal's", "Obed-edom's"],
  ["people", "JER.35", "5-10", "Which family did Jeremiah praise for obeying their forefather and never drinking wine?", "The Rechabites", "The Levites", "The Korahites", "The Gibeonites"],
  ["people", "ZEC.3", "1-4", "In Zechariah's vision, which high priest had his filthy clothes replaced with splendid robes?", "Joshua", "Ezra", "Eliashib", "Zadok"],
  ["people", "JOB.42", "14", "Which of these was a daughter born to Job at the end of the book?", "Jemimah", "Keturah", "Dinah", "Adah"],
  ["people", "JOB.32", "2-6", "Which younger man spoke up after Job's three friends stopped?", "Elihu", "Eliphaz", "Bildad", "Zophar"],
  ["people", "PRO.30", "1", "Whose words fill Proverbs 30?", "Agur's", "Lemuel's", "Hezekiah's", "Asaph's"],
  ["people", "JUD.1", "14", "Whose prophecy does Jude mention, calling him the seventh from Adam?", "Enoch's", "Noah's", "Lamech's", "Seth's"],
  ["people", "ACT.22", "3", "Which teacher trained Paul in the law of his fathers?", "Gamaliel", "Nicodemus", "Caiaphas", "Annas"],
  ["people", "MRK.3", "17", "Which disciples did Jesus name Boanerges, \"Sons of Thunder\"?", "James and John", "Peter and Andrew", "Philip and Nathanael", "Matthew and Thomas"],
  ["people", "JHN.11", "16", "What was Thomas also called?", "Didymus", "Boanerges", "Cephas", "Barsabbas"],

  // Places
  ["places", "JHN.21", "2", "Nathanael came from which town?", "Cana", "Bethsaida", "Capernaum", "Magdala"],
  ["places", "JHN.1", "44", "Philip, Andrew and Peter came from which town?", "Bethsaida", "Cana", "Nazareth", "Tiberias"],
  ["places", "JOS.20", "7-8", "Which of these was a city of refuge?", "Hebron", "Bethel", "Jericho", "Gaza"],
  ["places", "2SA.2", "11", "From which city did David rule over Judah before he took Jerusalem?", "Hebron", "Gibeah", "Shechem", "Bethlehem"],
  ["places", "GEN.32", "30", "What did Jacob name the place where he wrestled through the night?", "Peniel", "Mizpah", "Beersheba", "Shechem"],
  ["places", "EXO.15", "23", "Where was the water too bitter for Israel to drink?", "Marah", "Elim", "Rephidim", "Kadesh"],
  ["places", "EXO.15", "27", "Where did Israel find twelve springs and seventy palm trees?", "Elim", "Marah", "Rephidim", "Succoth"],
  ["places", "1SA.7", "1-2", "In which town did the ark stay for twenty years after the Philistines sent it back?", "Kiriath-jearim", "Shiloh", "Gibeon", "Jericho"],
  ["places", "1SA.5", "1-4", "In which Philistine city did the idol Dagon fall down before the ark?", "Ashdod", "Gaza", "Ekron", "Gath"],
  ["places", "1SA.17", "4", "Goliath came from which Philistine city?", "Gath", "Gaza", "Ashdod", "Ekron"],
  ["places", "JON.1", "3", "From which port did Jonah set sail to run from the LORD?", "Joppa", "Tyre", "Caesarea", "Sidon"],
  ["places", "ACT.13", "4-5", "Which island did Paul and Barnabas visit first on their journey?", "Cyprus", "Crete", "Malta", "Patmos"],
  ["places", "ACT.16", "8-9", "Where was Paul when he saw a man of Macedonia in a vision?", "Troas", "Ephesus", "Derbe", "Corinth"],
  ["places", "REV.3", "7-8", "To which church did Jesus say He had placed an open door that no one can shut?", "Philadelphia", "Sardis", "Smyrna", "Pergamum"],
  ["places", "REV.2", "1-4", "Which church was told, \"You have abandoned your first love\"?", "Ephesus", "Smyrna", "Thyatira", "Laodicea"],
  ["places", "GEN.2", "11", "Which river from Eden wound through Havilah, where there is gold?", "Pishon", "Gihon", "Tigris", "Euphrates"],
  ["places", "MAT.16", "13-16", "In which region did Peter tell Jesus, \"You are the Christ\"?", "Caesarea Philippi", "Decapolis", "Judea", "Samaria"],
  ["places", "ACT.18", "24", "The eloquent teacher Apollos was a native of which city?", "Alexandria", "Athens", "Tarsus", "Rome"],
  ["places", "JER.1", "1", "Jeremiah came from a family of priests in which town?", "Anathoth", "Tekoa", "Moresheth", "Bethel"],
  ["places", "GAL.2", "11", "In which city did Paul oppose Cephas to his face?", "Antioch", "Jerusalem", "Corinth", "Rome"],

  // Stories and miracles
  ["events", "JDG.7", "5-7", "How did the 300 men God kept for Gideon drink the water?", "They lapped it from their hands", "They knelt down to drink", "They filled clay jars", "They dipped their helmets"],
  ["events", "2KI.13", "21", "Whose bones brought a man back to life when his body touched them?", "Elisha's", "Elijah's", "Samuel's", "Joseph's"],
  ["events", "2KI.4", "38-41", "What did Elisha add to make a pot of poisonous stew safe to eat?", "Flour", "Salt", "Oil", "Honey"],
  ["events", "2KI.2", "19-22", "What did Elisha throw into the spring at Jericho to heal its water?", "Salt", "Flour", "Ashes", "A branch"],
  ["events", "EXO.15", "25", "What did Moses throw into the bitter water to make it sweet?", "A log", "His staff", "Some salt", "A stone"],
  ["events", "JDG.9", "8-15", "In Jotham's fable, which plant agreed to be king of the trees?", "The thornbush", "The olive tree", "The fig tree", "The grapevine"],
  ["events", "1SA.14", "24-27", "What did Jonathan eat, not knowing his father had made everyone swear to fast?", "Honey", "Bread", "Figs", "Grapes"],
  ["events", "1SA.21", "6", "What did the priest Ahimelech give David to eat?", "The Bread of the Presence", "A jar of old manna", "A Passover lamb", "A basket of summer fruit"],
  ["events", "1SA.6", "7-12", "What pulled the cart when the Philistines sent the ark home?", "Two milk cows", "Four white horses", "Two donkeys", "Four camels"],
  ["events", "JER.13", "1-7", "What did Jeremiah hide by a river and find ruined, as a picture of Judah's pride?", "A linen loincloth", "A clay jar", "A wooden yoke", "A leather scroll"],
  ["events", "JER.32", "6-15", "What did Jeremiah buy during the siege, as a sign that people would live in the land again?", "A field", "A flock", "A ship", "A well"],
  ["events", "DAN.5", "27", "What did the word TEKEL on the wall mean?", "Weighed and found lacking", "Numbered and brought to an end", "Divided and given to others", "Judged and then forgiven"],
  ["events", "ZEC.5", "1-2", "What did Zechariah see flying in one of his visions?", "A scroll", "A sword", "A lampstand", "A crown"],
  ["events", "AMO.7", "7-8", "What did Amos see the Lord holding beside a wall?", "A plumb line", "A sword", "A lamp", "A measuring cup"],
  ["events", "2TI.4", "13", "What did Paul ask Timothy to bring him from Troas?", "His cloak and scrolls", "His staff and sandals", "His tools and tents", "His bread and oil"],

  // Numbers
  ["numbers", "2KI.4", "42-44", "Elisha fed how many men with twenty loaves of barley bread?", "100", "300", "1,000", "5,000"],
  ["numbers", "JHN.2", "6", "How many stone water jars stood at the wedding in Cana?", "Six", "Three", "Seven", "Twelve"],
  ["numbers", "ACT.27", "37", "How many people were on board when Paul was shipwrecked?", "276", "120", "153", "318"],
  ["numbers", "GEN.14", "14", "How many trained men did Abram lead out to rescue Lot?", "318", "300", "144", "600"],
  ["numbers", "1KI.7", "1", "How many years did it take Solomon to build his own palace?", "13", "7", "20", "40"],
  ["numbers", "2SA.5", "5", "Of David's forty years as king, how many did he rule in Jerusalem?", "33", "7", "20", "30"],
  ["numbers", "GEN.47", "9", "How old was Jacob when he stood before Pharaoh?", "130", "110", "147", "175"],
  ["numbers", "GEN.50", "26", "How old was Joseph when he died?", "110", "120", "147", "180"],
  ["numbers", "NUM.1", "45-46", "How many men able to serve in the army were counted at Sinai?", "603,550", "40,000", "144,000", "1,200,000"],
  ["numbers", "EST.1", "1", "King Xerxes (Ahasuerus) ruled over how many provinces?", "127", "12", "70", "300"],
  ["numbers", "GAL.1", "18", "How many days did Paul stay with Cephas on his first visit to Jerusalem as a believer?", "Fifteen", "Three", "Seven", "Forty"],
  ["numbers", "JOB.1", "2", "At the start of the book, what children did Job have?", "Seven sons and three daughters", "Three sons and seven daughters", "Twelve sons and one daughter", "Five sons and five daughters"],

  // Nature
  ["science", "JOB.40", "15", "Which great beast in Job \"feeds on grass like an ox\"?", "Behemoth", "Leviathan", "The wild donkey", "The ostrich"],
  ["science", "PRO.30", "26", "Which creatures of little power \"make their homes in the rocks\"?", "Rock badgers", "Ants", "Locusts", "Lizards"],
  ["science", "EXO.30", "23-25", "Which spice went into the holy anointing oil?", "Cinnamon", "Mustard", "Mint", "Cumin"],
  ["science", "1KI.10", "22", "Along with gold, silver and ivory, which animals did Solomon's ships bring home?", "Apes and peacocks", "Lions and bears", "Zebras and camels", "Elephants and parrots"],
  ["science", "DEU.8", "8", "Which fruit is in the Bible's description of the good land God was giving Israel?", "Pomegranates", "Apples", "Melons", "Apricots"],
  ["science", "JER.17", "11", "Jeremiah compares unjust riches to which bird, hatching eggs it did not lay?", "The partridge", "The raven", "The ostrich", "The dove"],
  ["science", "JOB.39", "13-16", "Which bird leaves its eggs on the ground, as God describes it to Job?", "The ostrich", "The stork", "The eagle", "The hawk"],
  ["science", "JON.4", "7", "What did God send to attack the plant that shaded Jonah?", "A worm", "A locust", "A goat", "A raven"],
  ["science", "2KI.20", "7", "What was put on King Hezekiah's boil before he recovered?", "A poultice of figs", "Oil and wine", "Balm of Gilead", "Mud from the Jordan"],

  // Arts and music
  ["arts", "1KI.6", "23", "What were the two great cherubim in Solomon's temple carved from?", "Olive wood", "Cedar", "Ivory", "Marble"],
  ["arts", "EXO.28", "36", "What was engraved on the gold plate of the high priest's turban?", "HOLY TO THE LORD", "THE LORD IS ONE", "GLORY TO GOD", "GOD WITH US"],
  ["arts", "PSA.136", "1-26", "Which psalm says \"His loving devotion endures forever\" in every verse?", "Psalm 136", "Psalm 103", "Psalm 121", "Psalm 150"],
  ["arts", "2SA.1", "17-18", "What was David's lament for Saul and Jonathan called?", "The Song of the Bow", "The Song of Ascents", "The Song of the Sea", "The Song of the Well"],
  ["arts", "HAB.3", "19", "Which prophet's book ends with a note to the choirmaster?", "Habakkuk", "Haggai", "Joel", "Nahum"],
  ["arts", "NUM.21", "17", "In the wilderness, Israel sang \"Spring up\" to what?", "A well", "A cloud", "A star", "A vine"],
  ["arts", "ISA.5", "1", "Isaiah sang a song for his beloved about what?", "A vineyard", "A flock", "A ship", "A harvest moon"],
  ["arts", "PRO.25", "11", "A word fitly spoken is like what, in settings of silver?", "Apples of gold", "Drops of honey", "Strings of pearls", "Jewels of fire"],

  // Books and verses
  ["books", "ACT.20", "35", "Which book records Jesus' words, \"It is more blessed to give than to receive\"?", "Acts", "Luke", "Matthew", "John"],
  ["books", "MRK.14", "51-52", "Which Gospel tells of a young man who ran away and left his linen cloth behind?", "Mark", "Matthew", "Luke", "John"],
  ["books", "JHN.6", "5-13", "Which miracle, before the resurrection, is told in all four Gospels?", "Feeding the five thousand", "Turning water into wine", "Walking on the water", "Raising Lazarus"],
  ["books", "HAB.1", "2", "Which prophet's book opens by asking, \"How long, O LORD, must I call for help?\"", "Habakkuk", "Haggai", "Obadiah", "Zephaniah"],
  ["books", "PHP.4", "2", "In which letter does Paul urge Euodia and Syntyche to agree?", "Philippians", "Colossians", "Galatians", "Ephesians"],
  ["books", "GAL.3", "1", "Which people did Paul call \"foolish\" for turning to the works of the law?", "The Galatians", "The Corinthians", "The Romans", "The Thessalonians"],
  ["books", "JON.4", "10-11", "Which book ends with the LORD asking a question about a great city?", "Jonah", "Malachi", "Habakkuk", "Obadiah"],
  ["books", "ECC.3", "11", "Which book says God \"has also set eternity in the hearts of men\"?", "Ecclesiastes", "Proverbs", "Isaiah", "Hebrews"],
  ["books", "2PE.3", "15-16", "Peter said some things in whose letters are hard to understand?", "Paul's", "James's", "John's", "Jude's"],

  // History and customs
  ["history", "RUT.4", "7-8", "In the days of Ruth, how did a man seal a deal to redeem property?", "He took off his sandal", "He broke a clay jar", "He cut his robe", "He planted a tree"],
  ["history", "LUK.2", "22-24", "What did the law allow Mary and Joseph to offer when they brought Jesus to the temple?", "Two doves or pigeons", "Two silver coins", "A jar of olive oil", "A basket of barley"],
  ["history", "JHN.18", "13", "Before whom was Jesus brought first after His arrest?", "Annas", "Pilate", "Herod", "Gamaliel"],
  ["history", "LUK.23", "12", "Which two rulers became friends on the day of Jesus' trial?", "Herod and Pilate", "Annas and Caiaphas", "Felix and Festus", "Agrippa and Gallio"],
  ["history", "ACT.24", "27", "Who took Felix's place as governor while Paul was in prison?", "Porcius Festus", "Pontius Pilate", "Claudius Lysias", "Sergius Paulus"],
  ["history", "1KI.14", "25-26", "Which king of Egypt attacked Jerusalem in the days of Rehoboam?", "Shishak", "Neco", "Hophra", "Tirhakah"],
  ["history", "2KI.25", "22", "Whom did Nebuchadnezzar appoint over the people left in Judah?", "Gedaliah", "Zerubbabel", "Nehemiah", "Jehoiachin"],
  ["history", "EZR.5", "1", "Which two prophets encouraged the Jews as they rebuilt the temple?", "Haggai and Zechariah", "Isaiah and Micah", "Amos and Hosea", "Joel and Obadiah"],
  ["history", "2KI.25", "27-30", "Which king of Judah was released from prison and ate at the king of Babylon's table?", "Jehoiachin", "Zedekiah", "Josiah", "Manasseh"],
  ["history", "2KI.18", "4", "Which thing made by Moses did King Hezekiah break to pieces?", "The bronze snake", "The stone tablets", "The gold lampstand", "The bronze basin"],
  ["history", "HEB.9", "4", "Hebrews says the ark held the stone tablets, a gold jar of manna and what?", "Aaron's staff", "David's harp", "Joshua's sword", "Moses' sandals"],
].map(readRow);

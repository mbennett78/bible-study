// Fuller verse-by-verse notes for the split screen: every verse of a chapter is covered, in
// order. Written fresh for this app under docs/STUDY-GUIDELINES.md, from the passage itself and
// from commentaries old enough to be free for anyone to use. Nothing here comes from a study
// Bible still under copyright. Chapters without an entry show their usual study notes instead.
//
//   v:     [first verse, last verse]
//   old:   what an older commentator said, [source key, text]. The text is our summary, except
//          for words inside quotation marks, which are the commentator's own.
export const OLD_BOOKS = {
  henry: { who: "Matthew Henry", text: "Matthew Henry's Concise Commentary on the Whole Bible (early 1700s; shortened edition)." },
  gill: { who: "John Gill", text: "John Gill, An Exposition of the New Testament (1746-1748)." },
  jfb: { who: "Jamieson, Fausset & Brown", text: "Robert Jamieson, A. R. Fausset and David Brown, A Commentary, Critical and Explanatory, on the Old and New Testaments (1871)." },
  mcgarvey: { who: "McGarvey & Pendleton", text: "J. W. McGarvey and Philip Y. Pendleton, Thessalonians, Corinthians, Galatians and Romans (1916)." },
};

export const VERSE_NOTES = {
  "ROM.8": [
    { v: [1, 1], head: "No condemnation", text: "\"Condemnation\" is a courtroom word: the sentence that follows a guilty verdict. Chapter 7 ended with a cry for rescue (7:24). \"Therefore\" brings the answer. For those who are \"in Christ Jesus,\" joined to Him, no sentence is left to carry out. Some Bibles, such as the King James, add a line here about walking by the Spirit. The oldest copies have that line only in verse 4.",
      old: [["mcgarvey", "Looks ahead to the final day: those who are in Christ \"shall stand uncondemned at the last judgment.\""], ["gill", "Presses how complete it is: \"there is not one condemnation lies against them.\""]] },
    { v: [2, 2], head: "Two laws, one set free", text: "\"Law\" here means a ruling power, something that governs a life. Sin and death once held that power. The Spirit, who gives life, has broken it. Paul speaks of being set free as something already done.",
      old: [["mcgarvey", "Explains why rescue was needed: \"Laws which can not be obeyed result in sin, and sin ends in death.\""]] },
    { v: [3, 3], head: "What the Law could not do, God did", text: "The Law was good (7:12), but it could only tell people what was right. It could not make weak people do it. So God acted. He sent His own Son \"in the likeness of sinful flesh\": truly human, yet without sin (Hebrews 4:15). At the cross it was sin that was condemned.",
      old: [["jfb", "Adds that the Law could even stir our sinful nature up, as chapter 7 describes."]] },
    { v: [4, 4], head: "What the Law was after, now lived out", text: "God's goal was never only to cancel guilt. He wanted the good the Law describes to take shape in real people. \"Walk\" is the Bible's everyday word for how someone lives, step by step.",
      old: [["jfb", "Reads this as \"the practical obedience which the law calls for.\""], ["gill", "Reads it as the Law perfectly kept by Christ on our behalf."]] },
    { v: [5, 6], head: "Where the mind settles", text: "Paul describes two directions for a life, and each shows in what the mind keeps going back to. \"Flesh\" does not mean the body is bad. It means human nature living without God. One direction ends in death. The other brings \"life and peace,\" beginning now.",
      old: [["mcgarvey", "Those with the mind of the Spirit \"shall find great peace in their present lives, and hereafter life everlasting.\""], ["jfb", "Everyone lives under the \"predominating influence\" of one or the other."]] },
    { v: [7, 8], head: "Why trying harder is not enough", text: "The trouble goes deeper than bad habits. The mind set on the flesh is against God, will not take His direction, and cannot. That is why verse 9 matters so much: the answer is God's own Spirit living in a person.",
      old: [["mcgarvey", "The mind \"must be changed from carnal to spiritual\" before anyone can serve God."]] },
    { v: [9, 9], head: "Whose you are", text: "Now Paul turns to his readers: \"However, you...\" The mark of belonging to Christ is having His Spirit. Notice that \"Spirit of God\" and \"Spirit of Christ\" are used side by side for the same Spirit.",
      old: [["henry", "Having the Spirit of Christ means having a mind something like His, and it shows in how a person lives."], ["mcgarvey", "Without the Spirit, a person has not been made new and does not belong to Christ."]] },
    { v: [10, 11], head: "The same Spirit who raised Jesus", text: "Believers still grow old and die, because sin brought death into the world (5:12). But that is not the end. The God who raised Jesus will also give life to \"your mortal bodies.\" The Christian hope is not only that the soul lives on. It is resurrection.",
      old: [["mcgarvey", "Since the same Spirit is at work in us, \"we may expect the same results.\""]] },
    { v: [12, 13], head: "Putting sin to death", text: "We owe the old life nothing. \"Putting to death\" is strong language and an ongoing action: keep on doing it. Paul holds two things together. It is something we must do, and it is done \"by the Spirit.\"",
      old: [["jfb", "Puts it in one line: \"If ye do not kill sin, it will kill you.\""], ["mcgarvey", "The Spirit's help is real even when the struggle feels like ours alone."]] },
    { v: [14, 14], head: "Led by the Spirit", text: "In context, being \"led\" is about how we live, turning from sin as in verse 13, more than about getting special directions. God's children can be recognized by whose lead they follow.",
      old: [["mcgarvey", "\"To mortify the flesh is to be led of the Spirit, and to be led of the Spirit is to be a son of God.\""], ["jfb", "The Spirit, first described as a power, is now \"a gracious, loving Guide.\""]] },
    { v: [15, 15], head: "Abba! Father!", text: "Slaves obey out of fear. Children come to their father. Adoption was a serious legal step in the Roman world: the adopted son gained a new family, a new name and full rights. \"Abba\" is Aramaic for father, warm and respectful. Jesus prayed it in Gethsemane (Mark 14:36), and now we may say it too.",
      old: [["mcgarvey", "This is a spirit \"which dispels fear.\""], ["gill", "Connects the old fear with living under the Law."]] },
    { v: [16, 17], head: "Children, and so heirs", text: "The Spirit joins our own spirit in saying that we are God's children. And children inherit. Whatever belongs to Christ, He shares with His brothers and sisters. Paul is honest about the road there: suffering with Him comes first, then glory with Him.",
      old: [["mcgarvey", "Paul is writing to people already converted, so this is about knowing they remain God's children, not about how they became so."], ["henry", "The Spirit's witness brings peace to God's children in place of fear."]] },
    { v: [18, 18], head: "Not worth comparing", text: "Paul was no stranger to pain. He had been beaten, shipwrecked and hungry (2 Corinthians 11:23-27). He does not say suffering is small. He says the glory ahead is so great that the two cannot be weighed on the same scale.",
      old: [["mcgarvey", "The sufferings \"are merely for the present time.\""], ["jfb", "\"True, we must suffer with Christ, if we would partake of His glory; but what of that?\""]] },
    { v: [19, 21], head: "All creation is waiting", text: "Paul pictures the world standing on tiptoe, watching for God's children to be shown for who they are. Creation did not choose its brokenness. This looks back to Genesis 3:17-19, where the ground was cursed because of Adam. But it was done \"in hope\": creation will be set free too.",
      old: [["mcgarvey", "Takes \"creation\" to mean \"the earth and all the life upon it except humanity.\""], ["gill", "Reads it differently, as the Gentiles waiting to be freed from idols and sin. Most readers take it as the natural world."]] },
    { v: [22, 22], head: "Groaning like childbirth", text: "This is the first of three groans in the chapter: creation (8:22), believers (8:23) and the Spirit (8:26). Labor pains hurt, but they are not hopeless. They mean something new is on the way.",
      old: [["jfb", "\"If for man's sake alone the earth was cursed, it cannot surprise us that it should share in his recovery.\""]] },
    { v: [23, 23], head: "First fruits now, the harvest later", text: "The first fruits were the first part of the crop, given to God with the rest still to come. The Spirit is that first part for us. In verse 15 we already are adopted. Here we still wait for it in full, when our bodies are redeemed. Christians live between those two.",
      old: [["mcgarvey", "We groan because in our bodies \"we are nearest akin to the material creation.\""]] },
    { v: [24, 25], head: "Hope means waiting", text: "In the Bible, hope is not wishing. It is being sure of something not yet seen, because God promised it. That is why Paul ends with patience. The word means steady endurance, not just sitting still.",
      old: [["mcgarvey", "\"But when hope is attained it ceases to be hope.\""], ["jfb", "For now our salvation is held more \"in hope than as yet in actual possession.\""]] },
    { v: [26, 27], head: "When you can't find the words", text: "Paul includes himself: \"we do not know how to pray as we should.\" When all we have is a sigh, the Spirit prays for us, and the Father, who searches hearts, understands completely. A wordless prayer is still heard.",
      old: [["mcgarvey", "The Spirit is \"not praying independently, or apart from us, but moving and exalting us in our prayer.\""], ["gill", "The Spirit does this by stirring up prayer in believers' own hearts."]] },
    { v: [28, 28], head: "All things, for good", text: "This does not say all things are good, or that everything will turn out the way we want. It says God is at work in all of it, even the worst of it, for the good of those who love Him. The next verse tells us what that good is: becoming like His Son.",
      old: [["mcgarvey", "\"All things\" points mainly to the events \"which threaten to result in evil.\" It does not include sin itself."]] },
    { v: [29, 30], head: "From before time to glory", text: "Five links in a chain: foreknew, predestined, called, justified, glorified. The aim is that we be made like Christ, the firstborn in a large family. Even \"glorified\" is written as though already done, so sure is God's plan. Faithful Christians have long read these verses in different ways. All agree that salvation begins with God, comes through Christ, and is meant to make us like Him.",
      differ: "Does God choose particular people, or a plan and a people who respond in faith?",
      old: [["jfb", "God's foreknowing is His gracious delight in His own people, not only seeing ahead what they would do. \"Called\" means \"internally, effectually, savingly called.\""], ["mcgarvey", "These steps describe God's plan as it \"existed only in the purpose of God,\" before anyone was made. God foreknew that \"a certain class yet to be born would accept\" His salvation, and planned glory for them."]] },
    { v: [31, 32], head: "If God is for us", text: "Paul starts his closing questions, and each one has the same answer: no one, nothing. His proof is the cross. The words \"did not spare His own Son\" echo Abraham and Isaac (Genesis 22:12). If God has already given the greatest gift, He will not hold back what we need.",
      old: [["mcgarvey", "Nothing from outside can cost us our inheritance; only our own turning away could."], ["henry", "The God who gave His Son will freely give everything else."]] },
    { v: [33, 34], head: "Who can accuse?", text: "We are back in the courtroom of verse 1. The Judge has already declared His people right. And look at who stands beside them: Christ, who died, was raised, sits at God's right hand, and is praying for us now.",
      old: [["jfb", "Notes that this is the first place in Romans where believers are called \"the elect.\""], ["mcgarvey", "With such a Judge and such an advocate, \"Christians shall be safe during the hearing.\""]] },
    { v: [35, 36], head: "Seven hard things", text: "Paul lists seven troubles, and he had met most of them himself. Hardship is not proof that God has stopped loving us. He quotes Psalm 44:22, a prayer of faithful people who suffered because they belonged to God.",
      old: [["jfb", "Our confidence is not in our grip on Him. \"It is no ground of confidence to assert, or even to feel, that we will never forsake Christ.\""], ["mcgarvey", "\"God makes any road lead to good and glorification.\""]] },
    { v: [37, 37], head: "More than conquerors", text: "This is one word in Greek, hypernikao, to win overwhelmingly. The victory comes \"in\" all these things, not by escaping them, and it comes \"through Him who loved us.\"",
      old: [["mcgarvey", "Borrows a line from Chrysostom, a preacher of the 300s: \"This is a new order of victory.\""]] },
    { v: [38, 39], head: "Nothing can separate us", text: "The chapter opened with no condemnation and closes with no separation. Paul reaches as far as words will go: death and life, angels and rulers, now and later, height and depth. Then, in case he missed anything, he adds any \"other created thing.\" God's love in Christ is stronger than all of it.",
      old: [["henry", "\"None can take Christ from the believer: none can take the believer from Him.\""], ["jfb", "The words are meant in their widest sense, so there is no need to define each one."]] },
  ],
};

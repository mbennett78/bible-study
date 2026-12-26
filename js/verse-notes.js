// Fuller verse-by-verse notes for the split screen: every verse of a chapter is covered, in
// order. Written fresh for this app under docs/STUDY-GUIDELINES.md, from the passage itself and
// from commentaries old enough to be free for anyone to use. Nothing here comes from a study
// Bible still under copyright. Chapters without an entry show their usual study notes instead.
//
//   v:     [first verse, last verse]
//   sides: where faithful writers differ. What they share comes first, then each side in its own
//          words, with no winner named: { share, views: [{ say, old }] }
//   old:   what an older commentator said, [source key, text]. The text is our summary, except
//          for words inside quotation marks, which are the commentator's own.
export const OLD_BOOKS = {
  spurgeon: { who: "Charles Spurgeon", text: "Charles H. Spurgeon, Morning and Evening (1865-1868), the daily readings on verses from Romans 8." },
  gill: { who: "John Gill", text: "John Gill, An Exposition of the New Testament (1746-1748)." },
  johnson: { who: "B. W. Johnson", text: "Barton W. Johnson, The People's New Testament (1891)." },
  mcgarvey: { who: "McGarvey & Pendleton", text: "J. W. McGarvey and Philip Y. Pendleton, Thessalonians, Corinthians, Galatians and Romans (1916)." },
  lard: { who: "Moses Lard", text: "Moses E. Lard, Commentary on Paul's Letter to Romans (1875)." },
  ironside: { who: "H. A. Ironside", text: "H. A. Ironside, Lectures on the Epistle to the Romans (1928)." },
  henry: { who: "Matthew Henry", text: "Matthew Henry's Concise Commentary on the Whole Bible (early 1700s; shortened edition)." },
  jfb: { who: "Jamieson, Fausset & Brown", text: "Robert Jamieson, A. R. Fausset and David Brown, A Commentary, Critical and Explanatory, on the Old and New Testaments (1871)." },
};

export const VERSE_NOTES = {
  "ROM.8": [
    { v: [1, 1], head: "No condemnation", text: "\"Condemnation\" is a courtroom word: the sentence that follows a guilty verdict. Chapter 7 ended with a cry for rescue (7:24). \"Therefore\" brings the answer. For those who are \"in Christ Jesus,\" joined to Him, no sentence is left to carry out. Some Bibles, such as the King James, add a line here about walking by the Spirit. The oldest copies have that line only in verse 4.",
      old: [
        ["spurgeon", "\"Believing in Jesus, thou art actually and effectually cleared from guilt.\""],
        ["johnson", "\"This blessed condition depends on a vital union with Christ.\" Being in Him, we must also walk in Him."],
        ["ironside", "It rests on being in Christ, not on how well we walk. \"It is not how I feel but it is what God says.\""],
      ] },
    { v: [2, 2], head: "Two laws, one set free", text: "\"Law\" here means a ruling power, something that governs a life. Sin and death once held that power. The Spirit, who gives life, has broken it. Paul speaks of being set free as something already done.",
      old: [
        ["johnson", "\"The law of the Spirit of life\" is the gospel, given to us through the Holy Spirit."],
        ["ironside", "Victory comes by turning from self to the risen Christ, who gives a new life with power in it."],
        ["mcgarvey", "Explains why rescue was needed: \"Laws which can not be obeyed result in sin, and sin ends in death.\""],
      ] },
    { v: [3, 3], head: "What the Law could not do, God did", text: "The Law was good (7:12), but it could only tell people what was right. It could not make weak people do it. So God acted. He sent His own Son \"in the likeness of sinful flesh\": truly human, yet without sin (Hebrews 4:15). At the cross it was sin that was condemned.",
      old: [
        ["johnson", "Sin was condemned three ways: by Christ's spotless life, by His death for our sins, and by our rising with Him to a new life."],
        ["jfb", "Adds that the Law could even stir our sinful nature up, as chapter 7 describes."],
      ] },
    { v: [4, 4], head: "What the Law was after, now lived out", text: "God's goal was never only to cancel guilt. He wanted the good the Law describes to take shape in real people. \"Walk\" is the Bible's everyday word for how someone lives, step by step.",
      old: [
        ["johnson", "\"The righteous demand of the law, its substance, is a loving obedience to God.\""],
        ["ironside", "The Spirit gives new affections and desires, so the good the Law asked for is really lived out."],
        ["gill", "Reads it as the Law perfectly kept by Christ on our behalf."],
        ["jfb", "\"The practical obedience which the law calls for.\""],
      ] },
    { v: [5, 6], head: "Where the mind settles", text: "Paul describes two directions for a life, and each shows in what the mind keeps going back to. \"Flesh\" does not mean the body is bad. It means human nature living without God. One direction ends in death. The other brings \"life and peace,\" beginning now.",
      old: [
        ["gill", "Believers can still feel this. Carnal-mindedness, \"so far as it prevails in the saints,\" leaves them dull and lifeless, though not lost."],
        ["johnson", "We learn the things of the Spirit not \"by internal impulses, but by the words of the Spirit, the Holy Scriptures.\""],
        ["mcgarvey", "Those with the mind of the Spirit \"shall find great peace in their present lives, and hereafter life everlasting.\""],
      ] },
    { v: [7, 8], head: "Why trying harder is not enough", text: "The trouble goes deeper than bad habits. The mind set on the flesh is against God, will not take His direction, and cannot. That is why verse 9 matters so much: the answer is God's own Spirit living in a person.",
      old: [
        ["johnson", "Paul does not say a wicked person cannot become good, \"but that it cannot be done while he retains a carnal mind.\""],
        ["ironside", "Of the old nature he says, \"All efforts to reform or purify it are in vain.\" A new one is needed."],
        ["mcgarvey", "The mind \"must be changed from carnal to spiritual\" before anyone can serve God."],
      ] },
    { v: [9, 9], head: "Whose you are", text: "Now Paul turns to his readers: \"However, you...\" The mark of belonging to Christ is having His Spirit. Notice that \"Spirit of God\" and \"Spirit of Christ\" are used side by side for the same Spirit.",
      old: [
        ["johnson", "\"The proof that we have this indwelling Spirit is that we mind the things of the Spirit\" and bear its fruit."],
        ["ironside", "\"If so be\" means \"since.\" Every believer has the Spirit; there is no other kind of Christian."],
        ["mcgarvey", "Without the Spirit, a person has not been made new and does not belong to Christ."],
        ["henry", "Having the Spirit of Christ means having a mind something like His, and it shows in how a person lives."],
      ] },
    { v: [10, 11], head: "The same Spirit who raised Jesus", text: "Believers still grow old and die, because sin brought death into the world (5:12). But that is not the end. The God who raised Jesus will also give life to \"your mortal bodies.\" The Christian hope is not only that the soul lives on. It is resurrection.",
      old: [
        ["johnson", "\"That Spirit in us is a pledge\" that God will raise us, just as He raised Christ."],
        ["ironside", "This is not about healing now. It is the new body believers receive when the Lord returns."],
        ["mcgarvey", "Since the same Spirit is at work in us, \"we may expect the same results.\""],
      ] },
    { v: [12, 13], head: "Putting sin to death", text: "We owe the old life nothing. \"Putting to death\" is strong language and an ongoing action: keep on doing it. Paul holds two things together. It is something we must do, and it is done \"by the Spirit.\"",
      old: [
        ["spurgeon", "Christ has paid what we owed to justice, so now we owe love: \"I am a debtor to God's grace and forgiving mercy.\""],
        ["johnson", "We cannot end these sins in our own strength. \"It is accomplished by the aid of the Spirit, helping our spirit in the effort.\""],
        ["mcgarvey", "The Spirit's help is real even when the struggle feels like ours alone."],
        ["jfb", "\"If ye do not kill sin, it will kill you.\""],
      ] },
    { v: [14, 14], head: "Led by the Spirit", text: "In context, being \"led\" is about how we live, turning from sin as in verse 13, more than about getting special directions. God's children can be recognized by whose lead they follow.",
      old: [
        ["johnson", "We become God's children when we are born again, \"and we maintain the sonship by being led by the Spirit.\""],
        ["ironside", "\"Led\" means controlled by the Spirit. That is how our new life and family tie are seen."],
        ["mcgarvey", "\"To mortify the flesh is to be led of the Spirit, and to be led of the Spirit is to be a son of God.\""],
      ] },
    { v: [15, 15], head: "Abba! Father!", text: "Slaves obey out of fear. Children come to their father. Adoption was a serious legal step in the Roman world: the adopted son gained a new family, a new name and full rights. \"Abba\" is Aramaic for father, warm and respectful. Jesus prayed it in Gethsemane (Mark 14:36), and now we may say it too.",
      old: [
        ["ironside", "A Roman father would claim his child in public as his son and heir. Young and old in the faith, \"together we cry, 'Abba, Father.'\""],
        ["johnson", "The Spirit in our hearts \"produces a loving trust that enables them to address God as Father.\""],
        ["gill", "\"The spirit of bondage\" is our own fearful spirit under the Law, never the Holy Spirit."],
      ] },
    { v: [16, 17], head: "Children, and so heirs", text: "The Spirit joins our own spirit in saying that we are God's children. And children inherit. Whatever belongs to Christ, He shares with His brothers and sisters. Paul is honest about the road there: suffering with Him comes first, then glory with Him.",
      old: [
        ["spurgeon", "\"All that He has He shares with His people.\""],
        ["johnson", "The Spirit bears witness in the words of Scripture and by His fruit in our lives. Our own spirit then agrees."],
        ["mcgarvey", "Paul is writing to people already converted, so this is about continuing as God's children, not about how they became so."],
        ["ironside", "The Spirit gives this witness in God's Word, and then leads us to enjoy it."],
      ] },
    { v: [18, 18], head: "Not worth comparing", text: "Paul was no stranger to pain. He had been beaten, shipwrecked and hungry (2 Corinthians 11:23-27). He does not say suffering is small. He says the glory ahead is so great that the two cannot be weighed on the same scale.",
      old: [
        ["johnson", "Christians today have \"little conception of the sufferings of the ancient saints.\" Yet Paul counted them as nothing beside the glory."],
        ["ironside", "All we can suffer here \"is as nothing compared to the glory soon to be manifested.\""],
        ["jfb", "\"True, we must suffer with Christ, if we would partake of His glory; but what of that?\""],
      ] },
    { v: [19, 21], head: "All creation is waiting", text: "Paul pictures the world standing on tiptoe, watching for God's children to be shown for who they are. Creation did not choose its brokenness. This looks back to Genesis 3:17-19, where the ground was cursed because of Adam. But it was done \"in hope\": creation will be set free too.",
      old: [
        ["johnson", "\"A hope was left to creation in its fallen estate.\""],
        ["ironside", "\"Creation does not share in the liberty of grace. It shall have its part in the liberty of glory.\""],
        ["mcgarvey", "Takes \"creation\" to mean \"the earth and all the life upon it except humanity.\""],
        ["gill", "Reads it differently, as the Gentiles waiting to be freed from idols and sin. Most readers take it as the natural world."],
      ] },
    { v: [22, 22], head: "Groaning like childbirth", text: "This is the first of three groans in the chapter: creation (8:22), believers (8:23) and the Spirit (8:26). Labor pains hurt, but they are not hopeless. They mean something new is on the way.",
      old: [
        ["johnson", "\"These groans and sorrows are a prophecy of a time of deliverance.\""],
        ["ironside", "\"The minor note is heard in all creation's sounds.\""],
        ["jfb", "\"If for man's sake alone the earth was cursed, it cannot surprise us that it should share in his recovery.\""],
      ] },
    { v: [23, 23], head: "First fruits now, the harvest later", text: "The first fruits were the first part of the crop, given to God with the rest still to come. The Spirit is that first part for us. In verse 15 we already are adopted. Here we still wait for it in full, when our bodies are redeemed. Christians live between those two.",
      old: [
        ["spurgeon", "Romans could adopt a child privately, then later in public. \"We are waiting till we shall put on our proper garments.\""],
        ["johnson", "We are adopted already, but more in expectation than in full. The Spirit is \"a pledge of a rich and full harvest.\""],
        ["ironside", "What we have now is \"a foretaste now of what shall soon be ours in all its fulness.\""],
      ] },
    { v: [24, 25], head: "Hope means waiting", text: "In the Bible, hope is not wishing. It is being sure of something not yet seen, because God promised it. That is why Paul ends with patience. The word means steady endurance, not just sitting still.",
      old: [
        ["johnson", "\"If we hope for a blessed realization to come, we can labor for it and wait for it with patience. The hopeless soul despairs.\""],
        ["gill", "Hope is not \"the cause of salvation, but the means by which souls are brought to the enjoyment of it.\""],
        ["mcgarvey", "\"But when hope is attained it ceases to be hope.\""],
      ] },
    { v: [26, 27], head: "When you can't find the words", text: "Paul includes himself: \"we do not know how to pray as we should.\" When all we have is a sigh, the Spirit prays for us, and the Father, who searches hearts, understands completely. A wordless prayer is still heard.",
      old: [
        ["lard", "\"They are our groanings.\" The Spirit shapes them so they say what we truly need, in keeping with the Father's will."],
        ["johnson", "Even Jesus and Paul knew hours when it was hard to know what to ask (John 12:27; Philippians 1:22)."],
        ["mcgarvey", "The Spirit is \"not praying independently, or apart from us, but moving and exalting us in our prayer.\""],
        ["ironside", "\"The great Heart-Searcher hears and answers in wisdom infinite and love unchanging.\""],
      ] },
    { v: [28, 28], head: "All things, for good", text: "This does not say all things are good, or that everything will turn out the way we want. It says God is at work in all of it, even the worst of it, for the good of those who love Him. The next verse tells us what that good is: becoming like His Son.",
      old: [
        ["spurgeon", "The believer knows \"that an invisible hand is always on the world's tiller, and that wherever providence may drift, Jehovah steers it.\""],
        ["johnson", "\"This precious assurance is not to all mankind, saint and sinner, but is limited to a class\": those who love God."],
        ["mcgarvey", "\"All things\" points mainly to the events \"which threaten to result in evil.\" It does not include sin itself."],
      ] },
    { v: [29, 30], head: "From before time to glory", text: "Five links in a chain: foreknew, predestined, called, justified, glorified. The aim is that we be made like Christ, the firstborn in a large family. Even \"glorified\" is written as though already done, so sure is God's plan.",
      sides: {
        share: "All of these writers believe Christ is the one who saves, by grace, through faith. All of them see God's plan here as sure, and its goal as making us like Jesus. They differ on what \"foreknew\" means.",
        views: [
          { say: "Some believe God chose His people first, out of love alone, and their faith grows from that choice.", old: [
            ["gill", "God's choice came first. It was not based on any \"foresight of the good works, holiness, faith, and perseverance of men,\" but on His own good pleasure."],
            ["jfb", "God's foreknowing is His gracious delight in His own people, not only seeing ahead what they would do."],
          ] },
          { say: "Others believe God saw ahead who would freely trust and follow Christ, and planned this future for them.", old: [
            ["johnson", "God saw ahead who would love Him. \"The only thing predestinated, or foreordained, is that those who love God as revealed in Christ shall become Christlike.\""],
            ["lard", "God foresaw \"that certain persons would, of their own choice, obey him or his Son.\""],
            ["mcgarvey", "God foreknew that \"a certain class yet to be born would accept\" His salvation, and planned glory for them."],
          ] },
        ],
      },
      old: [
        ["ironside", "This truth is not something \"to wrangle over but for saints to rejoice in.\""],
      ] },
    { v: [31, 32], head: "If God is for us", text: "Paul starts his closing questions, and each one has the same answer: no one, nothing. His proof is the cross. The words \"did not spare His own Son\" echo Abraham and Isaac (Genesis 22:12). If God has already given the greatest gift, He will not hold back what we need.",
      old: [
        ["johnson", "\"If he gave his Son to die for us, it is impossible that he should refuse us anything that will help or bless us.\""],
        ["ironside", "Passes on a friend's words: \"He loved us better than we loved our sins.\""],
        ["henry", "Nothing in heaven or earth shows God's free love as much as the gift of His Son."],
      ] },
    { v: [33, 34], head: "Who can accuse?", text: "We are back in the courtroom of verse 1. The Judge has already declared His people right. And look at who stands beside them: Christ, who died, was raised, sits at God's right hand, and is praying for us now.",
      old: [
        ["spurgeon", "A believer may be corrected by the Father, but the Judge has nothing to say \"except 'I have absolved thee: thou art acquitted.'\""],
        ["johnson", "No one can accuse us, \"since God himself has justified them.\" We are back at verse 1."],
        ["mcgarvey", "With such a Judge and such an advocate, \"Christians shall be safe during the hearing.\""],
      ] },
    { v: [35, 36], head: "Seven hard things", text: "Paul lists seven troubles, and he had met most of them himself. Hardship is not proof that God has stopped loving us. He quotes Psalm 44:22, a prayer of faithful people who suffered because they belonged to God.",
      old: [
        ["lard", "\"These sufferings are the proof rather of God's presence than of his absence.\""],
        ["gill", "\"The love of Christ\" here means His love for us, not our love for Him."],
        ["mcgarvey", "\"God makes any road lead to good and glorification.\""],
        ["jfb", "\"It is no ground of confidence to assert, or even to feel, that we will never forsake Christ.\""],
      ] },
    { v: [37, 37], head: "More than conquerors", text: "This is one word in Greek, hypernikao, to win overwhelmingly. The victory comes \"in\" all these things, not by escaping them, and it comes \"through Him who loved us.\"",
      old: [
        ["spurgeon", "\"We go to Christ for forgiveness, and then too often look to the law for power to fight our sins.\" Take them to the cross too."],
        ["johnson", "\"We overcome by the aid of him that loved us.\""],
        ["mcgarvey", "Borrows a line from Chrysostom, a preacher of the 300s: \"This is a new order of victory.\""],
      ] },
    { v: [38, 39], head: "Nothing can separate us", text: "The chapter opened with no condemnation and closes with no separation. Paul reaches as far as words will go: death and life, angels and rulers, now and later, height and depth. Then, in case he missed anything, he adds any \"other created thing.\" God's love in Christ is stronger than every one of them.",
      sides: {
        share: "All of these writers believe Christ is the one who saves, by grace, through faith, and that no person, power or hardship can take us from His love. They also agree that a saved person keeps turning from sin and following Him. That changed life grows out of His grace. It does not earn it. They differ on what it means when someone who once believed turns back to a life of sin and stays there.",
        views: [
          { say: "Some would say that person was never truly saved, because those Christ saves, He also keeps.", old: [
            ["spurgeon", "Of those God has called he says, \"the hammer of hell cannot break the chain\" (on 8:30). But he also says, \"If you are living in sin, you are not called.\""],
            ["gill", "\"Nothing in the whole universe shall be able to separate us\" from God's love."],
            ["ironside", "He pairs this with verse 1: \"No condemnation\" at the start, \"no separation\" at the end."],
          ] },
          { say: "Others would say that person was truly saved, but chose to walk away. God did not let go of them.", old: [
            ["mcgarvey", "\"Nothing but our own act of apostasy can cause us to fail of our inheritance\" (on 8:32)."],
            ["lard", "\"Of their own accord they may fall away, and thus effect their ruin, but another can not do it\" (on 8:33)."],
          ] },
        ],
      },
      old: [
        ["spurgeon", "God's call \"forbids all trust in our own doings, and conducts us to Christ alone for salvation.\" Then it teaches us to live a holy life (on 8:30)."],
        ["mcgarvey", "Being made right with God \"is a free gift, bestowed by God's grace or favor\" (on 3:24). We then put sin to death by our own will \"and the aid of the Holy Spirit\" (on 8:13)."],
        ["johnson", "Paul is sure that none of these powers is strong enough \"to tear us away from Christ, by causing us to apostatize.\""],
        ["henry", "\"None can take Christ from the believer: none can take the believer from Him.\""],
      ] },
  ],
};

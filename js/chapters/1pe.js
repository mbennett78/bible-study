// 1 Peter chapter notes.
import { makeBook } from "./make.js";

const sources = {
  web_gt_pliny: { text: "Pliny's letter to Trajan about Christians, in English, Georgetown University", url: "https://faculty.georgetown.edu/jod/texts/pliny.html" },
  web_ccc632: { text: "Catechism of the Catholic Church, paragraphs 632 to 635", url: "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_5/paragraph_1_christ_descended_into_hell.index.html" },
  web_dc138: { text: "Doctrine and Covenants 138, The Church of Jesus Christ of Latter-day Saints", url: "https://www.churchofjesuschrist.org/study/scriptures/dc-testament/dc/138?lang=eng" },
  web_tacitus: { text: "Tacitus on the Christians, Livius", url: "https://livius.org/sources/content/tacitus/tacitus-on-the-christians" },
  bible4: { text: "The Bible itself, in the verses named in this note", url: "https://biblehub.com/1_peter/4.htm" },
  jobes: "Karen H. Jobes, 1 Peter, Baker Exegetical Commentary on the New Testament (Baker Academic, 2005).",
  davidsP: "Peter H. Davids, The First Epistle of Peter, New International Commentary on the New Testament (Eerdmans, 1990).",
  grudem: "Wayne Grudem, 1 Peter, Tyndale New Testament Commentaries (InterVarsity Press, 1988).",
  schreinerP: "Thomas R. Schreiner, 1, 2 Peter, Jude, New American Commentary 37 (Broadman and Holman, 2003).",
  bdag: "Bauer, Danker, Arndt and Gingrich, A Greek-English Lexicon of the New Testament, 3rd ed. (University of Chicago Press, 2000).",
  cam_1pe_1: { text: "Cambridge Bible for Schools and Colleges on 1 Peter 1, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_peter/1.htm" },
  ell_1pe_1: { text: "Ellicott's Commentary on 1 Peter 1, Bible Hub", url: "https://biblehub.com/commentaries/ellicott/1_peter/1.htm" },
  cam_1pe_2: { text: "Cambridge Bible for Schools and Colleges on 1 Peter 2, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_peter/2.htm" },
  cam_1pe_3: { text: "Cambridge Bible for Schools and Colleges on 1 Peter 3, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_peter/3.htm" },
  cam_1pe_4: { text: "Cambridge Bible for Schools and Colleges on 1 Peter 4, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_peter/4.htm" },
  cam_1pe_5: { text: "Cambridge Bible for Schools and Colleges on 1 Peter 5, Bible Hub", url: "https://biblehub.com/commentaries/cambridge/1_peter/5.htm" },
};

export default makeBook({ lang: "Greek", sources, use: ["jobes", "schreinerP"] }, {
  1: {
    intro: "Peter writes to God's chosen people living as strangers scattered across what is now Turkey. \"Blessed be the God and Father of our Lord Jesus Christ, who according to His great mercy has caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, to obtain an inheritance which is imperishable and undefiled and will not fade away, reserved in heaven for you.\" Trials test faith like fire refines gold. \"Though you have not seen Him, you love Him.\" So be holy, \"for I am holy.\" You were redeemed not with silver or gold, \"but with precious blood, as of a lamb unblemished and spotless, the blood of Christ.\" \"The word of the Lord endures forever.\"",
    v: [
      ["1:3", "Born again to a living hope through the resurrection of Jesus Christ", "Our hope is alive because Jesus is alive. The resurrection gives believers a new birth into a hope that cannot die."],
      ["1:4", "An inheritance which is imperishable and undefiled and will not fade away", "Earthly treasures decay, get spoiled and fade. This inheritance does none of those, and it is \"reserved in heaven\" for you."],
      ["1:7", "The proof of your faith, being more precious than gold which is perishable", "Gold is tested in fire to prove it is real. Trials test faith the same way, and real faith is worth far more than gold."],
      ["1:8", "Though you have not seen Him, you love Him", "Peter had seen Jesus; his readers had not. Yet they loved Him and were filled with joy beyond words."],
      ["1:16", "You shall be holy, for I am holy", "Quoting Leviticus 11:44. God's people are called to be like Him, set apart from sin and set apart for Him."],
      ["1:19", "With precious blood, as of a lamb unblemished and spotless", "Like the Passover lamb, which had to be without defect (Exodus 12:5). Jesus' blood was the price of our freedom."],
      ["1:25", "The word of the Lord endures forever", "Quoting Isaiah 40:8. People and their glory wither like grass, but God's word lasts forever, and that word was preached to you."],
    ],
    bg: [
      ["Strangers and exiles", "Peter wrote from Rome (he calls it \"Babylon\" in 5:13) in the early 60s AD, probably with Silvanus's help. His readers, mostly Gentile believers, felt like outsiders because their faith set them apart from their neighbors.", "strong", ["jobes", "davidsP"]],
      ["Five regions in today's Turkey", "Pontus, Galatia, Cappadocia, Asia and Bithynia (1:1) cover most of what is now Turkey. The order may follow the road the messenger took. People from three of these places heard Peter preach at Pentecost (Acts 2:9). About fifty years later, a Roman governor of Bithynia and Pontus wrote that Christians there were many, in towns and villages alike.", "good", ["cam_1pe_1", "web_gt_pliny", "ell_1pe_1"]],
    ],
    refs: [["LEV.11", "Leviticus 11:44", "Be holy, for I am holy"], ["ISA.40", "Isaiah 40:6-8", "The word stands forever"], ["JHN.20", "John 20:29", "Blessed are those who have not seen"], ["EXO.12", "Exodus 12:5", "A lamb without blemish"]],
  },
  2: {
    intro: "\"Like newborn babies, long for the pure milk of the word, so that by it you may grow.\" Come to Jesus, the living stone rejected by people but chosen by God, and \"you also, as living stones, are being built up as a spiritual house.\" \"But you are a chosen race, a royal priesthood, a holy nation, a people for God's own possession, so that you may proclaim the excellencies of Him who has called you out of darkness into His marvelous light.\" Live honorably among outsiders. Submit to authorities; \"honor all people, love the brotherhood, fear God, honor the king.\" Servants should endure unjust suffering as Christ did, who \"Himself bore our sins in His body on the cross... for by His wounds you were healed.\"",
    v: [
      ["2:2", "Like newborn babies, long for the pure milk of the word", "Babies don't need to be told to be hungry. Peter wants believers to crave God's word that same way, and grow by it."],
      ["2:5", "You also, as living stones, are being built up as a spiritual house", "Jesus is the living cornerstone (2:4, 6), and His people are stones built onto Him, together making a house where God is worshiped."],
      ["2:9", "You are a chosen race, a royal priesthood, a holy nation", "Titles once given to Israel at Mount Sinai (Exodus 19:5-6) now describe all who belong to Christ, with a purpose: to proclaim His excellencies."],
      ["2:11", "As aliens and strangers", "Believers live like foreigners in this world, because their true home is with God (Philippians 3:20; Hebrews 11:13)."],
      ["2:17", "Honor all people, love the brotherhood, fear God, honor the king", "Four short commands in one verse: respect everyone, love fellow believers, fear God, and honor those in authority."],
      ["2:21", "Christ also suffered for you, leaving you an example", "The Greek word for example was used for a tracing pattern that children copied when learning to write. We trace the outline of Jesus' life."],
      ["2:24", "By His wounds you were healed", "Quoting Isaiah 53:5. Jesus carried our sins in His own body on the cross so that we could be healed and live for righteousness."],
    ],
    bg: [
      ["Living stones", "Peter quotes Isaiah 28:16 and Psalm 118:22 about a cornerstone. Believers are living stones being built into a spiritual house, God's new temple (2:4-5).", "good", ["jobes", "schreinerP"]],
      ["What neighbors said about Christians", "Christians didn't join in the worship of the city's gods, so people were suspicious of them. Some blamed them for breaking up families or being disloyal to the emperor. Peter's answer is to live so well that the rumors look foolish (2:12, 15). When he writes \"honor the king\" (2:17), the king was very likely Nero.", "good", ["cam_1pe_2"]],
    ],
    w: [["πάροικος", "paroikos", "G3941", "foreigner, resident alien", "Someone living in a place without full rights as a citizen. Peter calls believers \"aliens and strangers\" (2:11): their true home is with God.", ["bdag", "davidsP"]]],
    refs: [["PSA.118", "Psalm 118:22", "The rejected stone"], ["EXO.19", "Exodus 19:5-6", "A kingdom of priests"], ["ISA.53", "Isaiah 53:4-9", "By His wounds"], ["ROM.13", "Romans 13:1-7", "Governing authorities"]],
  },
  3: {
    intro: "Wives may win unbelieving husbands without a word by their pure and respectful lives, with the inner beauty of \"a gentle and quiet spirit, which is precious in the sight of God.\" Husbands should live with their wives in an understanding way, honoring them as fellow heirs of the grace of life. All of you, be harmonious, kind and humble, \"not returning evil for evil.\" \"Sanctify Christ as Lord in your hearts, always being ready to make a defense to everyone who asks you to give an account for the hope that is in you, yet with gentleness and reverence.\" Christ died for sins once for all, \"the just for the unjust, so that He might bring us to God.\" Peter compares Noah's flood to baptism, which saves \"through the resurrection of Jesus Christ.\"",
    v: [
      ["3:4", "A gentle and quiet spirit, which is precious in the sight of God", "Real beauty is a gentle, peaceful spirit, which never fades and which God treasures."],
      ["3:7", "Grant her honor as a fellow heir of the grace of life", "Husbands are to understand and honor their wives as equal heirs of God's grace, so their prayers are not hindered."],
      ["3:9", "Not returning evil for evil... but giving a blessing instead", "When insulted, believers answer with blessing, because that is what they were called to and what they will inherit."],
      ["3:15", "Always being ready to make a defense... yet with gentleness and reverence", "Be ready to explain why you have hope, and do it gently and respectfully, not to win an argument."],
      ["3:18", "Christ also died for sins once for all, the just for the unjust", "Jesus, the righteous one, died once for the unrighteous, to bring us to God. He was put to death in the body but made alive."],
      ["3:21", "Baptism now saves you... through the resurrection of Jesus Christ", "Peter compares baptism to the Flood: Noah's family passed through water to safety. It is not washing dirt off the body but \"an appeal to God for a good conscience,\" and it saves \"through the resurrection of Jesus Christ.\" Christians differ on how baptism and salvation relate; all agree the power is in the risen Christ, not the water itself."],
    ],
    views: [["\"Baptism now saves you\" (3:21)", "Some scholars read Peter as saying God saves through baptism as the moment a believer, trusting the risen Christ, appeals to God for a clean conscience. Others read baptism here as the outward pledge and picture of a salvation already received by faith, stressing Peter's words that it is \"not the removal of dirt from the flesh.\" All agree that the saving power comes from Christ's resurrection, not the water itself, and that baptism was expected of every believer.", ["jobes", "schreinerP", "grudem"]]],
    bg: [
      ["Braided hair and gold", "Roman statues and coins show that wealthy women wore elaborate braided hairstyles with gold ornaments, a sign of status. Peter says a woman's true beauty is the inner person, a gentle and quiet spirit, precious to God (3:3-4).", "good", ["jobes", "davidsP"]],
      ["A wife with a new faith", "In the Roman world a wife was expected to worship her husband's gods. A woman who became a Christian by herself was already doing something bold, and it could bring trouble at home. Peter helps her keep her faith while she wins her husband by her life more than by words (3:1).", "good", ["cam_1pe_3"]],
    ],
    w: [["πραΰς", "praus", "G4239", "gentle, meek", "Strength under control, not weakness. Jesus called Himself gentle (Matthew 11:29), and Peter asks believers to give their reasons for hope \"with gentleness and reverence\" (3:15).", ["bdag", "grudem"]]],
    refs: [["GEN.6", "Genesis 6-8", "Noah's ark"], ["EPH.5", "Ephesians 5:25-33", "Husbands and wives"], ["ROM.12", "Romans 12:17-21", "Do not repay evil"], ["ACT.2", "Acts 2:38", "Repent and be baptized"]],
  },
  4: {
    intro: "Since Christ suffered in the flesh, arm yourselves with the same purpose and live for the will of God, not old desires. \"The end of all things is near; therefore, be of sound judgment and sober spirit for the purpose of prayer. Above all, keep fervent in your love for one another, because love covers a multitude of sins.\" Be hospitable without complaint. \"As each one has received a special gift, employ it in serving one another as good stewards of the manifold grace of God.\" Do not be surprised at the fiery trial; rejoice to share Christ's sufferings. If you suffer as a Christian, do not be ashamed, but glorify God in this name, and entrust your soul to a faithful Creator.",
    v: [
      ["4:7", "The end of all things is near; therefore, be of sound judgment", "Because the end is near, stay level-headed and alert, so that you can pray well."],
      ["4:8", "Love covers a multitude of sins", "Deep love does not keep score. It is quick to forgive and slow to broadcast other people's faults (Proverbs 10:12)."],
      ["4:9", "Be hospitable to one another without complaint", "Open your home to fellow believers, and do it gladly. In the early church, Christian travelers depended on such welcomes."],
      ["4:10", "As each one has received a special gift, employ it in serving one another", "Every believer has received some gift from God. Gifts are not trophies to keep but tools to serve others with."],
      ["4:12", "Do not be surprised at the fiery ordeal among you", "Believers should not think suffering means something has gone wrong. Following a crucified Savior brings trials."],
      ["4:16", "If anyone suffers as a Christian, he is not to be ashamed", "\"Christian\" may first have been a name used by outsiders (Acts 11:26). Peter says to wear it with honor, not shame."],
      ["4:19", "Entrust their souls to a faithful Creator in doing what is right", "In suffering, keep doing good and hand yourself over to God, who made you and keeps His promises."],
    ],
    bg: [
      ["When being a Christian was hard", "In AD 64 a big fire burned much of Rome, and the emperor Nero blamed the Christians for it. The Roman writer Tacitus tells about it. Peter may have written near that time. Peter's own letter talks about neighbors who spoke badly of Christians and insulted them (4:4, 14). Peter tells them they are not alone.", "good", ["web_tacitus", "bible4"]],
      ["The old crowd", "Public feasts for the gods meant wine, parades and parties that ran late into the night. Many of these believers used to go along (4:3). When they stopped, old friends were surprised and then unkind (4:4). It was one of the everyday costs of following Jesus, long before anyone was arrested for it.", "good", ["cam_1pe_4"]],
    ],
    views: [["Good news for people who have died (4:6)", "Many scholars think Peter means Christians who heard the good news while they were alive and have died since then. They are safe with God. Others connect this verse with the time between Jesus' death and His resurrection, when He was among the dead and brought them good news.", ["jobes", "schreinerP", "web_ccc632"]],
      ["Teaching in the spirit world (3:19 and 4:6)", "Members of the Church of Jesus Christ of Latter-day Saints believe that between His death and His resurrection Jesus sent messengers to teach people who had died without hearing the good news. They also draw on their own scripture, Doctrine and Covenants 138.", ["web_dc138"]]],
    w: [["Christian", "Christianos", "G5546", "Christian, a follower of Christ", "A nickname outsiders gave believers, first in Antioch (Acts 11:26). It appears only three times in the New Testament.", ["bdag", "jobes"]]],
    refs: [["PRO.10", "Proverbs 10:12", "Love covers all transgressions"], ["ROM.12", "Romans 12:6-13", "Gifts and hospitality"], ["ACT.5", "Acts 5:41", "Rejoicing to suffer for His name"]],
  },
  5: {
    intro: "Peter, \"your fellow elder and witness of the sufferings of Christ,\" urges the elders: \"Shepherd the flock of God among you,\" not under compulsion or for money, but willingly and as examples. When the Chief Shepherd appears, you will receive the unfading crown of glory. \"Clothe yourselves with humility toward one another, for God is opposed to the proud, but gives grace to the humble.\" \"Casting all your anxiety on Him, because He cares for you.\" \"Be of sober spirit, be on the alert. Your adversary, the devil, prowls around like a roaring lion.\" After you have suffered a little while, the God of all grace will Himself perfect, confirm, strengthen and establish you. Silvanus and Mark send greetings.",
    v: [
      ["5:2", "Shepherd the flock of God among you", "Peter, who was told by Jesus to feed His sheep (John 21:15-17), urges church leaders to care for God's flock willingly and eagerly, not for money."],
      ["5:4", "When the Chief Shepherd appears, you will receive the unfading crown of glory", "Jesus is the Chief Shepherd. When He comes, faithful shepherds will receive a crown of glory that never fades."],
      ["5:5", "Clothe yourselves with humility toward one another", "Put on humility like an apron of service. Quoting Proverbs 3:34: God opposes the proud but gives grace to the humble."],
      ["5:7", "Casting all your anxiety on Him, because He cares for you", "He cares for you. 1 Peter 5:7 is a verse worth memorizing at any age: throw your worries on God, because He cares."],
      ["5:8", "Your adversary, the devil, prowls around like a roaring lion", "Lions hunt the weak and the stragglers. Stay alert and stand firm in the faith, knowing others are suffering too (5:9)."],
      ["5:10", "The God of all grace... will Himself perfect, confirm, strengthen and establish you", "After a short time of suffering, God Himself will restore His people and make them strong, firm and steady."],
    ],
    bg: [
      ["\"She who is in Babylon\"", "Peter sends greetings from \"she who is in Babylon\" (5:13), most likely meaning the church in Rome. Like Revelation, he calls Rome Babylon, the city where God's people lived as exiles.", "good", ["jobes", "schreinerP"]],
      ["A shepherd's instructions", "Shepherding was common work, and God's leaders had been called shepherds since the days of David. Jesus had told Peter himself, \"Shepherd My sheep\" (John 21:16). Winners in the games got crowns of leaves that dried up, so Peter promises faithful elders an \"unfading crown\" from the Chief Shepherd (5:4).", "strong", ["cam_1pe_5"]],
    ],
    w: [["ποιμαίνω", "poimainō", "G4165", "to shepherd", "To feed, guide and protect a flock. Jesus told Peter, \"Shepherd My sheep\" (John 21:16), and Peter passes the charge on to the elders (5:2).", ["bdag", "davidsP"]]],
    refs: [["JHN.21", "John 21:15-17", "Tend My sheep"], ["PSA.55", "Psalm 55:22", "Cast your burden on the LORD"], ["JAS.4", "James 4:6-10", "Grace to the humble"], ["ACT.12", "Acts 12:12", "Mark's family home"]],
  },
});

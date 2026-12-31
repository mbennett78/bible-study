// One outside voice for the end of a group of chapters: an article, some research or a find that shows the reading
// in a different light, two questions that build on it, and one small thing to try. For the groups that don't have
// a whole study of their own (js/content/reading-groups.js). Kept by study, then by the group's last chapter.
//
//   "GEN.9": { at, outside: { title, read, more, by, from: [{ who, url }] }, asks: [[about, ask], …], live: "…" }
//
// "at" is the chapter its answers are kept with, when the last chapter has no devotional of its own.
//
// The rules are the ones for a study in part-devotionals.js: our own short words, only from a page we have read,
// named, dated and linked. Once it's live a question is never reworded, because answers are kept under its words.
export const GROUP_VOICES = {
  // Walking Through Time: history and the world back then, and what has changed.
  chronological: {
    "GEN.4": {
      guide: {
        heading: "Along the way",
        at: "GEN.2",
        verses: "8-15",
        title: "A garden between rivers",
        quote: "Now a river flowed out of Eden to water the garden",
        read: "The first four chapters of Genesis cover the beginning of the world, the first people, and the first family. This study goes through the Bible in the order that things happened, so our walk through time starts here.\nGenesis doesn't give a date for any of this, and Christians have understood the timing in different ways. It does give us some place names. It says that a river flowed out of Eden and divided into four. Two of those four have names that you can still find on a map, the Tigris and the Euphrates, which run through Iraq today. Nobody knows where the garden was.\nAs you look back over these chapters, notice how much of the story is about the land. God plants a garden and puts the man there to take care of it. After Adam and Eve disobey Him, the ground becomes hard to work, and they have to leave. Their son Cain is a farmer. After he kills his brother, God tells him that the ground will no longer grow crops for him.",
        asks: [
          ["Look closely", "Read Genesis 2:15 and then 3:17–19. How does Adam's work change?"],
          ["Then and now", "What place have you lost, or watched change, that you wish you could have back?"],
          ["Compare", "What did the garden in Genesis 2 have that you find again in Revelation 22?"],
          ["Look again", "What do you see in Revelation 22 that the garden didn't have?"],
          [
            "Pull it together",
            "From what you've read so far, what has gone wrong that the rest of the story will need to put right?",
            "The Bible has a long way to go between these two chapters, and this study will take you through all of it.",
          ],
        ],
        outside: {
          before: 2,
          title: "Bringing back the water",
          read: "The Tigris and the Euphrates come together in southern Iraq. For thousands of years they fed a huge wetland there, and the people who lived in it built their houses out of reeds, traveled in slim boats, fished, and kept water buffalo. In the 1990s Saddam Hussein's government drained the marshes on purpose, because rebels could hide in the reeds. An estimated 250,000 people were killed or scattered.",
          more: "Azzam Alwash had loved the marshes since his father took him there as a boy. By then he was an engineer in Los Angeles. In 2001 he and his wife, Suzie, started a project to bring the water back, and they called it Eden Again. By 2004, when this article was first printed, about 40 percent of the marshes had been flooded again. Thousands of families had come home, and the reeds were growing.\nIt wasn't simple. Dams upstream held back much of the water, and a lot of what did arrive was salty. “We can never expect to restore all the original wetlands,” Alwash said. The article isn't about the garden in the Bible. It does show what it is like for people to lose a place like that, and how hard some will work to get part of it back.",
          by: "Azzam Alwash is an engineer who grew up in Iraq and moved to the United States.",
          from: [
            {
              who: "Pat McDonnell Iwair, AramcoWorld, first printed May 2004",
              url: "https://aramcoworld.com/articles/2023/reviving-eden",
            },
          ],
        },
        connect: {
          before: 3,
          at: "REV.22",
          verses: "1-5",
          title: "The river at the end of the Bible",
          read: "The Bible starts with a garden, a river and a tree of life, and it comes back to them on its last page. In Revelation 22, John sees a river as clear as crystal, flowing from the throne of God through the middle of a city. The tree of life grows on both sides of it, and its leaves are “for the healing of the nations.”\nJohn says that there will no longer be any curse. In Genesis 3, Adam and Eve hid from God. Here, His people will see His face.",
        },
        live: {
          try: "Take care of one small piece of ground this week: a pot, a yard, a stretch of sidewalk.",
          pray: "Tell God about a place or a time that you miss. Thank Him for one good thing that you had there.",
        },
        side: {
          before: 5,
          title: "The first garden and the last",
          read: "At the beginning there is a garden, and people are sent away from it. The ground is under a curse, and the way to the tree of life is guarded. At the end the tree is back, the curse is gone, and God's people see His face.\nThe two aren't exactly the same. The story starts with two people in a garden, and it ends with a city that is full of people from every nation. God doesn't only put things back the way they were. He brings them to something bigger. Everything between those two pages is the story of how He does it.",
        },
      },
    },
    "GEN.9": {
      guide: {
        heading: "Along the way",
        at: "GEN.6",
        verses: "5-22",
        title: "A story told on clay",
        quote: "But I will establish My covenant with you",
        read: "Genesis 5 to 9 covers a long stretch of time in a few pages. Chapter 5 goes through ten generations, from Adam to Noah, with the age of each one. Then the story slows down, and it spends four chapters on one man and one flood.\nThese chapters give a lot of detail. We are told how long, wide and high the ark is, what it is coated with, and on which day of which month things happen. We aren't told a year that we could put on a calendar. The ark comes to rest “on the mountains of Ararat,” which is the name of a region, and not of a single peak. Its mountains are in what is now eastern Turkey and the lands beside it.\nIsrael wasn't the only people who told about a great flood. Other flood stories were written down in the land between the Tigris and the Euphrates, and some of those tablets still exist. As you read about them, notice what the stories share. Then look for what only Genesis says.",
        asks: [
          ["Look closely", "Read Genesis 6:5–13. What reasons does Genesis give for the flood?"],
          ["Weigh it", "The two flood stories share some details and not others. Which difference stands out the most to you, and why?"],
          ["Look again", "Who is included in the promise that God makes in Genesis 9:8–17?"],
          ["Compare", "Why do you think Isaiah reminded his people of Noah, of all the stories he could have chosen?"],
          [
            "Then and now",
            "What story does your own family keep telling?",
            "Isaiah's readers had been handed the story of Noah by people who lived long before them.",
          ],
        ],
        outside: {
          before: 2,
          title: "The tablet that called for a round boat",
          read: "In 1985 a man brought a clay tablet to the British Museum. Irving Finkel, who reads the ancient writing on such tablets, saw that it came from a flood story. It was more than twenty years before he was able to study it closely. It is almost 4,000 years old, and it gives directions for building a boat.",
          more: "That boat is round. It's a giant version of the coracle, a kind of basket boat that people used on the rivers of Iraq for thousands of years. The animals go aboard “two by two,” the same as in Genesis. Other tablets tell of birds being sent out, and of a boat that comes to rest on a mountain.\nThe stories also differ. Shalom Holtz, a Bible professor, compares Genesis with a Babylonian story called Atrahasis. In that one, the gods send the flood because there are too many people and the noise keeps them awake. Afterward they make sure that fewer people are born. In Genesis the trouble is violence, and afterward God blesses the family and tells them to fill the earth. Scholars explain the likeness in different ways, and the tablets don't settle it.",
          by: "Irving Finkel worked with ancient tablets at the British Museum. Shalom Holtz writes about the Bible and the world around it.",
          from: [
            {
              who: "Jill Lawless, Associated Press, in The Times of Israel, January 24, 2014",
              url: "https://www.timesofisrael.com/british-museum-prototype-for-noahs-ark-was-round/",
            },
            {
              who: "Maclean's, April 25, 2014",
              url: "https://www.macleans.ca/culture/books/an-ark-story-before-noah/",
            },
            {
              who: "Shalom E. Holtz, TheTorah.com, October 19, 2014",
              url: "https://www.thetorah.com/article/the-flood-story-in-its-ancient-near-eastern-context",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ISA.54",
          verses: "4-10",
          title: "“Like the days of Noah”",
          read: "Many centuries after Noah, the people of Israel lost their city and their temple, and many were carried off to Babylon. This part of Isaiah speaks to people in that kind of sorrow. They wondered whether God was finished with them.\nGod answers by reaching back to the flood. “For to Me this is like the days of Noah,” He says, “when I swore that the waters of Noah would never again cover the earth.” Then He makes them another promise. Even if the mountains were removed and the hills were shaken, His loving devotion would not depart from them.",
        },
        live: {
          try: "Ask an older relative for a story that was handed down to them, and write it down.",
          pray: "Thank God for one promise in the Bible that people have been holding on to since long before you were born.",
        },
        side: {
          before: 5,
          title: "What the promise is for",
          read: "In the Babylonian story, the people survive, but the gods still want fewer of them. In Genesis, God is the one who comes to people with a promise, and He makes it to every living creature.\nHundreds of years later, Isaiah could point to that promise as proof. The flood had never come back, and so his people could trust God with the trouble that they were in. That is one reason the Bible keeps telling its old stories. They aren't only about what happened. They show people in a new time what God is like.",
        },
      },
    },
    "GEN.11": {
      guide: {
        heading: "Along the way",
        at: "GEN.11",
        verses: "1-9",
        title: "Names pressed into clay",
        quote: "Come, let us make bricks and bake them thoroughly.",
        read: "Genesis 10 and 11 take us from Noah's family to Abram's. Chapter 10 lists the nations, and some of its names are places that archaeologists have dug up, such as Babylon, Erech and Nineveh. Chapter 11 begins on a plain in Shinar, which is an old name for the land around Babylon.\nThe story notices how people there built things. “So they used brick instead of stone, and tar instead of mortar,” it says. That fits the place. Southern Iraq has plenty of clay and very little stone, and its cities were built of brick. Many of them had a great stepped tower, called a ziggurat. Some readers think that the tower of Babel was one of those. Genesis doesn't say which tower it was, or when it was built.\nAt the end of the chapter, one family leaves the city of Ur and heads for Canaan. The rest of the Bible will follow that family. As you read, notice the difference between a name that people make for themselves and a name that they are given.",
        asks: [
          ["Look closely", "Read Genesis 11:1–9 again. How does the ending compare with what the people wanted?"],
          ["Then and now", "Where do people put their names today, so that they will be remembered?"],
          ["Compare", "What do Nebuchadnezzar and the builders of Babel have in common?"],
          ["Look again", "What does Nebuchadnezzar understand at the end of Daniel 4 that he didn't understand on the roof?"],
          [
            "Pull it together",
            "How is the name in Genesis 12:2 different from the name in 11:4?",
            "A few verses after the tower, God speaks to Abram. “I will make your name great,” He says, “so that you will be a blessing” (12:2).",
          ],
        ],
        outside: {
          before: 2,
          title: "Kings who signed their bricks",
          read: "Kings in that part of the world really did put their names on bricks. The name was pressed into the clay before the brick was baked. In 2023, a team led by Matthew Howland studied 32 of these bricks. Some of them carry the name of Nebuchadnezzar, the king of Babylon who destroyed Jerusalem.",
          more: "The team wasn't interested only in the kings. Clay has tiny grains of iron oxide in it. When a brick is fired, those grains keep a record of what the earth's magnetic field was like at that moment. The name on the brick tells about when the king ruled, so each brick is like a page with a date on it.\nThe bricks showed that the magnetic field in that region was unusually strong between about 1050 and 550 BC, and nobody is sure why. What the team learned can also help to date other things that were baked in a fire. The kings wanted to be remembered for what they built. Their bricks ended up being useful in a way that they never could have imagined.",
          by: "Matthew Howland is an archaeologist. He worked with researchers in London and California.",
          from: [
            {
              who: "University College London, December 19, 2023",
              url: "https://www.ucl.ac.uk/news/2023/dec/mesopotamian-bricks-unveil-strength-earths-ancient-magnetic-field",
            },
          ],
        },
        connect: {
          before: 3,
          at: "DAN.4",
          verses: "28-37",
          title: "A king on his roof",
          read: "This is the same Nebuchadnezzar whose name is on the bricks. One day he was walking on the roof of his palace and looking out over the city. “Is this not Babylon the Great, which I myself have built,” he said, “by the might of my power and for the glory of my majesty?”\nBefore he had finished speaking, a voice from heaven told him that the kingdom had been taken from him. He lost his mind, and he lived outside and ate grass like an ox. In the end he looked up to heaven, and his mind came back to him. He got his throne back, too, but he had something different to say from it.",
        },
        live: {
          try: "Do one good thing this week, and don't tell anyone that it was you.",
          pray: "Thank God for the people who built things you use every day and whose names you will never know.",
        },
        side: {
          before: 5,
          title: "A name you make, or a name you're given",
          read: "The builders and Nebuchadnezzar say nearly the same thing. They talk about what they have built, and they say that it's for their own name and glory. The builders end up scattered, and the king ends up in a field.\nNebuchadnezzar's story goes on, though. He looks up to heaven, and he praises God as the One whose kingdom really does last. He was right. His great city fell into ruins, and today we read his name on broken bricks.",
        },
      },
    },
    "JOB.3": {
      guide: {
        heading: "Along the way",
        at: "JOB.1",
        verses: "13-22",
        title: "A man who asked why",
        quote: "The LORD gave, and the LORD has taken away. Blessed be the name of the LORD.",
        read: "After Genesis 11, this study turns to the book of Job. The book doesn't say when Job lived. Many readers place him around the time of Abraham, because his wealth is counted in animals and servants, he lives a very long time, and he offers sacrifices for his own family, without a priest. Scholars have suggested many different dates for when the book was written.\nChapters 1 to 3 tell what happens to him. Job is a good man, and the Bible says so three times. In one day he loses his animals, his servants, and all ten of his children. Then he loses his health. The reader hears a conversation in heaven about it. Job never does.\nAt first he grieves and worships. Three friends come, and they sit on the ground with him for seven days without a word. Then Job speaks, and it all pours out. He wishes that he had never been born. As you read, notice that the Bible doesn't hurry him, and that it keeps every word he says.",
        asks: [
          ["Look closely", "Read Job 1:20–22 and 2:11–13. What do Job and his friends do before anyone tries to explain anything?"],
          ["Then and now", "People have asked why good people suffer for as long as there has been writing. Where do you hear that question today?"],
          ["Think it through", "How does knowing what was said in heaven change the way you read Job's words in chapter 3?"],
          ["Compare", "James remembers Job for his perseverance. After reading chapter 3, what do you think perseverance can look like?"],
          [
            "Your own life",
            "What question would you ask God, if you knew that He wouldn't be angry with you for asking?",
            "If you feel the way Job does in chapter 3, please don't carry it alone. Call or text someone you trust today. In the United States you can call or text 988 at any hour.",
          ],
        ],
        outside: {
          before: 2,
          title: "Another man who asked why",
          read: "Job wasn't the only one in the ancient world to ask this question. A poem from Mesopotamia tells of an important official who falls ill, though he has been faithful to his gods. He prays, and they don't answer. The experts can't help him. His heirs carry off his belongings while he is still alive.",
          more: "The poem was told and retold for a very long time. There is a short version in Sumerian and a much longer one in Babylonian, with about 480 lines. In the end the god Marduk sends someone to heal the man, and he gives praise.\nJoshua J. Mark, who writes about ancient history, points out what the poem shares with Job. Neither man has earned his trouble, and neither one will curse his god. The scholar Samuel Noah Kramer called the older version “man's first recorded attempt” to deal with human suffering. There are differences, too. Job isn't told at the end why it happened. And in Job there is one God, who made everything, and Job speaks straight to Him.",
          by: "Joshua J. Mark writes for World History Encyclopedia, a free history site.",
          from: [
            {
              who: "Joshua J. Mark, World History Encyclopedia, January 20, 2023",
              url: "https://www.worldhistory.org/article/226/the-ludlul-bel-nimeqi---not-merely-a-babylonian-jo/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JAS.5",
          verses: "7-11",
          title: "How Job was remembered",
          read: "Many centuries later, James writes to Christians who are having a hard time. He tells them to be patient, and he gives them the picture of a farmer, who has to wait for the rain and can't hurry the crop.\nThen he reminds them of someone they already know. “You have heard of Job's perseverance,” he says, “and have seen the outcome from the Lord. The Lord is full of compassion and mercy.” James knew the whole story, with the terrible day, the long silence, and the bitter words. The word he chose for Job was perseverance.",
        },
        side: {
          before: 5,
          title: "What it means to hold on",
          read: "We might think that a person of strong faith would never talk the way that Job does in chapter 3. But James looks back at that same man and holds him up as an example.\nSo holding on to God doesn't mean staying calm, and it doesn't mean pretending. Job weeps, he complains, and he asks why again and again. What he doesn't do is walk away. He keeps on bringing it to God. That is the response to learn from him.\nHis friends show us something, too. For seven days they do the best thing that they will do in the whole book. They come, they sit down, and they don't try to explain it.",
        },
        live: {
          try: "Go and sit with someone who is having a hard time, or call them. You don't need to have anything wise to say.",
          pray: "Tell God one thing that you don't understand. You don't have to tidy it up first.",
        },
      },
    },
    "JOB.7": {
      at: "JOB.4",
      guide: {
        heading: "Along the way",
        at: "JOB.6",
        verses: "14-30",
        title: "The friend who explained",
        quote: "A despairing man should have the kindness of his friend",
        read: "In Job 4 to 7, the silence ends. Eliphaz is the first of the three friends to speak. In those days, wisdom was something that older people gathered by watching life and handed on in sayings, and that is what he does here.\nHe starts out kindly. He reminds Job of the many people that Job has helped. Then he explains. He says that, as far as he has seen, innocent people don't come to ruin, and those who plant trouble harvest it. He tells Job to turn to God, and then everything will be all right. Some of it sounds wise, and other parts of the Bible say similar things. But he is saying it to a man who has just lost ten children and hasn't done anything to deserve it.\nJob's answer is full of things from everyday life in his world, such as a weaver's loom, a caravan looking for water, and a hired man waiting for his pay. As you read, notice what he is asking his friend for.",
        asks: [
          ["Look closely", "Read Job 6:14–21. What does Job compare his friends to, and why?"],
          ["Then and now", "What would you point to today to say how quickly life goes by?"],
          ["Compare", "How is what Jesus does with Mary different from what Eliphaz does with Job?"],
          ["Your own life", "When you were hurting, what did someone say or do that helped?"],
          ["Take a step", "Who do you know that needs company more than answers?", "You may not be able to fix it, and that's all right."],
        ],
        outside: {
          before: 2,
          title: "A loom that waited 3,500 years",
          read: "Job says that his days are “swifter than a weaver’s shuttle” (7:6). The shuttle is the piece that carries the thread back and forth across a loom. Archaeologists in Spain have studied a loom that is about 3,500 years old. A fire brought the roof down on it, and that is what saved it.",
          more: "Looms are mostly wood and thread, so they hardly ever last. This one still had pieces of its pine frame, its ropes, and the clay weights that pulled the threads tight. The textile scholar Karina Grömer called it “really remarkable” to find one like that.\nIt stood in a space that several homes shared, and the researchers think that families may have worked at it together. That helps us hear Job's words the way that his friends would have. Everybody knew the sound of a loom, and how fast the shuttle flew. They also knew what happened when the thread ran out. In that same verse Job says that his days “come to an end without hope.”",
          from: [
            {
              who: "Ryley Graham, Smithsonian Magazine, March 24, 2026",
              url: "https://www.smithsonianmag.com/smart-news/a-bronze-age-loom-sheds-new-light-on-mediterranean-textile-practices-180988426/",
            },
          ],
        },
        connect: {
          before: 3,
          at: "JHN.11",
          verses: "17-37",
          title: "“Jesus wept”",
          read: "Lazarus has died, and Jesus comes to see his two sisters. Both of them say the same thing to Him: “Lord, if You had been here, my brother would not have died.”\nHe doesn't scold either one. Martha wants to talk, and He talks with her about the resurrection. When Mary comes, she falls down at His feet, crying. He doesn't explain anything to her. He is “deeply moved in spirit and troubled,” and He asks where they have laid Lazarus. Then John writes the shortest verse in many of our Bibles: “Jesus wept.” In a few minutes He is going to raise Lazarus from the dead. He already knows that, and He cries with them anyway.",
        },
        side: {
          before: 4,
          title: "Explaining, or staying close",
          read: "Eliphaz had an answer, and he gave it to a man who needed a friend. He was so sure of how the world works that he couldn't hear that Job was different. At the end of the book, God tells him that he hasn't spoken rightly (42:7).\nJesus really did have the answer, and He still wept first. His is the better way to comfort someone. He paid attention to each sister and gave each of them what she needed.\nThis doesn't make Eliphaz a bad friend in every way. He left his home to come, and he sat on the ground for a week. But when we're with someone who is hurting, it helps to remember which part of his visit did Job some good.",
        },
        live: {
          try: "Ask a friend who is having a hard time, “Do you want advice, or just company?” Then go by the answer.",
          pray: "Pray for someone who is grieving, by name. Ask God to help you listen well.",
        },
      },
    },
    "JOB.11": {
      at: "JOB.9",
      guide: {
        heading: "Along the way",
        at: "JOB.8",
        verses: "1-7",
        title: "“He must have done something”",
        quote: "if you are pure and upright, even now He will rouse Himself on your behalf",
        read: "In Job 8 to 11, two more friends take their turn. Bildad speaks in chapter 8, and Zophar speaks in chapter 11. Job answers in between.\nBoth friends are sure of one thing. God is fair, so people get what they deserve. It was a common way to think in the ancient world, and it's easy to see why. It makes life feel safe and orderly. But look at what it leads them to say. Job has lost all ten of his children, and Bildad tells him that they must have sinned. Zophar says that Job is getting off easier than he should.\nYou already know what they don't know. Chapter 1 told you that Job was a good man, and that he didn't bring this on himself. Job knows it, too, and he can't make sense of it. He wishes for a mediator, someone who could stand between him and God and “lay his hand upon us both” (9:33). As you read, notice how sure the friends sound, and what it does to Job.",
        asks: [
          ["Look closely", "Read Job 8:1–7 and 11:13–15. What do Bildad and Zophar think Job should do?"],
          ["Then and now", "Where do you hear people today say that someone must have deserved what happened to them?"],
          ["Think it through", "How does it protect us to believe that trouble only comes to people who earn it?"],
          ["Compare", "How is Jesus' answer about the blind man different from Bildad's answer to Job?"],
          ["Your own life", "What could you say to someone who is suffering, instead of looking for a reason?"],
          [
            "Pull it together",
            "What would it be like to have someone stand between you and God, with a hand on each?",
            "Job could only wish for a mediator. Many centuries later, 1 Timothy 2:5 says that there is one: “the man Christ Jesus.”",
          ],
        ],
        outside: {
          before: 3,
          title: "The wish for a fair world",
          read: "Bildad's idea never went away. In the 1960s a psychologist named Melvin Lerner had people watch someone who seemed to be getting painful electric shocks. They couldn't do anything to stop it. After a while, many of them began to look down on the person who was suffering. The more unfair it seemed, the more they did it.",
          more: "Lerner thought that this comes from a belief that the world is fair, and that what goes around comes around. The belief isn't all bad. The psychologist Juliana Breines writes that people who hold it tend to be happier. But it can also make us harder on people who are hurting, whether from an accident, an illness, or being poor.\nShe thinks that fear is a big part of it. If a good person can lose everything for no reason, then so could we. It feels safer to find something that they did wrong. She suggests that we notice when we're doing it, and remember that it could have been us. “What the world may lack in justice,” she writes, “we can at least try to make up for in compassion.”",
          by: "Juliana Breines is a social and health psychologist who has studied self-compassion and stress.",
          from: [
            {
              who: "Juliana Breines, Greater Good, April 8, 2014",
              url: "https://greatergood.berkeley.edu/article/item/why_do_we_blame_victims",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.9",
          verses: "1-7",
          title: "The same question, much later",
          read: "Hundreds of years after Job was written, people were still thinking the way that Bildad did. Jesus and His disciples pass a man who has been blind since he was born. The disciples ask, “Rabbi, who sinned, this man or his parents, that he was born blind?”\nThey are talking about him as if he were a riddle to solve. Jesus says that neither the man nor his parents sinned to cause this. He says that God's works will be seen in him. Then He stops talking about the man and does something for him. He makes some mud, puts it on the man's eyes, and sends him to wash. The man comes back able to see.",
        },
        side: {
          before: 5,
          title: "Looking for blame, or helping",
          read: "Bildad and the disciples start in the same place. They see someone suffering, and they want to know whose fault it is. Bildad decides that he knows, and he makes a grieving father's pain worse. Jesus turns the question down. Then He goes over to the man and helps him.\nJesus' way is the better one. Some trouble does come from what people have done, and the Bible says so in other places. But we usually can't see the reason, and Bildad couldn't, either. At the end of this book, God tells the friends that they were wrong.\nWhat a hurting person needs from us first is not an explanation. It's somebody who will come near and help.",
        },
        live: {
          try: "If you catch yourself wondering what someone did to deserve their trouble, do something kind for them instead.",
          pray: "Tell God about something that seems unfair to you. Job did, and God listened to every word.",
        },
      },
    },
    "JOB.14": {
      guide: {
        heading: "Along the way",
        at: "JOB.14",
        verses: "7-15",
        title: "Hope for a tree",
        quote: "For there is hope for a tree: If it is cut down, it will sprout again",
        read: "Job 12 to 14 is one long answer. Job has listened to all three friends, and he has had enough. He tells them that the wisest thing they could do is to be quiet. He would rather talk to God.\nSo he does. He is angry, and he is worn out, but he doesn't let go. “Though He slay me, I will hope in Him,” he says (13:15). Then he looks around at the world and thinks about how short a life is. A flower comes up and is gone. A tree is different. You can cut it down to the stump, and at the smell of water it will start to grow again.\nJob wonders why it can't be that way for a person. “When a man dies, will he live again?” he asks (14:14). People long before Job had asked it, and we still do. As you read, watch his hope come up and then sink again.",
        asks: [
          ["Look closely", "Read Job 14:7–15. Which words sound the most hopeful to you?"],
          ["Then and now", "What have you seen come back after you thought that it was gone for good?"],
          ["Compare", "How do Job and Paul each use something that grows to talk about death?"],
          ["Your own life", "What question do you still carry about someone who has died, or about dying?"],
          [
            "Pull it together",
            "How can a person be honest about sadness and still hold on to hope?",
            "Job does both in the same chapter, and he does it while he is talking to God.",
          ],
        ],
        outside: {
          before: 2,
          title: "The seeds that were only sleeping",
          read: "In the 1960s, people digging at Masada, an old fortress near the Dead Sea, found some date seeds. Many years later, two scientists in Israel, Sarah Sallon and Elaine Solowey, got one of them to grow in 2005. The seed was around 2,000 years old. They named the tree Methuselah, after the oldest man in the Bible.",
          more: "Methuselah was a male, and a date palm needs a mate to make fruit. So Sallon went looking for more old seeds from the desert, and six of them sprouted. One of those was a female that they called Hannah. In 2020 she was pollinated by Methuselah, and she grew a bunch of 111 dates.\nSallon tasted them. She said that they were drier than the ones we buy, “with a honey aftertaste.” About those old seeds, she said, “they were really just sleeping.”\nThis isn't the same as a person rising from the dead, and Job knew the difference. That is what hurts him. He can see that there's life hidden in a stump. He wants to know if God has hidden anything like that for us.",
          by: "Sarah Sallon is a doctor and researcher in Jerusalem. Elaine Solowey studies desert plants in southern Israel.",
          from: [
            {
              who: "JNS, September 9, 2020",
              url: "https://www.jns.org/wire/scientists-pick-and-taste-ancient-dates-for-first-time-since-the-second-temple/",
            },
            {
              who: "ISRAEL21c, by way of JNS, September 21, 2020",
              url: "https://www.jns.org/feature/scientists-grow-fresh-dates-from-a-6th-bce-seed",
            },
          ],
        },
        connect: {
          before: 3,
          at: "1CO.15",
          verses: "35-44",
          title: "What is sown, and what is raised",
          read: "Paul is writing to Christians in Corinth, and some of them have been saying that the dead don't rise. Earlier in the chapter he tells them why he is sure that they do. Christ died, He was buried, and He was raised, and many people saw Him alive.\nThen somebody asks what a raised body would be like. Paul talks about a seed. What you put in the ground isn't what comes up. A bare grain goes in, and God gives it a body. “What is sown is perishable; it is raised imperishable,” Paul says. “It is sown in weakness; it is raised in power.”",
        },
        side: {
          before: 4,
          title: "A question and an answer",
          read: "Job and Paul are looking at the same kind of thing, a plant that comes up where nothing seemed to be alive. Job lived long before Jesus, and all he has is a question. Paul has an answer, because he had seen Jesus alive after He died.\nBut look at what Job does with his question. He doesn't bury it, and he doesn't walk away. He takes it to God, and for a moment he can picture it: “You will call, and I will answer” (14:15). That is the way to follow when we don't have an answer yet. We can keep talking to God.\nWhen we read the two together, Paul's hope is bigger because we know how long people had been asking.",
        },
        live: {
          try: "Plant a seed, or water something that looks past saving. Let it remind you of Job's question.",
          pray: "Tell God about someone you miss. Ask Him your question out loud.",
        },
      },
    },
    "JOB.19": {
      guide: {
        heading: "Along the way",
        at: "JOB.19",
        verses: "13-27",
        title: "Words that wouldn't be lost",
        quote: "But I know that my Redeemer lives, and in the end He will stand upon the earth.",
        read: "In Job 15 to 19, the friends start over. Eliphaz and Bildad speak again, and they are harsher than before. Job calls them “miserable comforters.” He tells them that he could talk like that, too, if they were the ones who were suffering, but he would try to encourage them instead.\nChapter 19 may be the loneliest chapter in the book. Job goes through the list of people who have turned away. His brothers are gone. His friends have forgotten him. His servant doesn't come when he calls, and little boys make fun of him.\nThen he wishes for something. He wants his words to be written down, cut into rock with an iron tool, so that they'll last. He is afraid that nobody will ever know the truth about him. And right after that comes the sentence that people have been repeating ever since. A redeemer, in Israel, was a close relative who stepped in when you couldn't help yourself. As you read, notice what Job is still sure of when everyone has left.",
        asks: [
          ["Look closely", "Read Job 19:13–27. Where does Job's voice change?"],
          ["Then and now", "What words do you know that people have kept for hundreds of years?"],
          ["Think it through", "How might music help people to remember something true?"],
          ["Compare", "What do Job and Paul both hold on to when their friends are gone?"],
          ["Your own life", "How would you finish a sentence that starts with “But I know”?"],
          [
            "Pull it together",
            "What does the word “Redeemer” mean to you after hearing Job say it?",
            "Many Christians hear a promise of Jesus here. Others hear Job asking for someone, perhaps God Himself, to clear his name.",
          ],
        ],
        outside: {
          before: 3,
          title: "Carved in stone after all",
          read: "In 1741 the composer George Frideric Handel was having a bad year. London audiences had been cool to his music. A friend, Charles Jennens, sent him a set of Bible verses, and Handel turned them into Messiah in less than a month. One of the best-loved songs in it begins with Job's words, “I know that my Redeemer liveth.”",
          more: "He first performed it in Dublin in 1742, and he gave his share of the money to a debtors' prison and a hospital. Later, in London, it was sung every year to raise money for the Foundling Hospital, a home for abandoned and orphaned children.\nIn April 1759, blind and very sick, he went to hear it one more time. He died eight days later. He is buried in Westminster Abbey, and there's a statue of him above the grave with a sheet of music in front of it. The words on that music are “I know that my Redeemer liveth.”\nJob had wished that his words could be “chiseled in stone forever.” He couldn't have known how many people would carve them, sing them, and lean on them.",
          by: "George Frideric Handel was born in Germany in 1685 and spent most of his life in England.",
          from: [
            {
              who: "Jonathan Kandell, Smithsonian Magazine, December 2009",
              url: "https://www.smithsonianmag.com/arts-culture/the-glorious-history-of-handels-messiah-148168540/",
            },
            {
              who: "Westminster Abbey, on the monument of 1762",
              url: "https://www.westminster-abbey.org/abbey-commemorations/commemorations/george-frederic-handel",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2TI.4",
          verses: "9-18",
          title: "Paul, near the end",
          read: "Paul is in prison, and he thinks that he will die soon. He writes to Timothy and asks him to come quickly. One friend has deserted him, others have gone to other places, and only Luke is there. He asks Timothy to bring his cloak and his scrolls.\nThen he looks back at the first time he had to defend himself. “No one stood with me,” he says, “but everyone deserted me.” He asks that it not be held against them. And he goes on: “But the Lord stood by me and strengthened me.” He is sure that the Lord will bring him safely home.",
        },
        side: {
          before: 5,
          title: "“But I know”",
          read: "Job and Paul have both been left alone, and neither one pretends that it doesn't hurt. They name what happened. Then each of them says “but,” and turns to what he is still sure of. Job knows that his Redeemer lives. Paul knows that the Lord stood by him.\nThat is worth following. They don't wait until they feel better to say what they believe, and they don't use what they believe to cover up the pain. Both are there, one right after the other.\nThey're different, too. Job is still angry with his friends, and Paul has already asked for them to be forgiven. It sounds like Jesus on the cross. It may take a person a long time to get there.",
        },
        live: {
          try: "Listen to “I Know That My Redeemer Liveth” from Handel's Messiah. Follow the words in Job 19.",
          pray: "Tell God plainly who or what you miss. Then say one thing that you still know about Him.",
        },
      },
    },
    "JOB.28": {
      guide: {
        heading: "Along the way",
        at: "JOB.28",
        verses: "1-28",
        title: "Nine thousand shafts",
        quote: "Behold, the fear of the Lord, that is wisdom, and to turn away from evil is understanding.",
        read: "By Job 25, the friends have nearly run out of things to say. Bildad's last speech is only six verses long. Job answers that he will never agree that they're right about him, and he describes a God so great that all we've seen are “but the fringes of His ways.”\nThen, in chapter 28, everything gets quiet. There is a poem about mining. People hang from ropes in the dark, far from any town. They cut channels through the rock and bring gold and sapphires up into the light. Animals can't do it. Even a falcon has never seen those paths. The writer admires what people can do.\nAnd then comes the question. “But where can wisdom be found?” After twenty-five chapters of clever men arguing, it's a fair thing to ask. This study is about two things that we often mix up, being able to find things out, and being wise. As you read, notice where each of them comes from.",
        asks: [
          ["Look closely", "Read Job 28:1–12. What can people do, and what can't they do?"],
          ["Then and now", "What can we find or do today that would have amazed the person who wrote this poem?"],
          ["Think it through", "What is the difference between knowing a lot and being wise?"],
          ["Compare", "What does Proverbs say that a person has to do to find wisdom, and what does it say that God does?"],
          ["Your own life", "Where do you usually go first when you have a hard decision to make?"],
          [
            "Pull it together",
            "What do you think it means to fear the Lord?",
            "Many readers take it to mean deep respect and awe, the kind that changes how we live.",
          ],
        ],
        outside: {
          before: 3,
          title: "Down in the mines, and online",
          read: "At Timna, in the desert of southern Israel, there are about 9,000 mine shafts. People dug copper there more than 3,000 years ago. First the Egyptians ran the mines, and later others did. In a lab, eleven samples from the site were dated to about 1000 BC, close to when David and Solomon lived.",
          more: "It's so dry there that things last. The archaeologist Erez Ben-Yosef and his team have found bits of red and blue cloth, and even wool dyed with royal purple, which was made from sea snails. The skilled furnace workers ate almonds, grapes, and fish from the Mediterranean, about 100 miles away. Scholars still argue over who ran the mines in Solomon's day, and over how much they tell us about the Bible's history. Ben-Yosef says that the lesson he takes from them is humility. We don't know which mines the poet of Job 28 had seen.\nToday we dig for information instead. In October 2026, the Christian writer John Stonestreet wrote that we can now look up almost anything, and that we run a risk of confusing “all of the information we can access with wisdom.” He quotes the poet T. S. Eliot, who asked something very close to Job's question long before there was an internet: “Where is the wisdom we have lost in knowledge?”",
          by: "Matti Friedman wrote about Timna for Smithsonian. John Stonestreet leads the Colson Center, a Christian ministry.",
          from: [
            {
              who: "Matti Friedman, Smithsonian Magazine, December 2021",
              url: "https://www.smithsonianmag.com/history/archaeological-dig-reignites-debate-old-testament-historical-accuracy-180979011/",
            },
            {
              who: "John Stonestreet, BreakPoint, October 13, 2026",
              url: "https://www.christianity.com/newsletters/breakpoint/pursuing-wisdom-amidst-the-counterfeits.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PRO.2",
          verses: "1-8",
          title: "Look for it like silver",
          read: "A father is talking to his son about wisdom, and he uses the same picture that Job does. Call out for it, he says. “Seek it like silver and search it out like hidden treasure.” He wants his son to want it as much as a miner wants what is in the rock.\nBut the ending is a surprise. If you dig hard enough for silver, you may get it by yourself. Wisdom doesn't come up that way. “For the LORD gives wisdom,” the father says. “From His mouth come knowledge and understanding.” The son is told to search with everything he has, and then to hold out his hands.",
        },
        side: {
          before: 5,
          title: "Dug up, or given",
          read: "The miners in Job 28 are brave and skillful, and the poem respects them. What they want is in the ground, and hard work can reach it. Knowledge is often like that. We can study, and dig, and look things up, and we should.\nWisdom is different. Job says that it can't be found in the sea or bought with gold, because only God knows where it is. Proverbs agrees, and it adds the good news that He gives it.\nSo the wise person does both. They work hard to learn, and they bow down. Job's friends knew many true sayings, but they were so sure of themselves that they stopped listening. The better way is to begin with God, to ask Him, and then to turn away from what we know is wrong.",
        },
        live: {
          try: "Before you look up the answer to your next hard question, stop and ask God about it first.",
          pray: "Ask God for wisdom about one thing you have to decide. James 1:5 says that He gives it generously.",
        },
      },
    },
    "JOB.42": {
      guide: {
        heading: "Along the way",
        at: "JOB.38",
        verses: "31-33",
        title: "Out of the whirlwind",
        quote: "Can you bind the chains of the Pleiades or loosen the belt of Orion?",
        read: "Job 38 to 42 is what the whole book has been waiting for. Job has asked for an answer from God, over and over, and now God speaks to him out of a storm. But He doesn't explain. He asks questions, and there are dozens of them. Where was Job when the earth was made? Who feeds the ravens? Can he tie up the stars?\nPeople in every part of the ancient world watched the Pleiades. Farmers and sailors told time by them. In many places they worshiped the sun, the moon and the stars. In this speech, the stars aren't gods. They are something that God takes care of.\nJob never finds out why he suffered. We know something about it from chapter 1, and he isn't told. Yet by the end he is at peace. This study is about the difference between hearing about God and meeting Him. As you read, notice what Job receives in place of an explanation.",
        asks: [
          ["Look closely", "Read Job 38:1–11 and 31–33. Which of God's questions stays with you?"],
          ["Then and now", "What do we know about the stars that Job didn't, and what is still the same?"],
          [
            "Think it through",
            "Why might God answer Job with questions?",
            "People who study this book have understood it in different ways. Some hear a rebuke, some hear an invitation, and some hear both.",
          ],
          ["Compare", "What do Job and Thomas each say after they have met God for themselves?"],
          ["Your own life", "What question would you still like God to answer?"],
          ["Pull it together", "What would help you to trust God without having the answer?"],
        ],
        outside: {
          before: 2,
          title: "The sisters who had wandered off",
          read: "On a clear winter night, most people can see six or seven stars in the Pleiades, close together like a small cloud. The Greeks called them seven sisters. The Māori people of New Zealand call them Matariki, and when the stars rise again, their new year begins. In November 2025, astronomers told us that we'd been missing most of the family.",
          more: "Andy Boyle is a graduate student at the University of North Carolina. His team used two space telescopes. One of them measures how fast stars spin, and stars that are born together slow down together. The other one maps where they are and how they move. When they put the two together, they found stars from the same family scattered across the sky. They had been drifting apart for millions of years.\nThe family is about 20 times bigger than anyone had known. Their list has about 3,000 stars, and Boyle thinks that there may be 8,000 to 10,000.\n“There are still discoveries that are sitting out there that we can make,” he said. God asked Job if he could tie the Pleiades together. We can now say how they come apart, but nobody can hold them.",
          by: "Andy Boyle's study was published in The Astrophysical Journal in 2025.",
          from: [
            {
              who: "University of North Carolina at Chapel Hill, November 20, 2025",
              url: "https://www.unc.edu/posts/2025/11/20/stubborn-astronomer-makes-major-lost-sisters-finding/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.20",
          verses: "24-31",
          title: "Thomas and the locked door",
          read: "Jesus has risen, and the other disciples have seen Him. Thomas wasn't there. “We have seen the Lord!” they tell him, but it isn't enough for him to hear it from somebody else. He wants to see the marks of the nails for himself.\nEight days later they're together again, with the doors locked, and Jesus stands among them. He turns to Thomas and offers him just what he asked for. “Put your finger here and look at My hands.” Thomas says, “My Lord and my God!” Then Jesus speaks about everyone who will come after him. “Blessed are those who have not seen and yet have believed.”",
        },
        side: {
          before: 5,
          title: "Hearing about Him, or knowing Him",
          read: "At the end, Job says what has changed. “My ears had heard of You, but now my eyes have seen You.” He had always believed in God. Now he has met Him, and his questions aren't as loud. He stops arguing, and he prays for the friends who had hurt him.\nThomas has heard about the risen Jesus, too. When he meets Him, he doesn't talk about proof any more. He worships.\nGod didn't turn either of them away for asking. He even says that Job has spoken accurately about Him, and that the friends, who had all the answers, haven't. So bring Him your questions. But the better thing to want is what Job got at the end. It wasn't the reason. It was God Himself.",
        },
        live: {
          try: "Find the Pleiades on a clear night this winter. Read Job 38:31 out loud under them.",
          pray: "Tell God the question you've never had an answer to. Then sit with Him for a little while without one.",
        },
      },
    },
    "GEN.25": {
      at: "GEN.24",
      guide: {
        heading: "Along the way",
        at: "GEN.23",
        verses: "3-20",
        title: "One field and a cave",
        quote: "I am a foreigner and an outsider among you.",
        read: "Genesis 23 to 25 brings Abraham's story to an end. Sarah dies, and he weeps for her. Then he has to find a place to bury her.\nGod has promised him the whole land. But after some sixty years, he doesn't own any of it. He has to stand up at the city gate and ask his neighbors to sell him a grave. They bargain in the polite way of that time. Ephron says that he would gladly give it away, and then he mentions a high price. Abraham doesn't argue. He weighs out the silver, and the field and the cave are his.\nWhen Abraham dies, his sons bury him there, too. It's the only land that Genesis tells us he ever bought there. This study compares holding on to what we can see now with trusting God for what is still to come. As you read, notice how carefully the sale is written down.",
        asks: [
          ["Look closely", "Read Genesis 23:3–20. Who is there to see the sale, and exactly what does Abraham buy?"],
          ["Then and now", "Why do people still travel a long way to stand at a grave?"],
          ["Think it through", "Why might Abraham have insisted on paying?"],
          ["Compare", "According to Hebrews 11, what was Abraham looking forward to?"],
          ["Your own life", "What has God promised that you haven't seen yet?"],
          ["Pull it together", "How would you live differently this week if you thought of yourself as a traveler?"],
        ],
        outside: {
          before: 2,
          title: "What lies under the floor at Hebron",
          read: "In the city of Hebron there is a great stone building over the place that people have honored for centuries as Abraham's cave. There are caves below the building. In 1981, some people went down into them in secret, and four pieces of old pottery were brought out.",
          more: "There was a bowl, a jug, a jar and a drinking cup. A study of them came out in 2020. They were made in the time of the kings of Judah, about 2,700 to 2,800 years ago, and they didn't all come from the same place. The bowl and the jug were probably made near Jerusalem, the cup in Hebron itself, and the jar somewhere else in Judea.\nSo people seem to have been coming there from different places, back in the days of Isaiah. The study suggests that they were pilgrims.\nIt doesn't prove that Abraham is buried there. The pots are about a thousand years younger than he was. But it does show how old the memory is. People were already visiting that cave when the temple of Solomon was still standing.",
          by: "Bryan Windle writes for the Associates for Biblical Research, a Christian archaeology group.",
          from: [
            {
              who: "Bryan Windle, Associates for Biblical Research, September 22, 2020",
              url: "https://biblearchaeology.org/?p=72119",
            },
          ],
        },
        connect: {
          before: 4,
          at: "HEB.11",
          verses: "8-16",
          title: "Living in tents",
          read: "The writer of Hebrews looks back at Abraham's life. God called him, and he went, “without knowing where he was going.” He lived in the promised land “as a stranger in a foreign country,” and so did his son and his grandson. They lived in tents.\nThey could have gone back to where they came from. They didn't, because they were looking for something better. Abraham was waiting for “the city with foundations, whose architect and builder is God.”\nNone of them saw all of it in their lifetime. “They saw them and welcomed them from afar,” Hebrews says about the promises. And it says that God isn't ashamed to be called their God.",
        },
        side: {
          before: 5,
          title: "What he had, and what he was waiting for",
          read: "If you had counted up what Abraham owned at the end, you might have felt sorry for him. He had flocks and silver, but of all that God had promised, he had one son he'd waited for and one grave.\nAbraham didn't see it that way. He bought the field because he was sure. You don't bury your family in a place that you're planning to leave. He was saying that this was where God would keep His word, even if he had to wait for it in the ground.\nThat's the response to follow. Faith can look very small from the outside, like a man paying for a cave. It holds what God has given so far with open hands, and it trusts Him for the rest. The road from that cave leads all the way to an empty tomb.",
        },
        live: {
          try: "Visit a grave or look at a picture of someone in your family who had faith. Tell somebody what they passed on.",
          pray: "Name a promise of God that you're still waiting for. Thank Him that He isn't late.",
        },
      },
    },
    "GEN.28": {
      guide: {
        heading: "Along the way",
        at: "GEN.28",
        verses: "10-22",
        title: "A stairway he didn't build",
        quote: "Surely the LORD is in this place, and I was unaware of it.",
        read: "Genesis 26 to 28 follows the promise from Isaac to Jacob, and the family doesn't make it look easy. Jacob puts on his brother's clothes and lies to his blind father, and he gets the blessing. Now Esau wants to kill him. So Jacob runs, all by himself, with a stone for a pillow.\nThat night he dreams of a ladder that rests on the earth and reaches up to heaven. The Hebrew word may mean a stairway. People in Jacob's world knew about stairways to the gods. Genesis says that his grandfather's family came from Ur, a city that's famous for one.\nBut in this dream, nobody is climbing up to find God. The angels go up and down, and the LORD Himself speaks to a man who is running away from what he did. This study compares the stairways that people build with the one that God lets down. As you read, notice what God promises, and what He doesn't bring up.",
        asks: [
          ["Look closely", "Read Genesis 28:10–22. What does God promise Jacob, and what has Jacob done to earn it?"],
          ["Then and now", "What do people do today to try to climb up to God?"],
          ["Think it through", "Why might God have come to Jacob there, and not at home?"],
          ["Compare", "Who is the stairway in John 1, and what does that change?"],
          ["Your own life", "Where has God met you when you weren't looking for Him?"],
          ["Pull it together", "What would change this week if you believed “I am with you” every morning?"],
        ],
        outside: {
          before: 2,
          title: "The stairs at Ur",
          read: "In southern Iraq, you can still see the great ziggurat of Ur. It's a huge stepped platform made of mud brick, and it's older than Moses. King Ur-Nammu began it about 4,100 years ago, in honor of the moon god, who was the special god of the city. Three long staircases climb the front and meet at a gate.",
          more: "The bottom part alone took about 720,000 baked bricks, and some of them weigh as much as 33 pounds. A temple once stood at the top. It's gone now, though some blue glazed bricks have been found that may have come from it. The builders even left holes in the walls, so that the damp mud inside could dry out.\nThe ziggurat has been repaired twice, once by a king of Babylon in the 500s BC and once in the time of Saddam Hussein. It came through two modern wars with some damage. In 2009, American soldiers gave the place back to the people of Iraq who look after its history.\nAll those bricks were carried up in honor of a god who never answered. Abraham's grandson was asleep on the ground, and the living God came to him.",
          by: "Michael Taylor, who wrote one of these articles, served as a soldier in Iraq.",
          from: [
            {
              who: "Michael Taylor, Archaeology, March 1, 2011",
              url: "https://archaeology.org/issues/online/letters-from/letter-from-iraq-the-ziggurat-endures/",
            },
            {
              who: "Smarthistory, read in December 2026",
              url: "https://smarthistory.org/?p=1038",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.1",
          verses: "43-51",
          title: "“You will all see heaven open”",
          read: "Nearly two thousand years after Jacob, a man named Nathanael comes to see Jesus. He isn't sure that anything good can come from Nazareth. Jesus looks at him and says, “Here is a true Israelite, in whom there is no deceit.”\nIt's an interesting thing to say. Israel is the new name that God gave to Jacob, and Jacob had been full of deceit. Nathanael is amazed that Jesus knows him. Jesus tells him that he'll see greater things. “You will all see heaven open and the angels of God ascending and descending on the Son of Man.”\nThose are the angels in Jacob's dream. Jesus is saying that the place where heaven and earth meet is a person.",
        },
        side: {
          before: 5,
          title: "Climbing up, or being met",
          read: "The people of Ur built as high as they could, and it's still a wonder to look at. Maybe they wanted what most people want, which is to be near to something greater than they are. But a stairway made of bricks can only go as far as people can carry them.\nJacob didn't build anything. He had lied and run, and he was asleep. God came to him and said, “I am with you, and I will watch over you wherever you go.” In John, Jesus says that He is where those stairs come down.\nSo the response to follow is what Jacob does in the morning. He doesn't start climbing. He wakes up amazed, he worships, and he makes a promise. He still has a lot to learn, and it'll take him twenty years. God goes with him the whole way.",
        },
        live: {
          try: "Choose one ordinary place that you pass every day. When you go by, say, “Surely the LORD is in this place.”",
          pray: "Thank Jesus for coming all the way down to us. Tell Him where you've been running.",
        },
      },
    },
    "GEN.41": {
      guide: {
        heading: "Along the way",
        at: "GEN.41",
        verses: "33-57",
        title: "What the grain was for",
        quote: "This food will be a reserve for the land during the seven years of famine to come upon the land of Egypt.",
        read: "Genesis 37 to 41 takes Joseph all the way down and then all the way up. His brothers sell him. He is put in prison for something that he didn't do, and a man who could have helped him forgets about him. Then, in one day, he goes from the prison to the palace.\nPharaoh has dreamed about cows and grain, and Joseph tells him what God is showing him. There will be seven good years and then seven years of hunger. Joseph tells him to store up food while there's plenty. Pharaoh gives him his own ring and puts him in charge of all of it.\nThink about how much power that was. When people are starving, whoever has the grain can do as he likes. This study compares storing up for ourselves with storing up for others. As you read, notice what Joseph does when the barns are full.",
        asks: [
          ["Look closely", "Read Genesis 41:33–57. What is Joseph's plan, and who eats because of it?"],
          ["Then and now", "Who has the power over food in our world today?"],
          ["Think it through", "How can saving be wise, and how can it turn into something else?"],
          ["Compare", "How is the rich man in Luke 12 different from Joseph?"],
          ["Your own life", "What do you have more of than you need?"],
          ["Pull it together", "Who might God have been thinking of when He gave it to you?"],
        ],
        outside: {
          before: 2,
          title: "A bank full of grain",
          read: "In the south of Egypt, archaeologists from the University of Chicago dug down into the middle of an ancient town called Edfu. They found at least seven round silos made of mud brick, and each of them was about 20 feet across. They were built somewhere around 1630 to 1520 BC, and they're the largest that anyone has found inside an Egyptian town.",
          more: "Egypt had no coins in those days. Grain was the money. So the silos weren't only a pantry. They were the bank. Beside them was an older hall with sixteen wooden columns, where scribes had kept the accounts, opened the mail and put seals on the jars.\n“Grain as currency provided the sinews of power for the pharaoh,” said Gil Stein, who led the institute at the time. Sinews are what hold muscles to the bone. With grain, a king could pay his workers and feed his army, and he could make people need him.\nNobody is saying that these silos belonged to Joseph. But they show us what Pharaoh was handing to a man who had been in prison that same morning.",
          by: "Nadine Moeller of the University of Chicago led the dig.",
          from: [
            {
              who: "University of Chicago News, July 1, 2008",
              url: "https://news.uchicago.edu/story/archaeologists-find-silos-and-administration-center-early-egyptian-city",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.12",
          verses: "13-21",
          title: "The man with the bigger barns",
          read: "Someone in the crowd wants Jesus to make his brother share the family money. Jesus won't take sides. He tells a story instead.\nA rich man's fields have done so well that he has no room for it all. He thinks it over. “I will tear down my barns and will build bigger ones,” he says. Then he'll have plenty for many years, and he can take it easy.\nListen to how he talks. It's all “I” and “my.” There's nobody else in the story, until God speaks. “You fool! This very night your life will be required of you. Then who will own what you have accumulated?”",
        },
        side: {
          before: 5,
          title: "My barns, or bread for everyone",
          read: "Both men have more grain than they can count. Both of them make a plan, and both of them store it up.\nThe difference is what the grain is for. The rich man can only think of himself. Joseph has been hungry, and forgotten, and he has seven years to get ready for people he's never met. When the famine comes, he opens the storehouses and sells the grain. It isn't free, but there is bread in Egypt, and other nations come to buy it, too. In time, even the brothers who sold him will eat.\nHis is the way to follow. There's nothing wrong with saving, and the Bible calls it wise. The question is who it's for. Joseph said it himself in the end. God had put him there “to preserve the lives of many people” (Genesis 50:20).",
        },
        live: {
          try: "Open a cupboard or a closet and find something good that you don't need. Give it to someone who does.",
          pray: "Thank God for what's in your barn, large or small. Ask Him who else it's for.",
        },
      },
    },
    "GEN.50": {
      guide: {
        heading: "Along the way",
        at: "GEN.50",
        verses: "22-26",
        title: "A coffin with a promise",
        quote: "God will surely attend to you, and then you must carry my bones up from this place.",
        read: "Genesis 46 to 50 is the end of the first book of the Bible. Jacob is 130 years old when he moves to Egypt with his whole family. He holds Joseph in his arms again. Pharaoh gives them good land, and they have plenty to eat while others go hungry.\nThey could have thought that this was the end of the story. But God had promised Abraham, Isaac and Jacob a different land. Jacob doesn't forget it. He makes his sons swear to bury him there, and they do.\nThen Joseph gets old. He has lived in Egypt for more than ninety years, and he's one of its great men. He could have had a fine tomb there. Instead, he asks for something strange. When God takes you home, he says, bring my bones.\nThis study compares settling for what we can see with holding on to what God has promised. As you read, notice how sure Joseph sounds.",
        asks: [
          ["Look closely", "Read Genesis 50:22–26. What does Joseph believe that God is going to do?"],
          ["Then and now", "What can a painting like the one at Beni Hasan tell us about Jacob's family, and what can't it tell us?"],
          ["Think it through", "How can a comfortable life make it harder to remember what God has promised?"],
          ["Compare", "What finally happens to Joseph's bones in Joshua 24?"],
          ["Your own life", "What are you still waiting for God to do?"],
          ["Pull it together", "Genesis begins in a garden and ends with a coffin in Egypt. Why isn't that the end of the story?"],
        ],
        outside: {
          before: 2,
          title: "A family on the wall",
          read: "In the hills at Beni Hasan, in Egypt, there's a tomb with a painting on its wall. It shows a group of people arriving from the lands to the northeast. There are men, women and children. They have donkeys, weapons, and a lyre to play music on. The Egyptians are in white, and the visitors wear many colors.",
          more: "The painting is from about 1892 BC, says Gary Byers, who writes about archaeology and the Bible. The writing on it says that there were 37 of them, and it gives the name of their leader, Ibsha. They had come with eye paint, which the Egyptians liked to wear. They may have been traders or metalworkers.\nIt would be easy to say more than the painting does. Byers doesn't. He says that nobody thinks these are the Israelites.\nBut he also says that it's hard to look at them and not think of Abraham, Isaac, Jacob and Joseph. Families like theirs really did walk into Egypt with their children and their animals. Somebody there thought that it was worth painting, and you can still see their faces almost four thousand years later.",
          by: "Byers writes for the Associates for Biblical Research, a group that supports the Bible's history.",
          from: [
            {
              who: "Gary Byers, Associates for Biblical Research, September 9, 2009",
              url: "https://biblearchaeology.org/research-articles/the-beni-hasan-asiatics-and-the-biblical-patriarchs/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JOS.24",
          verses: "29-33",
          title: "Home at last",
          read: "Hundreds of years go by. Joseph's family becomes a nation, and the Egyptians make them slaves. Then God sends Moses, and they leave in a hurry in the middle of the night. Even then, Moses remembers to take Joseph's bones (Exodus 13:19).\nThey carry them through the desert for forty years, and across the Jordan River. At the very end of the book of Joshua, there's one quiet sentence. The bones of Joseph “were buried at Shechem in the plot of land that Jacob had purchased.”\nGod had done what He said. Joseph was home.",
        },
        side: {
          before: 5,
          title: "What we see, or what God said",
          read: "If you had looked around when Joseph died, you'd have seen a family doing well in Egypt. Nothing about it said that they were going to leave. And later on, when they were slaves, nothing said that they ever could.\nJoseph didn't go by what he could see. He went by what God had said. So he left his family something to remember it by. There was a coffin in Egypt that wasn't meant to stay there.\nHis is the way to follow. It doesn't mean that God will give us everything we hope for. It means that He keeps His own promises, even when it takes longer than one life. Joseph never saw it happen, and it happened. When we can't see how the story ends, we can still live like people who know who is telling it.",
        },
        live: {
          try: "Write down one promise from the Bible and put it where you'll see it every day this week.",
          pray: "Tell God what you're waiting for. Then thank Him for one promise that He has already kept.",
        },
      },
    },
    "GEN.18": {
      guide: {
        heading: "Along the way",
        at: "GEN.16",
        verses: "1-14",
        title: "The God who sees Hagar",
        quote: "You are the God who sees me,",
        read: "In Genesis 15 to 18, God makes a covenant with Abram and gives him a new name. God promises him a son, but years pass, and there is no baby. So Abram and Sarai try to help things along.\nSarai has an Egyptian servant named Hagar. She tells Abram to have a child with her, so that she can build a family that way. It sounds strange to us, but marriage contracts from the ancient Near East show that other people did the same. It was legal. Nobody in the story asks Hagar about it. In fact, Abram and Sarai never use her name. They call her “my maidservant” and “your servant.”\nWhen she becomes pregnant, there is contempt on one side and cruelty on the other, and she runs away into the desert. Someone finds her there, and He knows her name. As you read, compare how people speak about Hagar with how God speaks to her.",
        asks: [
          ["Look closely", "Read Genesis 16:1–14. What do people call Hagar, and what does the angel of the LORD call her?"],
          ["Then and now", "Why do you think an artist in 1875 chose to carve Hagar?"],
          ["Think it through", "How can something be legal, and normal, and still hurt someone?"],
          ["Compare", "What do Hagar and the woman at the well each find out about the One who is talking to them?"],
          ["Your own life", "When have you felt that God saw you?"],
          ["Pull it together", "Who is close to you that you see only for what they do?"],
        ],
        outside: {
          before: 2,
          title: "A woman in marble",
          read: "In the Smithsonian American Art Museum there is a marble statue of a woman, a little more than four feet tall. An empty water jug sits at her feet. She is Hagar in the wilderness. The artist, Edmonia Lewis, carved her in 1875, ten years after the end of the American Civil War.",
          more: "Lewis's father is said to have come from Haiti, and her mother was part Chippewa. Both of them died when she was young. She went to Oberlin College in Ohio, and while she was there a white mob attacked her after she was accused of poisoning two students. A court cleared her. She moved to Boston, and then to Rome, where she did most of her own carving. She wanted people to judge her work honestly. “I had rather you would point out my defects, for that will teach me something,” she said.\nThe museum says that her Hagar would have made people think of someone else. Slavery had only just ended, and many Black women had been used by the men who owned them, and had borne their children.\nLewis found them in the Bible. God had already met a woman like that by a spring in the desert, and He had asked her where she was going.",
          by: "Edmonia Lewis died in London in 1907. Alice George wrote about her for Smithsonian magazine.",
          from: [
            {
              who: "Alice George, Smithsonian Magazine, August 22, 2019",
              url: "https://www.smithsonianmag.com/smithsonian-institution/sculptor-edmonia-lewis-shattered-gender-race-expectations-19th-century-america-180972934/",
            },
            {
              who: "Smithsonian American Art Museum, Hagar, 1875",
              url: "https://americanart.si.edu/artwork/hagar-14627",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.4",
          verses: "5-30",
          title: "Another woman at another well",
          read: "Jesus is tired from His journey, and He sits down by a well in Samaria. A woman comes to draw water. He asks her for a drink, and she is surprised, because Jews and Samaritans didn't have much to do with each other.\nThey talk for a long time. He tells her about living water. He also knows about her life. She has had five husbands, and the man she lives with now isn't her husband. He says it plainly, and He doesn't walk away. When she speaks of the Messiah, He tells her who He is. She leaves her jar and runs back to town. “Come, see a man who told me everything I ever did,” she says.",
        },
        side: {
          before: 5,
          title: "What she's good for, or who she is",
          read: "To Sarai, Hagar was a way to get a child. To the people of that time, there was nothing odd about it. The disciples were surprised that Jesus was talking to a woman at all.\nGod sees something else. The angel calls Hagar by her name, and he asks for her story. “Where have you come from, and where are you going?” Jesus sits down with a woman, and He asks her for help before He offers her any.\nBoth women have hard things in their lives, and neither one is told that they don't matter. Hagar is told to go back, and that isn't easy to read. But she goes knowing that she has been heard. Hers is the response to remember. She gives God a name, “the God who sees me.” When we see people the way He does, we ask their names, too.",
        },
        live: {
          try: "Ask someone you see all the time, but don't really know, about their story.",
          pray: "Tell God where you've come from and where you think you're going. He sees you.",
        },
      },
    },
    "GEN.31": {
      guide: {
        heading: "Along the way",
        at: "GEN.31",
        verses: "36-55",
        title: "“I bore the loss myself”",
        quote: "I did not bring you anything torn by wild beasts; I bore the loss myself.",
        read: "Genesis 29 to 31 covers twenty years of Jacob's life. He falls in love with Rachel, and he works seven years for her. On the wedding night, her father Laban gives him Leah instead. The man who tricked his father has met someone who can do the same to him.\nHe stays, and he works. He has a big, unhappy family, and a boss who keeps changing his pay. When he finally leaves, Laban comes after him, and twenty years of anger come out. Jacob tells him what it was like. There was heat in the day and frost at night, and he got no sleep.\nIt sounds like an argument that you might hear today, and it is a very old one. People in Jacob's world had laws about exactly these things. This study compares doing only what the contract says with caring for the sheep. As you read, notice what Jacob did that he didn't have to do.",
        asks: [
          ["Look closely", "Read Genesis 31:36–42. What does Jacob say that he did for Laban?"],
          ["Then and now", "What do workers and bosses still argue about today?"],
          ["Think it through", "Why would a shepherd pay for a loss that wasn't his fault?"],
          ["Compare", "What is the difference between the hired hand and the good shepherd in John 10?"],
          ["Your own life", "Who has looked after you in ways that nobody paid them for?"],
          ["Pull it together", "Where could you do a little more than you have to, because you care?"],
        ],
        outside: {
          before: 2,
          title: "What the law said about lost sheep",
          read: "Almost 3,800 years ago, King Hammurabi of Babylon had a list of laws carved in stone, and some of them were about shepherds. A herdsman was paid in grain by the year. If the flock got smaller because of him, he had to make it good. If he stole from the owner, he had to pay back ten times as much.",
          more: "But if a lion killed a sheep, the law was on the shepherd's side. He could swear before God that he was innocent, and the owner had to take the loss.\nWe have contracts from that time, too, written on clay. In one of them, a shepherd named Dada takes charge of 158 sheep and 64 goats. If any are lost, he has to answer for them. These agreements were usually made for a year at a time, and the animals were counted when they were sheared. In Genesis 31, Laban is out shearing his sheep when Jacob slips away.\nSo when Jacob says “I bore the loss myself,” people of his time would have known what he meant. The laws in Babylon wouldn't have made him pay for an animal that a wild beast had killed. Jacob paid for it out of his own pocket.\nThe story in Genesis fits the world that it tells about, right down to the sheep.",
          by: "The article compares Jacob's agreement with Laban to these old contracts.",
          from: [
            {
              who: "Biblical Archaeology Review, May/June 2009",
              url: "https://library.biblicalarchaeology.org/sidebar/contracts-of-kings-and-shepherds/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.10",
          verses: "11-18",
          title: "The shepherd who stays",
          read: "Jesus is talking to people who know about sheep. He tells them about a hired hand. When the hired hand sees a wolf coming, he runs away. He is being paid to be there, and the sheep aren't his. The wolf scatters the flock.\nThen He tells them who He is. “I am the good shepherd,” He says. “The good shepherd lays down His life for the sheep.” He knows His own sheep, and they know Him. There are others, too, who aren't in this fold yet, and He's going to bring them in.\nNobody is making Him do it. “No one takes it from Me,” He says about His life, “but I lay it down of My own accord.”",
        },
        side: {
          before: 5,
          title: "What the contract says, or what love does",
          read: "Laban counts everything. “These flocks are my flocks! Everything you see is mine!” The hired hand counts, too. He looks at the wolf, and he looks at his wages, and he goes.\nJacob isn't a perfect man, and he has plans of his own for that flock. But on those cold nights he stayed with the sheep, and he took the losses on himself. It's a small picture of something much bigger. When the wolf came for us, the good shepherd didn't run, and He didn't send us the bill. He bore the loss Himself.\nThat's what to follow. There's nothing wrong with a fair contract, and God cares about fair pay. He saw how Laban treated Jacob. But the people we remember are the ones who stayed when they could have gone home.",
        },
        live: {
          try: "Thank someone who does more than their job asks. Tell them exactly what you noticed.",
          pray: "Thank Jesus, the good shepherd, for not running away. Ask Him who He wants you to stay close to.",
        },
      },
    },
    "GEN.36": {
      at: "GEN.35",
      guide: {
        heading: "Along the way",
        at: "GEN.33",
        verses: "1-11",
        title: "Two brothers, two nations",
        quote: "Esau, however, ran to him and embraced him, threw his arms around his neck, and kissed him. And they both wept.",
        read: "In Genesis 32 to 36, Jacob goes home. He hasn't seen Esau for twenty years, and the last he heard, Esau wanted to kill him. Now his brother is coming with four hundred men. Jacob prays, and he sends presents ahead. That night a man wrestles with him until daybreak. In the morning he's limping, and he has a new name.\nThen Esau runs to him and hugs him.\nAfter that, the chapters turn dark. There's a terrible crime and a massacre, and then Rachel dies. Chapter 36 is a long list of Esau's children and the kings who came from them. They became a nation called Edom, right next door to Israel. This study compares two brothers who made peace with two nations that couldn't. As you read, remember that hug when you come to the list.",
        asks: [
          ["Look closely", "Read Genesis 33:1–11. What does Jacob expect from Esau, and what does he get?"],
          ["Then and now", "Where in the world today are neighbors still fighting over something from long ago?"],
          ["Think it through", "Why is it hard for children to keep a peace that their parents made?"],
          ["Compare", "What does Israel ask of Edom in Numbers 20, and what does Edom say?"],
          ["Your own life", "Which quarrel in your family is older than you are?"],
          ["Pull it together", "What could you hand down to the next generation instead of a grudge?"],
        ],
        outside: {
          before: 2,
          title: "Esau's kings, and a mountain of slag",
          read: "Genesis 36 says that kings ruled in Edom “before any king reigned over the Israelites.” For a long time, many scholars doubted it. They thought that only loose groups of tribes were living there so early. In 2019, a team from Tel Aviv and San Diego looked for an answer in the trash that was left by people who made copper.",
          more: "The trash is called slag. It's the black, glassy waste that's left when copper is melted out of rock. At one place in Jordan, the pile is more than 20 feet deep. The team tested hundreds of pieces from mines in Jordan and Israel, and the pieces covered about 500 years.\nThey found less and less copper in the slag as time went by, so the workers were getting better at it. After a while, mines that were far apart were all working in the same way. The team thinks that somebody must have been in charge. They see a kingdom there, and they say that it's earlier than people had thought, “and in accordance with the biblical description.”\nOthers don't agree about the slag, and that argument isn't over. Genesis 36 itself is plain. Esau's family became a nation, with chiefs and kings, and it had something to protect. That makes the next part of the story sadder.",
          by: "Erez Ben-Yosef of Tel Aviv University and Tom Levy of the University of California, San Diego, led the study.",
          from: [
            {
              who: "Tel Aviv University, September 18, 2019",
              url: "https://www.aftau.org/news_item/tau-researchers-discover-evidence-of-biblical-kingdom-of-edom-in-arava-desert/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "NUM.20",
          verses: "14-21",
          title: "“This is what your brother Israel says”",
          read: "Hundreds of years later, Moses is leading Jacob's family through the desert. The shortest road goes through Edom, so he sends a message to the king. “This is what your brother Israel says.” He tells him how they suffered in Egypt. They only want to walk through. They'll stay on the road, and they won't touch a field or a well.\n“You may not travel through our land,” Edom answers, “or we will come out and confront you with the sword.”\nMoses tries again. They'll pay for any water that they drink. Edom sends out an army. So Israel turns around and goes the long way.",
        },
        side: {
          before: 5,
          title: "Running to meet him, or closing the road",
          read: "Esau had a real reason to be angry. Jacob had cheated him. But when he saw his brother coming, he ran. We aren't told what had changed in those twenty years. We only see him crying with his arms around Jacob's neck.\nThe people of Edom in Numbers had never met Jacob. Nobody in that camp had stolen anything from them. The word “brother” was in the message, and they answered it with swords.\nEsau's is the response to follow. A grudge can outlive everybody who started it. Peace has to be made again by each new generation, or it's lost. Later on, God told Israel, “Do not despise an Edomite, for he is your brother” (Deuteronomy 23:7). Even after they had closed the road, He still called them brothers.",
        },
        live: {
          try: "Find out how one quarrel in your family began. Tell a younger person how one was mended.",
          pray: "Pray for two nations that are at war tonight. Ask God to give their children a different story.",
        },
      },
    },
    "GEN.45": {
      guide: {
        heading: "Along the way",
        at: "GEN.45",
        verses: "1-15",
        title: "“I am Joseph”",
        quote: "I am Joseph! Is my father still alive?",
        read: "In Genesis 42 to 45, the famine brings Joseph's brothers to Egypt to buy grain. The man who sells it is Joseph. He knows them right away, and they have no idea who he is.\nWhy would they? They sold a boy of seventeen. This man has an Egyptian name, an Egyptian wife, and a chain of gold around his neck. He talks to them through an interpreter. When his first son was born, Joseph said that God had made him forget “all my hardship and all my father's household.” He had made a new life.\nBut he hasn't forgotten. He leaves the room to cry. He asks about their father. And in chapter 45 he can't hold it in any longer. He sends everyone else out, and he tells them who he is.\nThis study compares putting your old life behind you with letting it call you back to help. As you read, watch for the moments when Joseph's feelings show.",
        asks: [
          ["Look closely", "Read Genesis 42:23–24, 43:29–32 and 45:1–4. What shows you that Joseph hasn't forgotten his family?"],
          ["Then and now", "What do people carry with them when they move to a new country?"],
          ["Think it through", "Why might someone try to forget where they came from?"],
          ["Compare", "What do Joseph and Nehemiah both do with the high position that they have?"],
          ["Your own life", "Which person or place from your past still tugs at you?"],
          ["Pull it together", "Joseph says, “God sent me before you.” How does that change the way he sees what happened to him?"],
        ],
        outside: {
          before: 2,
          title: "What their teeth remembered",
          read: "Your teeth form when you're a child, and they keep a trace of the place where you lived. In 2020, Chris Stantis and her team tested the teeth of 75 people from Tell el-Dab'a, an ancient city in Egypt's Nile Delta. More than half of them had grown up somewhere else.",
          more: "Most of the newcomers had arrived before the Hyksos, a line of rulers with foreign roots, took over that part of Egypt. They didn't all come from the same place. And among the women who were tested, about three out of four had come from outside.\nFor a long time, people thought that the Hyksos had invaded. This team thinks that they rose to power from inside the country, out of families who already lived there.\nThe study doesn't mention Joseph, and it can't prove his story. But it does show that Egypt was full of people like him. They lived in one country, and they had been children in another. Some of them went very high.",
          by: "The study was led from Bournemouth University in England.",
          from: [
            {
              who: "Chris Stantis and others, PLOS ONE, July 15, 2020",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7363063",
            },
          ],
        },
        connect: {
          before: 4,
          at: "NEH.2",
          verses: "1-8",
          title: "The king's cupbearer",
          read: "More than a thousand years after Joseph, a Jewish man named Nehemiah is serving wine to the king of Persia. It's a trusted job, and he has a good life in the palace.\nThen he hears that the walls of Jerusalem are broken down and the people there are in trouble. He sits down and cries, and he prays for days.\nThe king sees his sad face and asks what's wrong. Nehemiah is afraid, but he tells him. He says a quick prayer, and then he asks for a great deal. He wants time off, letters to keep him safe, and wood to build with. The king says yes, and Nehemiah goes to help.",
        },
        side: {
          before: 5,
          title: "Forgetting, or going back to help",
          read: "Both of these men have made it. They live in palaces, far from where their families began, and nobody would expect them to look back. It would be easier not to.\nBut both of them cry, and then both of them use what they have. Joseph feeds the family that sold him. Nehemiah gives up his comfort to rebuild a city.\nThat's the way to follow. Some of what lies behind us is very painful, and nobody has to go back to a place that isn't safe. Joseph tested his brothers before he told them who he was. But he came to see that God hadn't only rescued him from something. God had put him there for someone. “It was to save lives that God sent me before you,” he says.",
        },
        live: {
          try: "Ask someone who has moved far from home what they miss the most.",
          pray: "Thank God for one good thing in your life now. Ask Him who it's meant to help.",
        },
      },
    },
    "JOB.24": {
      at: "JOB.23",
      guide: {
        heading: "Along the way",
        at: "JOB.24",
        verses: "1-12",
        title: "The stone that moved",
        quote: "Men move boundary stones; they pasture stolen flocks.",
        read: "In Job 20 to 24, the argument gets louder. Zophar says that bad people never enjoy what they have for long. Job tells him to look around, because plenty of them die old and comfortable. Then Eliphaz makes up a list of crimes. He says that Job must have turned away widows and refused water to thirsty people. He has no proof.\nJob's answer is surprising. He doesn't only defend himself. He begins to talk about other people who suffer, and he knows a great deal about them. They're pushed off the road. They carry somebody else's grain, and they go hungry. They press olives and go thirsty.\nThe first thing on his list is that “men move boundary stones.” It was a quiet crime. A field was marked by stones, and if a powerful man shifted one in the night, a poor family's land got smaller. As you read, notice Job's question under all of it: Does God see this?",
        asks: [
          ["Look closely", "Read Job 24:2–12. Which of these people would be the easiest to overlook?"],
          ["Then and now", "What does moving a boundary stone look like today?"],
          [
            "Think it through",
            "What does it tell you that the Bible itself asks why God seems to wait?",
            "Some people think that a question like this is an attack on faith. Job asks it out loud, and it was kept in Scripture.",
          ],
          ["Compare", "What does Elijah's visit show about whether God saw what happened to Naboth?"],
          ["Your own life", "Who near you could use someone to speak up for them?"],
          ["Pull it together", "How do you keep trusting that God sees when nothing has changed yet?"],
        ],
        outside: {
          before: 2,
          title: "Stones that have been found",
          read: "In January 2025, archaeologists announced that they had found a boundary stone at Abel Beth Maacah, in the far north of Israel. It's from Roman times, much later than Job. It's a slab of basalt with Greek words cut into it, and it marked the border between the fields of two villages.",
          more: "The villages were called Tirthas and Golgol, and nobody had known about them before. The stone even names the official who measured the land. It belongs to the time of the emperor Diocletian, who began to reorganize the empire in the year 293 and changed how land was taxed. More than twenty stones like it have turned up in the same area. An old Jewish tradition from around that time remembers that Diocletian's rule was a burden on the people there. So a line on the ground wasn't a small thing. It decided who paid, and who ate.\nFarther south, at Jezreel, the archaeologist Norma Franklin has studied a very old winery cut into the rock. It has a floor for treading grapes and deep vats for the juice. The Bible says that a man named Naboth had a vineyard at Jezreel. Nobody can prove that this one was his. Franklin says that vineyards don't leave remains, and the date of the winery isn't certain. But it shows that wine was made there long ago, just where the story puts it.",
          by: "Naama Yahalom-Mack, Nava Panitz-Cohen and Robert Mullins led the dig. Norma Franklin directs the Jezreel Expedition with Jennie Ebeling.",
          from: [
            {
              who: "The Hebrew University of Jerusalem, January 20, 2025",
              url: "https://www.eurekalert.org/news-releases/1070698",
            },
            {
              who: "Norma Franklin, TheTorah.com, May 23, 2017",
              url: "https://thetorah.com/the-story-of-naboths-vineyard-and-the-ancient-winery-in-jezreel/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1KI.21",
          verses: "1-20",
          title: "Naboth's vineyard",
          read: "King Ahab wants a vegetable garden, and Naboth's vineyard is right next to the palace. He offers to buy it. Naboth says no, because it has come down to him from his fathers. The king goes to bed and won't eat.\nQueen Jezebel says that she'll get it for him. She writes letters in the king's name, and two men tell a lie about Naboth in front of everyone. He is taken outside the city and killed. The town leaders do what the letters say.\nAhab walks down to take his new garden, and Elijah is there. God has sent him with a question. “Have you not murdered a man and seized his land?”",
        },
        side: {
          before: 5,
          title: "Nobody saw, or God did",
          read: "Job says that the wounded cry out, “yet God charges no one with wrongdoing.” That is how it looked to him, and Scripture lets him say so. On the day that Naboth died, it would have looked the same way.\nThen Elijah comes to the vineyard. God had seen the letters, the lie, and the stones. He knew Naboth by name. He didn't stop it from happening, and the chapter doesn't tell us why. But He called it murder, and He sent somebody to say so to the king.\nThe town leaders went along with it, and Elijah spoke up. His is the response to follow. We may not be able to answer Job's question, but we can be people who notice when a stone has moved.",
        },
        live: {
          try: "Find one story in the news this week about someone who was treated unfairly. Learn the person's name.",
          pray: "Ask God the question that Job asked. Then ask Him to show you someone you could help.",
        },
      },
    },
    "JOB.31": {
      guide: {
        heading: "Along the way",
        at: "JOB.31",
        verses: "13-23",
        title: "Made by the same hands",
        quote: "Did not He who made me in the womb also make them?",
        read: "Job 29 to 31 is Job's last long speech. First he remembers how good life used to be. Then he describes what it's like now, when young men make fun of him in the street. And then he does something that people did in courts in those days. He swears that he is innocent, one charge at a time. If I have done this, he says, let me be punished for it.\nThe list covers a lot of ground. He talks about lust, lies, greed, and being glad when an enemy falls. In the middle of it he comes to his servants. If one of them had a complaint against him, did he listen?\nIn the ancient world, a rich man didn't owe a servant a hearing. Job says that he does, and he gives a reason. God made both of them, in the same way. It's a short verse, and it is a very big idea. As you read, notice whose needs Job keeps coming back to.",
        asks: [
          ["Look closely", "Read Job 31:13–23. Who are the people that Job says he looked after?"],
          ["Then and now", "How could such a small piece of pottery change what people talked about?"],
          [
            "Think it through",
            "If God made every person, what follows from that?",
            "People have argued about human rights for centuries. Job rests the whole matter on who made us.",
          ],
          ["Compare", "What does Paul ask Philemon to see when he looks at Onesimus?"],
          ["Your own life", "Who is easy for you to see as less important than you are?"],
          ["Pull it together", "How does Job's question change the way you'll treat somebody this week?"],
        ],
        outside: {
          before: 2,
          title: "“Am I not a man and a brother?”",
          read: "In 1787, British ships were carrying enslaved Africans across the ocean, and most people in Britain didn't think about it much. That year Josiah Wedgwood, who owned a famous pottery, made a small medallion. It showed an African man in chains, down on one knee. Around him were the words, “Am I not a man and a brother?”",
          more: "He didn't sell the medallions. He gave them away at meetings, probably thousands of them. People wore them as bracelets and hairpins, or had them set into the lids of boxes. The Victoria and Albert Museum in London calls them an ancestor of the protest badge. In 1788 Wedgwood sent some to Benjamin Franklin in America.\nOlaudah Equiano, a famous writer who had been enslaved himself, turned to Wedgwood when he was afraid of being seized and forced onto a navy ship. Wedgwood also wrote to William Wilberforce, who fought the trade in Parliament for years. Britain ended its slave trade in 1807, and slavery in its colonies began to end in 1834.\nThe museum also points out what is uncomfortable about it. The man is shown on his knees, so that he wouldn't seem like a threat. And Wedgwood himself sold pottery in the West Indies, where slavery was making people rich. He saw something true, and he didn't see all of it.",
          by: "The Victoria and Albert Museum in London cares for a large collection of Wedgwood's work.",
          from: [
            {
              who: "Victoria and Albert Museum, updated May 1, 2026",
              url: "https://www.vam.ac.uk/articles/the-wedgwood-anti-slavery-medallion",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PHM.1",
          verses: "8-21",
          title: "“No longer as a slave”",
          read: "Paul is in prison, and he writes a short letter to a friend named Philemon. A slave from Philemon's house, Onesimus, has become a Christian while he was with Paul. Now Paul is sending him home.\nHe could give Philemon an order, he says, but he would rather ask, for love's sake. He asks him to take Onesimus back “no longer as a slave, but better than a slave, as a beloved brother.” He goes even further. “Receive him as you would receive me.” If Onesimus owes anything, Paul will pay it. He is sure that Philemon will do even more than he asks.",
        },
        side: {
          before: 5,
          title: "What he owns, or who he is",
          read: "By law, a servant in Job's world or a slave in Philemon's belonged to somebody. That was how most people saw it. Job looks at his servant and sees somebody whom God formed in the womb, just as He formed Job. Paul looks at Onesimus and sees a brother.\nPaul doesn't say in this letter that slavery should end, and people have wished that he had. Christians who fought against slavery, though, took hold of verses like these, because once a man is your brother, it's hard to go on owning him.\nThe better way is to begin where Job begins. Before we ask what a person can do for us, we remember who made them. The medallion asks a question. The Bible had already answered it.",
        },
        live: {
          try: "Learn the name of someone who serves you often, and use it the next time you see them.",
          pray: "Ask God to show you someone you've looked past. Thank Him for making them.",
        },
      },
    },
    "JOB.37": {
      guide: {
        heading: "Along the way",
        at: "JOB.37",
        verses: "1-14",
        title: "Stand still and look up",
        quote: "stand still and consider the wonders of God.",
        read: "In Job 35 to 37, Elihu finishes what he has to say. He has been hard on Job, but toward the end something shifts. A storm seems to be coming in, and he starts to talk about the weather. He describes how God draws up drops of water and lets them fall as rain. He hears thunder, and he says that his heart pounds and leaps.\nThen he talks about snow, ice, and the animals going into their dens. He asks Job if he knows how the clouds float. “Listen to this, O Job,” he says. “Stand still and consider the wonders of God.”\nIt's good advice, even from someone who hasn't been very kind. It also gets us ready for what comes next. In chapter 38, God Himself will speak to Job out of the storm. People have always looked at the sky and asked who is behind it. As you read, notice what Elihu knows, and what he admits he doesn't.",
        asks: [
          ["Look closely", "Read Job 37:1–14. Which part of the weather does Elihu describe best?"],
          ["Then and now", "How can learning how something works make it more wonderful?"],
          [
            "Think it through",
            "What can the sky tell us about God, and what can't it tell us?",
            "Romans 1:20 says that God's power can be understood from what He has made. Job wants to know something else as well, which is whether God cares about him.",
          ],
          ["Compare", "What do the disciples learn in the boat that Elihu couldn't have learned from the storm?"],
          ["Your own life", "What would you like to ask God in the middle of the storm that you're in now?"],
          ["Pull it together", "How do wonder and trust go together?"],
        ],
        outside: {
          before: 2,
          title: "The farmer who looked at snow",
          read: "Wilson Bentley grew up on a farm in Jericho, Vermont. For his fifteenth birthday he got a microscope, and he put a snowflake under it. He couldn't stop looking. He wanted other people to see it, too, but it always melted. So he worked out how to join a camera to the microscope.",
          more: "In 1885 he took the first good photograph ever made of a single snowflake. He worked outside in the cold, moving each flake with a feather. He did that every winter for the rest of his life, and he photographed more than 5,000 of them. He gave 500 of the pictures to the Smithsonian so that they wouldn't be lost. In 1931 a book came out with about 2,300 of them. He died that same year, after he had walked home through a blizzard.\nScientists are still working on it. Kenneth Libbrecht, a physicist at Caltech, grows snowflakes in his lab. Each one begins as a tiny crystal with six sides, and a few degrees of cold can change it from a flat plate to a thin needle. He can describe how it happens, but not yet everything about why.\nKnowing more hasn't made it any less beautiful. “For He says to the snow, ‘Fall on the earth,’” Elihu says.",
          by: "Wilson Bentley was a farmer and a photographer. People called him “Snowflake” Bentley.",
          from: [
            {
              who: "Smithsonian Institution Archives, September 14, 2012",
              url: "https://siarchives.si.edu/node/34179",
            },
            {
              who: "Kimm Fesenmaier, Caltech, December 6, 2011",
              url: "https://caltech.edu/news/snowflake-science-2023",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.4",
          verses: "35-41",
          title: "“Don't You care?”",
          read: "Jesus and His disciples are crossing the lake in the evening when a violent wind comes up. The waves are breaking over the boat, and it's filling with water. Jesus is asleep on a cushion.\nThey wake Him up. “Teacher, don't You care that we are perishing?” they ask. He gets up and speaks to the wind and the sea. “Silence!” He says. “Be still!” And it is perfectly calm.\nThen He asks them why they're so afraid. They are still frightened, but in a new way. “Who is this,” they ask one another, “that even the wind and the sea obey Him?”",
        },
        side: {
          before: 5,
          title: "The power, and the One who cares",
          read: "Elihu looks at the storm and sees power. He is right. He says that the Almighty is beyond our reach, and that all we can do is to stand in awe. That is a good place to begin.\nThe disciples ask Job's question. They don't doubt that Jesus could do something. They want to know if He cares. He doesn't explain the storm to them. He gets up, He stops it, and He is right there in the boat.\nAwe is a good response to the sky, and trust is a better one to bring to God. In Jesus we see that the One who sends the snow isn't out of reach. That's why we can stand still. We aren't only looking at something great. We are with Someone who has come near.",
        },
        live: {
          try: "Go outside for ten minutes and look at the sky. Leave your phone inside.",
          pray: "Tell God one thing that amazes you, and one thing that you're afraid of.",
        },
      },
    },
    "EXO.4": {
      guide: {
        heading: "Along the way",
        at: "EXO.1",
        verses: "15-21",
        title: "Whose names we know",
        quote: "Then the king of Egypt said to the Hebrew midwives, whose names were Shiphrah and Puah,",
        read: "Exodus 1 to 4 opens with a new king in Egypt, “who did not know Joseph.” He sees how many Israelites there are, and he's afraid of them. So he makes them slaves, and then he orders the death of their baby boys.\nPeople have argued for a long time about which king he was. Egypt's kings had their names carved in stone, on temples and on statues, so that nobody would ever forget them. Exodus doesn't tell us this one's name. It just calls him the king of Egypt, or Pharaoh.\nBut it does tell us the names of two midwives. They were called Shiphrah and Puah. They helped mothers have their babies, and they wouldn't kill the little boys.\nThis study compares the people whom the world remembers with the people whom God remembers. In chapter 3 you'll hear another name, too. When Moses asks God what He is called, God says, “I AM.” As you read, notice whose names we are given.",
        asks: [
          ["Look closely", "Read Exodus 1:15–2:10. Which women protect a child, and how does each of them do it?"],
          ["Then and now", "Whose names get remembered today, and whose work goes unnoticed?"],
          ["Think it through", "Why do you think the writer leaves out the king's name and gives us the midwives' names?"],
          ["Compare", "What does Mary sing about rulers, and about people like her?"],
          ["Your own life", "Who has done something important for you that nobody else knows about?"],
          ["Pull it together", "How would you live this week if you were sure that God sees what nobody else does?"],
        ],
        outside: {
          before: 2,
          title: "A brick to be born on",
          read: "Exodus says that Hebrew mothers used “birthstools.” In 2001, archaeologists found something like that at Abydos, in the south of Egypt. It's a painted mud brick, about 14 inches long, made around 1750 to 1700 BC. When a woman was giving birth, she squatted down on bricks like this one. They held her up.",
          more: "People had read about birth bricks, but nobody had found one before. It was in the house of the town's mayor, and it may have belonged to a princess named Reniseneb.\nThe paintings on it tell us what they hoped for. There's a mother with her new baby, sitting on a throne, and two people are helping her. Around the sides are gods and strange creatures that were meant to keep evil away from the child. Josef Wegner, who wrote about the find, calls the picture a kind of spell.\nSo even in a rich house, birth was a time to be afraid, and people looked for help wherever they thought they could find it. The Hebrew mothers in Exodus had no palace and no painted brick, as far as we're told. They had two midwives who feared God.",
          by: "Josef Wegner is an Egyptologist at the University of Pennsylvania.",
          from: [
            {
              who: "Josef Wegner, Expedition Magazine, July 2006",
              url: "https://www.penn.museum/sites/expedition/the-magical-birth-brick/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.1",
          verses: "46-55",
          title: "Mary's song",
          read: "More than a thousand years later, another king will order the baby boys of Bethlehem to be killed. Before that, a young woman named Mary finds out that she's going to be the mother of Jesus.\nShe goes to see Elizabeth, who is also expecting a baby, and she sings. God “has looked with favor on the humble state of His servant,” she says.\nThen her song gets bigger. “He has brought down rulers from their thrones, but has exalted the humble.” She says that God is keeping the promise He made to Abraham. It's the same promise that He remembers in Exodus 2.",
        },
        side: {
          before: 5,
          title: "The king with no name",
          read: "If you had asked anyone in Egypt who mattered most, they'd have pointed to the palace. The king had the army, the builders and the stone. Kings like him did everything they could to be remembered.\nGod was looking at a different place. He was watching two midwives, a mother with a basket, and a girl standing at a distance to see what would happen. When He told the story, He wrote down who helped the babies.\nMary saw the same thing about Him. He notices the people whom the powerful walk past.\nSo that's the way to follow. We don't have to spend our lives trying to be noticed. We can do the next right thing for the person in front of us, and leave the remembering to God. He's good at it. More than three thousand years later, we still know their names.",
        },
        live: {
          try: "Thank a nurse, a midwife, or anyone else who takes care of mothers and babies.",
          pray: "Tell God about something good that you did and nobody saw. Let it be enough that He saw it.",
        },
      },
    },
    "EXO.7": {
      guide: {
        heading: "Along the way",
        at: "EXO.5",
        verses: "6-19",
        title: "The other side of the picture",
        quote: "No straw has been given to your servants, yet we are told, ‘Make bricks!’",
        read: "In Exodus 5 to 7, Moses brings God's message to Pharaoh. “Let My people go.” Pharaoh says no, and he makes their work even harder. They have to gather their own straw, and they still have to make the same number of bricks.\nEgypt is famous for what it built. We can still see its temples and its painted tombs. Most of what we know about them was written or painted for the people in charge.\nExodus tells us the story from the other end. It tells us who mixed the mud. It tells us what the overseers said to them, and what happened to them when they fell behind. It even lets us hear them ask, “Why are you treating your servants this way?”\nThis study compares counting the bricks with seeing the people who make them. As you read, notice what Pharaoh counts, and what God hears.",
        asks: [
          ["Look closely", "Read Exodus 5:6–19. What does Pharaoh care about, and what happens to the workers?"],
          ["Then and now", "Who makes the things that you use every day, and how much do you know about them?"],
          ["Think it through", "What does Exodus let you hear that a painting in an official's tomb wouldn't?"],
          ["Compare", "What does the law in Deuteronomy 24 ask Israel to remember, and what are they told to do because of it?"],
          ["Your own life", "Whose hard work do you count on without ever thinking about it?"],
          [
            "Pull it together",
            "God says, “I have heard the groaning of the Israelites.” What does that tell you about whose side of the story He listens to?",
          ],
        ],
        outside: {
          before: 2,
          title: "Brickmakers on a tomb wall",
          read: "Rekhmire was one of the most powerful men in Egypt. Around 1450 BC, his tomb was painted with scenes from his work, and one of them shows how bricks were made. Men fetch water and mix the mud. They press it into molds, set the bricks out to dry, and carry them away. Overseers with rods are watching them.",
          more: "The men in the painting are slaves from Nubia, in the south, and from Syria and Canaan, in the north. Nobody has shown that any of them were Israelites, and the painting doesn't say so. But it looks so much like Exodus 5 that one well-known expert on Egypt, Kenneth Kitchen, called it “a vivid visual commentary” on the Bible's words.\nWhy don't we have the Israelites' own bricks and letters? They lived in the wet ground of the Nile Delta, and mud brick and papyrus rot away there.\nSo here's a fair way to put it. The painting doesn't prove the story. It does show that the story knows what it's talking about. There were foreign slaves in Egypt, and there were bricks and men with rods. Another record even has an overseer who couldn't get enough straw to make his number.",
          by: "Tyndale House in Cambridge, England, is a center for research on the Bible.",
          from: [
            {
              who: "Tyndale House, Cambridge, December 7, 2021",
              url: "https://tyndale.cam.ac.uk/explore/articles/the-rekhmire-tomb-scenes/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "DEU.24",
          verses: "14-22",
          title: "“Remember that you were slaves”",
          read: "Forty years after Egypt, Moses is talking to the children of those brickmakers. Soon they'll have land of their own, and some of them will have people working for them.\nSo he tells them how to treat a worker. Pay him the same day, before the sun goes down, “because he is poor and depends on them.” It doesn't matter whether he's an Israelite or a foreigner. When you harvest, leave some for people who don't have a field.\nAnd he gives them the reason, twice. “Remember that you were slaves in the land of Egypt. Therefore I am commanding you to do this.”",
        },
        side: {
          before: 5,
          title: "Counting bricks, or seeing people",
          read: "Pharaoh knows exactly how many bricks he should get in a day. He doesn't know, or doesn't care, what it costs the men who make them. When they tell him, he calls them lazy.\nGod's law starts somewhere else. It pictures one worker at the end of one day, who needs his pay in order to eat that night. The people who had been counted were told never to treat others that way.\nGod's law is the way to follow, even when we're only the ones who buy the bricks. Behind nearly everything we use is a person whom we'll never meet. God knows that person's name. He doesn't look at the wall and admire how high it is. He listens for the ones who built it, and He asks us to remember them, too.",
        },
        live: {
          try: "Find out who made one thing that you use every day, or where it was made.",
          pray: "Pray for people who are being forced to work today. Ask God to hear them the way He heard Israel.",
        },
      },
    },
    "EXO.11": {
      at: "EXO.9",
      guide: {
        heading: "Along the way",
        at: "EXO.9",
        verses: "22-33",
        title: "What Egypt counted on",
        quote: "The thunder will cease, and there will be no more hail, so that you may know that the earth is the LORD’s.",
        read: "Exodus 8 to 11 goes on with the plagues that began in chapter 7. God strikes Egypt again and again, and Pharaoh won't give in.\nThe first plague was on the Nile. It would be hard to say how much that river meant. Egypt gets almost no rain. Every summer the river flooded, and it left good black soil behind. A good flood meant bread. A bad one meant hunger.\nThen, one by one, the other things that Egypt counted on are shaken, too. There are the animals, the crops and the people's health. For three days, even the sun is dark. In chapter 11, God warns of the last and worst plague, the death of every firstborn son in Egypt.\nGod isn't only punishing Egypt. He says why He's doing it. It's so that they will know that He is the LORD, and that “the earth is the LORD’s” (9:29). This study compares trusting what we can measure with trusting the One who made it. As you read, notice what each plague touches, and what Egypt can't fix.",
        asks: [
          [
            "Look closely",
            "Read Exodus 9:22–33. What does the hail destroy, what is left, and what does Moses say that Pharaoh should learn from it?",
          ],
          ["Then and now", "What do we measure and watch today because so much depends on it?"],
          ["Think it through", "When does planning ahead turn into thinking that we're in control?"],
          ["Compare", "In Psalm 104, where do the water and the food come from?"],
          ["Your own life", "What would shake you the most if it failed?"],
          ["Pull it together", "How would you like to know God in the good years, before anything is shaken?"],
        ],
        outside: {
          before: 2,
          title: "The well that measured the river",
          read: "In 2016, archaeologists told about a stone well that they had found in the ruins of Thmuis, a city in the Nile Delta. It was about eight feet across, and it had stairs that led down inside. It was made to measure the river. The Egyptians needed to know every year how high the flood was going to be.",
          more: "About seven cubits, or ten feet, was just right. If the water didn't come up that far, there wouldn't be enough to eat. If it went much higher, it washed away houses and ruined the crops. In the time of the pharaohs, about one year in five went wrong.\nThe number mattered to the king, too, because he used it to set the taxes. “If the water level indicated there would be a strong harvest, taxes would be higher,” said Robert Littman, one of the archaeologists.\nThis well was built in the 200s BC, long after Moses. But it shows us how Egypt had always lived. “Without the river, there was no life in Egypt,” said Jay Silverstein, who worked there, too. That's what makes the plagues in Exodus so striking. They begin at the river that Egypt lived by. People could measure the water, but they couldn't rule it. God could.",
          by: "Both men were archaeologists at the University of Hawaii.",
          from: [
            {
              who: "Nick Romeo, National Geographic, May 18, 2016",
              url: "https://www.nationalgeographic.com/history/article/160517-nilometer-discovered-ancient-egypt-nile-river-archaeology",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.104",
          verses: "10-30",
          title: "The open hand",
          read: "This psalm is a long walk through the world, and much of the way, the writer is talking to God. God sends the springs down into the valleys. He makes the grass grow for the cattle, and He brings food out of the earth for people. The lions ask Him for their dinner, and even the great sea is full of creatures that He made.\n“All creatures look to You to give them their food in due season,” it says. “When You open Your hand, they are satisfied with good things.”\nPeople still go out to work in this psalm, “until evening.” Farmers still plant. But they know whose hand it comes from.",
        },
        side: {
          before: 5,
          title: "“The Nile is mine,” or “You open Your hand”",
          read: "Hundreds of years after Moses, God told the prophet Ezekiel what another pharaoh was saying. “The Nile is mine; I made it myself” (Ezekiel 29:3). When things go well for a long time, it's easy to start talking like that.\nThe writer of the psalm looks at the same kind of world, with rivers, fields and bread, and he sees a gift. He works just as hard. He says thank you.\nHis is the way to follow. There's nothing wrong with measuring the water, because it's wise to plan. The trouble comes when we think that because we can measure something, we're holding it up. In Exodus, God shakes what Egypt trusted, so that they would know who He is. We don't have to wait until then. We can know Him today, with a glass of clean water in our hands.",
        },
        live: {
          try: "Drink a glass of clean water slowly today, and give thanks for it.",
          pray: "Name three things that you count on every day. Thank God for each one, and tell Him that you know it comes from Him.",
        },
      },
    },
    "EXO.15": {
      guide: {
        heading: "Along the way",
        at: "EXO.15",
        verses: "1-18",
        title: "Whose victory was it?",
        quote: "I will sing to the LORD, for He is highly exalted. The horse and rider He has thrown into the sea.",
        read: "Exodus 12 to 15 is the night that Israel never stopped remembering. They put the blood of a lamb on their houses, and the LORD passes over them. They eat the meal with their shoes on. They leave Egypt in a hurry. Then they're caught between the sea and Pharaoh's army, and God opens a road through the water.\nWhen it's over, they sing. This was a time when winning a battle was something to write about. Kings had their victories carved in stone, with their own names on them in big letters.\nSo listen to what Israel puts in its song. There isn't one word about how brave they were. That's honest, because they had been terrified. Moses isn't praised, and he isn't even mentioned. The song is about the LORD, from the first line to the last.\nThis study compares making a name for ourselves with giving God the credit. As you read, look for the word “I” in the enemy's part of the song.",
        asks: [
          ["Look closely", "Read Exodus 15:1–18. What does the song say that God did, and what does the enemy say in verse 9?"],
          ["Then and now", "How do people today make sure that everyone knows about their victories?"],
          ["Think it through", "What do we lose when we tell a story and leave out the help that we got?"],
          ["Compare", "How does Psalm 115 begin, and why might someone need to say it twice?"],
          ["Your own life", "Which good thing in your life do you usually take the credit for?"],
          ["Pull it together", "How would you tell that story if God were the main person in it?"],
        ],
        outside: {
          before: 2,
          title: "A name cut in stone",
          read: "In 1896, Flinders Petrie was digging at a temple in Thebes, in Egypt, when he found a tall stone covered in writing. Pharaoh Merneptah had put it up around 1208 BC to tell about his victories. Most of it is about a war with the Libyans. Near the end there's a list of enemies, and one of them is Israel.",
          more: "“Israel is laid waste,” it says. “Its seed is no more.”\nIt's the only writing from ancient Egypt that everyone agrees is about Israel. The other names near it, such as Ashkelon and Gezer, are marked with a sign that means a city. Israel is marked with a little man and woman, the sign for a people. So by then there were people called Israel in that part of the world, and Egypt knew about them.\nPetrie knew at once how much it would mean to people who read the Bible. “Won't the Reverends be pleased!” he is supposed to have said.\nThe stone doesn't mention Moses or the sea. But think about what it does say. A great king told the whole world that Israel was finished. Today his boast is in a museum, and it's famous because of the people he said were gone.",
          by: "The stone is in the Egyptian Museum in Cairo.",
          from: [
            {
              who: "Ancient Egypt magazine, issue 148, April 13, 2025",
              url: "https://the-past.com/ancient-egypt/148/the-picture-desk/the-israel-stela-of-merenptah/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.115",
          verses: "1-11",
          title: "“Not to us”",
          read: "“Not to us, O LORD, not to us, but to Your name be the glory.” That's how this psalm begins, and the writer says it twice.\nThe nations around them have gods that you can see, made out of silver and gold. They ask Israel, “Where is their God?” The writer isn't bothered. Those gods have mouths, he says, and they can't speak. They have hands, and they can't feel. Then he adds a warning. People become like the things they trust.\nSo he calls to everybody, one group after another. “Trust in the LORD! He is their help and shield.”",
        },
        side: {
          before: 5,
          title: "My name, or Yours",
          read: "The enemy in Israel's song talks a lot about himself. “I will pursue, I will overtake. I will divide the spoils.” Merneptah's stone sounds like that, too. It's how kings talked, and it isn't only kings.\nIsrael's song says “You.” “You blew with Your breath, and the sea covered them.” They had walked across that sea on their own feet, but they knew who had opened it.\nThat's the way to follow. It isn't pretending that you did nothing, because God often lets us walk. It's telling the truth about who made the road. And there's freedom in it. If the victory was mine, I have to keep on winning. If it was His, I can sing. And you can start singing before you've done anything great at all.",
        },
        live: {
          try: "Tell someone about something good that happened to you, and say who helped.",
          pray: "Write down one thing that God has brought you through. Sign it, “Not to us, O LORD.”",
        },
      },
    },
    "EXO.20": {
      guide: {
        heading: "Along the way",
        at: "EXO.20",
        verses: "1-21",
        title: "Words for everyone",
        quote: "And God spoke all these words:",
        read: "In Exodus 19 and 20, Israel reaches Mount Sinai, and God speaks the Ten Commandments. “I am the LORD your God,” He begins, “who brought you out of the land of Egypt.” The whole camp is there to hear it. It isn't a secret for the priests, or a private word to a king.\nThe people are so afraid that they ask Moses to speak to them instead of God (20:18–19).\nLater God writes it down, on stone. And Moses writes, too, so that he can read it to the people (24:4, 7).\nIn that part of the world, most people couldn't read. Reading was mostly for a few trained people, and everyone else had to take their word for it.\nThis study compares words that are kept for a few people with words that are given to everybody. As you read, notice who is there to hear.",
        asks: [
          ["Look closely", "Read Exodus 20:1–21. Who hears God speak, and what do they do?"],
          ["Then and now", "What does a person need today in order to read and understand the Bible for themselves?"],
          ["Think it through", "What changes when ordinary people can hear and check the words for themselves?"],
          ["Compare", "In Nehemiah 8, how do Ezra and the Levites make sure that everyone can follow?"],
          ["Your own life", "Who helped you to understand the Bible, and how did they do it?"],
          ["Pull it together", "Why might God want a child to know His words, and not only a scholar?"],
        ],
        outside: {
          before: 2,
          title: "The ABCs of the Sinai",
          read: "In 1905, Flinders and Hilda Petrie were digging in the Sinai, at an old turquoise mine called Serabit el-Khadim. They noticed some odd scratches on a wall and on a few small statues. They weren't Egyptian writing. They turned out to be some of the oldest alphabet letters that anyone has ever found, from around 4,000 years ago.",
          more: "Here's how it worked. Somebody took a picture of an ox and used it only for the first sound in the word for ox, “aleph.” A picture of a house, “bet,” made the sound “b.” Aleph, bet. It's where our word “alphabet” comes from. Instead of hundreds of signs, you only needed a few.\nWho thought of it? Orly Goldwasser, who studies ancient Egypt, believes that it was miners from Canaan who couldn't read at all. Christopher Rollston, who studies ancient Hebrew, doesn't think so. He says that it was more likely people who could already read Egyptian. They haven't settled it.\nThese scratches don't tell us anything about Moses. They're older than he was, and they name a goddess of Canaan. But they do show that a simple way to write was already known in the Sinai, long before Israel camped there. A few letters could carry a message to almost anybody.",
          from: [
            {
              who: "Lydia Wilson, Smithsonian Magazine, January 5, 2021",
              url: "https://www.smithsonianmag.com/history/inventing-alphabet-180976520/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "NEH.8",
          verses: "1-12",
          title: "All who could understand",
          read: "Hundreds of years later, God's people have come home from being captives in Babylon. They come together in the square, “men and women and all who could listen and understand.” They ask Ezra to bring out the Book of the Law.\nHe reads it out loud from sunrise until noon. They all stand up. Other men move through the crowd and explain it, “so that the people could understand what was being read.”\nAt first the people cry when they hear it. Then they're told to go home and have a feast, and to share it with anyone who has nothing. They're full of joy, “because they understood the words that had been made known to them.”",
        },
        side: {
          before: 5,
          title: "For a few, or for everyone",
          read: "Knowledge can be a kind of power. When only a few people can read the rules, those few can say whatever they like about them.\nGod did it another way. He spoke where the whole camp could hear Him. He had it written down, and He told parents to teach it to their children at home and on the road (Deuteronomy 6:7). Ezra followed Him. He read it to everybody, and he made sure that they understood.\nThat's the way to follow. We still need good teachers, and there's no shame in needing help with a hard page. But a good teacher helps you see it for yourself. You're holding a book that people once waited all morning, on their feet, to hear. It was meant for you, too.",
        },
        live: {
          try: "Copy out one of the Ten Commandments by hand, and put it where you'll see it.",
          pray: "Thank God for whoever taught you to read. Ask Him to help you understand what you read today.",
        },
      },
    },
    "EXO.24": {
      guide: {
        heading: "Along the way",
        at: "EXO.21",
        verses: "28-36",
        title: "The danger you knew about",
        quote: "But if the ox has a habit of goring, and its owner has been warned yet does not restrain it",
        read: "Exodus 21 to 24 is the first long set of laws that God gives to Israel after the Ten Commandments. Some of them are hard to read today, and we should be honest about that. In chapter 24, the people promise to obey, and Moses seals the covenant with blood.\nMany of the laws are about accidents. One of them is about an ox. If an ox kills somebody, and nobody could have known that it would, its owner isn't to blame. But what if the ox had done it before? What if people had warned him, and he let it walk around anyway? Then he could be put to death, or have to pay whatever is asked for his life (21:29–30).\nA few verses later there's a man who digs a hole and doesn't cover it.\nThis study compares waiting until someone gets hurt with taking care of a danger that you already know about. As you read, look for what each owner knew.",
        asks: [
          ["Look closely", "Read Exodus 21:28–36. What makes the difference between an accident and something that the owner has to answer for?"],
          ["Then and now", "Which safety rules do you live with every day, and what do you think happened before they were made?"],
          ["Think it through", "Why do people put off fixing a danger that they know about?"],
          ["Compare", "What does the law about the roof in Deuteronomy 22 ask people to do, and when do they have to do it?"],
          ["Your own life", "What have you been meaning to fix, or to warn someone about?"],
          ["Pull it together", "What do these laws show you about how much a life is worth to God?"],
        ],
        outside: {
          before: 2,
          title: "The locked door",
          read: "On March 25, 1911, a fire broke out in a clothing factory in New York City, the Triangle Waist Company. It was nearly time to go home. Many of the workers couldn't get out, because a door had been locked to keep them at their work. That day 146 people died. Most of them were immigrant women in their teens and twenties.",
          more: "It wasn't that nobody had known. In 1909, workers had gone on strike, and they had asked for doors that weren't locked and fire escapes that worked. The owners said no to the union. There were a few pails of water in case of fire. The fire department's ladders only reached the sixth floor, and the factory was on the eighth, ninth and tenth.\nThe two owners were put on trial, and the jury found them not guilty.\nBut the city couldn't forget it. New York set up a group to look at thousands of workplaces, and more than twenty new laws came out of it. They were about fires, buildings and the safety of workers, and other states followed.\nExodus 21 asks the very same question about an ox that is known to be dangerous. Had the owner been warned? If he had, and did nothing, then he was responsible for what happened.",
          from: [
            {
              who: "Patrick J. Kiger, HISTORY, March 25, 2019 (updated June 30, 2025)",
              url: "https://www.history.com/articles/triangle-shirtwaist-factory-fire-labor-safety-laws",
            },
            {
              who: "Erin Blakemore, National Geographic, March 25, 2020",
              url: "https://www.nationalgeographic.com/history/article/triangle-shirtwaist-factory-fire-transformed-protections-american-workers",
            },
          ],
        },
        connect: {
          before: 4,
          at: "DEU.22",
          verses: "6-8",
          title: "A railing on the roof",
          read: "In Bible times, many houses had flat roofs. People used them like another room, to work, to talk, or to sleep where it was cool. It was easy to step too close to the edge.\nSo there's a law for anyone who is building a new house. “You are to construct a railing around your roof,” it says, so that nobody falls off and is killed.\nLook at when it has to be done. It's while the house is still being built. Nobody has fallen yet, and maybe nobody ever would have. The verses just before it are about being careful with a mother bird. God cares about small lives, too.",
        },
        side: {
          before: 5,
          title: "After somebody falls, or before",
          read: "We're usually quick to act once something terrible has happened. By then, it's too late for somebody.\nThe owner of the ox had time. People had told him. So had the owners of the factory, because the workers had asked. The man with the railing does it differently. He looks at his own roof and thinks about someone else's child.\nHis is the way to follow. Loving your neighbor isn't only about being kind to him when he's hurt. It's also about the things that he'll never know you did, such as the step you fixed, the door you left unlocked, or the hard talk that you didn't put off. We can't stop everything, and accidents still happen that are nobody's fault. But when we've been warned, God asks us to care enough to do something.",
        },
        live: {
          try: "Fix one thing at home this week that could hurt somebody.",
          pray: "Pray for people who work in dangerous places. Ask God whether there's a warning that you've been putting off.",
        },
      },
    },
    "EXO.34": {
      guide: {
        heading: "Along the way",
        at: "EXO.32",
        verses: "1-14",
        title: "A god they could see",
        quote: "Come, make us gods who will go before us.",
        read: "In Exodus 32 to 34, Moses has been on the mountain for forty days, and the people are tired of waiting. They ask Aaron for a god who will go in front of them. He takes their gold earrings and makes a calf. “Tomorrow shall be a feast to the LORD,” he tells them.\nAbout forty days earlier they'd said that they would do everything that God told them. One of the first things He had told them was not to make an idol.\nWhat follows is hard to read. Moses breaks the stone tablets, and about three thousand people die. But he also begs God for them, and “the LORD relented” from destroying them all. God doesn't leave. He tells Moses His name again, “compassionate and gracious, slow to anger.” He writes the words on new stone.\nThis study compares a god that we can shape with the God who shapes us. As you read, notice what the people wanted, and why they wanted it right then.",
        asks: [
          ["Look closely", "Read Exodus 32:1–14. What reason do the people give for wanting a god, and what does Moses remind God of?"],
          ["Then and now", "What do people hold on to today when God seems slow?"],
          ["Think it through", "Aaron called it “a feast to the LORD.” How can something carry God's name and still not be worship of Him?"],
          ["Compare", "What is Jeroboam afraid of in 1 Kings 12, and how do the calves help him?"],
          ["Your own life", "When have you wanted God to be a little easier to manage?"],
          ["Pull it together", "Which words in Exodus 34:6–7 tell you something that no golden calf could?"],
        ],
        outside: {
          before: 2,
          title: "The silver calf",
          read: "In the summer of 1990, archaeologists at Ashkelon, on the coast of Israel, found a small silver calf. It had its own little house, a pottery shrine. Somebody had put it in the storeroom of a sanctuary, on the slope of the old city wall, sometime around 1600 to 1550 BC.",
          more: "The people of Ashkelon were Canaanites then, and this was before Moses. The leader of the dig, Lawrence Stager, connected the calf with the worship of El or Baal, two of the gods of Canaan. So a calf wasn't something that Israel had to dream up. People in that part of the world had been making them for a long time.\nThat may help us understand what happened at Sinai. When we're frightened, we reach for what is familiar. The people didn't say that they were finished with God. They may have wanted something that they could see and carry, the way that other people did.\nThe Bible doesn't tell us exactly what they were thinking. It does tell us what God thought of it. “How quickly they have turned aside,” He says.",
          from: [
            {
              who: "Lawrence E. Stager, Biblical Archaeology Review, March/April 1991",
              url: "https://cojs.org/when-canaanites-and-philistines-ruled-ashkelon/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1KI.12",
          verses: "25-33",
          title: "Two more calves",
          read: "Hundreds of years later, Israel has split into two kingdoms. Jeroboam is king in the north, and the temple is in the south, in Jerusalem. He's worried. If his people go there to worship, they may go back to the other king, and then they might kill him.\nSo he makes two golden calves, and puts one at each end of his kingdom. “Going up to Jerusalem is too much for you,” he says. Then he uses almost the same words that the people said at Sinai. “Here, O Israel, are your gods, who brought you up out of the land of Egypt.”\nHe picks his own priests, and even his own holiday, “a month of his own choosing.”",
        },
        side: {
          before: 5,
          title: "A god we shape, or the God who shapes us",
          read: "The calf was easy. It came when they wanted it, it looked the way that they wanted it to look, and it never told them no. Jeroboam's calves were good for his kingdom. But a god that we make can't be any wiser than we are, and it can't forgive anybody.\nMoses goes the other way. He doesn't ask for a god who is easier. He says, “Please let me know Your ways,” and he waits to be told.\nHis is the way to follow. God told Moses things that no one would have made up. He forgives sin, and He doesn't pretend that it doesn't matter. When Moses came down from being with Him, his face was shining, and he didn't even know it. He hadn't shaped God. God had changed him.",
        },
        live: {
          try: "When you catch yourself saying “I like to think that God is…,” stop and read Exodus 34:6–7, where He says who He is.",
          pray: "Ask God what Moses asked, “Please let me know Your ways.” Then sit quietly for a minute before you ask for anything else.",
        },
      },
    },
    "EXO.40": {
      guide: {
        heading: "Along the way",
        at: "EXO.40",
        verses: "17-38",
        title: "What no one can carry away",
        quote: "Then the cloud covered the Tent of Meeting, and the glory of the LORD filled the tabernacle.",
        read: "In Exodus 38 to 40, the work is finished. The altar, the basin and the courtyard are made, and someone writes down how much gold, silver and bronze was used. The priests' clothes are sewn. Moses looks at all of it and sees that they've done it just as God had commanded, and he blesses them.\nThen, on the first day of a new year, he sets it up. He hangs the curtains, brings in the table, and lights the lamps. When everything is in its place, the cloud comes down. God's glory fills the tent, and even Moses can't go in.\nThe book began with slaves crying out to God. It ends with God living in the middle of their camp.\nThe gold in that tent was worth a fortune. This study compares holy things that can be carried off with the God who can't be. As you read, notice what the people do when the cloud moves.",
        asks: [
          ["Look closely", "Read Exodus 40:17–38. What happens when Moses finishes the work, and how do the people know when to travel?"],
          ["Then and now", "What objects or buildings remind you of God, and what would it be like to lose them?"],
          ["Think it through", "The tent was beautiful before the cloud came. What did the cloud change?"],
          ["Compare", "What did the people in Jerusalem say about the exiles, and what did God say about them?"],
          ["Your own life", "Think of a place or a season of life that you had to leave. How has God been with you since then?"],
          ["Pull it together", "What did Israel have in the wilderness that no army could take from them?"],
        ],
        outside: {
          before: 2,
          title: "The lampstand on the arch",
          read: "In Rome there's a stone arch that honors the emperor Titus. It was put up after he died in AD 81. On the inside, soldiers are marching in a victory parade, and they're carrying a huge lampstand with seven branches. It's from the temple in Jerusalem, which the Romans destroyed in AD 70.",
          more: "The lampstand in that temple was made long after Moses. Like the one that God described to him in Exodus 25, it had seven lamps.\nThe stone is bare today. In June 2012, a team led by Professor Steven Fine of Yeshiva University scanned the carving and tested it, without touching the marble, for any color that was left. They found traces of yellow ocher on the arms and the base. The lampstand had been painted to look like gold.\n“To see its original golden color again is thrilling,” he said.\nFor people in Rome, that carving said that they had won, and that everything holy had been carried away.\nExodus 40 helps us to answer that. When the lampstand was first set up, the gold wasn't what made the tent holy. God's glory filled it, and no soldier can carry that off.",
          from: [
            {
              who: "Yeshiva University, June 22, 2012",
              url: "https://yu.edu/node/25278",
            },
          ],
        },
        connect: {
          before: 4,
          at: "EZK.11",
          verses: "13-21",
          title: "A sanctuary far from home",
          read: "This is a much older loss. Ezekiel is one of many people from Judah who were taken to Babylon. The temple is still standing, but it's far away. The people who are left in Jerusalem say of the exiles, “They are far away from the LORD.”\nEzekiel cries out to God. Will there be anyone left?\nGod's answer is one of the kindest in the book. He did send them far away, He says, and yet, “for a little while I have been a sanctuary for them in the countries to which they have gone.” They don't have the building. They have Him. And He promises to gather them, and to give them a new heart in place of a heart of stone.",
        },
        side: {
          before: 5,
          title: "The gold, or the glory",
          read: "Soldiers can carry off a lampstand. It happened to Jerusalem more than once. If God had been kept inside the gold, He would have gone with it.\nBut look at the end of Exodus. Moses had every curtain and every lamp in place, and it still wasn't finished until God came. The cloud went where God wanted. When it lifted, the people packed the holy things and followed.\nThat's the way to follow. It's good to love a church building, a family Bible or a seat where you've always prayed. God told Israel to make beautiful things. But hold them loosely, and hold on to Him. The people in Jerusalem had the temple, and they thought that they were the ones who were close to God. The exiles had lost it, and He was already there with them.",
        },
        live: {
          try: "Pray today in a place where you've never prayed before, such as a parking lot, a waiting room or the laundry room.",
          pray: "Thank God for a place where you've met Him. Then thank Him that He isn't only there.",
        },
      },
    },
    "LEV.15": {
      at: "LEV.14",
      guide: {
        heading: "Along the way",
        at: "LEV.14",
        verses: "1-20",
        title: "The way back in",
        quote: "The priest is to go outside the camp to examine him,",
        read: "Leviticus 11 to 15 is one of the harder parts of the Bible to read, so here's some help. These chapters sort things into “clean” and “unclean.” They cover animals that could be eaten, childbirth, skin diseases, mildew, and what comes out of the body.\nUnclean didn't mean that a person had sinned. Having a baby isn't a sin, and neither is a rash. It meant that for now, someone couldn't come to the tent where God lived among them. Often it was over by evening, after a bath.\nThe hardest one was a serious skin disease. That person had to live outside the camp. But chapter 14 is all about what happens when he's well again. There's a whole ceremony just to bring him home.\nThis study compares shutting people out with making a way back in. As you read, notice who goes out to meet the person, and what happens at the end.",
        asks: [
          ["Look closely", "Read Leviticus 14:1–20. What are the steps that bring the person back, and who takes each one?"],
          ["Then and now", "When have you or your town had to keep apart from other people, and what was it like to come back together?"],
          ["Think it through", "Why might someone who is healed still need to be welcomed back?"],
          ["Compare", "What do the ten men in Luke 17 ask for, and what does each of them do afterward?"],
          ["Your own life", "Who has been away from your church or your family for a long time?"],
          ["Pull it together", "What does it tell you about God that He gave as much attention to the return as to the rule?"],
        ],
        outside: {
          before: 2,
          title: "Forty days",
          read: "The word “quarantine” comes from “quaranta,” the Italian word for forty. When the plague was killing people all over Europe, the port of Dubrovnik began to make travelers wait before they could come in. That was in 1377, and it's the first time that we know of. Venice kept ships waiting for forty days.",
          more: "In 1423, Venice opened the first permanent hospital for plague, on an island. Eugenia Tognotti, a historian who has written about all this, says that nobody knows for sure why it was forty days. It may have come from an old idea about medicine, or from the forty days that Jesus spent in the desert.\nKeeping sick people apart may have saved lives. But she also tells about the harm that it did. Armed guards stood on the roads. Strangers, Jewish people and people with leprosy were kept out of some cities, sick or not. It was often the poor who were locked up, and people were so afraid of it that they ran away.\nLeviticus doesn't tell us that its rules were given for health. It says that they had to do with God's tent. But it does share a question with those cities. When someone has had to go outside, how do they get back in?",
          from: [
            {
              who: "Eugenia Tognotti, Emerging Infectious Diseases, February 2013",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3559034",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.17",
          verses: "11-19",
          title: "Ten men at a distance",
          read: "Outside a village, ten men with leprosy see Jesus. They stop “at a distance,” and they have to shout. “Jesus, Master, have mercy on us!”\nHe tells them, “Go, show yourselves to the priests.” That's straight out of Leviticus 14. The priest is the one who can say that they're clean, so that they can go home. They aren't healed yet when He says it. It happens as they walk.\nOne of them turns around. He's a Samaritan, a foreigner. He praises God with a loud voice and falls down at Jesus' feet to thank Him. He isn't at a distance anymore. Jesus asks where the other nine are.",
        },
        side: {
          before: 5,
          title: "A closed gate, or a way home",
          read: "It's easy to make a rule about who has to stay out. It takes more work to plan for the day that they come back.\nGod planned for it. The sick person didn't have to find his own way in. The priest went out to him. There was a bird set free over the open field, a bath, clean clothes and oil on his head. The priest also made offerings “to make atonement for him,” and then “he will be clean.” Everyone would know that he was home.\nJesus did even more. He went out to people like that, and He healed them. Hebrews 13:12 says that He Himself “suffered outside the city gate.”\nThat's the way to follow. Sometimes people have to be apart for a while, for good reasons. But we can be the ones who watch the road, and who go out to meet them.",
        },
        live: {
          try: "Call or write to someone who has been sick at home or away for a while. Tell them that they're missed.",
          pray: "Name someone who feels far away. Ask God to show you how to make it easier for them to come back.",
        },
      },
    },
    "LEV.25": {
      guide: {
        heading: "Along the way",
        at: "LEV.25",
        verses: "8-17",
        title: "The verse on the bell",
        quote: "So you are to consecrate the fiftieth year and proclaim liberty in the land for all its inhabitants.",
        read: "Leviticus 21 to 25 is about people and times that are set apart for God. In 21 and 22 there are rules for the priests and for the offerings. Chapter 23 is Israel's calendar, from the Passover to the Feast of Tabernacles. In chapter 24, a man curses God's name and is put to death, and the same law is given for the foreigner and the native.\nChapter 25 gives the land a rest every seventh year. Then, after forty-nine years, a horn sounds through the whole country. It's the Jubilee. Families go back to land that they had to sell. Israelites who sold themselves because they were poor go home free.\nGod gives His reason. “The land must not be sold permanently, because it is Mine.” The people are His, too.\nIt's honest to say that this freedom had a limit. The chapter lets Israelites keep people from other nations as slaves for life (25:44–46).\nThis study compares saying “liberty” with really setting people free. As you read, notice who goes home in the Jubilee.",
        asks: [
          ["Look closely", "Read Leviticus 25:8–17 and 25:39–43. What happens when the horn sounds, and what reason does God give?"],
          ["Then and now", "What fine words about freedom or fairness do people hang on their walls today, and where are they hard to live up to?"],
          ["Think it through", "What would it change in a country if nobody could lose their family's land forever?"],
          ["Compare", "In Jeremiah 34, what do the people promise, and what do they do afterward?"],
          ["Your own life", "What good promise have you made that you're tempted to take back?"],
          ["Pull it together", "What does the Jubilee show you about what God wants for people who have lost everything?"],
        ],
        outside: {
          before: 2,
          title: "Before it was the Liberty Bell",
          read: "In 1751, Isaac Norris ordered a bell for the Pennsylvania State House in Philadelphia. He chose a verse to go around the top. “Proclaim Liberty Throughout All the Land Unto All the Inhabitants thereof.” It's Leviticus 25:10. For many years it was only the State House bell.",
          more: "Slavery was still going on in much of the country. Then people who were working to end it read what was on the bell. All the land. All the inhabitants. It said just what they were trying to say.\nIn 1835 a paper called The Anti-Slavery Record gave it a new name, the Liberty Bell. It took years for the name to catch on. By 1846 the bell was cracked for good, and it couldn't be rung.\nLater, women who were asking for the right to vote had a copy made, and they took it all over Pennsylvania in 1915. They called it the Justice Bell, and they kept it silent until women could vote, in 1920.\nIn Leviticus, the Jubilee horn meant that people really went home free. On the bell, the same words were there while people were still slaves. The verse kept asking the country to do what it said.",
          from: [
            {
              who: "National Park Service, “The Liberty Bell,” updated July 2, 2026",
              url: "https://www.nps.gov/inde/learn/historyculture/stories-libertybell.htm",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JER.34",
          verses: "8-17",
          title: "They took it back",
          read: "It's hundreds of years after Leviticus. King Zedekiah and the people of Jerusalem make a covenant to let their Hebrew slaves go free. They make it in God's own house, and they do it. For a little while, people are free.\nThen they change their minds. They go and take the same men and women back, and force them to be slaves again.\nGod had been pleased when they let them go. Now He says that they have profaned His name. “You have not proclaimed freedom, each man for his brother and for his neighbor.” So He turns their own word around. “So now I proclaim freedom for you,” He says, freedom “to fall by sword, by plague, and by famine!”",
        },
        side: {
          before: 5,
          title: "The word, or the deed",
          read: "The people in Jeremiah's time knew the word “liberty.” They had even proclaimed it. It cost them something, and then they wanted it back.\nIn Leviticus, God puts the freedom on the calendar. The date is coming whether the owner is in the mood or not. The horn sounds on the Day of Atonement, the same day that the people are forgiven. Then they are to let others go.\nThat's the way to follow. God cares about what happens to the person at the end of our fine words.\nJesus once read aloud from Isaiah in the synagogue. He said that He had been sent “to proclaim liberty to the captives” (Luke 4:18). He didn't take it back, though it cost Him His life. When we make a good promise, we can ask Him to help us keep it on the day that it starts to cost us.",
        },
        live: {
          try: "Think of one promise you've let slide. Do one thing this week to keep it.",
          pray: "Thank God for the freedom that He keeps on giving. Ask Him to make you someone whose word is good.",
        },
      },
    },
    "NUM.25": {
      at: "NUM.24",
      guide: {
        heading: "Along the way",
        at: "NUM.23",
        verses: "7-12",
        title: "A word that wasn't for sale",
        quote: "How can I curse those whom God has not cursed? How can I denounce those whom the LORD has not denounced?",
        read: "Israel has come almost to the Jordan River. Balak, the king of Moab, is afraid. He has seen what happened to the kings next to him. So he sends for a man named Balaam, who's famous for his blessings and curses, and he offers to pay him well.\nGod tells Balaam that he mustn't curse these people, because they're blessed. The second time, God lets him go, but only to say what He tells him. Still, God is angry as he goes, and an angel stops him on the road. Then he stands on a hill and opens his mouth, and a blessing comes out. Balak takes him to another hill, and then to a third. It's a blessing every time.\nIn chapter 25 Israel's men fall into sexual sin with women of Moab, and they bow down to their gods. God is angry, and a plague kills 24,000. It stops when the priest Phinehas kills a man and a woman who are sinning openly, and God says that this turned His anger away. Numbers 31:16 says that Israel's sin came from Balaam's advice.\nThis study compares words that can be bought with the word of God, which can't. As you read, notice how many times Balak tries.",
        asks: [
          ["Look closely", "Read Numbers 23:7–12. What does Balak want to pay for, and why can't Balaam give it to him?"],
          ["Then and now", "Where do you see people today being paid to say what someone wants to hear?"],
          ["Think it through", "Balaam spoke God's words, and he still did great harm. What does that tell you about a gifted speaker?"],
          ["Compare", "What does Simon want to buy in Acts 8, and what does Peter tell him to do?"],
          ["Your own life", "When have you been tempted to change what you say in order to be liked or paid?"],
          ["Pull it together", "What has God said that you can count on, no matter who says something else?"],
        ],
        outside: {
          before: 3,
          title: "Balaam's name on a wall",
          read: "On March 17, 1967, workers were digging at Deir Alla in Jordan. One of them, Ali Abdul-Rasul, saw traces of letters on some pieces of plaster. When the pieces were put together, they told about something that was shown in the night to “Balaam son of Beor, a seer of the gods.”",
          more: "That's the same name as the man in Numbers 22. The writing was done around 800 BC, long after the time that Numbers tells about. In this story many gods come together, and Balaam finds out that a disaster is on the way.\nIt isn't the story that's in the Bible. Nathan Steinmeyer, who writes about archaeology, says that it doesn't prove that Balaam lived. But it shows that people on that side of the river were still telling stories about him hundreds of years later.\nSo Balaam's name was a big one. Moab's king knew what he was doing when he sent for him. If anybody's words could be bought to stop Israel, his could.\nThat makes Numbers 23 stronger. A famous seer, with a rich reward waiting, stood up over God's people, and he couldn't curse them. The plaster remembers a man who saw things. Numbers tells us about the God who decided what he could say.",
          from: [
            {
              who: "Nathan Steinmeyer, Bible History Daily, November 4, 2022",
              url: "https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/balaam-son-of-beor-part-three/",
            },
            {
              who: "Livius, on the Deir Alla inscription of about 800 BC, read December 2026",
              url: "https://www.livius.org/sources/content/deir-alla-inscription?level=3",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.8",
          verses: "9-24",
          title: "Your silver",
          read: "Simon has made people in Samaria wonder for a long time with his magic. They call him “the Great Power.” Then Philip comes and tells them about Jesus. They believe, and they're baptized, and Simon is, too.\nPeter and John come and lay their hands on people, and they receive the Holy Spirit. Simon is watching. He gets out his money. “Give me this power as well,” he says.\nPeter is very plain with him. “May your silver perish with you, because you thought you could buy the gift of God with money!”\nBut he doesn't stop there. He tells Simon to repent, and to pray. And Simon asks them to pray for him.",
        },
        side: {
          before: 5,
          title: "For sale, or freely given",
          read: "Balak thought that anything could be had for the right price. So did Simon. They weren't unusual. People had always paid for luck, and for a word from the gods.\nBut God's blessing wasn't on the market. Nobody paid Him to bless Israel, and nobody could pay Him to stop. He'd given His word to Abraham long before.\nHis word is the one to trust. It isn't for sale, and that means that nobody can buy it out from under you.\nBalaam is a warning, too. He knew what God had said, and he said it well, and then he helped to lead people away. Second Peter says that he “loved the wages of wickedness” (2 Peter 2:15). We can speak true words and still need a true heart. That can't be bought either, but God gives it to those who ask.",
        },
        live: {
          try: "Find one promise of God that you can say from memory. Say it when someone tells you that you're not worth much.",
          pray: "Thank God that He can't be paid to change His mind about you. Ask Him to make your words and your heart match.",
        },
      },
    },
    "DEU.30": {
      outside: {
        title: "How kings made promises",
        read: "When a great king of the Hittites made a treaty with a smaller king, it often followed a pattern. First came the story of what the great king had done. Then came what he expected, a list of witnesses, and blessings and curses. Those treaties were written in what is now Turkey, more than three thousand years ago. Deuteronomy has many of the same parts.",
        more: "What does that prove? Scholars don't agree. Some think that it points to an early date for Deuteronomy. More of them, says Yitzhaq Feder, see a closer match with treaties from Assyria, hundreds of years later. He points out a difference in tone. The Assyrian ones have no story and no blessings, and they work by fear. The Hittite ones start with what has already been given. So does Moses.",
        by: "Yitzhaq Feder teaches at the University of Haifa.",
        from: [
          {
            who: "Yitzhaq Feder, TheTorah.com, March 4, 2014",
            url: "https://www.thetorah.com/article/significance-of-hittite-treaties-for-torah-judaism",
          },
        ],
      },
      asks: [
        ["Compare", "Moses tells what God has done before he says what God asks. What would change if he did it the other way around?"],
        ["Look closely", "A treaty called on gods as its witnesses. Whom does Moses call in 30:19? Why those two, do you think?"],
      ],
      live: "Before you ask somebody for something today, tell them one thing you're thankful to them for.",
    },
    "JOS.8": {
      at: "JOS.6",
      outside: {
        title: "A pile of stones on Mount Ebal",
        read: "Joshua built an altar on Mount Ebal, says 8:30. In 1980 an archaeologist named Adam Zertal was walking over that mountain, looking for old sites, and found a large stone structure. He dug there for years, and came to believe that it was Joshua's altar.",
        more: "Another scholar thought it was a watchtower, and the argument grew loud. Where has it ended up? Aren Maeir, an archaeologist himself, says that most scholars don't accept that it's Joshua's altar. But most do agree that early Israelites came there to worship. The stones can't tell us who laid them. They do show people meeting God on that mountain, very early on.",
        by: "Aren Maeir is an archaeologist at Bar-Ilan University in Israel.",
        from: [
          {
            who: "Aren Maeir, Biblical Archaeology Society, August 1, 2013",
            url: "https://www.biblicalarchaeology.org/reviews/the-iron-age-i-structure-on-mt-ebal/",
          },
        ],
      },
      asks: [
        [
          "Weigh it",
          "Zertal hoped to find one thing, and others were sure that he hadn't. How can what we hope for change what we see? How do you guard against it?",
        ],
        ["Look closely", "Who is there to hear the law in 8:33–35? Why might the writer name each group?"],
      ],
      live: "Read a few verses out loud today to somebody, or to yourself.",
    },
    "JOS.12": {
      at: "JOS.9",
      outside: {
        title: "Who burned Hazor?",
        read: "Joshua 11 says that Israel burned only one of the northern cities: Hazor, the biggest of them. Archaeologists have found that it did burn. Statues of gods and kings lay smashed in the ruins, some of them on purpose. Who did it? Amnon Ben-Tor, who led the digging, went through the suspects one at a time.",
        more: "Egyptians? They'd hardly have broken statues of their own kings. People from the sea? None of their pottery is there. Another Canaanite city? None nearby seemed strong enough. That leaves Israel, which he didn't rule out. Yigael Yadin, who dug there before him, was sure of it. Others think that the story in Joshua was written much too late to go by. The ashes are real. The name of whoever lit the fire isn't on them.",
        from: [
          {
            who: "Abraham Rabinovich and Neil Asher Silberman, Archaeology, May/June 1998",
            url: "https://archive.archaeology.org/9805/abstracts/hazor.html",
          },
        ],
      },
      asks: [
        ["Weigh it", "Two people can look at the same ashes and tell different stories. What would you need to see to be sure?"],
        [
          "Hard questions",
          "These chapters are about war, and cities where nobody was left alive. What do you do with parts of the Bible that trouble you?",
        ],
      ],
      live: "Pray today for people in a place where there is war. Look up its name first.",
    },
    "JDG.8": {
      outside: {
        title: "Five letters on a jug",
        read: "Judges says that Gideon had a second name, Jerubbaal (7:1). In 2021, archaeologists showed three broken pieces of a small jug from Khirbet al-Ra'i, in the south of Israel. Five letters are written on it in ink, about 3,100 years old. They read them as “Jerubbaal.”",
        more: "Was it Gideon's? The people who found it say, “We cannot tell whether he owned the vessel.” He lived a good way north of there. Christopher Rollston, who studies old writing, thinks that they've read the name correctly. Haggai Misgav isn't so sure. Part of the writing is missing, he says, and the first letter could be read another way. What it may show is that, in the time of the judges, there was somebody who had that name.",
        by: "Amanda Borschel-Dan reported this for The Times of Israel.",
        from: [
          {
            who: "Amanda Borschel-Dan, The Times of Israel, July 12, 2021",
            url: "https://www.timesofisrael.com/five-letter-inscription-inked-3100-years-ago-may-be-name-of-biblical-judge/",
          },
        ],
      },
      asks: [
        [
          "Then and now",
          "What small thing of yours might someone find long from now? What would they guess about you, and what would they get wrong?",
        ],
        ["Look closely", "Look at how Gideon got the name in 6:25–32, and at what he makes in 8:24–27. What has happened to him in between?"],
      ],
      live: "Write your name, and one thing God has done for you, on something you'll keep.",
    },
    "JDG.12": {
      at: "JDG.11",
      outside: {
        title: "Say this word",
        read: "At the river, the men of Gilead test everyone who wants to cross. Say “Shibboleth.” People from Ephraim can't make the “sh” sound, and it costs them their lives. The word itself is harmless. It means an ear of wheat, or perhaps a strong current of water, which would fit the place.",
        more: "During the Second World War, the Dutch did something like it. They asked people to say the name of a seaside town, Scheveningen, because Germans had trouble getting it right. In English, a “shibboleth” has come to mean a pet saying that people repeat. But in Judges it isn't used on a foreign enemy. Both sides belong to Israel, and a sound is the only way to tell them apart.",
        by: "The Forward's language columnist wrote for many years under the pen name Philologos.",
        from: [
          {
            who: "Philologos, The Forward, April 13, 2007",
            url: "https://forward.com/news/10474/an-ancient-shibboleth/",
          },
        ],
      },
      asks: [
        ["Then and now", "What small things do people use today to tell who is “one of us”: an accent, a word, a brand, a yard sign?"],
        ["Compare", "Ephraim complains to Gideon in 8:1–3 and to Jephthah in 12:1–6. How does each of them answer? What comes of it?"],
      ],
      live: "Talk with somebody whose accent isn't like yours, and ask where home is.",
    },
    "RUT.4": {
      outside: {
        title: "A farmer's year on a stone",
        read: "In 1908 a small slab of limestone was found at Gezer, west of Jerusalem. You could hold it in one hand. Someone had scratched the farmer's year on it, about three thousand years ago: two months of olives, two of planting, a month for barley, then a month of “harvest and festivity.” A name is in the corner: Abiyah.",
        more: "What was it for? Marek Dospěl gives three guesses: a farmer's almanac, a writing exercise, or a blessing for the crops. Nobody knows. But it shows what people counted time by. Ruth and Naomi came home “at the beginning of the barley harvest,” and everything in the book happens in the few weeks after that.",
        from: [
          {
            who: "Marek Dospěl, Bible History Daily, August 12, 2026",
            url: "https://www.biblicalarchaeology.org/daily/biblical-artifacts/inscriptions/the-gezer-calendar/",
          },
        ],
      },
      asks: [
        ["Then and now", "Their year was told by crops. By what do you tell yours: school, paydays, holidays, seasons?"],
        ["Look closely", "Follow the harvest through the book (1:22, 2:23, 3:2). What changes for Naomi while the grain comes in?"],
      ],
      live: "Write your own year in seven short lines, the way Abiyah did.",
    },
    "1SA.3": {
      outside: {
        title: "What was left at Shiloh",
        read: "Archaeologists have dug at Shiloh for years, looking for signs of the place where Hannah prayed. In the 1980s Israel Finkelstein found a great heap of animal bones there. They came from young animals, many with marks of burning or cutting, and most were from the right side. In Leviticus 7, the right thigh is the priest's share.",
        more: "Scott Stripling, who digs there now, thinks that it fits the Bible well. Finkelstein didn't read it that way. He dated the bones to a time before Samuel, and thought that they came from Canaanite worship. In 2019 Stripling's team also found a stone horn from the corner of an altar. People have been bringing gifts to that hill for a very long time.",
        from: [
          {
            who: "John Burger, Aleteia, November 2, 2019",
            url: "https://aleteia.org/2019/11/02/excavation-at-site-of-ancient-shiloh-offers-evidence-for-biblical-accounts",
          },
        ],
      },
      asks: [
        ["Weigh it", "Two archaeologists look at the same bones and tell two stories. What would you want to know before you chose between them?"],
        ["Look closely", "How do Eli's sons treat the offerings in 2:12–17? How is that different from what Hannah brings?"],
      ],
      live: "Go somewhere people have prayed for a long time, even just to sit for five minutes.",
    },
    "1SA.7": {
      outside: {
        title: "Where did the Philistines come from?",
        read: "In the Bible the Philistines are simply the enemy down on the coast. Scientists have now read the DNA of ten people buried at Ashkelon, one of their cities. Four of them were babies, laid to rest under the floors of houses more than three thousand years ago. Those babies carried traces of southern Europe.",
        more: "That fits with an old idea, that the Philistines came over the sea when their own world was falling apart. In people buried there later, that European trace is almost gone, because families had married their neighbors. The scientists say that it's too early to name one home country, and ten people is a small group.",
        from: [
          {
            who: "Bruce Bower, Science News, July 3, 2019",
            url: "https://www.sciencenews.org/article/ancient-dna-origins-philistines-bible-europe-israel",
          },
        ],
      },
      asks: [
        ["Think it through", "The enemy in this story buried their babies close to home. Does knowing that change how you read these chapters? How?"],
        [
          "Look closely",
          "What do the Philistines understand about God in 6:1–9? How does it compare with what Israel had thought about the ark in 4:3?",
        ],
      ],
      live: "Learn one new thing today about where a neighbor's family came from.",
    },
    "1SA.31": {
      outside: {
        title: "Looking for Ziklag",
        read: "When David and his men came home to Ziklag, it had been burned down. In 2019 archaeologists said that they may have found it, at a place called Khirbet a-Ra'i, in the hills southwest of Jerusalem. A Philistine town had stood there first. A later village from about David's time ended in a great fire, with nearly a hundred jars left in it.",
        more: "Is it really Ziklag? No sign with a name has turned up. The people who dug there say that the name, the history and the map all fit. Over the years, eleven other places have been suggested, and they think that none of those fit as well. Many towns burned in those days, so it's a good guess, and still a guess.",
        from: [
          {
            who: "JNS and Israel Hayom, July 8, 2019",
            url: "https://www.israelhayom.com/2019/07/08/archaeologists-announce-discovery-of-the-biblical-city-of-ziklag/",
          },
          {
            who: "Strata, volume 37, 2019 (summary)",
            url: "https://cris.huji.ac.il/en/publications/was-khirbet-al-rai-ancient-ziklag-4/",
          },
        ],
      },
      asks: [
        ["Weigh it", "What would it take for you to say, “Yes, that's the place”? Does it matter to your faith whether they're right?"],
        ["Look closely", "In 30:6 David is as heartbroken as his men, and they turn on him. What does he do first? What does he do next?"],
      ],
      live: "Find Ziklag on a Bible map, and see how far David was from Bethlehem.",
    },
    "1KI.22": {
      outside: {
        title: "A king two inches tall",
        read: "In 2017 a volunteer at a dig in the far north of Israel found a little head, two inches high. It's a man with a careful beard, long hair and a striped band around it, made of a shiny, glasslike material. He was made in the 800s B.C., when Ahab was king.",
        more: "Whom does it show? The diggers think that it was a real person, and probably an important one. Ahab is on their list, and so are Jehu, two kings of Damascus and a king from the coast. The town was near the border, so it could be any of them. Someone once went to a lot of trouble over this face, and today nobody can say whose it is.",
        from: [
          {
            who: "Robin Ngo, Bible History Daily, June 15, 2018",
            url: "https://www.biblicalarchaeology.org/daily/news/iron-age-royal-abel-beth-maacah/",
          },
          {
            who: "Ilan Ben Zion, The Times of Israel, June 9, 2018",
            url: "https://www.timesofisrael.com/rare-sculpted-head-of-mystery-biblical-king-found-in-northern-israel/",
          },
        ],
      },
      asks: [
        ["Then and now", "Kings had their faces made to be remembered. What do people do for that today? How long do you think it lasts?"],
        ["Look closely", "Ahab dresses up as somebody else in 22:30. What was he hoping for? What happens?"],
      ],
      live: "Write a name on the back of one old family photo, so that somebody will know.",
    },
    "2KI.5": {
      outside: {
        title: "The other king's side of the story",
        read: "2 Kings 3 names a king of Moab: Mesha. In 1868 a black stone turned up in Dhiban, in what is now Jordan, and it was Mesha talking. Omri of Israel had oppressed Moab for a long time, he says. Then his god Chemosh helped him to win the towns back.",
        more: "The stone nearly didn't make it. People quarreled over it, and it was broken to pieces, but a copy had already been made, and the pieces were put together again. It names Omri, and it names the LORD. Mesha leaves out the campaign in 2 Kings 3, and the Bible leaves out the towns that Mesha took. Each side tells its own part.",
        by: "William Brown writes for World History Encyclopedia. The stone is in the Louvre, in Paris.",
        from: [
          {
            who: "William Brown, World History Encyclopedia, February 11, 2019",
            url: "https://www.worldhistory.org/Moabite_Stone_%5BMesha_Stele%5D/",
          },
        ],
      },
      asks: [
        ["Weigh it", "Mesha tells what he won and skips the rest. Where do you see that today? How do you find out the other half?"],
        ["Look closely", "How does the battle in 2 Kings 3 end, in verses 26 and 27? What questions does the writer leave open?"],
      ],
      live: "Think of an old quarrel. Tell yourself the story once from the other person's side.",
    },
    "2KI.12": {
      outside: {
        title: "Is this what Jehu looked like?",
        read: "A tall black stone from Assyria, found in 1846, stands in London today. In one of its small carved pictures, a man crouches at the feet of King Shalmaneser. The words above him call him Iaua, of the house of Omri, and list his gifts: silver, gold, a golden bowl. Scholars believe that he is Jehu, king of Israel.",
        more: "The picture tells of the year 841 B.C., close to the beginning of his reign. The Bible doesn't mention this moment at all. And there's something odd about the caption. Jehu wasn't from Omri's family. He's the one who wiped it out. To the Assyrians, it seems, any king of Israel belonged to “the House of Omri.”",
        by: "Jonathan Taylor wrote this for a website about the ancient city of Nimrud, where the stone stood.",
        from: [
          {
            who: "Jonathan Taylor, The Nimrud Project, 2019",
            url: "https://oracc.museum.upenn.edu/nimrud/livesofobjects/blackobelisk/",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "In 2 Kings 9 and 10 everyone is afraid of Jehu. On the stone he's the one bowing. What do you learn from having both pictures?",
        ],
        ["Look closely", "Read 10:28–31. What did Jehu do well, and what did he leave alone? How does the writer sum up his heart?"],
      ],
      live: "Ask someone what you were like ten years ago. Listen to the whole answer.",
    },
    "2KI.17": {
      outside: {
        title: "Names on an Assyrian list",
        read: "“The king of Assyria captured Samaria and carried away the Israelites,” says 2 Kings 17:6, and it names the places: Halah, Gozan and the cities of the Medes. What happened to them there? Karen Radner, a historian, has looked for them in Assyria's own letters and lists. She found some.",
        more: "King Sargon claims that he took 27,280 people. Families were moved together, with what they owned, because he wanted them to settle and work. One list has thirteen chariot commanders from Samaria, and two of their names have God's name in them. Another man from Samaria shows up in Gozan in 700 B.C., selling a bathhouse. We call them the lost tribes. They were people with jobs and neighbors.",
        by: "Karen Radner is a historian of the ancient Near East in Munich.",
        from: [
          {
            who: "Karen Radner, in The Last Days of the Kingdom of Israel, 2018",
            url: "https://epub.ub.uni-muenchen.de/58863/1/Radner_Lost_tribes_of_Israel_BZAW_511_2018.pdf",
          },
        ],
      },
      asks: [
        [
          "Then and now",
          "Some of those men worked for the king who took their home, and kept names that remembered God. What do people today hold on to when they have to start over somewhere?",
        ],
        ["Look closely", "The writer stops the story to explain it (17:7–17). Which reasons does he repeat?"],
      ],
      live: "Say hello to someone who has moved here from far away, and ask what they miss.",
    },
    "2KI.23": {
      outside: {
        title: "A small name from a burned building",
        read: "In a burned building in the oldest part of Jerusalem, archaeologists found a bit of clay that had once sealed a document. It has two lines on it: “(Belonging) to Nathan-Melek, Servant of the King.” The building burned in the sixth century B.C. The letters are from the years around King Josiah.",
        more: "Now read 2 Kings 23:11. When Josiah clears the horses of the sun god out of the temple, the writer mentions that they stood near the room of an official named Nathan-melech. It's the only time the Bible names him. Is it the same man? There's no way to be sure, says Megan Sauter, but it's possible.",
        from: [
          {
            who: "Megan Sauter, Bible History Daily, April 16, 2019",
            url: "https://www.biblicalarchaeology.org/daily/biblical-artifacts/artifacts-and-the-bible/nathan-melek-servant-of-the-king/",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "Fire destroyed the papers and baked the seal, so the smallest thing lasted. What small thing of yours might outlast the big ones?",
        ],
        ["Look closely", "How many places does Josiah clean out in 23:4–14? What does the list tell you about how things had been for years?"],
      ],
      live: "Find a place on your phone or in a drawer that needs clearing out, and do it.",
    },
    "2KI.25": {
      outside: {
        title: "Oil for the king of Judah",
        read: "Over a hundred years ago, a German team digging in Babylon found a room full of clay tablets. They were lists of who got food and oil: a carpenter, and people from Tyre, Egypt and Greece. One name comes up more than once. It's Jehoiachin, king of Judah, with ten measures of oil for him and two and a half for his five sons.",
        more: "So this king, who was eighteen when he was taken away, was alive in Babylon, and someone was feeding him and his children. The Bible's last lines about him come from much later, when a new king lets him out of prison and gives him a seat at the table. Matthew lists him, under the name Jeconiah, in the family of Jesus.",
        from: [
          {
            who: "Jona Lendering, Livius.org, 2015, updated October 12, 2020",
            url: "https://www.livius.org/articles/person/jehoiachin-in-babylonia/",
          },
          {
            who: "Bryan Windle, Bible Archaeology Report, November 13, 2020",
            url: "https://biblearchaeologyreport.com/2020/11/13/king-jehoiachin-an-archaeological-biography/",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "Somebody wrote those lists to keep track of oil. What do they tell you that the writer of Kings might have been glad to know?",
        ],
        ["Connect it", "Compare the last four verses of 2 Kings with God's promise in 2 Samuel 7:16. Why do you think the book ends here?"],
      ],
      live: "Set one more place at your table this week, and fill it.",
    },
    "1CO.10": {
      outside: {
        title: "The meat market had a name on it",
        read: "When Paul wrote “Eat anything sold in the meat market,” he used the ordinary word for a real place. Pieces of two Latin inscriptions found at Corinth tell us that the city had one, with a part for fish. A well-off family paid for the building, probably around the time that Jesus was born.",
        more: "David Gill, who studied the inscriptions, says that we can't be sure where in the city it stood. It has long been thought that Christians could buy meat there that had first been offered to an idol. So this wasn't a question for scholars. It came up when someone went shopping, and again when a neighbor asked them to supper.",
        from: [
          {
            who: "David W. J. Gill, Tyndale Bulletin, 1992",
            url: "https://tyndalebulletin.org/article/31655-the-meat-market-at-corinth-1-corinthians-10-25.pdf",
          },
        ],
      },
      asks: [
        [
          "Then and now",
          "Theirs was a question about meat. Where do people of good conscience land in different places today, and still have to eat together?",
        ],
        ["Look closely", "Paul says go ahead in 10:25 and 10:27, then don't in 10:28. What changed between the two?"],
      ],
      live: "This week, let someone else's conscience decide something small, such as what's served or what's on, without making a point of it.",
    },
    "1CO.14": {
      outside: {
        title: "What they saw in a mirror",
        read: "Mirrors in Bible times weren't glass. They were small disks of metal, such as brass or silver, polished until they shone. You could make out a face, but not nearly as sharply as in a mirror today. Jonathan Lipnick thinks that this is what Paul had in his hand, so to speak, when he wrote chapter 13.",
        more: "“Now we see but a dim reflection as in a mirror; then we shall see face to face.” It's a humble thing to say to a church full of people who were sure of what they knew. Paul counts himself in: “Now I know in part.” What he's certain of is that he is known already, all the way through.",
        by: "Jonathan Lipnick teaches at the Israel Institute of Biblical Studies.",
        from: [
          {
            who: "Jonathan Lipnick, Israel Institute of Biblical Studies, December 31, 2016",
            url: "https://israelbiblicalstudies.com/blog/category/holy-land-studies/glass-the-bibles-transparent-gold/",
          },
        ],
      },
      asks: [
        ["Think it through", "How would an argument go differently if both people began with “I know in part”?"],
        ["Connect it", "Put 13:12 next to 8:1–3. What does Paul say in both places about knowing, and about being known?"],
      ],
      live: "Once this week, say “I could be wrong about that,” and mean it.",
    },
    "1CO.16": {
      outside: {
        title: "I pray that you are well in the Lord",
        read: "The oldest known letter by a Christian in his own hand, outside the Bible, is in Basel, Switzerland. It was written in Egypt in the 230s, from Arrianus to his brother Paulus. He passes on family news, and asks for some of the best fish sauce. Then he signs off, wishing his brother well “in the Lord.”",
        more: "That ending, shortened in a way only Christians used, gives him away. So does the name. Hardly anyone was called Paulus then, so Sabine Huebner thinks that their parents named him for the apostle. Paul's own letter ends in much the same way: travel plans, names, friends who “greet you warmly in the Lord,” and a last line in his own hand (16:19–21).",
        by: "Sabine Huebner is a professor of ancient history at the University of Basel.",
        from: [
          {
            who: "University of Basel, July 11, 2019",
            url: "https://www.eurekalert.org/news-releases/841581",
          },
        ],
      },
      asks: [
        ["Then and now", "If someone found your messages from this week in 1,800 years, what could they tell about your faith?"],
        [
          "Weigh it",
          "Chapter 15 is about death and life forever, and chapter 16 is about travel plans and friends. What does it say to you that Paul put both in one letter?",
        ],
      ],
      live: "Write a real letter to a friend. Put in some ordinary news, and one line of prayer for them.",
    },
    "GAL.4": {
      outside: {
        title: "A new father, and the old debts gone",
        read: "“Adoption” meant something particular to people who lived under Roman law. Craig Keener explains that it was a way to pass on a family's name and property. The person adopted left the old family behind. Old debts were canceled. By law, he now stood where a child by birth would stand, and he was the heir.",
        more: "There was one more difference. A child came by birth, but an heir by adoption was picked. The ceremony even acted out a sale and a buying back, a little like the freeing of a slave. Paul's readers knew that world. He tells them, “you are no longer a slave, but a son; and since you are a son, you are also an heir through God” (4:7).",
        by: "Craig Keener is a New Testament scholar who writes about the Bible's background.",
        from: [
          {
            who: "Craig Keener, craigkeener.com, January 4, 2021",
            url: "https://craigkeener.com/a-closer-look-adoption/",
          },
        ],
      },
      asks: [
        ["Look closely", "Follow 4:1–7 in order. What does each person in it do: the Father, the Son, the Spirit, and the child?"],
        [
          "Think it through",
          "The Galatians were being told that they had more to do before they really belonged. How does this picture answer that?",
        ],
      ],
      live: "Read 4:6–7 out loud with your own name in it.",
    },
    "EPH.3": {
      outside: {
        title: "The temple down the road",
        read: "In Ephesus, “temple” meant one thing first. The temple of Artemis was one of the seven wonders of the world. A Roman writer of Paul's century, Pliny the Elder, said that it was all marble, about 450 feet long, with columns 60 feet high. The spaces between the front columns were wide enough to show the huge statue inside.",
        more: "A British team found what was left in 1869. Today there's a foundation, a wall and an altar. In Paul's day it was whole, and he wrote about another building: one made of people, with Jesus as the cornerstone, where strangers have become family. That one, he says, “grows into a holy temple in the Lord” (2:21).",
        from: [
          {
            who: "Jarrett A. Lobell, Archaeology Magazine, November/December 2025",
            url: "https://archaeology.org/issues/november-december-2025/collection/temple-of-artemis-at-ephesus/secrets-of-the-seven-wonders/",
          },
        ],
      },
      asks: [
        ["Imagine it", "You walk past that temple every day, and your church meets in a house. How might 2:19–22 sound to you?"],
        ["Then and now", "What do people build now to show what matters most to them? What will be left of it?"],
      ],
      live: "Think of one person who is a stone near you in that building. Tell them what they hold up.",
    },
    "EPH.6": {
      outside: {
        title: "One shield is left",
        read: "Of all the big shields that Roman legions carried, only one is known to have survived. It was found in Syria, at Dura-Europos, a town with a Roman garrison that was abandoned around the year 256. Sand and mud covered it, and that saved it. It was in pieces, and they've been put back together at Yale.",
        more: "It's made of wood and rawhide, and it's painted: an eagle, a lion, and winged figures of Victory. It's about two hundred years younger than this letter, so it only gives us an idea of what Paul's readers might have pictured. He wrote about a shield while he was “an ambassador in chains” (6:20), so he had likely seen a soldier up close.",
        from: [
          {
            who: "Oscar Sweeting, Yale News, February 21, 2025",
            url: "https://news.yale.edu/2025/02/21/painted-shield-once-wielded-roman-soldiers",
          },
        ],
      },
      asks: [
        ["Look closely", "Paul names the enemy in 6:12, and says who it isn't. How would that change the way you see someone you're at odds with?"],
        ["Weigh it", "That shield was painted with pictures of victory. What does each piece in 6:14–18 stand for instead? Which one surprises you?"],
      ],
      live: "Paul's list ends with praying for each other. Ask one person what you can pray about for them, and do it.",
    },
    "COL.4": {
      outside: {
        title: "The city nobody had dug",
        read: "Archaeologists have worked at Ephesus and Corinth for well over a hundred years. Colossae was mostly a grassy hill. Its first full excavation began only in 2025, led by a team from Pamukkale University in Turkey. Just outside the old city they found sixty tombs cut into the rock, shaped a little like bathtubs.",
        more: "The tombs seem to be about 2,200 years old, older than the church that Paul wrote to. Inside were clay jars, glass bottles, oil lamps, coins, and even sandals. Some of these may have been the ancestors of the people in this letter. Until now, much of what we knew of Colossae came from a letter by a man who may never have seen it.",
        from: [
          {
            who: "Bryan Windle, Associates for Biblical Research, October 13, 2025",
            url: "https://biblearchaeology.org/ancient-necropolis-unearthed-at-colossae/",
          },
        ],
      },
      asks: [
        ["Then and now", "Lamps and sandals were left with the dead. What do the things people leave at a grave now say about what they hope?"],
        ["Look closely", "Paul hadn't met most of these people (2:1). What does he know about them anyway, and how? Look at 1:3–8 and 4:7–13."],
      ],
      live: "Write a few lines of encouragement to someone you know about but have never met.",
    },
    "1TH.3": {
      outside: {
        title: "A word on a stone",
        read: "When Paul's friends were dragged before the rulers of Thessalonica, Acts calls those men “politarchs” in Greek (17:6, 8). It was an unusual title. Then a stone was found with that very word on it, followed by the men's names. It had been built into one of the city's gates, and was taken out in 1877.",
        more: "It's in the British Museum now, though Leon Mauldin writes that it isn't always on display. It doesn't tell us about Paul. It does show that the writer of Acts knew what the officials of that city were called. The believers who faced men like these are the ones Paul couldn't stop worrying about, until Timothy came back.",
        by: "Leon Mauldin writes about Bible lands and photographed the stone in London.",
        from: [
          {
            who: "Leon Mauldin, leonmauldin.blog, February 21, 2018",
            url: "https://leonmauldin.blog/2018/02/21/",
          },
        ],
      },
      asks: [
        ["Weigh it", "What can a small detail like a job title tell you about a writer? What can't it tell you?"],
        ["Connect it", "Read Acts 17:5–10, then 1 Thessalonians 2:17 to 3:5. What do you hear in the letter that you'd miss without the story?"],
      ],
      live: "Find out how someone is doing whom you had to leave in the middle of something hard.",
    },
    "1PE.5": {
      outside: {
        title: "A governor writes about the Christians",
        read: "Peter's letter went to Bithynia, among other places (1:1). About fifty years later, a Roman governor there named Pliny wrote to the emperor. What should he do with Christians? He'd asked some what they did. They met before dawn on a set day, they told him, and sang “a hymn to Christ as to a god.”",
        more: "They promised not to steal, cheat or be unfaithful, and later they ate together, just ordinary food. Pliny wasn't gentle. He had two women who served the church tortured, and found nothing worse than what he called superstition. Trajan answered: don't hunt for them, but punish those who won't give it up. Peter had told them to live so that people “may see your good deeds” (2:12).",
        by: "Pliny the Younger governed Pontus and Bithynia from 111 to 113.",
        from: [
          {
            who: "Pliny the Younger, Letters 10.96–97, about 112, Georgetown University, read December 2026",
            url: "https://faculty.georgetown.edu/jod/texts/pliny.html",
          },
        ],
      },
      asks: [
        [
          "Weigh it",
          "Pliny was no friend of theirs. What do you learn about these Christians from him that you might not trust as much from a friend?",
        ],
        ["Connect it", "Read 1 Peter 4:12–16 next to his letter. Which lines would have mattered most to those two women?"],
      ],
      live: "Pray for people who are in danger today because they follow Jesus.",
    },
    "REV.3": {
      outside: {
        title: "Laodicea, before and after",
        read: "Laodicea was a rich city. It stood where trade roads met, and it was known for its cloth and its banks. Now look at what Jesus tells its church to get from Him: gold, white clothes, and salve for their eyes (3:18). “I am rich,” they were saying. “I have grown wealthy and need nothing.”",
        more: "The story didn't stop there. Archaeologists have found about twenty early churches and chapels in Laodicea. The largest took up a whole city block, had marble floors, and was built in the early 300s. An earthquake ended the city about three hundred years after that. We don't know how the first readers took this letter, but there were Christians there for a long time.",
        from: [
          {
            who: "Megan Sauter, Bible History Daily, first published March 6, 2017",
            url: "https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-sites/church-of-laodicea-in-the-bible-and-archaeology/",
          },
        ],
      },
      asks: [
        ["Look closely", "Each letter begins with “I know.” Choose two of the seven. What does Jesus see in each that a visitor might miss?"],
        [
          "Weigh it",
          "Laodicea thought that it was doing well, and Smyrna (2:8–11) thought that it was poor. How could both be so wrong about themselves?",
        ],
      ],
      live: "Ask someone who loves you, “What do you see in me that I don't?” Then only listen.",
    },
    "JOB.34": {
      at: "JOB.33",
      guide: {
        heading: "Along the way",
        at: "JOB.32",
        verses: "1-10",
        title: "The youngest one in the circle",
        quote: "It is not only the old who are wise, or the elderly who understand justice.",
        read: "In Job 32 to 34, somebody new begins to talk. His name is Elihu, and nobody has mentioned him before. He has been sitting there the whole time, listening. He is younger than the others, so he waited for them to finish. In that world, older people spoke first.\nNow he can't hold it in any longer. He says that he is like a wineskin that is about to burst. And he has a point. Being old doesn't make you right, he says. It's the breath of the Almighty that gives a person understanding.\nBut listen to how he speaks. Four times in four verses we're told about his anger. He is angry at Job, and he is angry at the three friends. Readers have never agreed about Elihu. Some hear wisdom in him, and some hear a young man who is very sure of himself. This study is about finding your voice, and about what you do with it once you have it. Notice both.",
        asks: [
          ["Look closely", "Read Job 32:1–10. Why did Elihu wait, and why does he speak now?"],
          ["Then and now", "When have you seen a young person say what older people wouldn't?"],
          ["Think it through", "How can anger help someone to speak up, and how can it get in the way?"],
          ["Compare", "What does Paul tell Timothy to do so that people will take him seriously?"],
          ["Your own life", "Whose voice do you tend not to listen to because of their age?"],
          ["Pull it together", "What is one thing you need to say, and how could you say it well?"],
        ],
        outside: {
          before: 2,
          title: "Fifteen years old, and stuck to her seat",
          read: "On March 2, 1955, a girl named Claudette Colvin was riding a city bus in Montgomery, Alabama. She was 15. The law said that Black passengers had to give up their seats to white passengers. The driver told her to get up, and she didn't. It was nine months before Rosa Parks did the same thing.",
          more: "At school she had been learning about Black history, and her heroes were Harriet Tubman and Sojourner Truth. “History kept me stuck to my seat,” she said later. She said that it was her constitutional right to sit there. They dragged her off and arrested her.\nMany parents told their children to stay away from her. Leaders in the movement decided that she was too young to build a case around, and that people would hold other things against her. So for years, hardly anybody knew her name. But the next year she was one of four women who took the city to court. Their case, Browder v. Gayle, went all the way to the Supreme Court, and they won.\nIn 2021, when she was 82, a judge finally cleared her record. She died in January 2026. Her lawyer, Fred Gray, had said, “Claudette gave all of us the moral courage to do what we did.”",
          by: "Claudette Colvin was one of the four women whose case ended segregation on Montgomery's buses.",
          from: [
            {
              who: "Equal Justice Initiative, January 14, 2026",
              url: "https://eji.org/?p=31595",
            },
            {
              who: "Elissa Blattman, National Women's History Museum, February 17, 2017",
              url: "https://www.womenshistory.org/stories/articles/the-girl-who-acted-before-rosa-parks",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1TI.4",
          verses: "6-16",
          title: "Advice for a young man",
          read: "Paul is writing to Timothy, who is young and has been put in charge of a church with people older than he is. Paul knows that some of them may look down on him. “Let no one despise your youth,” he says.\nHe doesn't tell Timothy to argue with them, or to remind them who is in charge. He tells him to “set an example for the believers in speech, in conduct, in love, in faith, in purity.” He is to read the Scriptures aloud, to teach, and to use the gift that he was given. He is to keep growing, so that everyone can see it. And he is to watch his own life as closely as he watches his teaching.",
        },
        side: {
          before: 5,
          title: "Loud, or worth listening to",
          read: "Elihu is right that God can give wisdom to a young person. He is also right to be bothered that the friends condemned Job without an answer. But his anger runs ahead of him. By the end of chapter 34 he is saying that Job talks like a wicked man, and that he should be tested even further. He began by defending the truth, and his words landed on a man who was already hurting.\nPaul gives Timothy a better way. Speak, and don't let your age stop you. But let people see how you love, so that they can hear what you say.\nJames puts it in one line. Be “quick to listen, slow to speak, and slow to anger” (James 1:19). That's good advice at any age.",
        },
        live: {
          try: "Ask someone much younger or much older than you what they think about something, and only listen.",
          pray: "Ask God for courage to say what is true, and for love while you're saying it.",
        },
      },
    },
    "GEN.22": {
      guide: {
        heading: "Along the way",
        at: "GEN.22",
        verses: "1-14",
        title: "The knife that stopped",
        quote: "God Himself will provide the lamb for the burnt offering, my son.",
        read: "Genesis 19 to 22 holds some of the hardest chapters in the Bible. Sodom is destroyed. Isaac is born at last, and Hagar and Ishmael are sent away. Then God tells Abraham to take the son he has waited for and offer him on a mountain.\nIt shocks us, and it should. But to understand what happens, it helps to know the world that Abraham lived in. Some of the peoples of the ancient world really did offer their children to their gods. The Bible says so, and it calls it detestable.\nGenesis tells us in the first verse that this is a test, though Abraham isn't told. He and Isaac walk for three days. And then, at the last moment, the LORD does what no one would have expected of those other gods. He stops it. He provides a ram. This study compares gods who take with a God who gives. As you read, listen for the word “provide.”",
        asks: [
          ["Look closely", "Read Genesis 22:1–14. What does Abraham say to his servants, and what does he say to Isaac?"],
          ["Then and now", "What do people sacrifice their children's good for today?"],
          [
            "Think it through",
            "What does this chapter show about God that Abraham's neighbors didn't know about theirs?",
            "Later on, God told Israel that burning their children was something “I never commanded, nor did it even enter My mind” (Jeremiah 7:31).",
          ],
          ["Compare", "What does Paul say in Romans 8 that sounds like Genesis 22?"],
          ["Your own life", "What is the hardest thing for you to trust God with?"],
          ["Pull it together", "How does it help to know that God has already given the most?"],
        ],
        outside: {
          before: 2,
          title: "What the stones at Carthage say",
          read: "Carthage was a great city in North Africa, settled by people from Phoenicia, just north of Israel. Greek and Roman writers said that its people sacrificed their children. For many years, some scholars thought that this was only a story told by their enemies. In 2014, a group of researchers went over all of the evidence again.",
          more: "There are special graveyards there, with small jars of ashes. Most of the children were only a few weeks old. Over them are stones that their parents put up, with words carved on them. They thank the gods, who “heard my voice and blessed me.” Animals were burned and buried there in the same way.\nOthers have argued that these were ordinary graveyards for babies who had died young. Josephine Quinn of Oxford University, one of the authors, doesn't think so. When the stones, the old writers and the graves are put together, she calls the evidence overwhelming.\nCarthage was built long after Abraham's time. But its people brought their gods with them from the coast near his land. The Bible tells about the same thing being done in that part of the world.",
          by: "Josephine Quinn is a historian of the ancient world. She was teaching at Oxford when this study came out.",
          from: [
            {
              who: "University of Oxford, January 23, 2014",
              url: "https://www.ox.ac.uk/news/2014-01-23-ancient-carthaginians-really-did-sacrifice-their-children",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ROM.8",
          verses: "31-39",
          title: "“He who did not spare His own Son”",
          read: "Paul has been writing about how much God has done for us, and he comes to a question. “If God is for us, who can be against us?” He answers it with words that sound like the mountain in Genesis. God told Abraham, “You have not withheld your only son.” Paul says that God “did not spare His own Son but gave Him up for us all.”\nIf God has given that, Paul says, He won't hold back anything else that we need. Then he names everything that frightens people, such as trouble, hunger, danger and death. None of it, he says, can separate us from the love of God in Christ Jesus.",
        },
        side: {
          before: 5,
          title: "Gods who take, and a God who gives",
          read: "The parents at Carthage believed that they had to give up what they loved most so that a god would listen. We don't know what they felt. Somebody had told them that this was the price.\nAbraham takes the knife, and the angel of the LORD calls his name, twice. There is a ram in the bushes, and Isaac goes home with his father. Abraham names the place The LORD Will Provide.\nMany centuries later there was a cross on another hill, and this time no ram took the Son's place. God gave Him up for us. That's the difference. He doesn't ask us to buy His love with something terrible. He pays for it Himself. The response to follow is Abraham's trust. He told his servants, “We will return to you,” and he left the rest with God.",
        },
        live: {
          try: "Write down the name of someone or something you hold tightly. Under it, write “The LORD Will Provide.”",
          pray: "Thank God for giving His Son. Then tell Him what you're afraid to put in His hands.",
        },
      },
    },
    "LEV.3": {
      at: "LEV.1",
      guide: {
        heading: "Along the way",
        at: "LEV.2",
        verses: "1-13",
        title: "Is God hungry?",
        quote: "And you shall season each of your grain offerings with salt.",
        read: "Leviticus 1 to 3 describes gifts that Israel could bring to God. There's a burnt offering of a bull, a sheep or a bird, “to make atonement for him,” so that a person who has sinned can come near. There's grain, with oil, frankincense and salt. There's a peace offering, and only part of that one goes on the altar.\nIsrael's neighbors brought food to their gods, too. If you had walked from Egypt to Babylon, you'd have seen temples and altars and priests all along the way. Some of it would have looked very much alike.\nSo what was different? These chapters call the gifts “a food offering, a pleasing aroma to the LORD.” Does that mean that God gets hungry?\nThe Bible answers that question itself, in a psalm. This study compares feeding a god who needs you with thanking the God who feeds you. As you read, notice who eats most of the grain offering.",
        asks: [
          ["Look closely", "Read Leviticus 2:1–13. What goes into the grain offering, how much of it is burned, and what happens to the rest?"],
          ["Then and now", "How might your life be different if you believed that God needed you to feed Him?"],
          ["Think it through", "Two people can do almost the same thing for very different reasons. Why do the reasons matter?"],
          ["Compare", "What does God say in Psalm 50 about bulls and goats, and what does He ask for instead?"],
          ["Your own life", "When do you catch yourself thinking that God owes you something for what you've done?"],
          ["Pull it together", "If God doesn't need our gifts, why do you think He asks for them?"],
        ],
        outside: {
          before: 2,
          title: "Breakfast for a statue",
          read: "In the temples of Mesopotamia, the land between the Tigris and Euphrates rivers, a god had meals like anyone else. His statue was served breakfast in the morning, and a big dinner in the evening.",
          more: "The table was set with gold dishes, with beer, wine and food in them. There was milk in a stone jar. There was bread made of wheat and barley, and there were dates and cakes. There was meat from sheep and calves, and there were ducks and even ostrich eggs.\nOf course, the statue didn't eat any of it. Texts from later times tell us that what was left over went to the king.\nThe people weren't being silly. They believed that human beings had been made to work beside the gods and help keep chaos away. It was the priests' job to give the gods whatever they needed in order to run the world.\nFrom a distance, Israel's offerings in Leviticus may look the same. There's an altar, with meat and bread. But the reason is different. Israel's God never needed to be fed.",
          from: [
            {
              who: "World Eras, “Religious Practice,” Encyclopedia.com, read December 2026",
              url: "https://encyclopedia.com/history/news-wires-white-papers-and-books/religious-practice",
            },
            {
              who: "Joshua J. Mark, World History Encyclopedia, January 29, 2026",
              url: "https://www.worldhistory.org/Mesopotamian_Religion/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.50",
          verses: "7-15",
          title: "“If I were hungry”",
          read: "In Psalm 50, God speaks to His own people about their offerings. He doesn't scold them for bringing too few. They bring plenty.\nBut He wants them to understand something. “Every beast of the forest is Mine,” He says, “the cattle on a thousand hills.” And then, “If I were hungry, I would not tell you, for the world is Mine.”\nHe asks whether they really think that He eats the meat of bulls.\nThen He tells them what He'd like. “Sacrifice a thank offering to God,” and “call upon Me in the day of trouble; I will deliver you, and you will honor Me.”",
        },
        side: {
          before: 5,
          title: "Feeding Him, or thanking Him",
          read: "In Babylon, people brought food because they thought that the gods needed it. Everybody had to keep it going.\nPsalm 50 turns it around. God owns the cattle already. He made the wheat. Israel wasn't feeding Him. In the desert, He was the one who fed them.\nThanking Him is the way to follow. It takes a load off our shoulders. God isn't standing there with an empty plate, waiting to see whether we did enough. We can bring Him our time and our money and our work the way that a child brings a drawing to the kitchen, made with crayons that Dad bought. He's glad to have it. And when there's trouble, we're the ones who get to call on Him.",
        },
        live: {
          try: "At one meal this week, thank God for three things on the table by name, and for whoever grew them.",
          pray: "Tell God, “You don't need anything from me.” Then thank Him that He wants you anyway.",
        },
      },
    },
    "LEV.7": {
      guide: {
        heading: "Along the way",
        at: "LEV.4",
        verses: "13-26",
        title: "Nobody above the law",
        quote: "When a leader sins unintentionally and does what is prohibited by any of the commandments of the LORD his God, he incurs guilt.",
        read: "Leviticus 4 to 7 tells Israel what to do about sin and guilt. It goes through the people one by one. It starts with the high priest. Then it's the whole nation, and then a leader, and then “one of the common people.”\nLook at who is on that list. The most important man in the camp has to bring an offering when he does wrong, just like the man who lives next door to him. His is a bull, the same as for the whole nation.\nIn chapter 6, anybody who has cheated a neighbor has to pay it all back, with a fifth added to it. It doesn't say “unless you're powerful.” Chapter 7 says which part of each offering belongs to the priests.\nWe're used to the idea that leaders have to obey the law. For much of history, people weren't.\nThis study compares a leader who thinks that the law is for other people with one who bows to it himself. As you read, notice what happens when a leader finds out that he was wrong.",
        asks: [
          ["Look closely", "Read Leviticus 4:13–26. What do the whole nation and a leader each have to do when they find out about their sin?"],
          ["Then and now", "Why does it matter to ordinary people that their leaders have to follow the same rules?"],
          ["Think it through", "What does having power make it harder to see?"],
          ["Compare", "What does King Josiah do when he hears the Book of the Law, and what does God say about his heart?"],
          ["Your own life", "Where do you have some power, at home, at work or at church, and who can tell you when you're wrong?"],
          ["Pull it together", "What do you learn about God from the fact that He holds the leader and the neighbor to the same law?"],
        ],
        outside: {
          before: 2,
          title: "A king in a field",
          read: "On June 15, 1215, King John of England made an agreement with a group of angry barons at a place called Runnymede. They'd rebelled against him. They said that he ruled however he liked, and that his penalties were huge and unfair.",
          more: "The agreement is called Magna Carta. In it, the king promised that no free man would be arrested, put in prison, or sent away “without the lawful judgement of his peers or by the law of the land.” Under it was a big idea. The ruler is subject to the law.\nKing John didn't keep it for long. He soon turned against it, and there was a war. He died the next year. But the people around his young son, Henry, brought it back, and in 1297 it was put into England's book of laws.\nIt wasn't perfect. It spoke about “free” men, and many people in England weren't free.\nThe barons had to force their king to agree. Long before that, Israel had been told that priests, leaders and neighbors all answer to the same God.",
          from: [
            {
              who: "The National Archives (UK), Magna Carta, 1215 to 1297",
              url: "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/medieval/magna-carta/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.22",
          verses: "8-20",
          title: "The king who tore his clothes",
          read: "Josiah is king of Judah. Workers are repairing the temple when the high priest finds a book there. It's the Book of the Law. A scribe takes it to the king and reads it to him.\nJosiah hears what God had told His people to do, and he knows that they haven't done it. He tears his clothes, which is what people did in great sorrow. Then he sends to ask the LORD what will happen to them.\nThe answer comes through a prophetess named Huldah. Trouble is coming to the nation. But God has seen the king. “Because your heart was tender and you humbled yourself before the LORD,” He says, “I have heard you.”",
        },
        side: {
          before: 5,
          title: "Above it, or under it",
          read: "King John had to be pushed to the table, and he got up from it as soon as he could. Nobody pushed Josiah. All he heard was a book, read out loud. He could have said that it was old, or that it was meant for other people. He was the king. Who would have argued?\nHe put himself under it instead. His is the way to follow.\nMost of us will never rule a country. But a parent has power, and so does a boss, an older brother, or the person who holds the keys. It's easy to have one set of rules for them and another one for me. The strongest thing that a leader can say may be, “I was wrong, too.” God doesn't think less of him for it. He says, “I have heard you.”",
        },
        live: {
          try: "Think of a rule that you expect other people to keep. Keep it yourself this week, and say so if you've slipped.",
          pray: "Pray for the people who lead your country, your town and your church, whoever they are. Ask God to give them, and you, a tender heart.",
        },
      },
    },
    "EXO.27": {
      at: "EXO.25",
      guide: {
        heading: "Along the way",
        at: "EXO.25",
        verses: "1-22",
        title: "A king in the middle of the camp",
        quote: "And they are to make a sanctuary for Me, so that I may dwell among them.",
        read: "In Exodus 25 to 27, Moses is on Mount Sinai, and God tells him how to build a tent. It's called the tabernacle. There will be a chest covered in gold, called the ark, with the mercy seat on top of it. There will be a table for bread, a lampstand with seven lamps, a veil, a bronze altar, and a courtyard around it all.\nThese chapters are full of measurements, and it's easy to get lost in them. It helps to know what they're for. God says it at the very start. The people live in tents, and He wants to live among them.\nEverything is made to travel. The ark, the table and the altar all have poles, so that they can be carried.\nIsrael had come out of Egypt, where a king's tent said how great the king was. This study compares a king who has himself carried in glory with the God who comes to live with His people. As you read, notice what God says He will do in this tent.",
        asks: [
          ["Look closely", "Read Exodus 25:1–22. What does God ask the people to bring, and what does He say He will do above the mercy seat?"],
          ["Then and now", "What do the homes and offices of powerful people tell a visitor today?"],
          ["Think it through", "What does it tell you about God that His dwelling had carrying poles?"],
          ["Compare", "In 2 Samuel 7, what does God say He has done all these years, and what does He say about a house of cedar?"],
          ["Your own life", "Where in your ordinary week do you find it hardest to believe that God is near?"],
          ["Pull it together", "How would you explain to a child why God asked for a tent?"],
        ],
        outside: {
          before: 2,
          title: "The pharaoh's tent",
          read: "Ramesses II, a king of Egypt, fought a famous battle against the Hittites at Kadesh, in Syria, around 1275 BC. He had it carved on temple walls at Abu Simbel and other places. The carvings show his army's camp, and in the middle of the camp stands the king's own tent.",
          more: "Michael Homan, who studies the tents of the Bible, set that picture beside the book of Exodus. The camp is a rectangle, twice as long as it is wide, and so is the courtyard of the tabernacle. Both open toward the east. Inside each one is a tent with two rooms, and the inner room is the important one. In the pharaoh's inner room, winged figures stand on each side of the king's name. In Israel's, two winged cherubim face each other over the mercy seat.\nHoman thinks that Israel's tent may have been a kind of royal war camp for God. That's one scholar's view, and not everybody dates the exodus to the same time as Ramesses. But a tent like that would have been easy to understand. This is where the King lives.\nWhat is inside is different, though. The Egyptian carving points to the king. In the tabernacle there was no statue of God at all.",
          from: [
            {
              who: "Michael M. Homan, “The Divine Warrior in His Tent,” Bible Review, December 2000 (his idea in brief)",
              url: "https://library.biblicalarchaeology.org/images/bsbr160602200ljpg/",
            },
            {
              who: "Bible Review, December 2000: the pharaoh's camp at Abu Simbel",
              url: "https://library.biblicalarchaeology.org/images/bsbr160602800ljpg/",
            },
            {
              who: "Bible Review, December 2000: the two plans side by side",
              url: "https://library.biblicalarchaeology.org/images/bsbr160603300ljpg/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.7",
          verses: "1-13",
          title: "A house of cedar",
          read: "Hundreds of years later, King David has a palace. He looks around at the cedar walls and it bothers him. “The ark of God remains in a tent,” he says. He wants to build God something better.\nGod's answer comes through the prophet Nathan. He has “moved about with a tent” ever since He brought Israel out of Egypt, and He never once asked anyone for a house of cedar.\nThen God turns it around. David wanted to build a house for God. God says, “I have been with you wherever you have gone,” and He promises that He will establish a house for David, a kingdom that lasts. David's son will build the temple.",
        },
        side: {
          before: 5,
          title: "Lifted above, or living among",
          read: "Ramesses put his own name at the center of the camp. He wanted everyone to know how high he was above them.\nGod could have done the same, and it would have been true. He's greater than any king. But He told a crowd of people who used to be slaves to make Him a tent, because they lived in tents. When they moved, He would move with them.\nThat's the kind of King to follow, and the kind of greatness to learn from. In John 1:14 we read that Jesus, the Word, “became flesh and made His dwelling among us.” He didn't wait for people to climb up to Him.\nIf we have any power at home or at work, we can ask which way we're using it. Are people looking up at us, or are we there with them?",
        },
        live: {
          try: "Sit with someone this week where they are, at their table or in their break room, instead of asking them to come to you.",
          pray: "Thank God that He wanted to live among His people. Tell Him about the part of your day where you need Him close.",
        },
      },
    },
    "EXO.31": {
      guide: {
        heading: "Along the way",
        at: "EXO.31",
        verses: "1-17",
        title: "More than a name on a list",
        quote: "See, I have called by name Bezalel son of Uri, the son of Hur, of the tribe of Judah.",
        read: "In Exodus 28 to 31, God is still telling Moses about the tent, and now He talks about the people who will serve there. Aaron and his sons will be priests. Their clothes are described piece by piece, and so are the offerings that set them apart. Then come the incense, the washing basin and the holy oil.\nLook for names as you read. Aaron carries the names of Israel's twelve tribes on his shoulders, cut into stone. He carries them again over his heart. When the people are counted, each man gives the same half shekel, whether he's rich or poor.\nThen God calls two craftsmen by name, Bezalel and Oholiab. He fills Bezalel with His Spirit so that he can work in metal, stone and wood. And He tells all of them to stop and rest on the Sabbath. He was very serious about it. Anyone who worked on that day was to be put to death.\nThese people had worked for Pharaoh. This study compares being counted for our work with being known by God. As you read, notice what God gives to His workers.",
        asks: [
          ["Look closely", "Read Exodus 31:1–17. What does God give Bezalel, and what does He tell all the workers to do every seventh day?"],
          ["Then and now", "Where do people keep track of you by a number, a score or a time sheet, and how does it feel?"],
          ["Think it through", "Why might God stop to talk about rest right after He gives out the work?"],
          ["Compare", "What does God say to His people in Isaiah 43, and what does He say that they are worth to Him?"],
          ["Your own life", "What skill has God given you that you hardly ever think of as a gift?"],
          ["Pull it together", "How would your work change this week if you did it as someone whom God knows by name?"],
        ],
        outside: {
          before: 2,
          title: "Who was absent today?",
          read: "The British Museum has a piece of limestone from about 1250 BC, covered with Egyptian writing on both sides. It's a list of forty workmen, and it tells which days each one missed, and why. It probably comes from Deir el-Medina, the village of the men who made the royal tombs.",
          more: "The reasons are in red ink above the dates. Many of the men were ill, and two had trouble with their eyes. One man, Seba, was stung by a scorpion. Pennub was carrying stones for the scribe. A man named Paherypedjet missed the most days, and one of the reasons was that he was “making remedies.” He was a healer.\nSome of the days off were for a festival or a burial in the family. So it wasn't an unkind list, and we know these men's names because of it.\nStill, look at what the list was for. It tells us when a man wasn't at work, and why. In Exodus 31 there's a worker's name, too, but God writes about him differently. He tells what He has given Bezalel, and not what Bezalel has missed.",
          from: [
            {
              who: "Nadine Gräßler, University of Hamburg, Manuscript of the Month, June 2016",
              url: "https://www.csmc.uni-hamburg.de/publications/aom/mom/54-en.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ISA.43",
          verses: "1-7",
          title: "You are Mine",
          read: "Isaiah speaks to people who are afraid. They'll be carried far from home, and they may wonder whether God has lost track of them.\n“Do not fear, for I have redeemed you,” God tells them. “I have called you by your name; you are Mine!” He reminds them of deep water and fire, and He promises to be with them when they go through it.\nThen He tells them why. “You are precious and honored in My sight, and because I love you.” He doesn't mention anything that they have made or finished. He made them, and He's the one who will gather them home, sons and daughters, from the ends of the earth.",
        },
        side: {
          before: 5,
          title: "Counted, or known",
          read: "The scribe in Egypt knew who had come to work. That's useful, and every job needs somebody to keep the list. But a list like that can't love you.\nGod knew Bezalel's name, his father, his grandfather and his tribe. He gave him the skill before He gave him the job. Then He told him to put his tools down once a week, so that he would know who it is that makes His people holy.\nThat's the better way to see ourselves, and to see others. Our work matters to God. He cared about the hem of a robe. But we aren't worth more on the days when we get a lot done, and we aren't worth less when we're ill or old and can't work at all. God had these people's names over the priest's heart, every one of the tribes, whenever he went in.",
        },
        live: {
          try: "Learn the name of someone who does a job that you depend on, and use it when you thank them.",
          pray: "Thank God for one thing that your hands or your mind can do. Then thank Him that He would know you without it.",
        },
      },
    },
    "EXO.37": {
      at: "EXO.36",
      guide: {
        heading: "Along the way",
        at: "EXO.35",
        verses: "20-29",
        title: "From a willing heart",
        quote:
          "So all who had willing hearts, both men and women, came and brought brooches and earrings, rings and necklaces, and all kinds of gold jewelry.",
        read: "In Exodus 35 to 37, the building begins. Moses reminds the people to rest on the Sabbath, and then he tells them what is needed. Nobody is forced. The gifts are to come from “everyone whose heart is willing.”\nAnd they come. People bring gold and bronze, wood and skins, yarn, oil and spices. Women who know how to spin make blue and purple and scarlet thread. Every morning there's more, until the workers go to Moses and tell him that it's too much. Then Bezalel and the others make the curtains, the ark, the table and the lampstand, just as God described them.\nNot long ago, these people gave their gold earrings for a calf. In Egypt they had built cities for Pharaoh, and they had no choice. This study compares what is taken from us with what we give freely. As you read, notice how often the word “heart” is used.",
        asks: [
          ["Look closely", "Read Exodus 35:20–29. Who gives, what do they bring, and what moves them to do it?"],
          ["Then and now", "What makes something costly today, and what do we save our best things for?"],
          ["Think it through", "Why would God want gifts from willing people when He could simply have told everyone to pay?"],
          ["Compare", "What does David say about where his gifts came from in the first place?"],
          ["Your own life", "What have you been given that you could give with a glad heart?"],
          ["Pull it together", "What's the difference between a building that people were made to build and one that they wanted to build?"],
        ],
        outside: {
          before: 2,
          title: "Purple thread from the time of David",
          read: "What would purple yarn have cost? In 2021, researchers in Israel showed scraps of wool from an old copper works at Timna, in the southern desert. They're about 3,000 years old, from around the time of David and Solomon, and they're still purple.",
          more: "The color came from sea snails that live in the Mediterranean, a long way from Timna. Each snail has a little gland with the dye in it. To find out how it was done, Professor Zohar Amar went to Italy and cracked open thousands of them. It took hundreds of tries to get the colors right. When the dye was kept out of the light it turned purple, and in the light it turned blue.\n“It often cost more than gold,” says Naama Sukenik, who studied the cloth.\nThe scraps are later than Moses, and nobody has found the curtains of the tabernacle. We also can't be sure how the yarn in Exodus was dyed. But the cloth helps us see what blue and purple thread could mean to the people who owned some. When the women of Israel spun it and gave it away, they were giving something precious.",
          from: [
            {
              who: "Tel Aviv University, February 1, 2021",
              url: "https://english.tau.ac.il/node/2740",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1CH.29",
          verses: "1-18",
          title: "Everything comes from You",
          read: "King David is old, and his son Solomon will build the temple. David gives his own gold and silver for it. Then he asks, “Who is willing to consecrate himself to the LORD today?”\nThe leaders bring what they have, and everybody is glad, because it was given “freely and wholeheartedly.”\nThen David prays, and he sounds almost surprised. “Who am I, and who are my people, that we should be able to give as generously as this?” he asks. “For everything comes from You, and from Your own hand we have given to You.” He has just given away a fortune, and he knows that none of it was his to begin with.",
        },
        side: {
          before: 5,
          title: "Taken, or given",
          read: "Pharaoh got his cities. He got them with whips and quotas, and we aren't told that anybody there was glad.\nGod asked for a tent, and He left the door open for people to say no. They gave so much that Moses had to stop them. It must have been good to be asked. A slave can't really give anything, but a free person can.\nDavid shows us what goes on inside a gift like that. He isn't paying God, and he isn't trying to look generous. He has seen how much he was given, and he wants to give some of it back.\nThat's the way to follow. A gift that we give because we're pressured can make us bitter. A gift that comes from a thankful heart does something good in the one who gives it, even when it's small.",
        },
        live: {
          try: "Give one thing away this week that nobody asked you for, and choose something that you like.",
          pray: "Pray David's words from 1 Chronicles 29:14, and name three things that came to you from God's hand.",
        },
      },
    },
    "LEV.10": {
      guide: {
        heading: "Along the way",
        at: "LEV.9",
        verses: "22-24",
        title: "Coming near with care",
        quote: "To those who come near Me I will show My holiness, and in the sight of all the people I will reveal My glory.",
        read: "Leviticus 8 to 10 tells how Israel's priests began their work. Moses washes Aaron and his four sons, dresses them, and pours oil on Aaron's head. They stay at the tent for seven days. On the eighth day Aaron makes the offerings and blesses the people. God's glory appears, fire comes out from His presence, and the people shout for joy.\nThen two of Aaron's sons, Nadab and Abihu, bring fire that God hadn't told them to bring. Fire comes out again, and they die.\nThis is a hard story. The Bible tells us what they did wrong, that it was “contrary to His command,” but it doesn't tell us why they did it. Aaron says nothing.\nThese chapters have a lot of steps, and here's what they were for. They showed how people who sin could come close to a holy God and live. This study compares treating God casually with coming to Him with care. As you read, notice how often it says “as the LORD had commanded.”",
        asks: [
          ["Look closely", "Read Leviticus 9:22–10:3. Fire comes out from the LORD twice. What is different the second time?"],
          ["Then and now", "What places or moments still make people lower their voices and slow down?"],
          ["Think it through", "How can a person become careless with something that is holy to them?"],
          ["Compare", "How does David feel at each point in 2 Samuel 6, and what changes the second time the ark is moved?"],
          ["Your own life", "When does your own time with God start to feel like a habit that you rush through?"],
          ["Pull it together", "How can we have real reverence for God and real joy at the same time?"],
        ],
        outside: {
          before: 2,
          title: "Rules for another temple",
          read: "Israel wasn't the only nation with rules for its priests. The Hittites lived in what is now Turkey. One of their clay texts, written sometime between 1450 and 1350 BC, gives orders to the people who worked in their temples. Some of it sounds a little like Leviticus.",
          more: "The workers who bake the daily bread have to wash, trim their nails and put on clean clothes. No pig or dog may come to the kitchen door. At night they have to put out the hearth with water. “Be very careful with fire in the temple,” the text says. If someone is careless and the temple burns, he's guilty, and his family suffers with him.\nIt also gives a reason. A god is like a master with a slave, it says. If you serve him well, he's pleased. If you make him angry, he may hurt you or your family.\nSo people in that world already knew that you don't stroll up to a god. What stands out in Leviticus is what comes before the fire. God had said, “I will dwell among the Israelites.” He wanted to be near them, and all that care was so that they could be near Him.",
          from: [
            {
              who: "Hittite instructions for temple officials, translated by E. H. Sturtevant, 1934",
              url: "https://intertextual.bible/read/instructions-for-temple-officials",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.6",
          verses: "1-15",
          title: "The ark on a cart",
          read: "David wants to bring the ark of God to Jerusalem. He puts it on a new cart, with music and thirty thousand men. In Exodus 25, God had said that it was to be carried on poles.\nThe oxen stumble. Uzzah reaches out and takes hold of the ark, and God strikes him down for his irreverence. David is angry, and then he's afraid. “How can the ark of the LORD ever come to me?” he asks.\nFor three months it stays in another man's house, and God blesses everyone there. So David tries again. This time men carry it. After six steps he stops to make a sacrifice. Then he dances “with all his might.”",
        },
        side: {
          before: 5,
          title: "Casual, or careful",
          read: "Nadab and Abihu were priests. They had been that close to God for only about a week. We aren't told what they were thinking, but they brought what they chose, and not what He had asked for.\nThe first time, David did something like that. He had good music and a good plan, and he left out what God had said. The second time he was careful, and look at how glad he was! Being careful didn't take away his joy. He danced.\nThat's the way to follow. God isn't touchy, like the gods that other nations were afraid of. He's holy, and He is good. In Jesus, He invites us to come to Him with confidence (Hebrews 4:16). We don't have to be scared to pray. But we can remember who it is that we're talking to.",
        },
        live: {
          try: "Before you pray today, stop for one slow breath, and think about who God is before you say what you need.",
          pray: "Tell God one thing about Him that amazes you. Thank Him that He lets you come close.",
        },
      },
    },
    "LEV.20": {
      guide: {
        heading: "Along the way",
        at: "LEV.19",
        verses: "30-37",
        title: "Holy at the market",
        quote: "You shall maintain honest scales and weights, an honest ephah, and an honest hin.",
        read: "Leviticus 16 to 20 starts in the holiest room in Israel and ends up in the street. Chapter 16 describes the Day of Atonement. Once a year the high priest goes behind the veil. One goat is sacrificed for the people's sins. He confesses their sins over another, and it's sent away into the wilderness. Chapter 17 says why blood matters: “the life of the flesh is in the blood.”\nThen God tells His people not to live like Egypt or Canaan. He forbids many kinds of sexual sin, and giving children to a god called Molech. In chapter 20 the penalty for many of these is death.\nChapter 19 begins with one sentence that holds it all together. “Be holy because I, the LORD your God, am holy.” What does that look like? It looks like honoring your parents, paying a worker on time, and using honest weights.\nThis study compares being holy at worship with being holy at work. As you read, notice how ordinary some of these places are.",
        asks: [
          ["Look closely", "Read Leviticus 19:30–37. What does God care about in these verses, and what reason does He keep giving?"],
          ["Then and now", "Where could someone give a little less than they promised today, without anyone finding out?"],
          ["Think it through", "Why would the God who gave Israel the Day of Atonement also talk to them about scales?"],
          ["Compare", "What are the sellers in Amos 8 waiting for, and who pays for it?"],
          ["Your own life", "At your work or with your money, what is hardest to be completely honest about?"],
          ["Pull it together", "If someone knew you only from Monday to Friday, what would they learn about God?"],
        ],
        outside: {
          before: 2,
          title: "The weight that was too heavy",
          read: "Before there were coins, people weighed silver on a scale, with stones on the other side. In 2021, researchers in Jerusalem showed a tiny polished stone, about 2,700 years old. It's half an inch wide, and it has two lines cut into the top. They read that as “two gerahs.”",
          more: "Then they weighed it. A two-gerah stone should be a little less than one gram. This one was more than three times that. Eli Shukron and Hagai Cohen-Klonymus believe that it belonged to a cheat. A dishonest trader could keep two sets of stones, a heavy one for buying and a light one for selling.\nNot everyone agrees. David Hendin, who writes about ancient coins, wrote a week later that the two lines are probably an Egyptian way to write the number eight. If so, the stone is a bit too light. He says that it may still have been used to cheat, but only by a little, like a thumb on the scale.\nSo we can't be sure about this one stone. But it shows how easy it could be. A seller could cheat you with something that fit between two fingers, and you might never find out. That's the very thing God forbids in Leviticus 19:36. The buyer couldn't see it, but He could.",
          from: [
            {
              who: "Stuart Winer, The Times of Israel, September 2, 2021",
              url: "https://www.timesofisrael.com/stone-cold-sting-ancient-jerusalem-weight-points-to-2700-year-old-hustle/",
            },
            {
              who: "David Hendin, CoinWeek, September 10, 2021",
              url: "https://coinweek.com/ancient-coins/tempest-over-a-cheaters-weight/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "AMO.8",
          verses: "4-7",
          title: "When will the Sabbath end?",
          read: "The prophet Amos spoke to people who kept the holy days. They closed up for the Sabbath.\nBut he tells us what they were thinking about while they rested. “When will the Sabbath end, that we may market wheat?” They wanted to get back to their shops and “cheat with dishonest scales.” They made the measure smaller and the price higher. They even swept up the chaff and sold it with the wheat.\nThe people who paid for it were the poor. And God says something frightening. “I will never forget any of their deeds.”",
        },
        side: {
          before: 5,
          title: "Holy for a day, or all week",
          read: "The sellers in Amos' time looked fine on the Sabbath. They were in the right place, and they were wishing that it was over.\nIn Leviticus there's no wall between the two. The God who meets the high priest behind the veil is standing at the market, too. He sees the stone in the seller's bag. “I am the LORD,” He says, again and again, after one plain rule and then another.\nThat's the way to follow. It doesn't mean that we have to earn our place with God by being perfect at work. The Day of Atonement comes first, in chapter 16, and the scales come after. For Christians, Jesus has done what those goats could only point to. We're forgiven first. Then we get to show what He is like, in how we fill out a form or give back the right change.",
        },
        live: {
          try: "Look for one small place this week where you could round things in your own favor, and don't.",
          pray: "Ask God to go with you to work, or to the store, and to make you the same person there that you are when you pray.",
        },
      },
    },
    "LEV.27": {
      at: "LEV.26",
      guide: {
        heading: "Along the way",
        at: "LEV.26",
        verses: "33-45",
        title: "Remembered far from home",
        quote:
          "Yet in spite of this, when they are in the land of their enemies, I will not reject or despise them so as to destroy them and break My covenant with them; for I am the LORD their God.",
        read: "Leviticus ends with two roads. In chapter 26, God tells Israel what will happen if they walk with Him. There will be rain and bread and peace, and “I will walk among you and be your God.”\nThen He tells them what will happen if they won't listen. It's hard to read. It gets worse step by step, with sickness, hunger and war. At last God scatters them among the nations, and they lose the land itself. The land gets the rest that they never gave it.\nBut that isn't the last word. If they confess what they've done, God will remember His covenant with Jacob, Isaac and Abraham.\nChapter 27 is about vows, and things that people promise to God. It's quieter, but it fits. God has just said how He keeps His word, and now He talks about them keeping theirs.\nThis study compares being forgotten with being disciplined by Someone who still remembers. As you read, notice what God says He won't do.",
        asks: [
          ["Look closely", "Read Leviticus 26:33–45. What will the people lose, and what will God remember?"],
          ["Then and now", "When families have to start over in another country, what do they hold on to so that they won't forget who they are?"],
          ["Think it through", "What do the warnings in this chapter tell you about what God wanted for Israel?"],
          ["Compare", "What does 2 Chronicles 36 say God did before the exile, and what happened at the end of it?"],
          ["Your own life", "When has a hard time made you wonder whether God had forgotten you?"],
          ["Pull it together", "How would you answer someone who says that God gives up on people?"],
        ],
        outside: {
          before: 3,
          title: "The people of Judahtown",
          read: "In 586 BC Babylon destroyed Jerusalem and took many of its people away. What happened to them there? More than 150 clay tablets give us a glimpse. They come from villages in Babylonia, and one of the villages was called Al-Yahudu. George Heath-Whyte, who has studied them, translates it as “Judahtown.”",
          more: "They're ordinary papers, only in clay. They're small enough to fit in a pocket. Somebody owes a load of dates. Somebody rents a house, or sells an animal, or gets married. The Judeans had been given land to farm, and they paid taxes on it. Some fell into debt, and some did well.\nMany of them still had God's name inside their own. You can see it in the ending “Yahu” or “Yawa.” In the families that can be traced, almost nobody named a child after one of Babylon's gods. One man even changed his name from Bel-shazzar to Yahu-shazzar. He took out the name of the god Bel, and put in the name of the LORD.\nThe tablets weren't dug up by archaeologists, so we don't know exactly where they were found. But they show us the very people that Leviticus 26 is about. They were in the land of their enemies, just as it had warned. And they hadn't been destroyed, just as God had promised.",
          from: [
            {
              who: "George Heath-Whyte, Tyndale House, March 31, 2023",
              url: "https://tyndale.cam.ac.uk/explore/articles/the-al-yahudu-tablets/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2CH.36",
          verses: "14-23",
          title: "Seventy years, and then",
          read: "This is the last page of 2 Chronicles, and it's what Leviticus 26 had warned about. God had sent messengers “again and again,” because “He had compassion on them.” The people laughed at them.\nSo God brings Babylon against them. The temple is burned, and the wall is broken down. Those who are left are carried away. The writer remembers Leviticus, and Jeremiah too. “So the land enjoyed its Sabbath rest.”\nBut he doesn't stop there. Seventy years go by, and a new king, Cyrus of Persia, sends out a letter. There will be a house for the LORD in Jerusalem again. Whoever belongs to God's people, “may he go up.” God had stirred the king's spirit. He had remembered.",
        },
        side: {
          before: 5,
          title: "Forgotten, or remembered",
          read: "From inside the exile, it must have been easy to think that it was all over. The temple was gone, and God seemed to have let go.\nLeviticus had already told them otherwise. God was angry about their sin, and He didn't hide it. But He never said that He would forget them. He said, “I will remember My covenant.”\nThat's the truth to hold on to. Not every hard time is a punishment, and we shouldn't tell anyone that theirs is. Jesus wouldn't let His disciples say it about the man born blind (John 9:3). But if we have wandered, the way home is the same one that's in this chapter. We confess it, and we humble ourselves, and we find that God hasn't lost our name.\nThose farmers in Judahtown wrote His name into their children's names. He had never stopped knowing theirs.",
        },
        live: {
          try: "Write down one promise of God on a small card, and carry it in your pocket this week, like one of those tablets.",
          pray: "If you've been away from God, tell Him so. If you've only felt far away, tell Him that. Thank Him that He remembers you.",
        },
      },
    },
    "NUM.4": {
      guide: {
        heading: "Along the way",
        at: "NUM.1",
        verses: "1-4",
        title: "Every man by name",
        quote: "Take a census of the whole congregation of Israel by their clans and families, listing every man by name, one by one.",
        read: "The book of Numbers gets its name from the counting at the beginning. It's been a little more than a year since Israel left Egypt. They're still at Mount Sinai, and soon they'll move on. First, God has Moses count the men who are old enough to fight. There are 603,550.\nChapter 2 tells where each tribe will camp, with God's tent in the middle. In chapters 3 and 4 the Levites are counted separately. They'll take care of the tent, and each family is told what to carry. They serve in place of Israel's firstborn, whom God had claimed on the night that He spared them in Egypt.\nThese chapters are mostly lists, and it's all right to read them quickly. But look for two small words in the very first instructions. “By name.”\nRulers have always counted people, for armies and for taxes. This study compares being counted as a number with being known by name. As you read, notice how many people are named here.",
        asks: [
          ["Look closely", "Read Numbers 1:1–4, and then look over the names in 1:5–16. What does God ask Moses to write down, and who helps him?"],
          ["Then and now", "Where are you mostly a number today, and where does somebody know your name?"],
          ["Think it through", "Why might it matter to people who used to be slaves that God wanted their names?"],
          ["Compare", "In Luke 2, what does the emperor want from his count, and what is God doing at the same time?"],
          ["Your own life", "When has it meant something to you that a person remembered your name?"],
          ["Pull it together", "What does it say about God that He put long lists of names in the Bible?"],
        ],
        outside: {
          before: 3,
          title: "Five million names",
          read: "In the Holocaust, the Nazis murdered about six million Jews. Whole families died, and often nobody was left who could say who they had been. In Jerusalem, a memorial called Yad Vashem has been working for seventy years to find out their names, one at a time.",
          more: "In November 2025 it announced that it had found five million of them.\nThe names come from papers, films, gravestones and people's memories. Lately computers have helped to search through records that nobody would have had time to read. Around a million names are still missing, and many of those may never be found.\nAlexander Avram directs the Hall of Names there. By finding a name, he said, “we are restoring their human identities.” The chairman, Dani Dayan, calls it a moral duty that every victim should be remembered.\nWe can't really take in a number like six million. But one name is a person. Somebody once chose it for a baby.\nNumbers isn't a memorial. These men were being counted for an army. But God told Moses to list them “by name, one by one,” and the work at Yad Vashem helps us to feel why a name matters.",
          from: [
            {
              who: "Steven Scheer, Reuters, in TribLive, November 3, 2025",
              url: "https://triblive.com/news/world/names-of-5-million-of-6-million-jews-killed-in-holocaust-now-identified",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.2",
          verses: "1-14",
          title: "The emperor's count",
          read: "Caesar Augustus gives an order. The whole empire is to be counted. So a man named Joseph takes Mary, who is expecting a child, and goes all the way to Bethlehem to register. To Rome, they're two more people on a list.\nWhile they're there, the baby is born. There's no room for them in the inn, and Mary lays Him in a manger.\nThe emperor doesn't know about it. But God sends an angel to some shepherds in the fields nearby. “Today in the city of David a Savior has been born to you.” They were sent to look for one baby, in one manger. God had used the emperor's great count to bring Him to the right town.",
        },
        side: {
          before: 5,
          title: "A number, or a name",
          read: "There's nothing wrong with counting. God asked for it Himself, and the leaders needed to know how many men they had. But a number is all that some rulers want. How many soldiers? How much tax?\nGod had them write down the names. He knew what these people had been through, and He knew whose sons they were.\nHis way is the one to learn from. Jesus said that a good shepherd “calls his own sheep by name” (John 10:3). He says that He's that Shepherd.\nWe all have to deal with numbers, at work and at school and at church. We can still stop and look up. The person at the counter has a name, too. When we use it kindly, we treat them a little more the way that God does.",
        },
        live: {
          try: "Learn the name of one person whom you see often and have never asked. Use it the next time you see them.",
          pray: "Thank God that He knows your name. Then pray for three people by theirs.",
        },
      },
    },
    "NUM.9": {
      guide: {
        heading: "Along the way",
        at: "NUM.6",
        verses: "22-27",
        title: "A blessing in silver",
        quote: "may the LORD cause His face to shine upon you and be gracious to you;",
        read: "Israel is getting ready to leave Sinai. Numbers 5 to 9 is about how to live close to a holy God. People who are unclean stay outside the camp for a time. Someone who has cheated another person has to confess it and pay it back, with a fifth more. A wife whose husband suspects her drinks water that carries a curse. If she's guilty, it will harm her. If she isn't, she “will be unaffected.” A man or woman may take a special vow, called the vow of a Nazirite.\nThen, at the end of chapter 6, God gives the priests some words to say over the people. You may have heard them in church. “May the LORD bless you and keep you.”\nChapters 7 and 9 go back a few weeks, to the gifts that the tribes brought and to the Passover. A cloud over the tent shows them when to go.\nThis study compares holding on to a blessing like a charm with looking to the One who gives it. As you read, notice who does the blessing.",
        asks: [
          ["Look closely", "Read Numbers 6:22–27. What does each line ask God to do, and who does God say will bless the people?"],
          ["Then and now", "What do people carry or wear today because they hope that it will keep them safe?"],
          ["Think it through", "What is it like when someone's face lights up at the sight of you?"],
          ["Compare", "Psalm 67 uses the same words. Why does the writer want God's blessing, and for whom?"],
          ["Your own life", "What do you reach for first when you're afraid?"],
          ["Pull it together", "How would you put this blessing in your own words, for someone you love?"],
        ],
        outside: {
          before: 2,
          title: "Two tiny scrolls",
          read: "In 1979, archaeologist Gabriel Barkay was digging in some old burial caves on a hill beside Jerusalem. In one small room that robbers had missed, a thirteen-year-old helper found two little rolls of silver. They looked like nothing much. The larger one is less than four inches long.",
          more: "The silver was so old that it could have crumbled. It took three years to find a way to open the rolls. Inside there was writing, scratched in very small letters, and it was the blessing from Numbers 6. The LORD's own name was on both of them.\nScientists later took special photographs to be sure of the date. The scrolls are about 2,600 years old. That's around four hundred years older than the Dead Sea Scrolls, and it's the oldest writing we have with words that are also in the Bible.\nPeople seem to have worn them around the neck, and they were buried with them. They're believed to have been charms, to keep evil away.\nSo the words of Numbers 6 were already loved in Jerusalem 2,600 years ago, and we still say them. But were people trusting the silver, or the LORD whose name was on it? That's a good question for us, too.",
          from: [
            {
              who: "CBS News and Associated Press, March 25, 2005",
              url: "https://www.cbsnews.com/news/science-unlocks-biblical-secrets",
            },
            {
              who: "Daniel Esparza, Aleteia, September 12, 2026",
              url: "https://aleteia.org/2026/09/12/the-oldest-bible-text-ever-found-fits-in-your-palm/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.67",
          verses: "1-7",
          title: "So that others may know",
          read: "Someone in Israel took the priests' blessing and turned it into a song. “May God be gracious to us and bless us, and cause His face to shine upon us.” You can hear Numbers 6 in it.\nBut the song goes on. Why should God bless us? “That Your ways may be known on earth, Your salvation among all nations.” The singer doesn't want to keep it. He wants every people on earth to be glad and sing.\nAt the end there's a harvest. “God, our God, blesses us,” he says, and then he looks out again, to “all the ends of the earth.”",
        },
        side: {
          before: 5,
          title: "The words, or the One who says them",
          read: "It would be easy to think that the power is in the silver. Then you'd have to be careful not to lose it.\nGod puts it differently. The priests say the words, but “I will bless them,” He says. The blessing is all about Him. He keeps us, and He's gracious to us. He turns His face toward us.\nThat's the way to receive it. A cross on a chain or a verse on the wall can help us to remember. But we don't trust the thing. We trust the Lord, and He's with us on the day that we leave it at home.\nAnd because it's His face and not our silver, there's plenty of it. We can pass it on. In Christ, Paul says, we've seen “the light of the knowledge of the glory of God in the face of Jesus Christ” (2 Corinthians 4:6).",
        },
        live: {
          try: "Say the words of Numbers 6:24–26 to someone in your family, out loud, or write them in a card.",
          pray: "Pray the blessing slowly for yourself. Then pray it again for someone who is hard for you to bless.",
        },
      },
    },
    "NUM.14": {
      guide: {
        heading: "Along the way",
        at: "NUM.10",
        verses: "1-10",
        title: "When the trumpet sounds",
        quote: "Make two trumpets of hammered silver to be used for calling the congregation and for having the camps set out.",
        read: "After almost a year at Mount Sinai, it's time to go. God has Moses make two silver trumpets. One kind of blast calls the people together. Another kind tells them to march. The cloud lifts, and for the first time the whole camp sets out in order.\nIt goes wrong very quickly. In chapter 11 the people complain, and they cry for the food they had in Egypt. God sends quail, and a plague with it, and many die. In chapter 12 Miriam and Aaron speak against Moses, and Miriam is struck with a skin disease and kept outside the camp for seven days.\nThen twelve men are sent to look at the land. Ten of them say that it can't be taken. The people refuse to go, and they talk of stoning Joshua and Caleb. God forgives them, but He says that the grown men who were counted, except Caleb and Joshua, won't enter the land. They'll be in the wilderness for forty years. The next morning they decide to go after all, without Him, and they're beaten.\nThis study compares hearing God's call and going with hearing it and staying where we are. As you read, notice when the people move, and when they don't.",
        asks: [
          ["Look closely", "Read Numbers 10:1–10. What are the trumpets for, and what does God promise when they're blown?"],
          ["Then and now", "What sounds or messages tell you to move today, and which ones have you learned to ignore?"],
          ["Think it through", "In Numbers 14:39–45 the people finally go. What is different about going then?"],
          ["Compare", "How do the workers in Nehemiah 4 get ready to answer the horn, and what are they told that God will do?"],
          ["Your own life", "What have you known for a while that God wants you to do, and what keeps you sitting still?"],
          ["Pull it together", "What helps a person trust God enough to go when it's time?"],
        ],
        outside: {
          before: 2,
          title: "A sound from a king's tomb",
          read: "What did a silver trumpet look like in those days? We don't have Israel's, but we do have an Egyptian one. Two trumpets were found in the tomb of King Tutankhamun, who ruled more than 3,000 years ago. One is made of silver. It's straight and thin, and it's almost two feet long.",
          more: "Old wall paintings show a man blowing a trumpet like this one. People who have studied it think that it was used to signal soldiers, or to keep groups of workers in order.\nIn 1939 the BBC decided to let the world hear it. During a rehearsal, the silver bell broke in pieces, and the player was left holding the stem. It was repaired just in time. On April 16, a soldier named James Tappern stood in the museum in Cairo and played. About 150 million people may have been listening. One expert called the sound “raucous and powerful.”\nIt must have been a strange thing to hear. A sound that once told men what to do had been silent for all those centuries.\nBut nobody listening in 1939 had to get up and go anywhere. That's the difference in Numbers 10. When Israel's trumpets blew, the sound was a call from God, and it asked for an answer. A signal can't do anything for people who only listen to it.",
          from: [
            {
              who: "Iwan Fox, 4barsrest, June 21, 2020",
              url: "https://4barsrest.com/articles/2020/1881.asp",
            },
            {
              who: "Alasdair Wilkins, Gizmodo, April 18, 2011",
              url: "https://gizmodo.com/hear-king-tutankhamuns-trumpets-played-for-the-first-ti-5793270",
            },
          ],
        },
        connect: {
          before: 4,
          at: "NEH.4",
          verses: "13-23",
          title: "Rally to us there",
          read: "Hundreds of years later, Nehemiah and the people are building up the wall of Jerusalem. Their enemies have said that they'll come and kill them. The workers are tired, and they're spread out along the wall.\n“Do not be afraid of them,” Nehemiah says, and he tells them why. They're to remember the Lord, “who is great and awesome.” Then he keeps a trumpeter beside him. “Wherever you hear the sound of the horn, rally to us there. Our God will fight for us!”\nSo they go on. Those who carry loads work with one hand and hold a weapon with the other, from dawn until the stars come out. They're ready to move, and they don't stop building.",
        },
        side: {
          before: 5,
          title: "Listening, or going",
          read: "Both groups had real enemies. At Kadesh, the people heard that God would give them the land, and they looked for a leader to take them back to Egypt. In Jerusalem, the people heard that God would fight for them, and they picked up their tools.\nThe second way is the one to follow. They went on because of who God is.\nNumbers shows us something else, too. The day after they refused, Israel went without God, and that wasn't faith either. Trusting Him means going when He says to go, and staying when He says to stay.\nIf you've missed a moment, it isn't the end. God stayed with these people for forty years, and He fed them every day. The writer of Hebrews remembers them, and he says to us, “Today, if you hear His voice, do not harden your hearts” (Hebrews 3:15).",
        },
        live: {
          try: "Choose one thing that you already know God wants you to do. Take the first small step before the day is over.",
          pray: "Tell God what you're afraid of. Ask Him to help you hear Him, and to help you get up when you do.",
        },
      },
    },
    "NUM.19": {
      at: "NUM.17",
      guide: {
        heading: "Along the way",
        at: "NUM.15",
        verses: "37-41",
        title: "A thread of blue",
        quote: "These will serve as tassels for you to look at, so that you may remember all the commandments of the LORD,",
        read: "Israel has just been turned back into the wilderness. Even so, God says, “When you enter the land.” He still means to take them there. He tells them about offerings, and about sinning by accident and sinning on purpose. A man who gathers wood on the Sabbath is put to death. Then God tells the people to sew tassels on their clothes, with a blue cord in each one, to help them remember.\nIn chapter 16, Korah, Dathan and Abiram rebel against Moses and Aaron. The earth swallows them with their families, though Korah's sons lived (Numbers 26:11), and fire kills 250 men. The next day the people blame Moses, and 14,700 of them die in a plague before Aaron stops it.\nThese are hard chapters. But look at what's kept afterward. The rebels' bronze censers are hammered into a cover for the altar. Aaron's staff, which bloomed overnight, is put in front of the ark. Like the tassels, they're there to remind people. Chapters 18 and 19 tell about the priests' work, and about being made clean after a death.\nThis study compares forgetting God and following our own eyes with keeping something near that helps us remember. As you read, look for the reminders.",
        asks: [
          ["Look closely", "Read Numbers 15:37–41. What were the tassels for, and what were they meant to keep people from doing?"],
          ["Then and now", "What do you keep in your house or your pocket so that you won't forget someone or something?"],
          ["Think it through", "How could a reminder stop working after a while, though it's still there?"],
          ["Compare", "In Joshua 4, who is supposed to ask about the stones, and what is the answer?"],
          ["Your own life", "Which part of the day are you most likely to forget about God?"],
          ["Pull it together", "What has God done for you that you'd want your family to still be talking about in fifty years?"],
        ],
        outside: {
          before: 3,
          title: "Blue from the sea",
          read: "In the 1950s, some small pieces of old cloth were found in caves near the Dead Sea. They're about 2,000 years old. Many years later, a researcher named Naama Sukenik tested them, to see how the colors had been made. One little piece of wool was blue.",
          more: "The dye had come from a sea snail. The color starts out as purple. It seems that somebody had put this piece in the sun, or heated it, until it turned blue.\nIt may have been made in much the same way as the blue in Numbers 15. The Bible has a special word for that blue, tekhelet. People still argue about the exact shade. Before these pieces, only two bits of cloth from that desert were known to have the snail's dye in them.\nDye from sea snails wasn't cheap. In Roman times it was said to cost as much as gold, and at times only the emperor and his family could wear purple.\nThat makes the tassel in Numbers 15 surprising. God didn't give the blue cord only to kings and priests. He told all the people of Israel to wear it. A shepherd could look down at the edge of his coat, see one blue thread, and remember whose he was.",
          from: [
            {
              who: "Robin Ngo, Bible History Daily, Biblical Archaeology Society, January 2, 2014",
              url: "https://www.biblicalarchaeology.org/daily/news/ancient-fabric-dyed-biblical-blue/",
            },
            {
              who: "Live Science, on the cloth from Wadi Murabba'at, read December 2026",
              url: "https://www.livescience.com/42265-ancient-israeli-fabrics-regal-dye.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JOS.4",
          verses: "1-9",
          title: "What do these stones mean?",
          read: "The forty years are over. Israel has just walked across the Jordan River on dry ground, because God held back the water.\nBefore the river comes back, He has twelve men pick up twelve stones from the middle of it. Each man carries one on his shoulder to the place where they'll sleep that night, and Joshua sets them up at Gilgal.\nThey aren't there to look nice. One day a child will see them and ask, “What do these stones mean to you?” Then somebody is to tell the story. “The waters of the Jordan were cut off before the ark of the covenant of the LORD.”",
        },
        side: {
          before: 5,
          title: "Our own eyes, or a reminder",
          read: "God knew how easily people forget. These people had seen the sea open, and they were already saying that Egypt had been better. He warns them about “following your own heart and your own eyes.”\nSo He gave them something to look at. A blue thread, and later a pile of stones.\nThat's the way to live, with something near us that points to Him. The thread couldn't make anybody obey, and it wasn't magic. It only asked a question each time someone saw it. Do you remember who brought you out?\nJesus gave His friends a reminder, too. The night before He died, He took bread and broke it. “This is My body, given for you; do this in remembrance of Me” (Luke 22:19).",
        },
        live: {
          try: "Put one small thing where you'll see it every day, such as a verse by the sink. Each time you see it, thank God for one thing He has done.",
          pray: "Thank God for something that He did for you long ago. Ask Him to keep you from forgetting it.",
        },
      },
    },
    "NUM.21": {
      guide: {
        heading: "Along the way",
        at: "NUM.21",
        verses: "4-9",
        title: "Look, and live",
        quote: "Make a fiery serpent and mount it on a pole. When anyone who is bitten looks at it, he will live.",
        read: "The years in the wilderness are almost over. In Numbers 20 Miriam dies, and there's no water again. Moses is told to speak to a rock. He calls the people rebels and hits it instead, and God says that he won't lead the people into the land. Edom won't let Israel pass through. Then Aaron dies on a mountain.\nIn chapter 21 Israel wins a battle against the king of Arad. But the road is long, and the people lose patience. They speak against God, and they say that they hate the bread He gives them. He sends poisonous snakes among them, and many people die.\nThey tell Moses that they've sinned, and they ask him to pray. God doesn't simply take the snakes away. He tells Moses to make a snake of bronze and put it up on a pole. Anyone who has been bitten can look at it, and live.\nThis study compares trying to save ourselves with looking to the help that God gives. As you read, notice what the bitten person has to do, and how little it is.",
        asks: [
          ["Look closely", "Read Numbers 21:4–9. What do the people ask for, and what does God give them instead?"],
          ["Then and now", "Where do people turn today when something has gone wrong that they can't fix?"],
          ["Think it through", "Why might it be hard for a person to do something as simple as look?"],
          ["Compare", "In John 3, how does Jesus say that He is like the snake on the pole?"],
          ["Your own life", "What have you been trying to fix by yourself that you could bring to God?"],
          ["Pull it together", "How would you explain to a friend what it means to look to Jesus?"],
        ],
        outside: {
          before: 3,
          title: "The doctor and the cobras",
          read: "For most of history, a bite from a deadly snake meant that you could only wait. In 1891 a French doctor named Albert Calmette was working in Saigon, in what is now Vietnam. Heavy rains drove cobras into the huts of a village, and he went to work to find something that would help.",
          more: "He gave animals a very small amount of cobra venom, too little to kill them. Their bodies learned to fight it. Then he took something from their blood that could be given to a person who had been bitten.\nBy 1895 he was making it in France, with the help of horses. His was the world's first snake antivenom. More than 120 years later, it's still made in much the same way. In many countries there still isn't enough of it.\nSomebody who's been bitten can't make the cure. He hasn't got time. It has to come from outside of him, and then he has to accept it.\nThat's the part that's like Numbers 21. The bronze snake wasn't medicine, and there was no healing power in the metal. God healed them. But the people who'd been bitten were just as helpless, and the help came from Someone else. All that they could do was look.",
          from: [
            {
              who: "Susan Scutti, Global Health Matters, U.S. National Institutes of Health, September/October 2022",
              url: "https://fic.nih.gov/News/GlobalHealthMatters/september-october-2022/Pages/antivenom-brief-history.aspx",
            },
            {
              who: "Emily Osterloff and Kerry Lotzof, Natural History Museum, London, read December 2026",
              url: "https://nhm.ac.uk/discover/mastering-venom.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.3",
          verses: "9-17",
          title: "Lifted up",
          read: "One night a teacher named Nicodemus comes to talk to Jesus. He knows the books of Moses very well, but he can't understand what Jesus is telling him.\nSo Jesus reminds him of a story that he knows. “Just as Moses lifted up the snake in the wilderness, so the Son of Man must be lifted up, that everyone who believes in Him may have eternal life.” John uses the words “lifted up” for the cross.\nThen comes the verse that so many people know by heart. “For God so loved the world that He gave His one and only Son.”\nAnd the next one tells us why He came. He didn't come “to condemn the world, but to save the world through Him.”",
        },
        side: {
          before: 5,
          title: "Saving myself, or looking up",
          read: "Imagine a man in that camp who's been bitten. He could tie up his leg. He could say that it wasn't so bad, or he could try to kill every snake.\nOr he could believe what God had said, and turn his head.\nThat's the way to follow. It wasn't that the look was worth anything. It showed that he trusted God to do what He'd promised.\nJesus says that it's the same with Him. We've all been bitten by sin, and we can't cure it. God has lifted up His Son. Trusting Him is where it starts, and the rest of our lives is learning to keep looking.\nThe Bible tells one more thing about the bronze snake. Many years later people were burning incense to it, and King Hezekiah broke it in pieces (2 Kings 18:4). It was only meant to point to God.",
        },
        live: {
          try: "Read John 3:14–17 out loud. Then tell somebody, in your own words, what Jesus has done for you.",
          pray: "Tell God the thing that you can't fix. Then look to Jesus, and thank Him that He came to save.",
        },
      },
    },
    "NUM.30": {
      at: "NUM.27",
      guide: {
        heading: "Along the way",
        at: "NUM.27",
        verses: "1-11",
        title: "Five sisters and a question",
        quote: "The daughters of Zelophehad speak correctly.",
        read: "Israel is camped across from Jericho, and it's time to count the people again. There are 601,730 men who can fight. Of the men who were counted at Sinai, only Caleb and Joshua are left. The land will be divided among the families on this new list.\nThat's when five sisters come forward. Mahlah, Noah, Hoglah, Milcah and Tirzah have lost their father, and he had no sons. As things stand, his name will be lost, and they'll have no land. They bring their question to Moses in front of everyone, and Moses brings it to God. God says that they're right, and He makes it a law for all Israel.\nThen God shows Moses that he'll see the land but not enter it, and Joshua is chosen to lead. Chapters 28 and 29 list the offerings for each day and each feast. Chapter 30 is about keeping promises made to God. A father could cancel a young daughter's vow, and a husband his wife's, on the day that he heard of it.\nThis study compares saying “that's how it is” with bringing an honest question to God. As you read, notice what the sisters ask for, and who answers.",
        asks: [
          ["Look closely", "Read Numbers 27:1–11. What reasons do the sisters give, and what does God say about them?"],
          ["Then and now", "What does owning land or a home give a family, in their day and in ours?"],
          ["Think it through", "Why might God have let this law come through a question that somebody asked?"],
          ["Compare", "In Joshua 17, what do the sisters do when the time comes to share out the land?"],
          ["Your own life", "What question have you been carrying that you haven't yet brought to God?"],
          ["Pull it together", "What does this story show you about how God listens?"],
        ],
        outside: {
          before: 3,
          title: "A law that took years",
          read: "In New York in the 1830s, what a woman owned came under her husband's control when she married. In 1837 a bill was written to change that, and it failed. Ernestine Rose, a rabbi's daughter from Poland, took petitions from person to person. She spoke about it in public, too.",
          more: "Hard times helped people to see the problem. Businesses failed in those years. If a husband went into debt, what his wife had brought from her parents could be taken to pay for it.\nNew York's turn came in April 1848. The new law said that what a wife owned “shall not be subject to the disposal of her husband.” It didn't cover everything. The wages that she earned still weren't hers.\nNot everyone agreed. Some people feared that it would divide husbands and wives.\nNumbers 27 is a long way from New York, and the two laws aren't the same. The sisters could inherit because they had no brothers. But both stories begin with a woman who saw something missing in the law and said so. One had to wait for lawmakers to change their minds. The sisters' question went to God, and He said that they were right.",
          from: [
            {
              who: "The American Promise, sixth edition, on Ernestine Rose and the law of 1848, read December 2026",
              url: "https://digfir-published.macmillanusa.com/tap6e/tap6e_ch14_18.html",
            },
            {
              who: "National Women's History Museum, the text of the law of April 7, 1848",
              url: "https://www.womenshistory.org/resources/primary-source/act-effectual-protection-property-married-women",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JOS.17",
          verses: "3-6",
          title: "They ask again",
          read: "Years have gone by. Moses is dead, and Joshua is leading the people. Israel has crossed the river, and the land is being shared out by families.\nThe same five sisters come forward, and the Bible gives all their names again. This time they stand in front of Joshua and Eleazar the priest.\nThey don't have to argue. “The LORD commanded Moses to give us an inheritance among our brothers,” they say.\nAnd Joshua gives it to them, “in keeping with the command of the LORD.” What God had said beside the Jordan was still true when they came to collect it.",
        },
        side: {
          before: 5,
          title: "That's how it is, or let's ask",
          read: "The sisters could have said that nothing could be done. They might also have grumbled, as so many people do in Numbers. They did neither. They came to the place where God was worshiped, they told the truth about their father, and they asked.\nMoses did something wise, too. He didn't have an answer, so he didn't make one up. He asked God.\nThat's the way to follow. God isn't bothered by an honest question. He may say yes, as He did here. He may say no, as He did to Moses about the land. Either way, we've brought it to the right place.\nAnd what He promises, He keeps. Peter writes that those who belong to Jesus have an inheritance that is “imperishable, undefiled, and unfading, reserved in heaven for you” (1 Peter 1:4).",
        },
        live: {
          try: "Write down one honest question for God. Pray about it every day this week, and look for what the Bible says about it.",
          pray: "Bring God the question that you've been carrying. Thank Him that He listens, and ask Him to help you trust His answer.",
        },
      },
    },
    "NUM.36": {
      guide: {
        heading: "Along the way",
        at: "NUM.35",
        verses: "9-15",
        title: "A safe place to run",
        quote:
          "You are to have these cities as a refuge from the avenger, so that the manslayer will not die until he stands trial before the assembly.",
        read: "Israel is about to cross the Jordan, and these chapters settle what has to be settled first.\nChapter 31 is hard to read. God tells Israel to go to war with Midian, because of what happened at Peor. The men are killed, and Balaam with them. Moses orders the boys killed too, and every woman who has been with a man. The girls are kept alive as captives. The Bible doesn't soften it.\nTwo tribes ask to live on this side of the river, and they promise to help the others first. Moses writes down every camp since Egypt. God tells Israel to drive out the people of the land and destroy their idols, or they'll be trouble for them later. The five sisters marry inside their own tribe, so that its land stays with it.\nIn chapter 35 God sets apart six cities of refuge. When someone was killed, a relative, called the avenger, could go after the killer. If the death was an accident, that person could run to one of these cities and be safe until a trial. A murderer couldn't hide there.\nThis study compares settling things in anger with making room for the truth. As you read, notice who may use these cities.",
        asks: [
          ["Look closely", "Read Numbers 35:9–15. Who may run to these cities, and what has to happen before anyone is punished?"],
          ["Then and now", "What do we have today that keeps angry people from settling things on the spot?"],
          [
            "Think it through",
            "God cared about the person who was killed, and about the one who hadn't meant to do it. How do you see both in this chapter?",
          ],
          ["Compare", "In Hebrews 6, who has run for safety, and what are they holding on to?"],
          ["Your own life", "When have you judged somebody before you'd heard the whole story?"],
          ["Pull it together", "What does it tell you about God that He planned a safe place before anyone needed it?"],
        ],
        outside: {
          before: 3,
          title: "The ring on the door",
          read: "On the north door of Durham Cathedral, in England, there's a big bronze ring in the mouth of a lion. The one there now is a copy, and the first was made in the 1100s. For hundreds of years, a person who was running for his life could take hold of that ring and be safe.",
          more: "A monk watched from a room above the door. When somebody grabbed the ring, he rang a bell. The person was given a black gown with a yellow cross on it, and a place to sleep under one of the towers.\nIt lasted for 37 days. After that he had to stand trial or leave the country. In 1624 England ended this kind of safety, called sanctuary. By then many people thought that it was helping criminals.\nThere's one big difference. At Durham, a murderer could take hold of the ring. In Numbers 35 he couldn't stay. God said that a killer who meant to do it had to answer for it, and that no amount of money could change that. It took more than one witness to prove it, too.\nBut the two are alike in this. For a while, anger had to stop at the door. That gave time for the truth to come out. God had put that into Israel's law long before anyone built a cathedral.",
          from: [
            {
              who: "Durham Cathedral, on the Sanctuary Ring, read December 2026",
              url: "https://durhamcathedral.co.uk/explore/treasures-collections/our-most-famous-items/the-sanctuary-ring",
            },
            {
              who: "Eric Grundhauser, Atlas Obscura, July 24, 2015",
              url: "https://www.atlasobscura.com/articles/what-it-was-like-to-seek-asylum-in-medieval-england",
            },
          ],
        },
        connect: {
          before: 4,
          at: "HEB.6",
          verses: "13-20",
          title: "We who have fled",
          read: "The people who first read Hebrews had suffered for their faith, and some were getting tired. The writer wants them to know that they can count on God.\nHe reminds them of Abraham. God made him a promise, and then He swore by Himself that He'd keep it. “It is impossible for God to lie.”\nThen he uses a picture. “We who have fled to take hold of the hope set before us” can be strongly encouraged. He's speaking of people who ran for safety and got there.\nThat hope is “an anchor for the soul, firm and secure.” It goes all the way in to where God is, because Jesus has gone in ahead of us. He is our high priest forever.",
        },
        side: {
          before: 5,
          title: "Strike now, or stop and hear",
          read: "When somebody has been hurt, it can feel right to strike back at once. God didn't tell the family that their loss was small. He said that blood matters so much that it stains the land. But He made everyone stop until the truth was known.\nThat's the way to follow. Before we decide what somebody deserves, we can find out what happened.\nThere's something here about Jesus, too. A person who had killed by accident stayed in the city until the high priest died, and then he could go home. Many Christians see a picture of Jesus in that. Numbers doesn't say so itself.\nHebrews does say that He's our high priest, and that we can run to Him. Those cities were only for people who hadn't meant to do it. Jesus takes in the guilty who come to Him, because He died for them.",
        },
        live: {
          try: "The next time you hear something bad about a person, wait. Find out one more fact before you say anything about it.",
          pray: "Tell Jesus what you're running from. Thank Him that you can come to Him, and ask Him to help you be fair to others.",
        },
      },
    },
  },
  // Heart, Mind and Soul: the whole person, and finding joy in Christ.
  themes: {
    "GEN.9": {
      guide: {
        heading: "The whole person",
        at: "GEN.9",
        verses: "8-17",
        title: "Looking up",
        quote: "I have set My rainbow in the clouds",
        read: "Genesis 5 to 9 covers the ten generations from Adam to Noah, and then the flood. The world has become violent, and Genesis says that God “was grieved in His heart.” Noah builds an ark. His family and the animals go in, and the rain comes.\nIt's easy to hurry to the end of this story, but Noah couldn't. He was in the ark for about a year. The rain stopped after forty days, and then came months of waiting for the water to go down. He opened a window. He sent out a raven, and then a dove, and he waited seven days to try again. The Bible doesn't tell us what he was thinking, but it does show us a person who had to keep going without knowing how long it would take.\nWhen Noah finally steps outside, he builds an altar and worships. Then God makes a promise to every living creature, and He puts the sign of it up in the sky, where a person has to look up to see it. As you go through this study, notice what helps people lift their eyes after something hard.",
        asks: [
          ["Look closely", "Read Genesis 8:6–12. How does Noah find out what is going on outside the ark?"],
          ["Think it through", "What do you think it might have been like to step out in 8:18 and see the sky and the ground again?"],
          [
            "Body and mind",
            "When has something outdoors made your worries feel smaller?",
            "The people on the wonder walks weren't told to stop worrying. They were only asked to pay attention to something bigger than themselves.",
          ],
          ["Compare", "Noah and David both look up at the sky. What does each of them learn there about God?"],
          [
            "Pull it together",
            "Can a person feel small and cared for at the same time, and why do you think so?",
            "In Psalm 8 David feels very small, and he also says that God crowns people “with glory and honor.”",
          ],
          ["Your own life", "What has helped you look up again after a hard stretch?"],
        ],
        outside: {
          before: 3,
          title: "What fifteen minutes of wonder can do",
          read: "Researchers at the University of California, San Francisco asked 52 older adults to take a 15-minute walk every week for eight weeks. Half of them were given one more thing to do. They were asked to look for awe, which is what we feel when something is much bigger than we are and we can't quite take it in.",
          more: "Both groups got their exercise, and the ones who weren't told about awe walked even more often. But it was the other group whose days began to change. They felt more compassion and more gratitude, and that was true on ordinary days as well as on the walks.\nEveryone also took pictures of themselves along the way. Over the eight weeks, the people looking for wonder took up less and less of their own pictures. They let more of the world in, and their smiles grew. Virginia Sturm, who led the study, says that awe gives us a “small self.” She means a healthy sense of where we fit, and not that we don't matter. The change was a modest one, but it grew with practice.",
          by: "Virginia Sturm studies emotion and the brain at the University of California, San Francisco.",
          from: [
            {
              who: "Nicholas Weiler, UC San Francisco, September 21, 2020",
              url: "https://www.ucsf.edu/news/2020/09/418551/awe-walks-boost-emotional-well-being",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.8",
          verses: "1-9",
          title: "David under the night sky",
          read: "David wrote this psalm while he was thinking about the night sky. He looks at the moon and the stars, which God has set in place, and a question comes to him: “what is man that You are mindful of him?”\nHe doesn't stay with how small he is. He goes on to say that God has crowned people with glory and honor, and has trusted them with the animals, the birds and the fish. That may sound familiar, because the animals and the birds were in Noah's care, too. The psalm ends with the same words that it began with, “how majestic is Your name in all the earth!”",
        },
        live: {
          try: "Take a fifteen-minute walk, or sit by a window, and look for one thing that fills you with wonder.",
          pray: "Tell God about something you've been waiting for. Then thank Him for one thing you can see from where you are.",
        },
        side: {
          before: 5,
          title: "Small, and cared for",
          read: "Noah looked up after a disaster, and David looked up on an ordinary night. Noah saw a promise. David saw how great God is, and he was amazed that a God like that would think about people at all.\nWorry makes our world shrink until our own trouble is all that we can see. Wonder does the opposite. It makes us smaller and makes the world bigger, and that can be a relief. But the Bible goes one step further than the research does. We aren't only small. The God who made the sky knows that we are here, and He cares for us.",
        },
      },
    },
    "GEN.11": {
      guide: {
        heading: "The whole person",
        at: "GEN.11",
        verses: "1-9",
        title: "Wanting to be somebody",
        quote: "that we may make a name for ourselves",
        read: "Genesis 10 and 11 tell how one family became many nations. Chapter 10 lists the families that came from Noah's three sons, with their lands and their languages. Chapter 11 goes back to tell how the languages came about.\nPeople settle on a plain, and they learn to make strong bricks. They decide to build a city with a tower that reaches to the heavens. They tell us why, too. They want to make a name for themselves, and they don't want to be scattered. One of those is a wish, and the other one is a fear. God comes down to see what they are building. He mixes up their language, and they stop building and spread out over the earth.\nMost of us have felt both of those things. We want to matter, and we're afraid of being left out or forgotten. Those feelings can drive a person to work very hard. As you go through this study, notice what people do when they want to be important, and what it does to them.",
        asks: [
          ["Look closely", "Read Genesis 11:3–4. How many times do the builders say “us” or “ourselves”?"],
          ["Think it through", "Which do you hear more strongly in the builders' words, the wish to be known or the fear of being scattered?"],
          ["Heart", "What do your own heroes have in common?", "Most people name someone close to them, and not someone famous."],
          ["Compare", "How is what James and John want like what the builders of Babel want?"],
          [
            "Weigh it",
            "Jesus doesn't tell them to stop wanting to be great. What does He change?",
            "Look again at what Jesus says in Mark 10:43–45.",
          ],
          ["Pull it together", "From all of this, what would you say a person needs in order to feel that they matter?"],
        ],
        outside: {
          before: 3,
          title: "Does it work to chase status?",
          read: "Elizabeth Svoboda, who writes about science, wanted to know what happens to people who chase status. It isn't a silly thing to want, she says, because the way others see us does affect how we're treated. But people who measure themselves by what others think tend to be unhappy, whether or not they get what they were after.",
          more: "Then she looks at who really earns respect. When the psychologist Scott Allison asked people to name their heroes, they mostly named family members or people who had taken care of them. They seldom named somebody famous.\nIn another study, Robb Willer, a sociologist at Stanford University, had people play a game in which they could give to their group or keep more for themselves. The ones who gave the most ended up with the most respect from the others. They hadn't asked for it. So one of the surest ways to be somebody, it seems, is to be busy caring about somebody else.",
          by: "Elizabeth Svoboda is the author of What Makes a Hero?, a book about the science of selflessness.",
          from: [
            {
              who: "Elizabeth Svoboda, Greater Good Magazine, April 3, 2019",
              url: "https://greatergood.berkeley.edu/article/item/What_Happens_When_We_Seek_Status_Instead_of_Goodness",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.10",
          verses: "35-45",
          title: "The best seats",
          read: "James and John were brothers, and they were two of Jesus' closest followers. One day they asked Him for a favor. When He came into His glory, they wanted to sit on either side of Him, in the two best seats.\nJesus told them that they didn't know what they were asking. The other ten heard about it and were angry with the brothers. So Jesus called all of them together. He said that the rulers they knew liked to lord it over people. “But it shall not be this way among you,” He said. “Instead, whoever wants to become great among you must be your servant.” Then He told them that this was why He had come Himself.",
        },
        live: {
          try: "Tell one of your heroes what they did for you. If they're gone, tell someone else about them.",
          pray: "Tell God where you've been trying to prove yourself. Ask Him to show you one person you can serve instead.",
        },
        side: {
          before: 5,
          title: "Two ways to be great",
          read: "The builders of Babel and the two brothers wanted the same thing. They wanted to be important, and they thought that they would get there by being higher up than other people.\nIt didn't work in either story. The builders were afraid of being scattered, and that is just what happened to them. James and John asked for the best seats, and they ended up in a quarrel with their friends.\nJesus shows them the better way. Greatness in His kingdom goes down, and not up. It belongs to the person who serves, and He was about to show them what that looked like by giving His own life.",
        },
      },
    },
    "GEN.14": {
      guide: {
        heading: "The whole person",
        at: "GEN.13",
        verses: "1-18",
        title: "A closed fist and an open hand",
        quote: "If you go to the left, I will go to the right; if you go to the right, I will go to the left.",
        read: "In Genesis 12 to 14, God calls Abram to leave home, and Abram goes. These chapters show him at some of his worst moments, and also at some of his best.\nFirst there is a famine, and he goes to Egypt to stay alive. He is afraid that someone will kill him to take his wife, so he asks Sarai to say that she is his sister. It keeps him safe, and it puts her in danger. She is taken into Pharaoh's house, and it is God who gets her out.\nIn the next chapter he has another problem. He and his nephew Lot have so many animals that the land can't feed them all. Abram is older, and God has promised the land to him. He could have chosen first. Instead he lets Lot choose, and Lot takes the green valley. It's the same man, and he is facing the same kind of worry about having enough. As you go through this study, notice what fear does to him, and what trust does.",
        asks: [
          ["Look closely", "Read Genesis 12:11–13 and then 13:8–9. What is Abram trying to protect each time?"],
          ["Mind", "Where do you see fear narrowing what Abram can think about in Egypt?"],
          ["Compare", "What does the widow do in her famine that Abram didn't do in his?"],
          ["Body and mind", "How can you tell, in your body or in your thoughts, when the fear of not having enough has taken hold of you?"],
          [
            "Your own life",
            "What could you hold a little more loosely this week?",
            "It doesn't have to be money. It can be time, or credit, or getting to choose first.",
          ],
          [
            "Pull it together",
            "What do you think helped Abram open his hand in chapter 13?",
            "Before he spoke to Lot, he had gone back to the place where he built his altar, and he “called on the name of the LORD” (13:4).",
          ],
        ],
        outside: {
          before: 2,
          title: "What “not enough” does to the mind",
          read: "Eldar Shafir is a psychologist who studies what happens when people don't have enough of something, whether it is money, time, or company. He and the economist Sendhil Mullainathan found that it takes up room in the mind. He calls it tunneling. The thing we are short of is all that we can see, and there is less left over for everything else.",
          more: "In one study, they tested sugarcane farmers in India twice. Before the harvest, money was short, and after the harvest there was plenty. They were the same people, but they scored much lower before the harvest, by about as much as ten points on an IQ test.\nThis doesn't mean that people who are short of money aren't smart or don't care. It means that worry is heavy, and it leaves anyone with less to think with. It can push us into choices that help today and hurt tomorrow. Shafir's advice is to build in a little room, such as some savings, or a few quiet minutes in the day that he calls “having a meeting with yourself.”",
          by: "Eldar Shafir teaches psychology at Princeton University and helped write the book Scarcity.",
          from: [
            {
              who: "Amy Novotney, Monitor on Psychology, American Psychological Association, February 2014",
              url: "https://www.apa.org/monitor/2014/02/scarcity",
            },
          ],
        },
        connect: {
          before: 3,
          at: "1KI.17",
          verses: "7-16",
          title: "The last of the flour",
          read: "This is another famine, hundreds of years later. There has been no rain, and God sends the prophet Elijah to a widow in a town called Zarephath. When he finds her, she is picking up sticks to cook one last meal for herself and her son. All she has is a handful of flour and a little oil.\nElijah asks her to make him a small loaf first. He tells her not to be afraid, because God has said that the flour and the oil won't run out. She goes and does it. “So she went and did according to the word of Elijah,” the Bible says, “and there was food every day” for all of them.",
        },
        side: {
          before: 4,
          title: "What fear does, and what trust does",
          read: "In Egypt, Abram was afraid, and fear closed his hand. He could think only about staying alive, and somebody else paid for it. The widow had more reason to be afraid than he did. But she trusted what God had said, and she opened her hand.\nHers is the better response, and by chapter 13 Abram shows it, too. He lets Lot have the best land, and it looks like he trusts God to take care of him.\nTrust doesn't mean pretending that there is plenty. The widow counted her flour, and she knew how little there was. It means that fear doesn't get to make the decision. And the time in Egypt was one bad moment, not the whole man. God stayed with Abram, and He kept teaching him.",
        },
        live: {
          try: "Let someone else choose first this week, and don't mention that you did.",
          pray: "Tell God what you're afraid of running out of. Ask Him for enough for today.",
        },
      },
    },
    "GEN.18": {
      guide: {
        heading: "The whole person",
        at: "GEN.16",
        verses: "1-6",
        title: "When waiting gets too hard",
        quote: "Please go to my maidservant; perhaps I can build a family by her.",
        read: "In Genesis 15 to 18, Abram and Sarai are waiting. God has promised them a child, and nothing has happened. In chapter 15, God takes Abram outside to look at the stars, and Abram believes Him. In chapter 16 they have been in Canaan for ten years, and there is still no baby.\nSarai has carried this for a long time, and she comes up with a plan. Abram can have a child with Hagar, her servant. People in that world did this, so it may have seemed sensible. But the chapter doesn't say that anybody asked God about it. The plan works, and it brings contempt, blame and cruelty into their home. Hagar ends up running away into the desert.\nGod doesn't leave any of them there. By chapter 18 He comes to their tent and promises the baby again. Sarah laughs to herself, because by now it sounds impossible. As you go through this study, notice what long waiting does to a person's thoughts, and to the way they treat others.",
        asks: [
          ["Look closely", "Read Genesis 16:1–6. What does Sarai say that shows how tired of waiting she is?"],
          ["Mind", "Why is it so hard to do nothing when something matters to you?"],
          ["Compare", "What does Hannah do with her sadness that Sarai doesn't do in chapter 16?"],
          ["Heart and body", "How does waiting show up in you, in your sleep, your temper, or your thoughts?"],
          ["Your own life", "What are you tempted to fix right now that you haven't prayed about yet?"],
          [
            "Pull it together",
            "What do you hear in God's question to Abraham about Sarah's laugh?",
            "“Is anything too difficult for the LORD?” He asks (18:14). Then He gives the promise one more time.",
          ],
        ],
        outside: {
          before: 2,
          title: "The goalkeeper who can't stand still",
          read: "In soccer, a goalkeeper facing a penalty kick has almost no time to choose. Researchers in Israel studied 286 of these kicks from top matches. The keepers dove left or right nearly 94 times out of 100. But when they stayed in the middle, they stopped a third of the shots. That was more than twice as often as when they dove.",
          more: "So why jump? The researchers think that it has to do with regret. If you dive and the ball goes in, at least you tried. If you stand still and it goes in, you feel as if you did nothing. They called it an action bias, which means that we lean toward doing something even when waiting would be wiser.\nThey asked 32 professional goalkeepers about it. Of the ones who said that it mattered where they were standing when a goal went in, most said that they would feel worse if they had stayed in the center.\nMost of us know that feeling. Doing something, anything, can calm us down for a while. It doesn't always help the situation, and it can cost somebody else a great deal.",
          by: "Michael Bar-Eli did the study with Ofer Azar and three other researchers.",
          from: [
            {
              who: "Christian Jarrett, British Psychological Society, November 28, 2007",
              url: "https://www.bps.org.uk/research-digest/dont-jump-advice-goalkeepers-economic-psychology",
            },
            {
              who: "Bar-Eli and others, Journal of Economic Psychology, 2007",
              url: "https://mpra.ub.uni-muenchen.de/4477/",
            },
          ],
        },
        connect: {
          before: 3,
          at: "1SA.1",
          verses: "9-18",
          title: "Hannah pours it out",
          read: "Hundreds of years later, another woman longs for a child. Year after year, her husband's other wife taunts her until she cries and can't eat.\nOne day Hannah goes to the house of the LORD and prays through her tears. Her lips move, but no sound comes out, and the priest thinks that she is drunk. She tells him that she has “poured out my soul before the LORD.” He sends her off in peace. Then the Bible says that “she began to eat, and her face was no longer downcast.” She doesn't have a baby yet, and nobody has told her when she will. But something in her has already changed.",
        },
        side: {
          before: 4,
          title: "Taking over, or pouring it out",
          read: "Sarai and Hannah carry the same sorrow, and there's nothing wrong with the sorrow. The difference is where they take it. In chapter 16, Sarai takes hold of the problem herself, and other people pay for it. Hannah takes her pain to God and tells Him all of it.\nHannah's is the better response. It didn't make the waiting shorter. It did mean that she wasn't alone in it, and her pain didn't turn into harm for somebody else.\nSarah's story doesn't end in chapter 16, either. God kept His promise to her, and Hebrews 11 remembers her for her faith. A bad moment in a long wait isn't the end of anybody's story.",
        },
        live: {
          try: "Before you act on something that's worrying you, wait one day and pray about it first.",
          pray: "Pour out the whole thing to God, as Hannah did. You don't have to make it sound nice.",
        },
      },
    },
    "GEN.22": {
      guide: {
        heading: "The whole person",
        at: "GEN.21",
        verses: "1-9",
        title: "Two kinds of laughter",
        quote: "God has made me laugh, and everyone who hears of this will laugh with me.",
        read: "Genesis 19 to 22 has some of the heaviest chapters in the book. Sodom is destroyed. Abraham gives in to an old fear. Hagar and her son nearly die of thirst, and Abraham faces the hardest thing he is ever asked to do. In the middle of all that, a baby is born, and an old woman laughs.\nYou've heard Sarah laugh before. In chapter 18 she laughed quietly behind the tent door, because she didn't believe that it could happen. When God asked about it, she was afraid and said that she hadn't. Then the LORD did just what He had promised. Now she is holding her son, and she isn't hiding anything. She wants everybody to laugh with her. Even the baby's name, Isaac, means “he laughs.”\nA few verses later there is another kind of laughter. At the feast for Isaac, his half brother makes fun of him, and it tears the family apart. As you go through this study, notice what laughter can do to people, for good and for harm.",
        asks: [
          ["Look closely", "Read Genesis 18:12–15 and then 21:1–7. What has changed in the way that Sarah laughs?"],
          ["Body", "How do you feel in your body after a really good laugh?"],
          ["Compare", "How is the laughter in Jairus' house different from Sarah's?"],
          ["Mind and heart", "How can you tell when joking has started to hurt someone?"],
          ["Your own life", "Which promise of God do you find hard to believe right now?"],
          [
            "Pull it together",
            "How can a person make room for joy when life is also hard?",
            "In Genesis 21, a feast and a mother's tears come only a few verses apart.",
          ],
        ],
        outside: {
          before: 2,
          title: "What a good laugh does for you",
          read: "The Mayo Clinic says that laughter is good for more than your mood. When you laugh, you take in more air, and your heart, lungs and muscles get to work. Your heart rate and blood pressure go up, and then they come back down, and you feel relaxed. It can ease some of the ways that stress shows up in the body.",
          more: "In 2023, two researchers put together eight studies on laughter and cortisol, a hormone that our bodies make under stress. On average, it was about a third lower in people who had been laughing than in people who hadn't. The studies were small, and the researchers say that better ones are needed.\nCompany matters, too. Robin Dunbar of Oxford University found that people could stand more pain after about fifteen minutes of comedy with others. The ones who watched alone got a little less out of it.\nNobody is saying that a laugh will cure an illness. The Mayo Clinic also adds a warning that fits this chapter: don't laugh at the expense of others.",
          by: "The Mayo Clinic is a group of hospitals known for its research and its health advice.",
          from: [
            {
              who: "Mayo Clinic, July 22, 2026",
              url: "https://www.mayoclinic.org/healthy-lifestyle/stress-management/in-depth/stress-relief/art-20044456",
            },
            {
              who: "Kramer and Leitao, PLOS ONE, May 23, 2023",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10204943/",
            },
            {
              who: "Jennifer Welsh, Live Science, on Dunbar's 2011 study",
              url: "https://www.livescience.com/16038-laughter-soothes-pain.html",
            },
          ],
        },
        connect: {
          before: 3,
          at: "LUK.8",
          verses: "49-56",
          title: "They laughed at Him",
          read: "A man named Jairus has come to Jesus because his only daughter is dying. Before they can get there, somebody brings the news that she is dead. “Do not be afraid,” Jesus tells him. “Just believe, and she will be healed.”\nThe house is full of people crying. Jesus tells them to stop, and says that the girl is asleep. They laugh at Him, because they know that she is dead. He doesn't argue with them. He takes the girl by the hand and says, “Child, get up!” She gets up at once, and Jesus tells her parents to give her something to eat.",
        },
        side: {
          before: 4,
          title: "Laughing at, or laughing with",
          read: "The people in Jairus' house laughed at Jesus because they were sure of what couldn't happen. Sarah's first laugh was a little like that, though hers was quieter and sadder. Ishmael's laughter was at a small child. That kind of laughter shuts somebody out.\nSarah's second laugh is the better one. It comes from thankfulness, and there's room in it for everybody. “Everyone who hears of this will laugh with me,” she says.\nNotice that God didn't take His promise back because of how she laughed the first time. He was patient with her. “The LORD did for Sarah what He had promised.” Her first laugh ended with her being afraid. The second one she could share, and every time she called her son's name, she could remember who had kept His word.",
        },
        live: {
          try: "Laugh with someone this week, in person if you can. Skip the joke that has a target.",
          pray: "Thank God for something that made you laugh. If it's been a long time, tell Him that, too.",
        },
      },
    },
    "GEN.25": {
      guide: {
        heading: "The whole person",
        at: "GEN.25",
        verses: "27-34",
        title: "Two hungry men",
        quote: "I am about to die, so what good is a birthright to me?",
        read: "Genesis 23 to 25 takes one family from a funeral to a wedding to a kitchen. Abraham buries Sarah. His servant finds a wife for Isaac at a well. Then Isaac and Rebekah have twins, Esau and Jacob, who are different in almost every way.\nThe last scene is a small one. Esau comes in from the field, and he is famished. Jacob is cooking stew. He could simply have fed his brother, but he names a price. He wants the birthright, which was the firstborn son's place in the family and his larger share of what their father would leave.\nEsau says that he is about to die. He may have felt that way, but he eats, and then he gets up and walks out. This study puts two hungry men next to each other. One gives away something that matters because his body is shouting at him. The other is much hungrier, and he waits. Notice how each of them talks about the food that he wants.",
        asks: [
          ["Look closely", "Read Genesis 25:29–34. What does Esau say about his hunger, and what does he do after he eats?"],
          ["Body", "What are you like when you haven't eaten?"],
          ["Compare", "What does Jesus say to the offer of bread that Esau doesn't say to the offer of stew?"],
          ["Mind and heart", "Besides hunger, what makes it hard for you to think about later?"],
          ["Your own life", "What is a “birthright” in your life, something too good to trade away on a bad day?"],
          ["Pull it together", "How can taking care of your body help you to be faithful to God?"],
        ],
        outside: {
          before: 2,
          title: "What hunger does to a decision",
          read: "Researchers at the University of Dundee in Scotland tested 50 people twice, once after they had eaten and once when they had eaten nothing that day. They offered them a choice between a small reward now and a bigger one later. When people were hungry, they were far more likely to take the small one now.",
          more: "Usually, people were willing to wait 35 days if it meant that a reward would double. When they were hungry, they would wait only 3. And it wasn't only about food. The same thing happened with rewards that had nothing to do with eating.\nHunger changes our mood, too. In 2022, a team led by Viren Swami asked 64 adults to report on their hunger and their feelings, five times a day for three weeks. When people were hungrier, they were angrier, more irritable, and less able to enjoy things. Swami says that it can help just to put a name on it. If you know that you're cross because you're hungry, you're less likely to act on it.\nNone of this means that Esau couldn't help it. It does mean that a tired, hungry body is a poor place to make a lasting decision. Sometimes the wise thing to do is very ordinary. Eat something, sleep on it, and answer tomorrow.",
          by: "Benjamin Vincent led the Dundee study. Viren Swami teaches social psychology at Anglia Ruskin University in England.",
          from: [
            {
              who: "University of Dundee, September 16, 2019",
              url: "https://www.dundee.ac.uk/stories/dont-make-major-decisions-empty-stomach-research-suggests",
            },
            {
              who: "Anglia Ruskin University, July 6, 2022",
              url: "https://aru.ac.uk/news/hunger-really-can-make-us-feel-hangry-study",
            },
          ],
        },
        connect: {
          before: 3,
          at: "MAT.4",
          verses: "1-11",
          title: "Hungry in the wilderness",
          read: "Jesus has gone without food for forty days and forty nights. Matthew says it simply: “He was hungry.” That is when the tempter comes to Him, and he starts with food. “If You are the Son of God, tell these stones to become bread.”\nBread isn't a bad thing, and Jesus really does need to eat. But He won't take it this way. He answers with a line of Scripture that He already knows by heart. “Man shall not live on bread alone, but on every word that comes from the mouth of God.” Two more offers follow, and He turns those down as well. When it's over, angels come and take care of Him.",
        },
        side: {
          before: 4,
          title: "Now, or later",
          read: "Esau looks at the stew, and everything else gets small. His birthright is far off, and the bowl is right there. Genesis says that he “despised his birthright,” and Hebrews 12:16 remembers him as the man who sold it “for a single meal.”\nJesus is hungry, too, and He doesn't pretend that He isn't. But His hunger doesn't get to decide. He remembers who His Father is and what His Father has said, and He waits.\nJesus' answer is the one to follow. The body's needs are real, and God made us with them. They just aren't good at giving orders. And Esau isn't the only one to learn from here. Jacob saw that his own brother was hungry, and he used it. A person who loves his brother feeds him first.",
        },
        live: {
          try: "Before your next big decision, ask yourself if you've eaten, slept, and prayed. If you haven't, wait.",
          pray: "Tell God what you want right now. Then ask Him to help you want what lasts.",
        },
      },
    },
    "GEN.28": {
      guide: {
        heading: "The whole person",
        at: "GEN.27",
        verses: "30-45",
        title: "The weight of a grudge",
        quote: "Do you have only one blessing, my father? Bless me too, O my father!",
        read: "Genesis 26 to 28 is about a family that comes apart. Isaac is old and nearly blind, and he wants to bless Esau, his older son. Rebekah overhears him. She dresses Jacob in his brother's clothes and sends him in first, and Isaac gives the blessing to the wrong son.\nWhen Esau finds out, he cries out loud, and it's hard to read. He has been lied to by his own brother, and his mother planned it. His anger makes sense. What he does with it is another matter. He holds on to it. He starts to make plans, and Rebekah hears that he is comforting himself with the thought of killing Jacob. By the end, Jacob is running for his life.\nThis study is about two things that can happen after someone wrongs us. We can hold a grudge, or we can forgive. As you read, notice what the anger is doing to Esau, even before it touches Jacob.",
        asks: [
          ["Look closely", "Read Genesis 27:34–41. How does Esau's grief turn into something else?"],
          ["Body and mind", "What happens in you when you go over an old hurt again and again?"],
          ["Think it through", "How is forgiving someone different from saying that what they did was all right?"],
          ["Compare", "What does Paul tell people to do with their anger that Esau doesn't do?"],
          ["Your own life", "Is there a grudge that you've been carrying for a long time?"],
          [
            "Pull it together",
            "What would be one small first step toward putting it down?",
            "It may take a long time. If someone is still hurting you, being safe comes first, and you can forgive from a distance.",
          ],
        ],
        outside: {
          before: 3,
          title: "Can people learn to forgive?",
          read: "Everett Worthington is a psychologist who has studied forgiveness for more than 35 years. In the 1990s he put together five steps that people can practice. In a large study, 4,598 people in five places, including Ukraine, Colombia and South Africa, worked through them in a short workbook on their own. It took them a little over three hours.",
          more: "The people who used the workbook were more forgiving, and they had less anxiety and depression, and more hope, than the people who were still waiting for theirs.\nThe steps spell the word REACH. Recall the hurt without dwelling on it. Empathize, which means trying to see the person who hurt you as a person. Altruistic gift: give forgiveness as an unselfish gift, remembering when you've been forgiven yourself. Commit to it. Then hold on to it on the days when you doubt it.\nTyler VanderWeele, who worked on the study at Harvard, is careful to say what forgiveness isn't. It isn't excusing the wrong, or acting as if it didn't happen. You can forgive and still want justice, and you can forgive someone without being close to them again. He describes it as replacing ill will with goodwill. And he names two things that don't help us: burying the hurt, or letting it fester by going over it again and again.",
          by: "Everett Worthington taught psychology at Virginia Commonwealth University for almost forty years.",
          from: [
            {
              who: "Joan Tupponce, VCU News, May 22, 2024",
              url: "https://news.vcu.edu/article/2024/05/global-study-on-forgiveness-was-rooted-in-the-work-of-vcu-professor-everett-worthington",
            },
            {
              who: "Tyler VanderWeele, Harvard's Human Flourishing Program, April 19, 2024",
              url: "https://hfh.fas.harvard.edu/post/the-power-of-forgiveness",
            },
          ],
        },
        connect: {
          before: 4,
          at: "EPH.4",
          verses: "26-32",
          title: "Before the sun goes down",
          read: "Paul is writing to people in a church about how to live with one another. He doesn't tell them never to be angry. “Be angry, yet do not sin,” he says. “Do not let the sun set upon your anger.” Then he gives a warning. Anger that stays the night gives the devil a foothold, a place to stand.\nSo he tells them what to get rid of: bitterness, rage, and wanting to do harm. And he tells them what to put in its place. “Be kind and tenderhearted to one another, forgiving each other just as in Christ God forgave you.” They aren't asked to give something that they haven't already been given.",
        },
        side: {
          before: 5,
          title: "Holding on, or letting go",
          read: "Esau was right that he had been wronged. The Bible never says that Jacob's lie was all right. But Esau feeds his anger until it becomes a plan. It's the thing that comforts him, and it could have cost him his brother and his own life as well.\nPaul knows about anger, too, but he puts a time limit on it. He says to feel it, not to sin because of it, and to let it go before it moves in.\nForgiving is the better way. It doesn't change what happened. It keeps what happened from deciding who you'll become. And this moment isn't the end for Esau. Twenty years later, in chapter 33, he sees Jacob coming, and he runs to meet him.",
        },
        live: {
          try: "Write down one hurt that you keep going over. Under it, write one thing that God has forgiven you for.",
          pray: "Tell God honestly who hurt you. Ask Him to help you want something good for them, even if it's small.",
        },
      },
    },
    "GEN.31": {
      guide: {
        heading: "The whole person",
        at: "GEN.31",
        verses: "36-42",
        title: "When sleep fled",
        quote: "As it was, the heat consumed me by day and the frost by night, and sleep fled from my eyes.",
        read: "Genesis 29 to 31 covers twenty years of Jacob's life, and he spends nearly all of it working. He falls in love with Rachel and offers seven years of work for her. Genesis says that it “seemed but a few days because of his love for her.” Then her father, Laban, tricks him into marrying her sister, and Jacob works seven more. After that he stays another six years for a flock of his own.\nBy the end, something has changed. When he finally tells Laban what those years were like, the words pour out. He was burning in the daytime and freezing at night, and he couldn't sleep. Laban kept changing his pay.\nGood work is a gift, and Jacob was good at it. But a body can only carry so much. This study sets two kinds of leaders next to each other, one who always wants more from his workers and one who tells his friends to rest. As you read, notice what those years did to the whole person.",
        asks: [
          ["Look closely", "Read Genesis 31:38–42. What did the work cost Jacob?"],
          ["Body", "How does your body tell you that you've been doing too much?"],
          ["Think it through", "What makes it hard to stop, even when we know that we're worn out?"],
          ["Compare", "What does Jesus notice about His friends that Laban doesn't notice about Jacob?"],
          ["Your own life", "Where could you make room for real rest this week?"],
          [
            "Pull it together",
            "How can resting be a way of trusting God?",
            "Jacob says that God had seen “the toil of my hands.” It was God who had looked after him, more than the extra hours.",
          ],
        ],
        outside: {
          before: 2,
          title: "What long hours do to a body",
          read: "In 2021 the World Health Organization and the International Labour Organization looked at how long working hours affect people's health. They used studies and surveys from 154 countries. People who worked 55 hours a week or more were about 35 percent more likely to have a stroke than people who worked 35 to 40 hours.",
          more: "They were also about 17 percent more likely to die of heart disease. The two groups estimated that, in one year, 745,000 people died from strokes and heart disease linked to long hours. Many of those deaths came years after the work was done. The people were usually over 60 by then, and the long weeks had been in their forties, fifties and sixties.\n“No job is worth the risk of stroke or heart disease,” said the head of the World Health Organization. The report asks governments, employers and workers to agree on limits together, because one worker often can't set them alone. That was true for Jacob, too. He lived in another man's house, and he had a family to feed.\nIf you're in a season like that now, this isn't meant to add guilt. It's a reminder that you were made with limits, and that God isn't surprised by them.",
          by: "The World Health Organization and the International Labour Organization are both part of the United Nations.",
          from: [
            {
              who: "World Health Organization, May 17, 2021",
              url: "https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.6",
          verses: "30-44",
          title: "“Let us rest for a while”",
          read: "Jesus has sent His twelve apostles out to teach and to heal. They come back full of stories. But so many people are coming and going that “they did not even have time to eat.” Jesus sees it. “Come with Me privately to a solitary place,” He says, “and let us rest for a while.”\nThey get in a boat, and it doesn't work out as they planned. The crowd runs around the lake and gets there first. Jesus feels compassion for them and teaches them. When it's late, He sees to it that everyone has supper, more than five thousand people, and there is plenty left over.",
        },
        side: {
          before: 5,
          title: "“More,” or “Come and rest”",
          read: "Laban sees what Jacob can do for him. He is glad to have him there, because his flocks are growing. When Jacob does well, Laban changes the terms.\nJesus sees the people themselves. His friends have done good work, and He is the one who notices that they haven't eaten. He doesn't tell them that the work doesn't matter. He tells them to stop for a while, and to do it with Him.\nHis is the voice to listen to. Rest isn't a prize for finishing everything, because the crowds never did stop coming. It's something that God offers to people He loves. And if other people work for you, or live with you, you can be the one who notices.",
        },
        live: {
          try: "Choose one hour this week for real rest. Put it on the calendar, and tell somebody so that you'll keep it.",
          pray: "Tell God what is tiring you out. Ask Him to show you one thing that you can put down.",
        },
      },
    },
    "GEN.36": {
      at: "GEN.35",
      guide: {
        heading: "The whole person",
        at: "GEN.33",
        verses: "1-11",
        title: "The brother he was afraid of",
        quote: "Esau, however, ran to him and embraced him, threw his arms around his neck, and kissed him.",
        read: "Genesis 32 to 36 brings two brothers back together. Twenty years earlier, Jacob cheated Esau, and Esau planned to kill him. Now Jacob is on his way home, and he hears that Esau is coming to meet him with four hundred men.\nJacob is terrified. He divides his family into two camps, so that at least half of them may get away. He prays, and he sends gifts ahead. Then he is left alone in the dark, and a man wrestles with him until daybreak. He comes away with a limp, a blessing, and a new name.\nIn the morning, he goes out in front of everybody else and bows to the ground seven times. All those years, he has been carrying a picture of Esau in his mind. This study is about the difference between the person we're afraid of and the person who is really there. Notice what Jacob expects, and what he gets.",
        asks: [
          ["Look closely", "Read Genesis 32:6–12 and 33:1–4. What did Jacob think would happen, and what did?"],
          ["Body and mind", "What does it do to you to be at odds with somebody in your family?"],
          ["Think it through", "Why might it help to stop waiting for the other person to agree about the past?"],
          ["Compare", "What makes Ananias able to call Saul his brother?"],
          ["Your own life", "Is there someone you've been picturing at their worst?"],
          [
            "Pull it together",
            "What would going first look like for you?",
            "Some relationships aren't safe to go back to. Jacob and Esau made peace, and they still went to live in different places.",
          ],
        ],
        outside: {
          before: 3,
          title: "How families find their way back",
          read: "Karl Pillemer, a sociologist at Cornell University, wanted to know how many families have a break in them. In 2020 he shared what he had learned from more than 1,300 people. About one in four American adults had cut off contact with someone in their family. For 8 percent, it was a brother or sister.",
          more: "Then he looked for people who had made up, and he talked with 100 of them. He wanted to know what had worked. Nearly all of them had done one thing. They had stopped needing the other person to see the past the way they saw it, or to say that they were sorry. They paid attention to what the relationship could be from now on.\nThey also looked honestly at their own part. That didn't always mean taking the blame. Some of them wrote down the story from the other person's side. And many decided on the least they could live with, such as short visits, or certain topics that they wouldn't discuss.\nIt wasn't perfect afterward. But most of them felt much better. They told him that they weren't carrying the weight of it any more. Even some who tried and failed were more at peace because they had tried.",
          by: "Karl Pillemer teaches at Cornell University and wrote Fault Lines: Fractured Families and How to Mend Them.",
          from: [
            {
              who: "James Dean, Cornell Chronicle, September 10, 2020",
              url: "https://news.cornell.edu/node/319960",
            },
            {
              who: "Cornell University, on Newswise, September 10, 2020",
              url: "https://www.newswise.com/articles/pillemer-family-estrangement-a-problem-hiding-in-plain-sight",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.9",
          verses: "10-19",
          title: "“Brother Saul”",
          read: "Saul has been arresting followers of Jesus, and people are afraid of him. On the road to Damascus he meets the risen Jesus, and it leaves him blind. God tells a disciple named Ananias to go and help him.\nAnanias knows that name. “Lord, many people have told me about this man and all the harm he has done,” he says. God tells him to go anyway, because He has plans for Saul that Ananias can't see yet.\nSo Ananias goes to the house. He puts his hands on the man he was afraid of, and the first thing he says is “Brother Saul.” Saul can see again. He gets up and is baptized, and then he eats.",
        },
        side: {
          before: 5,
          title: "The one we fear, or the one who is there",
          read: "Jacob was ready for the Esau he had left behind, and he had good reason to be afraid. But twenty years had gone by, and that wasn't the man who ran to meet him. Ananias was ready for the Saul he had heard about. God told him that He was already at work in that man.\nBoth of them were frightened, and both of them went. Jacob went limping, with gifts and a bow. Ananias went with a word, “brother.” That is the response to follow, when it's safe to do it. They didn't wait until they stopped being afraid.\nJacob says something beautiful when he sees that he is forgiven. “I have seen your face, and it is like seeing the face of God.”",
        },
        live: {
          try: "Send one kind, short message to someone in your family you've drifted from. Don't bring up the past in it.",
          pray: "Pray for that person by name. Ask God to show you who they are now.",
        },
      },
    },
    "GEN.41": {
      guide: {
        heading: "The whole person",
        at: "GEN.39",
        verses: "6-12",
        title: "He left his cloak and ran",
        quote: "But leaving his cloak in her hand, he escaped and ran outside.",
        read: "Genesis 37 to 41 is the first half of Joseph's story. His brothers hate him, and they sell him. In Egypt he works for a man named Potiphar, and he does so well that he is put in charge of the whole house. Then he goes to prison for something he didn't do. Two years after he helps Pharaoh's cupbearer, he is finally brought out, and he ends up feeding Egypt.\nIn the middle of all that is a test that many people will recognize. Potiphar's wife wants him, and she asks him “day after day.” He is young, he is a long way from home, and nobody would have to know.\nJoseph says no, and he says why. But he also does something practical. He won't even be near her. When she finally grabs him, he doesn't stand there and argue. He runs. This study compares a man who got away from temptation with a man who stayed and kept looking. As you read, notice what Joseph does with his feet.",
        asks: [
          ["Look closely", "Read Genesis 39:6–12. What reasons does Joseph give, and what does he do?"],
          ["Body and mind", "When are you most likely to give in, such as when you're tired, lonely or hungry?"],
          ["Think it through", "Why might moving away work better than trying to be strong?"],
          ["Compare", "At what points could David have turned around?"],
          ["Your own life", "What could you move farther away from yourself this week?"],
          [
            "Pull it together",
            "How does God help someone who wants to do what is right?",
            "First Corinthians 10:13 says that when we are tempted, God “will also provide an escape, so that you can stand up under it.”",
          ],
        ],
        outside: {
          before: 3,
          title: "Willpower is overrated",
          read: "Angela Duckworth is a psychologist who has studied self-control for many years. You might expect her to say that we should all try harder. She says the opposite. “Willpower is overrated,” she wrote in 2025. People who do well don't usually win a battle inside themselves. They set things up so that there isn't much of a battle.",
          more: "One of her surveys asked thousands of teenagers where they put their phones while they studied. The farther away the phone was, the better their grades were at the end of the year. In other experiments, adults who were told to keep unhealthy food at a distance ate better. Students who did the same with whatever distracted them felt less tempted.\n“Physical distance creates psychological distance,” she says. “Draw close what you want more of; push away what you want less.”\nThat is good news if you've ever felt weak. It doesn't take a hero to put the phone in another room, to take a different way home, or to be somewhere else when that person is around. You can do it ahead of time, while you're thinking clearly. Joseph seems to have known it. He had decided to stay away from her long before the day that she caught his cloak.",
          by: "Angela Duckworth is a professor at the University of Pennsylvania and the author of Grit.",
          from: [
            {
              who: "Angela Duckworth, Knowledge at Wharton, December 28, 2025",
              url: "https://knowledge.wharton.upenn.edu/opinion/willpower-doesnt-work-this-does/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.11",
          verses: "1-5",
          title: "The king who kept looking",
          read: "It's spring, when kings go out with their armies, but King David has stayed home in Jerusalem. One evening he gets up and walks around on the roof of the palace. From there he sees a beautiful woman bathing.\nHe could go back inside. Instead he sends someone to find out who she is. The answer should have stopped him. She is Bathsheba, the wife of Uriah, one of his own soldiers. David sends messengers to get her anyway, and he sleeps with her. Then word comes that she is pregnant. The rest of the chapter tells how David tries to hide it, and in the end he has Uriah killed.",
        },
        side: {
          before: 5,
          title: "Running, or one more look",
          read: "Joseph and David were both men who loved God, and both of them faced something that they knew was wrong. The difference is in the small steps. David took one step closer each time. He looked, he asked, he sent, and each step made the next one easier.\nJoseph took steps in the other direction. He said no out loud. He stayed away from her. And when that wasn't enough, he ran, and it cost him his cloak, his job and his freedom.\nJoseph's is the better response. It didn't look brave, and it didn't go well for him at first. But “the LORD was with him,” even in prison. If you have been David in this story, his isn't over either. When he was faced with what he had done, he told God the truth, and God forgave him.",
        },
        live: {
          try: "Pick one thing that pulls at you, and put some distance between you and it before you need to.",
          pray: "Tell God about it plainly. Ask Him to show you the way out sooner next time.",
        },
      },
    },
    "GEN.50": {
      guide: {
        heading: "The whole person",
        at: "GEN.48",
        verses: "8-16",
        title: "Looking back over a life",
        quote: "the God who has been my shepherd all my life to this day,",
        read: "Genesis 46 to 50 brings an old man to the end of his journey. Jacob is 130 when he goes down to Egypt, and he gets to see Joseph again. Then he is taken to meet Pharaoh, who asks how old he is.\nJacob's answer is honest, and it's sad. “My years have been few and hard,” he says. You can see why. He ran away from home. He lost Rachel. For more than twenty years he believed that Joseph was dead.\nSeventeen years later he is dying, and Joseph brings his two boys to be blessed. Jacob looks back again. This time he talks about “the God who has been my shepherd all my life to this day.” It is the same life, and nothing in the past has changed. What is different is who he sees in it. This study is about those two ways of telling your story. As you read, notice what Jacob says each time.",
        asks: [
          ["Look closely", "Read Genesis 47:7–10 and 48:8–16. How are Jacob's two answers different?"],
          ["Mind", "What story do you tell yourself about your own life?"],
          ["Think it through", "How can looking back on something painful change the way we carry it?"],
          ["Compare", "What does the writer of Psalm 71 remember, and what does he ask for?"],
          ["Your own life", "Where can you see now that God was with you, though you didn't see it then?"],
          ["Pull it together", "Who needs to hear your story, and what would you want them to know?"],
        ],
        outside: {
          before: 3,
          title: "The stories we live by",
          read: "Researchers in the Netherlands wondered if looking back could help people who were feeling low. They asked 174 adults, all of them 40 or older, to take part in a study. Some of them worked through a book at home for ten weeks. It's called The Stories We Live By.",
          more: "Each week had a theme, such as childhood, family or friendship. People wrote about one good memory and one hard one. Counselors sent them messages and helped them to look at the hard memories in another way. Near the end, they put it all together and thought about the years ahead.\nAfter three months, their depression scores had dropped from about 24 to about 16. People who were still on the waiting list had improved less. A year later, the scores were still lower. A third group had done a different kind of writing about their feelings, and it helped them about as much. “Life-review is taking perspective,” one of the researchers said.\nThis isn't a treatment to try in place of a doctor's care. But it does say something about telling the whole story, with the good and the hard side by side.",
          by: "The study was led by Sanne Lamers at the University of Twente in the Netherlands.",
          from: [
            {
              who: "Krystnell Storr, Reuters Health, May 7, 2014",
              url: "https://www.yahoo.com/news/guided-life-review-helps-moderate-depression-163002353.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.71",
          verses: "5-18",
          title: "“Even when I am old and gray”",
          read: "Psalm 71 is the prayer of someone who is getting old. He is worried. His strength is failing, and he has enemies who say that God has left him. “Do not discard me in my old age,” he asks.\nThen he looks back, and he goes back as far as he can. “I have leaned on You since birth,” he says. God has been teaching him since he was young.\nIt gives him something to do with the time he has left. He wants to tell people about it. “Even when I am old and gray, do not forsake me, O God, until I proclaim Your power to the next generation.”",
        },
        side: {
          before: 5,
          title: "Few and hard, or never alone",
          read: "When Jacob talks to Pharaoh, he adds up the years, and they don't come to much. He isn't lying. They were hard. When he talks to his grandsons, he doesn't pretend that they weren't. He says that God has redeemed him “from all harm,” and you don't need that unless there has been some.\nThe psalm does the same thing. It says that God has shown him “many troubles and misfortunes,” and in the same breath it says that God will revive him.\nThe second way of telling it is the better one, because it's fuller. It leaves the pain in, and it puts the Shepherd in, too. Some of us aren't there yet. It took Jacob most of his life. But when he could see it, he used it to bless two boys.",
        },
        live: {
          try: "Write down one hard time and one good time from your life. Under each, write where help came from.",
          pray: "Walk back through your life with God, one part at a time. Thank Him for one thing in each.",
        },
      },
    },
    "JHN.4": {
      guide: {
        heading: "The whole person",
        at: "JHN.3",
        verses: "1-17",
        title: "More than a fresh start",
        quote: "no one can see the kingdom of God unless he is born again.",
        read: "John 3 and 4 put two people side by side. Nicodemus is a respected teacher, and he comes to Jesus at night. The woman in chapter 4 is a Samaritan, and we aren't even told her name. She meets Him in the middle of the day. One of them seems to have everything in order, and the other has had a hard life. Jesus talks with both of them about something new.\nHe tells Nicodemus that he must be born again. Nicodemus can't make sense of it. How can someone who is already old start over? He is thinking about what a man can do. Jesus is talking about what God does. A person must be “born of water and the Spirit,” He says. Many Christians hear baptism in the word “water.” Others hear physical birth, or the washing that Ezekiel promised.\nMost of us have tried to start over. We make promises on New Year's Day, or on a Monday. This study compares a fresh start that we make with a new life that God gives. As you read, notice who does the work.",
        asks: [
          ["Look closely", "Read John 3:1–17. What does Nicodemus ask, and how does Jesus answer him?"],
          ["Mind", "When have you tried to become a new person by trying harder?"],
          ["Think it through", "Why does the feeling of a fresh start wear off so quickly?"],
          ["Compare", "In Ezekiel 36, what does God say that He will do, and what will the people do?"],
          ["Your own life", "Where are you tired of starting over?"],
          [
            "Pull it together",
            "What would it look like to come to God for what you haven't been able to do?",
            "Jesus says that the Spirit is like the wind. We can't see it, but we can see what it moves.",
          ],
        ],
        outside: {
          before: 3,
          title: "“By Wednesday, it's not a fresh start”",
          read: "Katherine Milkman studies how people change, at the University of Pennsylvania. She has found that certain days make us feel new. At the start of a week, a month or a year, or after a birthday, more people go to the gym. More people look up the word “diet,” too. She calls it the fresh start effect.",
          more: "It works because we divide our lives into chapters. “Fresh starts can create a sense of separation from our past selves and past failures,” she says. The person who failed was the old me, and this is the new me. That can be a real help. It gets people moving.\nBut it doesn't last. “By Wednesday, it's not a fresh start anymore,” she said in January 2026. The same old habits are still there, and the feeling is gone. She calls following through a major challenge. So she tells people to plan ahead and to make the right choice an easy one, instead of counting on the feeling.\nThat's good advice for the new year. It also shows what a new date can't do. It can change how we see ourselves for a few days. It can't give us a new heart.",
          by: "Katherine Milkman is a professor at the Wharton School and the author of How to Change.",
          from: [
            {
              who: "Knowledge at Wharton, January 6, 2014",
              url: "https://knowledge.wharton.upenn.edu/article/need-fresh-start-heres-begin/",
            },
            {
              who: "Knowledge at Wharton, January 6, 2026",
              url: "https://knowledge.wharton.upenn.edu/podcast/ripple-effect/the-psychology-of-new-years-resolutions-katy-milkman/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "EZK.36",
          verses: "24-28",
          title: "A new heart",
          read: "Hundreds of years before Nicodemus, God's people were living far from home, in Babylon. They had been warned again and again, and they hadn't changed. Through the prophet Ezekiel, God makes them a promise, and nearly every line of it begins with what He will do.\n“I will also sprinkle clean water on you, and you will be clean,” He says. “I will give you a new heart and put a new spirit within you; I will remove your heart of stone and give you a heart of flesh.” Then He goes further. “I will put My Spirit within you.” After that, they will walk in His ways. As a teacher in Israel, Nicodemus would likely have known these words.",
        },
        side: {
          before: 5,
          title: "Trying harder, or being made new",
          read: "A fresh start says, “I will.” I will do better, and this time I'll keep it up. In Ezekiel it is God who says, “I will.” I will wash you. I will give you a heart that can feel. I will be with you from the inside.\nThat's what Jesus is telling Nicodemus. Here is a good man, who knows a great deal and has tried hard, and what he needs is a gift. So does the woman at the well, and so do we. The better response is to stop trying to make ourselves new, and to come to God for it.\nIt doesn't mean that we do nothing. In Ezekiel, the people do walk in God's ways, but the new heart comes first. And we see Nicodemus again. In John 19, he comes to help bury Jesus, and he brings a costly gift with him.",
        },
        live: {
          try: "If you make a New Year's resolution, write a prayer under it. Say what you're asking God to do.",
          pray: "Read John 3:16 slowly, and put your own name in it. Thank Him for loving you first.",
        },
      },
    },
    "JHN.12": {
      guide: {
        heading: "The whole person",
        at: "JHN.12",
        verses: "1-8",
        title: "The house filled with perfume",
        quote: "And the house was filled with the fragrance of the perfume.",
        read: "In John 11, Lazarus dies. His sisters, Martha and Mary, both say the same thing to Jesus. “Lord, if You had been here, my brother would not have died.” Jesus weeps with them. Then He calls Lazarus out of the tomb.\nIn chapter 12, there is a dinner. Lazarus is at the table, and Martha is serving. Mary brings out a pint of very expensive perfume. She pours it on Jesus' feet and wipes them with her hair, and the whole house smells of it.\nJudas says that it's a waste. It could have been sold, he says, and the money given to the poor. It sounds like good sense. But John tells us that he didn't care about the poor. He was stealing from the money bag. Jesus tells him to leave her alone. “She has kept this perfume in preparation for the day of My burial.” In less than a week, He will die. This study compares counting what a gift costs with giving it out of love.",
        asks: [
          ["Look closely", "Read John 12:1–8. What does Mary do, and what does Judas say about it?"],
          ["Mind and body", "When did giving something away make you happier than keeping it?"],
          ["Think it through", "How can good sense become an excuse not to give?"],
          ["Compare", "What do Mary and the widow in Mark 12 have in common?"],
          ["Your own life", "What do you find it hardest to give, money, time or attention?"],
          ["Pull it together", "What could you give Jesus this week, only because you love Him?"],
        ],
        outside: {
          before: 3,
          title: "Five dollars and an afternoon",
          read: "Elizabeth Dunn and her team gave 46 people an envelope with five or twenty dollars in it, and an afternoon to spend it. Half were told to spend it on themselves. The others had to buy a gift for somebody or give it away. That evening, the people who had given were happier than they had been in the morning. The others weren't.",
          more: "It didn't matter whether they had five dollars or twenty. In another study, she followed people who got a bonus at work. The ones who spent more of it on others were happier about two months later, and the size of the bonus didn't make the difference.\nThe odd thing is that most of us don't expect it. When she asked 109 other people what would make them happier, almost two out of three said that it would be spending the money on themselves.\nThese were small studies, and they can't say everything about giving. Mary wasn't trying to cheer herself up, either. Her brother had been dead, and now he was eating dinner. But it does seem that we were made in such a way that giving does us good.",
          by: "Elizabeth Dunn did this work with Lara Aknin and Michael Norton.",
          from: [
            {
              who: "Ed Yong, National Geographic, March 20, 2008",
              url: "https://www.nationalgeographic.com/science/article/money-can-buy-happiness-if-you-spend-it-on-other-people",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.12",
          verses: "41-44",
          title: "Two small coins",
          read: "Jesus is sitting in the temple, across from the place where people bring their offerings. He watches them come. Many rich people put in large amounts.\nThen a poor widow comes. She has two small copper coins, worth almost nothing, and she puts in both. Nobody else would have noticed her. Jesus calls His disciples over to tell them about it.\n“This poor widow has put more than all the others into the treasury,” He says. The others gave what they could easily spare. She gave “all she had to live on.”",
        },
        side: {
          before: 5,
          title: "What it costs, or who it's for",
          read: "One gift was worth nearly a year's pay, and the other was worth almost nothing. If you only count the money, they couldn't be more different. Judas counts the money. He knows the price of the perfume right away.\nMary and the widow aren't counting. Each of them gives what she has to the One she loves, and each time Jesus speaks up for her. “Leave her alone,” He says about Mary.\nTheirs is the way to follow. It doesn't mean that the poor don't matter. Jesus cared about them, and He tells us to. It means that love comes first. Mary's gift was for His burial, He said. A few days later, He gave more than either of them, and He gave it for us. When we give because of that, it fills the house.",
        },
        live: {
          try: "Give something this week that nobody asked you for. Don't work out what it cost.",
          pray: "Thank Jesus for one thing that He has brought back to life in you or in your family.",
        },
      },
    },
    "JHN.14": {
      guide: {
        heading: "The whole person",
        at: "JHN.13",
        verses: "1-17",
        title: "Letting Him wash your feet",
        quote: "Unless I wash you, you have no part with Me.",
        read: "John 13 and 14 happen around a table, the night before Jesus dies. He knows what's coming. He gets up from supper, wraps a towel around His waist, and starts to wash His friends' dirty feet. That was a servant's job.\nPeter won't have it. “Never shall You wash my feet!” But Jesus tells him that he can't have a part with Him unless he lets Him do this.\nThis is about more than dusty feet. Jesus is talking about being made clean, and only He can do that for us. “You are clean, though not all of you,” He says, because He knows about Judas. Then He tells them to do for each other what He has done.\nSo receiving comes first, and many of us find that hard, both from Jesus and from other people. This study compares refusing help with receiving it.",
        asks: [
          ["Look closely", "Read John 13:1–17. What does Peter say to Jesus, and how does Jesus answer him?"],
          ["Mind and body", "How do you feel when someone has to take care of you?"],
          ["Think it through", "What are we afraid that people will think if we ask for help?"],
          ["Compare", "How does Paul talk about the help that he got from the Philippians?"],
          ["Your own life", "What help have you been turning down?"],
          ["Pull it together", "Why might Jesus want us to receive before we serve?"],
        ],
        outside: {
          before: 3,
          title: "They'd be glad you asked",
          read: "Xuan Zhao, a psychologist at Stanford University, wanted to know why it's so hard to ask for help. People are afraid of looking weak, and they don't want to be a bother. Even seven-year-olds feel this way, another researcher found. So Zhao compared what people expect when they ask with how the helpers really feel.",
          more: "We get it wrong in the same direction every time. People who needed help thought that others would be less willing than they really were. They thought that helping would be more of a bother than it was. And they didn't guess how good it would make the other person feel.\nMost help is only given after somebody asks. Other people often can't see that we need it, or they aren't sure whether they should offer. So if you say nothing, they may never know.\nThink about what that means at Peter's end of the table. When we say “No, no, I'm fine,” we may think that we're sparing the other person. We may be keeping them from something that they'd love to do.",
          by: "Xuan Zhao is a research scientist at Stanford University.",
          from: [
            {
              who: "Stanford Report, September 8, 2022",
              url: "https://news.stanford.edu/stories/2022/09/asking-help-hard-people-want-help-realize",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PHP.4",
          verses: "10-20",
          title: "A thank-you note from prison",
          read: "Paul is in prison, and his friends in the city of Philippi have sent him a gift. This is part of his thank-you letter.\nHe doesn't pretend that he can't manage. He has learned to be content when he has plenty and when he's hungry. “I can do all things through Christ who gives me strength,” he says. But he doesn't stop there. “Nevertheless, you have done well to share in my affliction.”\nHe remembers that they've helped him again and again. He calls their gift “a fragrant offering,” one that pleases God. And he's happy for them, because giving it has done them good, too.",
        },
        side: {
          before: 5,
          title: "“Never,” or “Thank you”",
          read: "Peter says “never.” He loves Jesus, and he can't stand to see Him kneeling there. But he's deciding for himself what Jesus is allowed to do for him.\nPaul was a strong man, too, and he could have sent the gift back. Instead he says thank you, and he tells his friends that it helped. He knows that he can lean on Christ, and that Christ often sends help through people.\nThat is the way to follow. It takes more humility to be washed than to wash. All of us come to Jesus that way first, with our feet dirty and nothing to give. Peter learned quickly. “Not only my feet, but my hands and my head as well!” After that, we can kneel down in front of somebody else, and we'll know how it feels to be on the other side.",
        },
        live: {
          try: "Ask one person for help with something this week, and let them do it their way.",
          pray: "Tell Jesus about the part of your life that you'd rather He didn't see. Let Him wash it.",
        },
      },
    },
    "JHN.21": {
      guide: {
        heading: "The whole person",
        at: "JHN.21",
        verses: "1-14",
        title: "Breakfast first",
        quote: "“Come, have breakfast,” Jesus said to them.",
        read: "John 20 and 21 are the end of John's story, and they're full of joy. Jesus is alive. He says Mary's name in the garden. He comes to His friends behind locked doors and says, “Peace be with you.” He lets Thomas see His hands.\nThen some of them go fishing. They work all night and catch nothing. In the morning a man on the shore tells them to try the other side, and the net fills up with fish. It's Jesus. He has made a fire, and there are fish and bread on it.\nThink about who is getting out of that boat. These are the friends who scattered when He was arrested. Peter had said that he didn't know Him. Jesus does talk with Peter. “Do you love Me?” He asks him three times, and He tells him, “Feed My sheep.” But look at when. It's after they've finished eating.\nThis study compares starting with the problem and starting with care for the person. As you read, notice everything that Jesus does before He asks Peter a single question.",
        asks: [
          ["Look closely", "Read John 21:1–15. What does Jesus do for His friends before He talks with Peter?"],
          ["Mind and body", "How different are you when you're tired and hungry?"],
          ["Think it through", "What can happen at a table that doesn't happen in a message or a phone call?"],
          ["Compare", "What does God do for Elijah before He asks him anything?"],
          ["Your own life", "Which hard talk in your life might go better if it started with a meal?"],
          ["Pull it together", "Jesus already knew what Peter had done. What does breakfast tell you about how He feels about Peter?"],
        ],
        outside: {
          before: 3,
          title: "How many meals did you share?",
          read: "Every year, the World Happiness Report looks at how people around the world feel about their lives. In 2025, it asked about meals. People who ate with others more often tended to be happier with their lives. It was true for young and old, for men and women, and in many different countries.",
          more: "How many meals someone shared told the researchers about as much as how much money that person made, or whether he or she had a job.\nAt the same time, more people are eating alone. In 2023, about one in four Americans said that they'd eaten every meal by themselves the day before. That's up by about half since 2003, and it has changed the most for young people.\nMicah Kaats helped to write the report, and he's careful about it. Maybe sharing meals makes people happier, or maybe happy people share more meals. He thinks that both are probably true.\nIf you eat alone most days, it isn't a mark against you. Many people do, and often they didn't choose it. It may mean that somebody nearby would be glad to be asked, too.",
          by: "Micah Kaats was studying public policy at Harvard when he worked on the report.",
          from: [
            {
              who: "Jacob Sweet, Harvard Gazette, April 10, 2025",
              url: "https://news.harvard.edu/gazette/story/2025/04/is-dining-with-others-a-sign-of-happiness-world-happiness-report/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1KI.19",
          verses: "1-9",
          title: "Bread in the wilderness",
          read: "Elijah is a prophet, and he has just seen God do something great. Now the queen wants him dead. He runs until he can't run any more. Then he sits down under a tree and tells God, “I have had enough.” He asks to die, and he falls asleep.\nAn angel touches him. He doesn't give Elijah a talk. He says, “Get up and eat.” There's bread baking on hot coals, and a jar of water. Elijah eats and goes back to sleep, and the angel lets him. Then he wakes him to eat again, because “the journey will be too much for you.”\nOnly later, at the mountain, does God ask him, “What are you doing here, Elijah?”",
        },
        side: {
          before: 5,
          title: "The problem first, or the person first",
          read: "Peter has failed, and Elijah is worn out. There are things that God wants to say to both of them, and He says them. But each time there's a fire, some bread, and a rest first.\nWe often do it the other way around. We start with what went wrong, while the other person is hungry, tired or ashamed. Even true words are hard to hear like that.\nStarting with care is the way to follow. It isn't a way to avoid the hard talk, because Jesus doesn't avoid it. It tells the other person, before a word is said, “I still want you here.” God knows that we have bodies. He made them. And He would rather eat with us than leave us out in the boat.",
        },
        live: {
          try: "Ask somebody to eat with you this week. Breakfast counts.",
          pray: "Picture Jesus on the shore, calling you to come and eat. Tell Him what you've been bringing in from a long night.",
        },
      },
    },
    "GEN.45": {
      guide: {
        heading: "The whole person",
        at: "GEN.45",
        verses: "1-15",
        title: "He couldn't hold it in",
        quote: "But he wept so loudly that the Egyptians heard him, and Pharaoh’s household soon heard of it.",
        read: "Genesis 42 to 45 is about a family that hasn't spoken the truth for more than twenty years. There is a famine, and Joseph's brothers come to Egypt to buy food. They bow down to the governor, and they don't know who he is. He knows them right away.\nJoseph doesn't tell them. He speaks through an interpreter, and he tests them to find out what kind of men they have become. But his feelings keep getting ahead of him. When he hears them say that they're sorry about their brother, he turns away and weeps. When he sees Benjamin, he hurries to another room, cries there, washes his face, and comes back out as if nothing had happened.\nThe third time, he can't do it. This study compares tears that are hidden with tears that are shared. As you read, notice how long he holds them in, and what happens in the room when he stops.",
        asks: [
          ["Look closely", "Read Genesis 42:24, 43:30–31 and 45:1–2. How does Joseph's crying change?"],
          ["Body", "What does your body do when you're holding something in?"],
          ["Think it through", "Why does it matter who is with us when we cry?"],
          ["Compare", "What do Paul and his friends have at the harbor that Joseph didn't have in his private room?"],
          ["Your own life", "Who could you let see how you're really doing?"],
          ["Pull it together", "What did Joseph's tears make possible for his brothers?"],
        ],
        outside: {
          before: 3,
          title: "When a good cry helps",
          read: "Leo Newhouse, a counselor writing for Harvard Medical School, calls crying “an important safety valve.” Always holding hard feelings in isn't good for us, he says. It has been linked with high blood pressure, heart disease, anxiety and depression. Crying can also draw other people closer to us.",
          more: "But does it always make you feel better? A researcher named Lauren Bylsma asked women in college to keep a diary about it. About 30 percent said that their mood was better after they cried. About 60 percent said that it was the same, and around 9 percent felt worse.\nWhat made the difference was often the people around them. Crying was more likely to help when someone supportive was there, or when it led to understanding something new. It was less likely to help when they felt ashamed, or when the people with them weren't kind.\nSo nobody has to cry, and some people hardly ever do. If you cry very often and can't tell why, or you can't stop, it's a good idea to talk with a doctor. But if tears come, they don't need an apology. And if someone cries in front of you, you may be able to help just by staying.",
          by: "Leo Newhouse is a social worker. Lorna Collier wrote about the research for the American Psychological Association.",
          from: [
            {
              who: "Leo Newhouse, Harvard Health Publishing, March 1, 2021",
              url: "https://www.harvardhealth.org/blog/is-crying-good-for-you-2021030122020",
            },
            {
              who: "Lorna Collier, Monitor on Psychology, February 2014",
              url: "https://www.apa.org/monitor/2014/02/cry",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.20",
          verses: "31-38",
          title: "Goodbye at the harbor",
          read: "Paul is on his way to Jerusalem, and he knows that trouble is waiting for him there. He stops along the coast and sends for the elders of the church in Ephesus. He had lived among them for three years, and he reminds them that he often taught them “with tears.”\nHe tells them that they won't see him again. Then he kneels down with all of them and prays. Luke says that “they all wept openly as they embraced Paul and kissed him.” What hurt the most was hearing that they would never see his face again. Then they walk him to the ship.",
        },
        side: {
          before: 5,
          title: "In another room, or with each other",
          read: "Joseph had good reasons to hide at first. He didn't know yet if his brothers were safe. Not everyone needs to see our tears, and it isn't wrong to choose the time and the place.\nBut the private room couldn't heal anything between them. He washed his face, and he was alone again. When he finally weeps in front of them, the truth comes out with the tears. “I am Joseph!” He holds Benjamin, and he kisses every one of them. “And afterward his brothers talked with him.”\nAt the harbor, no one hides at all. These are grown men and church leaders, and they cry together and pray together. That's the better way when we have people we can trust. Tears that are shared don't take away the sorrow, but we aren't carrying it by ourselves.",
        },
        live: {
          try: "When someone asks how you are this week, tell one safe person the true answer.",
          pray: "Tell God about something you've been holding in. You don't have to find good words for it.",
        },
      },
    },
    "JHN.2": {
      guide: {
        heading: "The whole person",
        at: "JHN.1",
        verses: "35-46",
        title: "The first thing he did",
        quote: "He first found his brother Simon and told him, “We have found the Messiah”",
        read: "John begins his Gospel before the beginning of the world, with the Word who was with God and was God. Then he comes down to a road in Judea, where a few ordinary people meet Jesus.\nWatch what they do next. Andrew spends the day with Jesus, and the first thing he does is to go and find his brother. Philip meets Him, and he goes to find Nathanael. Nathanael isn't impressed. “Can anything good come from Nazareth?” he asks. Philip doesn't argue. He says, “Come and see.”\nIn chapter 2 there is a wedding in Cana, and a joy that was about to run out gets bigger and better. In both chapters, something good is passed from one person to another. This study is about what we do with good news, whether we hold on to it or share it. As you read, notice how few words it takes.",
        asks: [
          ["Look closely", "Read John 1:35–46. Who brings whom to Jesus, and what do they say?"],
          ["Mind and body", "What happens in you when somebody is truly glad about your good news?"],
          ["Think it through", "Why do we sometimes keep good things to ourselves?"],
          ["Compare", "What makes the four men in 2 Kings 7 change their minds?"],
          ["Your own life", "Who first told you about Jesus, or showed you what He is like?"],
          ["Pull it together", "Who could you say “come and see” to, and what would you invite them to?"],
        ],
        outside: {
          before: 3,
          title: "Tell somebody about it",
          read: "Researchers asked almost 300 people, from 25 to 85 years old, to answer a few questions six times a day for ten days. Had anything good happened? Had they told anybody? When people had shared something good, they felt more grateful, and they felt closer to the person they had told.",
          more: "It worked best when the other person was glad with them. The most grateful people in the whole study were the ones who often shared good news and had people around them who were happy to hear it. For older people, that warm response mattered even more.\nYet most of the time, nobody said anything. People had shared good news only about a quarter of the times that they were asked. Maybe they didn't want to brag, or they thought that nobody would care.\n“When you share positive events with other people, you experience gratitude,” says Alexandra Gray, who worked on the study. So joy is something like the wine at Cana. There seems to be more of it after it has been poured out. And when somebody brings you their good news, you can do a lot for them just by being glad.",
          by: "Alexandra Gray is a researcher at Northeastern University. Jill Suttie wrote about the study.",
          from: [
            {
              who: "Jill Suttie, Greater Good Magazine, January 23, 2024",
              url: "https://greatergood.berkeley.edu/article/item/why_we_should_share_our_good_news_not_just_our_struggles",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.7",
          verses: "3-11",
          title: "“Today is a day of good news”",
          read: "An enemy army has surrounded the city of Samaria, and the people inside are starving. Four men with leprosy sit outside the gate. They have nothing to lose, so they walk over to the enemy's camp, and it's empty. In the night, God had made the soldiers hear the sound of a great army, and they ran.\nThe men go from tent to tent. They eat and drink. They carry off silver and gold, and they hide it. Then they stop. “We are not doing what is right,” they say. “Today is a day of good news.” There are hungry people behind that wall. So they go back and call out to the gatekeepers, and the whole city hears.",
        },
        side: {
          before: 5,
          title: "Hide it, or go and tell",
          read: "The four men start out by hiding what they've found. You can understand it, because they had been hungry, too. But it isn't long before it feels wrong. There is more than enough, and the people in the city are starving.\nAndrew doesn't wait at all. He hasn't got it all worked out. He has known Jesus for one day. He goes to the person who is closest to him, and he says what he has found.\nHis is the way to follow, and it isn't hard. He doesn't give a speech, and Philip doesn't win an argument. They bring a person to Jesus and let Him do the rest. Andrew's brother turned out to be Peter. You never know who it is that you're inviting.",
        },
        live: {
          try: "Tell one person something good that God has done for you this week. Then ask for their good news, and be glad with them.",
          pray: "Thank God for whoever told you about Him. Ask Him who needs to hear it from you.",
        },
      },
    },
    "JHN.7": {
      guide: {
        heading: "The whole person",
        at: "JHN.5",
        verses: "1-15",
        title: "“Do you want to get well?”",
        quote: "“Do you want to get well?”",
        read: "In John 5 to 7, Jesus keeps meeting people in need. He heals a man who hasn't been able to walk. He feeds a hungry crowd and tells them that He is the bread of life. At a feast in Jerusalem, He calls out to anyone who is thirsty.\nThe first of them has been an invalid for thirty-eight years. He is lying beside a pool with many other sick people. Jesus asks him what sounds like a strange question. “Do you want to get well?”\nThe man doesn't say yes. He explains why it hasn't happened. He has no one to help him, and somebody else always gets there first. John never says that he didn't want to be well. Jesus tells him to get up, and he does. Later He finds him and gives him a warning, too: “Stop sinning, or something worse may happen to you.”\nThis study is about being stuck, and about the difference between explaining why we can't change and telling Jesus what we want. As you read, listen for what the man says, and for what he leaves out.",
        asks: [
          ["Look closely", "Read John 5:1–15. What does Jesus ask, and how does the man answer Him?"],
          ["Mind", "How might thirty-eight years of waiting change what a person hopes for?"],
          ["Think it through", "What could someone lose by getting well?"],
          ["Compare", "How is Bartimaeus's answer to Jesus different from the answer of the man at the pool?"],
          ["Your own life", "Suppose Jesus asked you that same question. What would come to mind first?"],
          ["Pull it together", "What would you say to Him, if you answered in one short sentence?"],
        ],
        outside: {
          before: 3,
          title: "Why don't people change?",
          read: "You'd think that anyone would change if their health depended on it. A study in 1971 looked at people with glaucoma, an eye disease. They had been told that they would go blind if they didn't use their eye drops. More than half of them still didn't use the drops as they should.",
          more: "It would be easy to say that such people are lazy, or that they don't care. But the article says that people who are stuck are pulled in two directions. One part of them wants to change. Another part wants to stay where they are, because it's what they know. The word for that is ambivalence.\nPushing hard is likely to backfire, and people dig in. So some counselors have learned to ask instead. What do you want? What would be better? In that way, people hear themselves say why it matters. A review of many studies found that about half of the people got better with this kind of help, compared with a little more than a third of the others.\nJesus could have told the man everything that was wrong. He asked him a question.",
          by: "This is about change in general. If you're ill, your doctor is the one to ask about your treatment.",
          from: [
            {
              who: "Scientific American Mind, June 2007",
              url: "https://www.scientificamerican.com/article/why-dont-people-change/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.10",
          verses: "46-52",
          title: "“What do you want Me to do for you?”",
          read: "A blind man named Bartimaeus is begging beside the road near Jericho. When he hears that Jesus is passing by, he starts to shout. “Jesus, Son of David, have mercy on me!” People tell him to be quiet. He shouts even louder.\nJesus stops and asks for him. Bartimaeus throws off his cloak, jumps up and comes. Then Jesus asks a question that seems to have an obvious answer, just as He did at the pool. “What do you want Me to do for you?”\n“Rabboni,” he says, “let me see again.” And at once he can see. He doesn't go back to his place beside the road. He follows Jesus.",
        },
        side: {
          before: 5,
          title: "Why it can't happen, or what I want",
          read: "The man at the pool tells Jesus about the problem. Everything he says is probably true. He has been let down for a long time, and he may not have dared to hope any more. Bartimaeus has reasons to give up, too, and a crowd is telling him to be quiet. But when Jesus asks, he says what he wants.\nHis is the answer to follow. He doesn't explain, and he doesn't make it smaller to be safe. He asks.\nBut look at how kind Jesus is to the other man. He didn't answer the question, and he didn't even know who was talking to him. Jesus healed him anyway. So if “I want to” is more than you can say today, you can start with “I have no one to help me.” He will hear that, too.",
        },
        live: {
          try: "Write one sentence that starts with “Jesus, I want …” Don't add a reason why it won't work.",
          pray: "If you aren't sure that you want to change, tell Him that. Ask Him to help you want it.",
        },
      },
    },
    "JHN.10": {
      guide: {
        heading: "The whole person",
        at: "JHN.9",
        verses: "13-38",
        title: "One thing he did know",
        quote: "There is one thing I do know: I was blind, but now I see!",
        read: "John 8 to 10 is full of arguments about who Jesus is. In the middle of them is a man who was born blind. Jesus puts mud on his eyes and tells him to wash, and he comes back seeing.\nYou'd expect a party. Instead, there is an investigation. The neighbors aren't sure that it's really him. The leaders call in his parents, and they are afraid. Anyone who says that Jesus is the Christ will be put out of the synagogue. So they say as little as they can. “Ask him,” they say. “He is old enough to speak for himself.”\nAnd he does. He doesn't know the answers to all of their questions, but he won't take back what happened to him. It costs him his place in the synagogue. This study compares keeping quiet to stay safe with saying the one thing you know. As you read, notice who comes to find him afterward.",
        asks: [
          ["Look closely", "Read John 9:13–38. What do the parents say, and what does their son say?"],
          ["Body and mind", "What does it feel like when you're the only one in the room who sees it differently?"],
          ["Think it through", "How can one other person make it easier to tell the truth?"],
          ["Compare", "What gives Peter and John the courage to answer the same kind of leaders?"],
          ["Your own life", "When have you stayed quiet because you were afraid of being left out?"],
          [
            "Pull it together",
            "What is one thing that you know Jesus has done for you?",
            "The man couldn't explain everything. He could say that much.",
          ],
        ],
        outside: {
          before: 3,
          title: "It only takes one",
          read: "In the 1950s, Solomon Asch asked college students to look at some lines and say which two were the same length. It was easy. But each student was in a room with others who were in on the test, and those others all gave the same wrong answer out loud. About three out of four students went along with them at least once.",
          more: "Most of them knew better. When they were asked about it later, they said that they hadn't wanted to look foolish. One student said, “I knew it was wrong, but I didn't want to look stupid.” It's a strong pull. We want to belong, and it can hurt to stand alone.\nThen Asch changed one thing. He had one other person in the room give the right answer. That was all it took. Students went along with the group only about one time in twenty after that, when it had been about one time in three before.\nOne voice made it easier for the next person. You may never know who was waiting for somebody to say it first. And it's worth remembering that about a quarter of the students never went along at all.",
          by: "Solomon Asch was a psychologist at Swarthmore College.",
          from: [
            {
              who: "Saul McLeod, Simply Psychology, September 21, 2026",
              url: "https://www.simplypsychology.org/asch-conformity.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.4",
          verses: "5-22",
          title: "“We cannot stop speaking”",
          read: "After Jesus rises from the dead, Peter and John heal a man who has never been able to walk, and they tell the crowd whose power did it. They're arrested. The next day, they have to stand in front of the rulers in Jerusalem.\nThe rulers are surprised. These are ordinary men without much schooling, and they aren't afraid. The rulers take note “that these men had been with Jesus.” The man who was healed is standing right there, so there isn't much that they can say. They order the two of them never to speak about Jesus again.\n“We cannot stop speaking about what we have seen and heard,” Peter and John reply.",
        },
        side: {
          before: 5,
          title: "Staying safe, or saying what you know",
          read: "We can understand the parents. The synagogue was the center of their life, and they could lose all of it. John doesn't tell us that they stopped loving their son. He only says that they were afraid. Peter knew that fear, too. Not many weeks before, he had said that he didn't even know Jesus.\nThe son and the two apostles show us the better way. None of them wins by being clever. They say what they've seen, and they don't add to it or take it back.\nIt isn't free. The man is thrown out. But then comes the loveliest line in the chapter. Jesus hears about it, and He goes and finds him. In the next chapter, Jesus says that He is the good shepherd, and that He knows His sheep. The man had just met Him.",
        },
        live: {
          try: "When someone says a true thing that isn't popular, be the second voice. Tell them that you agree.",
          pray: "Thank Jesus for one thing you know He has done. Ask Him for a chance to say it.",
        },
      },
    },
    "JHN.17": {
      guide: {
        heading: "The whole person",
        at: "JHN.17",
        verses: "6-23",
        title: "Prayed for that night",
        quote: "Holy Father, protect them by Your name, the name You gave Me, so that they may be one as We are one.",
        read: "John 15 to 17 is still the night before Jesus dies. He tells His friends that He is the vine and they are the branches. He tells them that sorrow is coming, and that it will turn to joy. Then He says something hard. They're about to scatter, “each to his own home,” and leave Him all alone.\nHe knows that, and look at what He does next. He prays for them. He doesn't tell His Father how disappointing they are. He asks Him to protect them and fill them with joy. “Sanctify them by the truth,” He says. “Your word is truth.” He asks that they may be one, so that the world may believe. He even prays for people who haven't been born yet, “those who will believe in Me through their message.”\nWhen people let us down, we often do something else. We go over it in our minds, or we stop hoping for anything from them. This study compares giving up on people with praying for them. As you read, notice what Jesus asks for, and for whom.",
        asks: [
          ["Look closely", "Read John 17:6–23. What does Jesus ask His Father to do for His friends?"],
          ["Mind and body", "What happens in you when you keep going over something that a person did?"],
          ["Think it through", "Why might praying for someone change the way we see them?"],
          ["Compare", "What do Jesus and Samuel both know about the people they are praying for?"],
          ["Your own life", "Who is easier for you to be upset with than to pray for?"],
          ["Pull it together", "What good thing could you ask God to give that person?"],
        ],
        outside: {
          before: 3,
          title: "Four weeks of praying for a friend",
          read: "Does praying for someone change the person who prays? Frank Fincham and his team have studied prayer and relationships for about twenty years. In one study, some people prayed for a friend every day for four weeks. Others prayed about anything they liked, or just thought good thoughts about a friend.",
          more: "At the end, the ones who had prayed for their friend were more forgiving than both of the other groups. Good thoughts didn't do as much, and neither did praying about other things. In another study, people prayed for the person they were in a relationship with. They were readier to forgive than people who had only thought about their partner or described them.\nThe article is careful about how much this can show. Researchers can study the person who prays. They can't measure what God does.\nIt doesn't mean that you have to stay close to someone who isn't safe, either. You can pray for a person from far away.",
          by: "Annelise Jolley wrote about this research for the John Templeton Foundation.",
          from: [
            {
              who: "Annelise Jolley, John Templeton Foundation, April 14, 2026",
              url: "https://www.templeton.org/news/research-the-surprising-power-of-prayer-in-relationships",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1SA.12",
          verses: "19-25",
          title: "Samuel won't stop",
          read: "Samuel has led Israel since he was young. Now he's old, and the people have told him that they want a king like the other nations have. They weren't only turning from Samuel. God was their king, and they were turning from Him.\nThen they see what they've done, and they're afraid. They beg Samuel to pray for them.\nHe doesn't pretend that it was a small thing. “Even though you have committed all this evil,” he says, “do not turn aside from following the LORD.” And then he makes them a promise. “Far be it from me that I should sin against the LORD by ceasing to pray for you.”",
        },
        side: {
          before: 5,
          title: "Giving up, or bringing them to God",
          read: "Jesus and Samuel both see people clearly. Jesus knows that His friends will run. Samuel knows that the people have turned away from God. Neither of them says that it doesn't matter.\nEither one could have walked away. Instead, they both take the people who let them down and bring them to God. Samuel goes on teaching them, too.\nThat is the way to follow. Giving up on someone leaves us alone with what they did. Praying for them puts them in the hands of the One who can change them, and He often starts with us. And there's something else here to hold on to. If you believe because of what those first friends passed on, then Jesus was praying for you that night, too.",
        },
        live: {
          try: "Pray for one person by name every day this week. Ask for something good for them.",
          pray: "Read John 17:20–23 slowly. Tell Jesus what it means to you that He prayed for you.",
        },
      },
    },
    "JHN.19": {
      guide: {
        heading: "The whole person",
        at: "JHN.19",
        verses: "25-30",
        title: "The ones who stayed",
        quote: "Near the cross of Jesus stood His mother and her sister, as well as Mary the wife of Clopas and Mary Magdalene.",
        read: "John 18 and 19 tell how Jesus is arrested, put on trial and crucified. If you've read it many times, read it slowly today.\nWatch the people around Him. Judas brings soldiers to the garden. Peter says three times that he doesn't know Him. Pilate says that he finds no basis for a charge, and he hands Jesus over anyway.\nThen there are a few people standing near the cross. John names some women, and Jesus' mother is one of them. The disciple whom Jesus loved is there, too. They can't stop it. They can't take away His pain. They stay.\nJesus sees them. Even while He is dying, He makes sure that His mother will have a home. Then He says, “It is finished,” and He gives up His spirit. He was giving His life for us.\nThis study compares pulling away from someone's pain with staying near it. As you read, notice who comes close, and what it might have cost them.",
        asks: [
          ["Look closely", "Read John 19:25–30. Who is near the cross, and what does Jesus say to them?"],
          ["Mind and body", "What do you feel in yourself when you're with someone who is suffering?"],
          ["Think it through", "Why does it feel so hard to be there when we can't fix anything?"],
          ["Compare", "What do Job's friends do in the first week, before they say a word?"],
          ["Your own life", "Who has stayed near you in a hard time?"],
          ["Pull it together", "What does it tell you about Jesus that He took care of His mother from the cross?"],
        ],
        outside: {
          before: 3,
          title: "No one dies alone",
          read: "In 2001, Sandra Clarke was working as a nurse in Eugene, Oregon. One of her patients was dying, and he had no visitors. She was called away from his bed, and he died before she got back. She couldn't change that. But she started a program so that other people wouldn't have to be alone at the end.",
          more: "It's called No One Dies Alone, and the idea has spread around the world. Volunteers take turns sitting with someone in their last hours. They don't give medical care. They read, pray, play music, or hold a hand. They tell the person their name, even if the person is unconscious, since that person may still be able to hear.\nIn Michigan, a daughter said that her father had never missed reading The Wall Street Journal. So for three evenings, the volunteers sat by his bed and read it to him.\nNone of them could make anyone well. “There's dignity and love, even in death,” says Shawn Kiley, who helps lead the program at a hospital in Tarzana, California.\nNot everyone gets the chance to be there. Some people die when nobody could have known or come in time. If that happened to someone you love, it doesn't mean that you failed them.",
          from: [
            {
              who: "Valerie Schremp Hahn, Catholic Health World, July 21, 2025",
              url: "https://www.chausa.org/news-and-publications/publications/catholic-health-world/archives/july-2025/compassionate-presence---no-one-dies-alone-volunteers-sit-with-patients-in-their-final-hours",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JOB.2",
          verses: "11-13",
          title: "Seven days without a word",
          read: "Job has lost his children, his animals and his health. Three of his friends hear about it. Each of them leaves home, and they go together to comfort him.\nHe is so changed that they can hardly tell who he is. They cry out loud. Then they sit down on the ground with him, and they stay there for seven days and seven nights. Nobody says anything, “because they saw how intense his suffering was.”\nLater they start to explain things to Job, and they hurt him badly. God tells them in the end that they were wrong. But that first week, they did something very kind.",
        },
        side: {
          before: 5,
          title: "Staying away, or staying near",
          read: "It's natural to pull back from pain. We don't know what to say. We're afraid of making it worse, so we wait, and then it feels too late to call.\nJohn doesn't tell us that the women at the cross said anything, and they had no power to stop what was happening. Job's friends did their best work before they opened their mouths. What both of them gave was themselves. They were near.\nThat's the way to follow. You don't need an answer to sit beside someone. And it's what God has done for us. He didn't stay far away from our pain. Jesus came into it, all the way to the cross, so there's no place so dark that you'd be there without Him.",
        },
        live: {
          try: "Call or visit someone who is having a hard time. You can say, “I don't know what to say, but I'm here.”",
          pray: "Sit quietly for two minutes and think about Jesus on the cross. You don't have to find any words.",
        },
      },
    },
    "EXO.4": {
      guide: {
        heading: "The whole person",
        at: "EXO.1",
        verses: "8-21",
        title: "Two women who said no",
        quote: "The midwives, however, feared God and did not do as the king of Egypt had instructed; they let the boys live.",
        read: "Exodus 1 to 4 begins hundreds of years after Joseph. His family has become a whole people, and a new king is afraid of them. He makes them slaves. When that doesn't stop them from growing, he gives an order to the midwives. If a Hebrew mother has a boy, they are to kill him.\nThe king is the most powerful person in Egypt. The Bible gives us the names of two midwives, Shiphrah and Puah. They don't do it. Later the king orders all of his people to throw the baby boys into the river, and we aren't told of a crowd that stood up to him.\nThe rest of these chapters happen because some people said no. A baby named Moses lives, and one day God speaks to him from a burning bush.\nThis study compares going along with something wrong and refusing it. As you read, look for the reason that the Bible gives for the midwives' courage. It comes up twice.",
        asks: [
          ["Look closely", "Read Exodus 1:8–21. What does the king ask, what do the midwives do, and what reason are we given?"],
          ["Mind and body", "What does it feel like when you know that you should speak up and everyone else is quiet?"],
          ["Think it through", "How does “feared God” explain their courage in a way that confidence can't?"],
          ["Compare", "What do the apostles say to the council, and how is it like what the midwives did?"],
          ["Your own life", "Where are you under pressure to go along with something that you know is wrong?"],
          ["Pull it together", "How might being sure of God make a person less afraid of other people?"],
        ],
        outside: {
          before: 3,
          title: "Moral rebels",
          read: "Why do some people refuse to go along when everyone else does? Catherine Sanderson, a psychologist, writes about people whom researchers call moral rebels. They speak up when something is wrong, even if it costs them. They tend to feel sure of their own judgment, and they aren't as worried as most of us about fitting in.",
          more: "Fitting in is powerful. For many of us, being left out really hurts, and studies of the brain suggest that some people feel that kind of pain more than others do. So it isn't strange if you've ever stayed quiet.\nBut Sanderson says that courage can be learned. It helps to have seen it. Many people who stood up for others had watched their parents do the same. It helps to know people who are different from you, because then it's harder to stand by when somebody insults them. And it helps to practice. In one study, the teenagers who could argue well with their mothers, using reasons and not insults, were the best at saying no to drugs and alcohol.\nExodus agrees that courage can be found in ordinary people. It also tells us something that a study can't measure. These two women knew that there was Someone greater than the king.",
          by: "Catherine Sanderson teaches psychology at Amherst College.",
          from: [
            {
              who: "Catherine A. Sanderson, Greater Good Magazine, November 5, 2020",
              url: "https://greatergood.berkeley.edu/article/item/heres_why_some_people_can_stand_up_to_social_pressure",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.5",
          verses: "27-42",
          title: "“We must obey God”",
          read: "After Jesus rises from the dead, His apostles tell everybody in Jerusalem about Him. The leaders of the council order them to stop. They're arrested, and they're brought in to explain themselves.\nNot long before, Peter had been so afraid that he told a servant girl he didn't know Jesus. Now he stands in front of the same kind of men, and he says, “We must obey God rather than men.”\nThey're beaten, and they're told again to keep quiet. They go home full of joy, and every day they're back at it. “They did not stop teaching and proclaiming the good news that Jesus is the Christ.”",
        },
        side: {
          before: 5,
          title: "Going along, or standing firm",
          read: "Going along is easier, and it usually feels safer. You can tell yourself that it wasn't your idea, and that one person couldn't have changed anything.\nThe midwives and the apostles don't have an army or a vote. They just won't do it. And they aren't looking for a fight. They simply know whom they belong to.\nTheirs is the response to follow. It doesn't always turn out well right away, because the apostles were beaten for it. But God saw what those women did, and He was good to them. The king of Egypt never gets a name in this story. They do. When you're more sure of God than you are afraid of people, you can say a quiet no, and mean it.",
        },
        live: {
          try: "Say one honest, kind thing this week that you would usually keep to yourself.",
          pray: "Tell God whose opinion you're most afraid of. Ask Him to be bigger in your mind than that person is.",
        },
      },
    },
    "EXO.7": {
      guide: {
        heading: "The whole person",
        at: "EXO.5",
        verses: "6-19",
        title: "More bricks, less straw",
        quote: "Fulfill your quota each day, just as you did when straw was provided.",
        read: "In Exodus 5 to 7, Moses asks Pharaoh to let the people go and worship God in the wilderness. Pharaoh's answer is to make the work harder. They'll have to find their own straw now, and they still have to make just as many bricks.\nThe men can't do it, and they're beaten. When they go to Pharaoh and ask why, he has his answer ready. “You are slackers!” he says. He has made a load that nobody could carry, and he blames them for being tired.\nYou can hear what it does to them. When Moses comes with a promise from God, they can't even take it in, “on account of their broken spirit and cruel bondage” (6:9). Their bodies are worn out, and their hope is, too.\nThis study compares two voices. One says that you're tired because you aren't trying hard enough. The other says that He has heard you groaning. As you read, notice who is speaking, and what each of them wants.",
        asks: [
          ["Look closely", "Read Exodus 5:6–19 and 6:5–9. What does Pharaoh say about the people, and what does God say about them?"],
          ["Body", "How does your body tell you that a load is too heavy?"],
          ["Think it through", "Why is it so easy to believe that we're lazy when we're really worn out?"],
          ["Compare", "How is what Jesus offers in Matthew 11 different from what Pharaoh demands?"],
          ["Your own life", "Whose voice do you hear when you stop to rest?"],
          [
            "Pull it together",
            "God counts what He will do for these people, not what they have done for Him. What does that change for someone who is tired?",
          ],
        ],
        outside: {
          before: 3,
          title: "It may not be you",
          read: "Burnout is what can happen when stress goes on for months or years. A person feels worn out, gets bitter about the work, and can't do as much of it. Shanna Tiayon, a social psychologist, says that we often treat it like a private problem. We tell tired people to breathe deeply or keep a list of things they're thankful for.",
          more: "Those things are good, she says, but they don't fix the cause. A review of the research in 2020 found three main causes. There was too much work, people had too little say in how to do it, and nobody had a fair way of telling them how they were doing.\nThose are nearly the same three things that Pharaoh did. He raised the load. He gave the people no choice about it. And when they fell behind, he called them lazy.\nTiayon tells leaders to look at the work before they blame the worker. “It's likely the structure is broken, not the people,” she writes.\nThere are some loads that you can't put down this week, such as caring for a baby or someone who is sick. But it can still help to call a heavy load heavy. If you've been worn out for a long time, talk to someone about it, and a doctor is a good place to start.",
          by: "Shanna Tiayon writes and teaches about well-being.",
          from: [
            {
              who: "Shanna B. Tiayon, Greater Good Magazine, April 3, 2024",
              url: "https://greatergood.berkeley.edu/article/item/self_care_cant_fix_employee_burnout",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.11",
          verses: "25-30",
          title: "“I will give you rest”",
          read: "Jesus is talking to a crowd. He has just thanked His Father for hiding these things from the wise and showing them to little children.\nThen He says to all of them, “Come to Me, all you who are weary and burdened, and I will give you rest.” He doesn't ask first why they're so tired, or whether they've earned it.\nHe does talk about a yoke. That was a wooden bar that joined two animals so that they could pull together. Following Jesus still means work. But He says, “Learn from Me, for I am gentle and humble in heart.” He's a different kind of master.",
        },
        side: {
          before: 5,
          title: "“You are slackers,” or “Come to Me”",
          read: "Pharaoh looks at tired people and sees bricks that didn't get made. He makes the work harder on purpose, so that they won't have time to think about God.\nGod looks at the same people and hears them groaning. “I will redeem you with an outstretched arm,” He says. Jesus speaks in the same way. He sees the person before He sees the work.\nHis is the voice to listen to, and it's the one to use with other people, too. Work is good, and sometimes we do need to hear that we should try harder. But a voice that only ever says “more” isn't His. He made the seventh day, and later He gives it to these very people. You're worth more to Him than what you got done today.",
        },
        live: {
          try: "Take one thing off somebody's list this week, or let someone take one off yours.",
          pray: "Say Matthew 11:28 slowly, and put your own name in it. Then sit still for two minutes and don't do anything.",
        },
      },
    },
    "EXO.11": {
      at: "EXO.9",
      guide: {
        heading: "The whole person",
        at: "EXO.9",
        verses: "27-35",
        title: "Sorry until it stops",
        quote: "When Pharaoh saw that the rain and hail and thunder had ceased, he sinned again and hardened his heart—he and his officials.",
        read: "Exodus 8 to 11 tells about most of the plagues that God sends on Egypt. There are frogs, gnats, flies, hail, locusts and darkness. Again and again, God says to Pharaoh, “Let My people go.”\nWatch what Pharaoh does. When it hurts, he sends for Moses, and he sounds sorry. “This time I have sinned,” he says after the hail. Moses prays, and the hail stops. Then, as soon as the sky is clear, Pharaoh changes his mind.\nIt happens over and over. Sometimes Exodus says that he hardened his own heart (8:15), and sometimes it says that the LORD hardened it (10:20). Christians have thought hard about how those fit together, and the Bible says both. What we can all see is a man who wants the trouble to end, and doesn't want to change.\nThis study compares being sorry about the trouble with being sorry about the wrong. As you read, count the times that Pharaoh makes a promise.",
        asks: [
          ["Look closely", "Read Exodus 9:27–35 and 10:16–20. What does Pharaoh say, and what does he do when the plague is over?"],
          ["Mind", "What makes “I was wrong” so hard to say?"],
          ["Think it through", "How can you tell whether you're sorry for what you did, or only for what it cost you?"],
          ["Compare", "Pharaoh and the son in Luke 15 both say, “I have sinned.” What does each of them do next?"],
          ["Your own life", "What have you said sorry for, and then gone back to?"],
          ["Pull it together", "The father runs to meet his son. What does that tell you about coming back to God?"],
        ],
        outside: {
          before: 3,
          title: "“I guess I am wrong”",
          read: "Most of us are afraid that we'll look weak if we admit a mistake. Adam Fetterman, a psychologist at the University of Houston, tested it. He showed people an argument on Facebook that his team had made up. One person had better facts. The other person was losing. Different people in the study saw that person end the argument in different ways.",
          more: "Some saw the person write, “I guess I am wrong and you are right on this.” Some saw only, “The evidence is pretty strong.” Some saw the person dig in. “I still think I am right and you are wrong.” And some saw no answer at all.\nThe one who admitted it came out best. People thought that this person was more likable and more capable, and they'd rather talk with him or her again.\nSo the thing that we're afraid of may be the wrong way around. Fetterman says that these are early results, and that real life is more complicated. He also gives a warning that would have fit Pharaoh, who said “I have sinned” and then hardened his heart. If you only say it to end the argument or to look good, people can usually tell, and it's likely to backfire.",
          from: [
            {
              who: "Jill Suttie, Greater Good Magazine, June 27, 2022",
              url: "https://greatergood.berkeley.edu/article/item/the_upside_to_admitting_you_were_wrong_online",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.15",
          verses: "11-24",
          title: "The son who got up",
          read: "Jesus tells a story about a young man who asks for his share of his father's money and leaves home. He wastes all of it. Then there's a famine, and he ends up feeding pigs, so hungry that their food looks good to him.\nIt's the trouble that wakes him up. But listen to what he decides to say. “Father, I have sinned against heaven and against you.” He isn't trying to get his old life back. He'd be glad just to work there.\nThen he gets up and goes. His father sees him while he's still far away, and he runs to him, hugs him, and calls for a feast.",
        },
        side: {
          before: 5,
          title: "The same words, two different hearts",
          read: "Pharaoh and the son use the same words. “I have sinned.” Both of them say it when they're in trouble, too, so that isn't the difference.\nPharaoh wants something taken away. When it's gone, so is his sorrow. The son owns what he did, and he turns around. He goes back to the person he hurt, ready to live differently.\nThat's the way to follow. Being sorry that it hurts is often where we start, and there's nothing wrong with starting there. The question is what we do when the hail stops. And we don't have to be afraid of the walk home. Moses prayed for Pharaoh every time he asked, and God took the plagues away. He is far more ready to forgive than we are to ask. The father in the story was already looking down the road.",
        },
        live: {
          try: "When you're wrong about something small this week, say so out loud, without a “but.”",
          pray: "Tell God about one thing that you keep going back to. Ask Him for a changed heart, and not only for relief.",
        },
      },
    },
    "EXO.15": {
      guide: {
        heading: "The whole person",
        at: "EXO.15",
        verses: "1-21",
        title: "From crying out to singing",
        quote: "The LORD is my strength and my song, and He has become my salvation.",
        read: "Exodus 12 to 15 begins on the night of the first Passover. The people put the blood of a lamb on their houses, and the LORD passes over them. Israel leaves Egypt in a hurry. Then the road ends at the sea, and Pharaoh's army is coming up behind them.\nThey're terrified. They cry out to the LORD, and then they turn on Moses. Weren't there enough graves in Egypt, they ask him, that you had to bring us out here to die? Fear does that. It looks for someone to blame.\nMoses says, “The LORD will fight for you; you need only to be still.” God opens the sea, and they walk through it.\nOn the other side, the very same people start to sing. They sing together, with Miriam and the women playing tambourines and dancing. The song isn't about how brave they were. It's about what God did.\nThis study compares what fear does to people with what praise does. As you read, notice how many times the song says “You” to God.",
        asks: [
          ["Look closely", "Read Exodus 14:10–14 and 15:1–13. How do the people talk when they're afraid, and how do they talk afterward?"],
          ["Body", "What happens in you when you sing with other people, or listen to them sing?"],
          ["Think it through", "What can singing the truth do for you that just knowing it doesn't?"],
          ["Compare", "When do Paul and Silas sing, and what is different about their night?"],
          ["Your own life", "What are you afraid of right now, and whom do you tend to blame?"],
          ["Pull it together", "What has God already done for you that would make a good first line of a song?"],
        ],
        outside: {
          before: 3,
          title: "Why singing breaks the ice",
          read: "Researchers at Oxford University wanted to know what singing does for a group of strangers. They followed seven evening classes for adults, for seven months. Four of the classes learned to sing together. Two did crafts, and one did creative writing. Before and after class, they asked people how close they felt to each other.",
          more: "By the end, all of the classes felt about as close as each other. Doing something together every week is good for people, whatever it is.\nBut the singers got there first. In the very first month, they already felt much closer after just one class. Eiluned Pearce, who led the study, says that singing can “kick start the bonding process.” She thinks that it may be one reason why people sing all over the world.\nThink about who was standing on that beach. The day before, they'd been blaming Moses. Some of them weren't even Israelites (12:38). They didn't have a home yet, or a law, or a plan for tomorrow. They had one song, and they all knew what it was about.",
          by: "Eiluned Pearce and Jacques Launay worked on this study at Oxford.",
          from: [
            {
              who: "University of Oxford, October 28, 2015",
              url: "https://www.ox.ac.uk/node/91534",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.16",
          verses: "22-34",
          title: "Singing at midnight",
          read: "Paul and Silas have been telling people in Philippi about Jesus. A crowd turns against them. They're beaten with rods and locked up in the inside room of the jail, with their feet in stocks.\nIt's about midnight. Nothing has changed, and nobody has come to help. They pray, and they sing to God, and the other prisoners listen to them in the dark.\nThen there's an earthquake, and the doors fly open. The jailer thinks that everyone has escaped, and he's ready to kill himself. Paul stops him. Before the night is over, the jailer has washed their wounds, he and all his household have believed in Jesus, and they've been baptized.",
        },
        side: {
          before: 5,
          title: "After the sea, or before the door opens",
          read: "Fear turns Israel against Moses. It happens to all of us. When we're scared, we often hurt the people who are standing closest.\nPraise does the opposite. It turns everybody to look the same way. On the beach, God's people sing because they've seen what He did. In the jail, Paul and Silas sing before anything has happened at all, because they know who He is.\nPraise is the response to follow, on both sides of the sea. It doesn't mean pretending that you aren't scared. Israel cried out to the LORD first, and He heard that, too. But you don't have to wait until everything is all right to sing. God is the same in the middle of the night as He is in the morning. And you never know who is listening.",
        },
        live: {
          try: "Sing one song with somebody this week, in the car, at church or over the dishes.",
          pray: "Read Exodus 15:2 out loud. Then tell God one thing that you're afraid of, and read it again.",
        },
      },
    },
    "EXO.18": {
      guide: {
        heading: "The whole person",
        at: "EXO.16",
        verses: "9-30",
        title: "Tomorrow's bread",
        quote: "Then Moses said to them, “No one may keep any of it until morning.”",
        read: "In Exodus 16 to 18, God takes care of tired, hungry people in the desert. He gives them bread, meat and water. He helps them when they're attacked. He sends Moses' father-in-law, Jethro, with good advice when the work is too much for one man.\nBut the bread comes with a rule. Each morning there will be enough for that day, and they aren't to keep any of it overnight. Some of them do it anyway. By morning it smells, and it's full of maggots.\nIt isn't hard to see why they might have tried. They'd been hungry. What if there wasn't any tomorrow?\nWorry works like that. It reaches out for tomorrow while it's still today, and it can take hold of the whole person, in the stomach, in the mind and in bed at night. This study compares carrying tomorrow with receiving today. As you read, notice how often God gives something “each day” or “every morning.”",
        asks: [
          ["Look closely", "Read Exodus 16:9–30. What rules does God give about the bread, and what does each one ask the people to trust?"],
          ["Mind and body", "Where in your body do you feel worry first?"],
          ["Think it through", "What does worry promise to do for us, and what does it really do?"],
          ["Compare", "What reasons does Jesus give for not worrying?"],
          ["Your own life", "What are you carrying today that belongs to tomorrow?"],
          ["Pull it together", "What has God already given you for this one day?"],
        ],
        outside: {
          before: 3,
          title: "What if you wrote down every worry?",
          read: "Two psychologists at Penn State asked 29 students to do just that. All of the students worried so much that it was hurting their lives. For ten days they wrote down whatever they were worried about. Then, for about a month, they went back and checked. Had it happened, or not?",
          more: "About 91 out of every 100 worries didn't come true. Of the ones that did, almost a third turned out better than the student had expected.\nThe students with the most worries that never happened also tended to get the most relief by the end. It's a small study, and most of the students were young women, so it can't speak for everybody. And some worries do come true. Anyone who has been through that knows it.\nBut it shows us something about worry. It talks as if it knows the future, and most of the time it's wrong. It makes us live through hard days that never come.\nIf worry has taken over your days or your sleep, that isn't a weak faith. It's something that can be treated. A doctor or a counselor can help, and asking for help is a good way to take care of what God gave you.",
          by: "Lucas LaFreniere and Michelle Newman did this research.",
          from: [
            {
              who: "LaFreniere and Newman, Behavior Therapy, 2020 (first online July 2019)",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7233480",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.6",
          verses: "25-34",
          title: "Look at the birds",
          read: "Jesus is sitting on a hillside, and He's teaching people for whom food and clothes were real worries. He tells them to look up. The birds don't plant or store anything in barns, “and yet your heavenly Father feeds them.” Then He points to the flowers. They don't sew, and they're dressed better than a king.\n“Are you not much more valuable than they?” He asks.\nHe doesn't say that there won't be any trouble. He says, “Today has enough trouble of its own.” He tells them where to put their minds, too. “Seek first the kingdom of God,” He says, and the Father, who knows what they need, will take care of the rest.",
        },
        side: {
          before: 5,
          title: "Carrying tomorrow, or receiving today",
          read: "The people who kept the bread weren't greedy, as far as we're told. They may just have been afraid. But the bread wasn't made to be carried into tomorrow, and it went bad in their hands.\nJesus shows us the other way. We can plan, and work, and still leave tomorrow with the Father. He's already there.\nThat's the way to follow, and it's one that we learn slowly. God didn't give Israel one big pile of bread and tell them to stop worrying. He gave them a small, plain reason to trust Him, and then He did it again the next day. Trust can grow like that. If today is all that you can manage, that's all right. Today is what He gave you bread for.",
        },
        live: {
          try: "Write down one worry with today's date on it. Look at it again in a month.",
          pray: "Open your hands. Name tomorrow's trouble, and give it to God. Then thank Him for three things from today.",
        },
      },
    },
    "EXO.20": {
      guide: {
        heading: "The whole person",
        at: "EXO.20",
        verses: "8-11",
        title: "A day you don't have to earn",
        quote: "Remember the Sabbath day by keeping it holy.",
        read: "In Exodus 19 and 20, Israel camps at the foot of Mount Sinai. There's thunder and smoke, and God gives them the Ten Commandments. They're about how to love God, and how to live with other people.\nOne of the longest is about rest. Six days are for work, and the seventh belongs to God. Nobody has to work on that day. It's for the children and the servants, the foreigners, and even the animals.\nThink of who is hearing it. A few months ago, these people were slaves. When they asked for time to worship God, Pharaoh called them lazy and gave them more to do. A day of rest is still new to them. They first heard of it a few weeks before, with the manna.\nThis study compares rest as a prize for people who have finished with rest as a gift from God. As you read, notice what reason God gives for it.",
        asks: [
          ["Look closely", "Read Exodus 20:8–11. Who gets to rest, and what reason does God give?"],
          ["Body", "What happens to your body and your temper when you go too long without stopping?"],
          ["Think it through", "What are we afraid will happen if we stop?"],
          ["Compare", "What does Jesus say the Sabbath is for, and what does He do on that day?"],
          ["Your own life", "When did you last rest without feeling that you had to earn it?"],
          ["Pull it together", "God rested when His work was very good. What does it mean to you that He invites you to rest with Him?"],
        ],
        outside: {
          before: 3,
          title: "When pastors stopped to rest",
          read: "Pastors tell other people to rest, but many of them don't do it themselves. Researchers followed a group of United Methodist pastors who had gone to a workshop on keeping a Sabbath. They checked on them three months later, and again after nine months. By then, many of the pastors were resting more often than before.",
          more: "Those who rested more had a greater sense that their work was accomplishing something. That may be a surprise, because we often think that rest gets in the way.\nThose who had let their day of rest slip were worse off. They were more anxious, and their own spiritual life suffered in their work.\nThe researchers are honest about what they can't say. They had no other group to compare with, so they can't prove that the rest was the cause. Some of the things that they measured didn't change at all.\nStill, it fits with what many tired people know. When we've got too much to do, rest is often the first thing that we give up, and it may be the thing that we needed most.",
          by: "R. J. Proeschold-Bell, a researcher at Duke University, led the study.",
          from: [
            {
              who: "Journal of Psychology and Theology, June 1, 2022",
              url: "https://scholars.duke.edu/publication/1498265",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.2",
          verses: "23-28",
          title: "Made for people",
          read: "Jesus and His disciples are walking through a field on the Sabbath. The disciples are hungry, and they pick some grain to eat. The Pharisees don't like it. They've worked hard to protect the day, and they say that picking grain is breaking it.\nJesus reminds them of David, who was hungry once, too. Then He says, “The Sabbath was made for man, not man for the Sabbath.” And He says that He is Lord of it.\nKeep reading into chapter 3. On another Sabbath, Jesus sees a man whose hand is withered. He heals him, right there in the synagogue. It was a good day to be made well.",
        },
        side: {
          before: 5,
          title: "A prize, or a gift",
          read: "A prize goes to the one who has finished. If rest is a prize, most of us will never get it, because there's always something left to do.\nA gift comes from someone who loves you. God didn't say, “When you've built enough, you may stop.” He put the day there first, and He gave it to the servant just the same as to the master.\nA gift is the way that Jesus sees it, too, and it's the way to follow. Christians don't all agree about which day to keep, or how. Paul tells us not to judge each other over it (Colossians 2:16). But all of us have bodies that God made to need rest, and a Lord who says, “Come to Me.” When we stop, we're telling the truth about who holds the world up. It isn't us.",
        },
        live: {
          try: "Pick two hours this week with nothing to finish. Decide now what you'll leave alone.",
          pray: "Tell God what you're afraid will fall apart if you stop. Ask Him to hold it for you.",
        },
      },
    },
    "EXO.34": {
      guide: {
        heading: "The whole person",
        at: "EXO.34",
        verses: "1-9",
        title: "Slow to anger",
        quote: "The LORD, the LORD God, is compassionate and gracious, slow to anger, abounding in loving devotion and faithfulness,",
        read: "Exodus 32 to 34 is full of anger, and there's a reason for it. While Moses is on the mountain with God, the people make a golden calf and bow down to it. They had promised to obey Him only weeks before.\nGod is angry. Moses is, too. He throws down the stone tablets and they shatter. That day about three thousand people die, and later there's a plague. The Bible doesn't hide any of it, and it treats their sin as something terrible.\nBut that isn't where it ends. Moses pleads for the people, and God listens. He promises to go with them. Then He passes in front of Moses and tells him who He is, and one of the first things He says is that He is “slow to anger.”\nThis study compares feeding our anger with being slow to it. As you read, notice what God says about mercy, and what He says about guilt.",
        asks: [
          ["Look closely", "Read Exodus 34:1–9. What does God say about Himself, and what does Moses do when he hears it?"],
          ["Mind and body", "What do you notice in your body just before you say something in anger?"],
          ["Think it through", "God is slow to anger, and He doesn't leave the guilty unpunished. Why do we need both of those to be true?"],
          ["Compare", "Jonah knows that God is slow to anger. Why does that make him so unhappy?"],
          ["Your own life", "What anger have you been keeping warm?"],
          ["Pull it together", "What would it look like to be slow to anger with one person this week?"],
        ],
        outside: {
          before: 3,
          title: "Letting off steam",
          read: "Many of us have been told that it's good to let anger out. Hit a pillow, yell in the car, go for a hard run. Two researchers, Sophie Kjærvik and Brad Bushman, gathered up 154 studies of anger, with more than 10,000 people in them, to find out whether it works.",
          more: "Mostly it doesn't. “I think it's really important to bust the myth that if you're angry you should blow off steam,” Bushman says. Things that got the body worked up didn't help with anger, on the whole, and jogging was the most likely to make it worse. Running is still good for us. It just isn't a good cure for being mad.\nWhat helped was whatever calmed the body down. That could be slow breathing, letting the muscles relax, or simply stepping away for a while. It worked for college students, and for people with a criminal record. It worked alone and in a group.\nAnger isn't always wrong. It can tell us that something is wrong, and that somebody has to act. If someone is hurting you, getting to safety matters more than staying calm. But anger that we keep stirring doesn't burn itself out. It gets hotter.",
          from: [
            {
              who: "Ohio State University, March 18, 2024",
              url: "https://news.osu.edu/breathe-dont-vent-turning-down-the-heat-is-key-to-managing-anger/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JON.4",
          verses: "1-11",
          title: "Angry enough to die",
          read: "Nineveh was a cruel city, and God sent Jonah to warn it. The people turned from their evil, and God didn't destroy them. Jonah is furious.\nHe even quotes the words that God said to Moses. “I knew that You are a gracious and compassionate God, slow to anger.” He says it as a complaint.\nHe goes and sits outside the city to see what will happen. God gives him a plant for shade, and then the plant dies, and he's angry about that, too. God asks him, “Have you any right to be angry about the plant?”\nThen God tells him what He cares about. There are more than 120,000 people in that city, “and many cattle as well.” The book ends with His question.",
        },
        side: {
          before: 5,
          title: "Feeding it, or being slow",
          read: "Jonah had a reason to be angry. Nineveh had done real evil. But he sat down with his anger and kept it company, until he was “angry enough to die” over a plant. It didn't hurt Nineveh at all. It was hurting him.\nGod had more reason to be angry than Jonah did. He had seen everything that Nineveh did, and everything that Israel did with that calf. He doesn't call it nothing. He says that the guilty won't go unpunished. And still He is slow. He asks questions. He gives people time to turn around.\nHis is the way to follow. Being slow to anger doesn't mean that you have to pretend that you weren't hurt, or go back to someone who isn't safe. It means that anger doesn't get to drive.",
        },
        live: {
          try: "The next time you feel it rising, step away and breathe out slowly ten times before you answer.",
          pray: "Tell God whom you're angry with, and why. Then thank Him that He has been slow to anger with you.",
        },
      },
    },
    "EXO.40": {
      guide: {
        heading: "The whole person",
        at: "EXO.39",
        verses: "32-43",
        title: "Somebody noticed",
        quote: "And Moses inspected all the work and saw that they had accomplished it just as the LORD had commanded. So Moses blessed them.",
        read: "In Exodus 38 to 40, the long job is done. Bezalel, Oholiab and the others have made the last pieces, down to the tent pegs. They carry it all to Moses. He looks at everything they made, and he blesses them.\nIt's easy to read past that. But think of the work behind it, the spinning and the sewing and the hammering. How good it must have been to hand it over, and to have someone really look!\nThen God gives something far better. Moses sets up the tent, and God's glory fills it. The God who gave them the plans and the skill comes to live in what they made.\nThis study compares taking people's work for granted with seeing it and blessing them for it. As you read, notice how carefully each thing is named, and how the chapter ends.",
        asks: [
          ["Look closely", "Read Exodus 39:32–43. What do the people bring to Moses, and what does he do before he blesses them?"],
          ["Heart", "When has someone's thanks stayed with you for a long time?"],
          ["Think it through", "What keeps us from telling people that we've noticed what they do?"],
          ["Compare", "What does Paul thank or praise people for in Romans 16?"],
          ["Your own life", "Whose work do you count on without saying anything about it?"],
          ["Pull it together", "God came to live in something that ordinary people had made. What does that tell you about how He sees their work?"],
        ],
        outside: {
          before: 3,
          title: "The letter you haven't sent",
          read: "Amit Kumar and Nicholas Epley asked people to write a letter to someone who had done something good for them. Before it was sent, the writers had to guess how the other person would feel. Then the researchers asked the people who got the letters.",
          more: "The writers had guessed wrong. They thought that it might be a little awkward, and it was much less awkward than they expected. They didn't realize how surprised the other person would be, or how happy. In every one of the experiments it came out the same way.\nThe writers worried about finding the right words. The people who got the letters weren't thinking about that. They cared about how warm it was.\nKumar says that it only takes a couple of minutes to write a letter like that. So here's something that costs almost nothing and does more good than we expect. And we keep putting it off, because we think that it'll be awkward, or that they already know.\nIn Exodus 39, Moses looks at everything the people have made, and he blesses them for it. The study shows how much that can mean to the person who hears it.",
          from: [
            {
              who: "University of Texas at Austin, August 28, 2018",
              url: "https://news.utexas.edu/2018/08/28/showing-gratitude-improves-well-being",
            },
            {
              who: "University of Chicago, September 5, 2018",
              url: "https://news.uchicago.edu/story/people-underestimate-value-sending-letters-appreciation",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ROM.16",
          verses: "1-16",
          title: "A page full of names",
          read: "Paul has written a long letter to the Christians in Rome, about sin and grace and what God has done in Jesus. Near the end he does something that we might skip. He says hello to people, one after another, by name.\nPhoebe “has been a great help to many people, including me.” Prisca and Aquila risked their lives for him. Mary “has worked very hard for you.” So have Tryphena, Tryphosa and Persis. The mother of Rufus has been a mother to him, too.\nPaul isn't flattering them. He says what they did. Because he took the time to write it down, we still know about their hard work today.",
        },
        side: {
          before: 5,
          title: "Taken for granted, or seen and blessed",
          read: "Pharaoh looked at the work of these same people, too. He only counted the bricks, and he always wanted more.\nMoses looked, and he saw that they'd done it well, and he blessed them. Paul did it with a pen.\nTheirs is the way to follow. It takes a minute to look at what somebody has done, and to tell them exactly what you see. “You did this, and it helped me.” That goes deeper than “Thanks for everything.”\nMaybe you're the one whom nobody thanks. You wash and cook and drive and care for people, and it all has to be done again tomorrow. Then look at how carefully the Bible names the tent pegs. God had them written down. He sees the work that nobody mentions, and Hebrews 6:10 says that He won't forget it.",
        },
        live: {
          try: "Write to one person today, three sentences at the most. Say what they did and what it meant to you, and send it.",
          pray: "Name three people whose work helped you this week, and ask God to bless each of them.",
        },
      },
    },
    "EXO.31": {
      guide: {
        heading: "The whole person",
        at: "EXO.31",
        verses: "1-11",
        title: "Good with your hands",
        quote: "And I have filled him with the Spirit of God, with skill, ability, and knowledge in all kinds of craftsmanship,",
        read: "In Exodus 28 to 31, God tells Moses about the priests and everything that they'll need. Aaron's robe has gold bells on the hem. He wears the names of the tribes over his heart. There are offerings, sweet incense, a basin for washing, and oil that a perfumer has to blend.\nSomebody will have to make all of this. So God tells Moses about Bezalel. The LORD has filled him with His Spirit, and what does that look like? He can cut gemstones, carve wood and work with metal. God gives him a helper, Oholiab, and He gives skill to other craftsmen as well.\nThen He tells them all to stop every seventh day. Even holy work isn't meant to go on without rest.\nThis study compares calling our skill “nothing special” with seeing it as something that God gave us to use. As you read, notice what God fills people with, and what it's for.",
        asks: [
          ["Look closely", "Read Exodus 31:1–11. What is Bezalel able to do, and where does the skill come from?"],
          ["Body and mind", "What do you like to make, fix, cook or grow, and how do you feel while you're doing it?"],
          ["Think it through", "Why do we call some gifts spiritual and leave others out?"],
          ["Compare", "What does the third servant say about his master, and what does he do because of it?"],
          ["Your own life", "What gift have you put away, and what made you stop?"],
          ["Pull it together", "Who could be helped by something that you know how to do?"],
        ],
        outside: {
          before: 3,
          title: "What crafts do for us",
          read: "Researchers in England looked at a survey of 7,182 people. It asked how happy they were, how they felt about their lives, and what they did in their free time. More than a third had done some kind of art or craft in the last year. Those people tended to be happier and more satisfied.",
          more: "They were also more likely to say that their life was worthwhile. Even after the researchers had allowed for people's health, age and work, the difference was still there. For that feeling, making things mattered as much as having a job.\n“Not only does crafting give us a sense of achievement, it is also a meaningful route to self-expression,” says Dr. Helen Keyes, who led the study.\nThe differences were small. A survey also can't prove which came first, because happier people may simply make more things. The researchers say so themselves. Crafts didn't seem to make anyone less lonely, either.\nBut it fits what many people have found out for themselves. When your hands are busy with something good, your mind may get quieter, and at the end there's a loaf, or a quilt, or a gate that closes.",
          from: [
            {
              who: "Anglia Ruskin University, August 16, 2024",
              url: "https://aru.ac.uk/news/arts-and-crafts-boost-mental-wellbeing-new-study",
            },
            {
              who: "Frontiers, August 16, 2024",
              url: "https://www.frontiersin.org/news/2024/08/16/arts-and-crafts-improves-mental-health-frontiers-public-health",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.25",
          verses: "14-30",
          title: "The one who dug a hole",
          read: "Jesus tells a story about a man who leaves three servants in charge of his money. A talent was a very large sum. One servant gets five, one gets two, and one gets one, “each according to his own ability.”\nThe first two put it to work, and it doubles. Their master says the same thing to both of them. “Well done, good and faithful servant!” It doesn't matter that one had more to begin with.\nThe third man digs a hole. “I was afraid,” he says. He gives the money back just as he got it. His master calls him wicked and lazy, and sends him away. It's a serious story. Jesus is telling us to be ready for the day when the master comes back.",
        },
        side: {
          before: 5,
          title: "Buried, or put to use",
          read: "It can sound humble to say, “Oh, it's nothing.” Sometimes it is. But sometimes we're afraid, like the third servant. If I never try, nobody can tell me that it wasn't good enough.\nBezalel didn't bury what he'd been given. He made the ark with it. God never called his work less holy than Aaron's. He called them both.\nHis is the way to follow. A gift is something to use, and it's meant for other people. The servant with two talents heard the same “Well done” as the one with five, so we don't need to look around and compare.\nYou may not be able to do what you used to do. Hands get stiff, and eyes get tired. Oholiab and Bezalel could also teach others (Exodus 35:34). That's a gift, too, and it doesn't wear out as fast.",
        },
        live: {
          try: "Make or fix one thing this week for somebody else, and don't apologize for it when you give it to them.",
          pray: "Hold out your hands and thank God for what they can do. Ask Him who needs it.",
        },
      },
    },
    "LEV.7": {
      guide: {
        heading: "The whole person",
        at: "LEV.5",
        verses: "1-6",
        title: "When I kept silent",
        quote: "If someone incurs guilt in one of these ways, he must confess the sin he has committed,",
        read: "What do you do when you've done something wrong? Leviticus 4 to 7 is about that. The chapters are long, and they repeat a lot, but the idea is simple. God gives people a way to come back.\nChapter 4 is about sins that people didn't mean to do. There's a way for the priest, for the whole people, for a leader, and for anyone else. In chapter 5 a person has to say it out loud. If he can't afford a lamb, he can bring two birds, or a little flour. In chapter 6, someone who has cheated a neighbor must give back all of it, and a fifth more. Then come directions for the priests, and for a meal to give thanks.\nLook for the word “confess.” And look for how each part ends. Again and again it says, “he will be forgiven.”\nThis study compares keeping our wrongs hidden with bringing them into the open. As you read, notice what the person has to say, what he has to do, and what God does.",
        asks: [
          ["Look closely", "Read Leviticus 5:1–6. What kinds of wrongs are listed here, and what does the person do when he realizes it?"],
          ["Mind", "When something is weighing on you, at what times of day does it come back?"],
          ["Think it through", "What do we hope will happen if we keep a wrong to ourselves, and what usually happens?"],
          ["Compare", "What was it like for David in Psalm 32 before he told God, and what changed afterward?"],
          ["Your own life", "What do you need to say to God, and who else might need to hear it?"],
          ["Pull it together", "Why might God ask us to say it, when He already knows?"],
        ],
        outside: {
          before: 3,
          title: "What a secret does",
          read: "Nearly everyone has a secret. Michael Slepian, a psychologist at Columbia University, has studied thousands of them. You might think that the hard part is hiding it when somebody asks. He found that it's usually something else.",
          more: "“It's not how much you hide a secret that's harmful,” he says, “but how often you find yourself thinking about it.” Your mind goes back to it when nobody else is around. People who thought about their secrets felt more tired, and more alone. It was worse when they were ashamed.\nHe also found something that helps. People who told one person whom they trusted did better, because they weren't going over it by themselves any more. Talking to one person, he says, “can make a world of difference.”\nNot every secret is a sin. If someone has hurt you, that isn't your guilt, and you deserve help. You can choose a safe person to tell.\nBut some of what we hide is something we've done. That's where Leviticus 5 comes in. God didn't leave people alone with it. He told them to say it, and there was a priest to make the offering, and then there was an end to it. The study can tell us that it helps to speak. God tells us that we can be forgiven.",
          from: [
            {
              who: "Kirsten Weir, Monitor on Psychology, September 2020",
              url: "https://www.apa.org/monitor/2020/09/hidden-world-secrets",
            },
            {
              who: "David J. Craig, Columbia Magazine, Summer 2019",
              url: "https://magazine.columbia.edu/article/secret-research-could-make-you-healthier?view=card",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.32",
          verses: "1-7",
          title: "My bones became brittle",
          read: "David knows what it's like to hide something. We aren't told here what it was. “When I kept silent, my bones became brittle from my groaning all day long.” Day and night it's on him. He's worn out, “as in the summer heat.”\nThen he stops. “I acknowledged my sin to You and did not hide my iniquity.” He says that he'll confess it, and in the very same verse, God forgives him.\nNow listen to him. He had been hiding from God, and he ends up hiding in Him. “You are my hiding place,” he sings. The whole song starts with the word “blessed.”",
        },
        side: {
          before: 5,
          title: "Hidden, or in the open",
          read: "Hiding feels safe at first. Nobody knows, so nothing has to change. But David says what it did to him. His body felt it, and so did his mind, all day and all night.\nTelling the truth is harder for a minute, and then it's lighter. That's the way to follow. Leviticus shows us how. Say what you did. If you took something, or hurt someone, make it right as far as you can.\nThen believe what God says. We don't bring a lamb or a handful of flour now, because Jesus has given Himself for us. “If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness” (1 John 1:9).\nIf you're sick or worn out, that doesn't mean that you're hiding a sin. There are many reasons for it, and a doctor can help.",
        },
        live: {
          try: "Tell God one thing in plain words, with no excuses. If you owe someone the truth, or something you took, plan when you'll go.",
          pray: "Read Psalm 32:5 out loud as your own prayer. Then stop, and let yourself be forgiven.",
        },
      },
    },
    "NUM.14": {
      outside: {
        title: "It only took one other",
        read: "Ten men say that it can't be done, and two say that it can. In a well-known experiment, Solomon Asch showed students some lines and asked which two matched. It was easy. But everyone else in the room was in on it, and gave a wrong answer on purpose. About three out of four students went along with them at least once.",
        more: "Many said later that they'd known better and hadn't wanted to look foolish. Then Asch had one other person in the room tell the truth. Going along fell from about a third of the time to about one in twenty. Caleb speaks up alone at first (13:30). In 14:6, Joshua is standing next to him. The crowd still doesn't listen. But neither of the two has to say it by himself.",
        by: "Saul McLeod is a psychologist who writes for students.",
        from: [
          {
            who: "Saul McLeod, Simply Psychology, updated September 21, 2026",
            url: "https://www.simplypsychology.org/asch-conformity.html",
          },
        ],
      },
      asks: [
        ["Mind", "When have you gone along with something you didn't believe? What would have helped you to say so?"],
        ["Look closely", "All twelve saw the same land. Compare 13:27–33 with 14:6–9. What do the two of them count on that the ten never mention?"],
      ],
      live: "When someone says a true thing that isn't popular this week, let them know that you agree.",
    },
    "DEU.16": {
      at: "DEU.15",
      outside: {
        title: "Happier than with the crackers",
        read: "Moses says to open your hand wide, and not to give with a grudging heart (15:8–10). Psychologists gave two-year-olds some goldfish crackers to keep. Then the children had a chance to give some to a puppet named Monkey. People who knew nothing about the study watched their faces, and saw more joy when they gave.",
        more: "With grown-ups it was five dollars. Some were told to spend it on themselves by the end of the day, and others to spend it on somebody else. The second group ended the day in a better mood. The researchers later found much the same in Uganda and South Africa. Moses says that God will bless a generous person. He also gives a reason that looks back: you were slaves once, and God set you free (15:15).",
        by: "Elizabeth Dunn is a professor of psychology at the University of British Columbia.",
        from: [
          {
            who: "PBS NewsHour, January 7, 2016",
            url: "https://www.pbs.org/newshour/bb/want-to-be-happy-giving-is-more-gratifying-than-receiving",
          },
        ],
      },
      asks: [
        ["Heart", "When has giving something away made you happier than keeping it? When hasn't it?"],
        ["Think it through", "Is it still generous if you do it because it feels good? How would Moses answer, going by 15:7–11?"],
      ],
      live: "Spend a few dollars, or an hour, on somebody else today, and notice how you feel tonight.",
    },
    "DEU.21": {
      outside: {
        title: "What a hand does for the mind",
        read: "Why should a king write out God's law himself, when others could do it for him? In Norway, researchers put caps with 256 sensors on the heads of 36 students. Sometimes the students wrote a word by hand, and sometimes they typed it. When they wrote, far more parts of the brain were working together.",
        more: "“When writing by hand, brain connectivity patterns are far more elaborate than when typewriting on a keyboard,” says Audrey van der Meer, one of the researchers. Links like these are thought to help us remember and learn. It was a small study, and it didn't test what anyone remembered. The king in Deuteronomy 17 isn't only supposed to know the words, either. They're meant to keep him humble.",
        by: "Audrey van der Meer studies the brain at the Norwegian University of Science and Technology.",
        from: [
          {
            who: "Deborah Pirchner, Frontiers, January 26, 2024",
            url: "https://www.frontiersin.org/news/2024/01/26/writing-by-hand-increase-brain-connectivity-typing",
          },
        ],
      },
      asks: [
        ["Mind", "What do you know so well that it comes to you when you need it? How did it get there?"],
        [
          "Look closely",
          "Compare what the king may not pile up (17:16–17) with what he must keep near him (17:18–19). What does each one do to a heart?",
        ],
      ],
      live: "Copy one verse by hand, slowly, and carry it with you today.",
    },
    "JOS.15": {
      at: "JOS.14",
      outside: {
        title: "A reason to get up",
        read: "At eighty-five, Caleb asks for the hard part: “Give me this hill country” (14:12). Judith Graham reports that dozens of studies have found something in older people who feel that their life has a purpose. They tend to stay healthier for longer. In one study, they kept a stronger grip and a faster walk.",
        more: "That doesn't show that purpose alone does it. Healthy people may also find it easier to have one. And it doesn't have to be a mountain. Patricia Boyle, who studies aging, says it can come “from very simple things,” like a pet or a garden. Another researcher, Tara Gruenewald, says that older people don't stop wanting to give something. They're just asked less often. Caleb asked first.",
        by: "Judith Graham writes about aging for KFF Health News.",
        from: [
          {
            who: "Judith Graham, KFF Health News, August 31, 2017",
            url: "https://kffhealthnews.org/news/soul-purpose-seniors-with-strong-reasons-to-live-often-live-stronger/",
          },
        ],
      },
      asks: [
        ["Body and soul", "What gets you out of bed on a hard day?"],
        ["Look closely", "Listen to Caleb in 14:6–12. What does he remember, and what does he count on? How much of it is about his own strength?"],
      ],
      live: "Ask someone older than you for their help or advice with something real.",
    },
    "ROM.5": {
      guide: {
        heading: "The whole person",
        at: "ROM.5",
        verses: "1-11",
        title: "A hope that holds",
        quote: "And hope does not disappoint us, because God has poured out His love into our hearts through the Holy Spirit, whom He has given us.",
        read: "In Romans 4, Paul tells about Abraham. God had promised him a son, and he was about a hundred years old. He looked at the facts. He knew how old his body was, and Sarah's. But he trusted that God could do what He had promised, and “it was credited to him as righteousness.” He hadn't earned it.\nPaul says that this is for us, too. In chapter 5 he tells what we have when we trust in Jesus. We have peace with God. We have hope. Adam's sin brought death to everyone, he says, and Christ's gift brings life.\nHe also says something surprising about trouble. “We also rejoice in our sufferings.” He doesn't say that suffering is good, or that it doesn't hurt. He says that God can bring something out of it, step by step, and that the last step is hope.\nThis study compares hoping that things will turn out well with a hope that rests on God's love. As you read, notice what Paul says that God has already done.",
        asks: [
          ["Look closely", "Read Romans 5:1–11. What are the steps from suffering to hope, and what does Paul say hope rests on?"],
          ["Mind and body", "When you start to lose hope, where do you notice it first: your sleep, your energy, or somewhere else?"],
          ["Think it through", "How is hope different from pretending that everything is fine?"],
          ["Compare", "What has the writer of Lamentations 3 been through, and what does he call to mind?"],
          [
            "Your own life",
            "What has a hard time given you that you wouldn't have had without it? If it's too soon to say, write what you need today.",
          ],
          ["Pull it together", "Paul says that Christ died for us “while we were still sinners.” How does that make hope steadier?"],
        ],
        outside: {
          before: 3,
          title: "What hope goes with",
          read: "Researchers at Harvard looked at the lives of nearly 13,000 older people in the United States. They wanted to know whether hope makes any difference as we age. How hopeful was each person at the start? And how were they doing later on, in body, mind and friendships?",
          more: "The people with more hope tended to do better. They had fewer long-term illnesses and less trouble sleeping. They were more satisfied with their lives, and they were less distressed.\nA study like this shows what goes together. It can't promise that hope will keep anyone well. Hopeful people get sick, too, and it isn't their fault.\nEverett Worthington, a psychologist who worked on it, says that “hope is not the same as optimism.” Optimism expects that things will go well. He says that hope can be fed. Good friends help, and so do moving our bodies, a stable, loving relationship, and belonging to a church or another faith community.\nPaul agrees that hope matters, but he tells us where to put it. In Romans 5 it doesn't rest on our health or our friends. It rests on God's love, which can't be taken away.\nIf your hope is gone, and life doesn't feel worth living, please tell someone today. In the United States you can call or text 988 at any hour.",
          from: [
            {
              who: "Brian McNeill, VCU News, February 14, 2020",
              url: "https://news.vcu.edu/article/for_older_adults_hope_may_be_a_key_piece_for_improving_health",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LAM.3",
          verses: "16-26",
          title: "New every morning",
          read: "Jerusalem has been destroyed. The man who is speaking is in deep grief, and he believes that God has brought it on him. “My soul has been deprived of peace,” he says. “I have forgotten what prosperity is.” He even says that his hope is gone.\nThen something shifts. Nothing around him has changed. The city is still in ruins. But he makes himself remember one thing. “Yet I call this to mind, and therefore I have hope.”\nWhat does he remember? God's love hasn't come to an end. His mercies “are new every morning; great is Your faithfulness!” So he'll wait, and he'll wait quietly. He's still crying in the next chapters. But he has something to hold on to while he cries.",
        },
        side: {
          before: 5,
          title: "It'll be fine, or God is faithful",
          read: "We like to tell each other, “It'll be fine.” We mean it kindly. But sometimes it isn't fine, and then that kind of hope has nothing left to stand on.\nThe man in Lamentations couldn't say that it would be fine. He said that God was faithful. Paul says the same thing. We don't have to guess whether God loves us by how our week is going. He showed it already, when Christ died for us, when we had done nothing to deserve it.\nThat's the hope to follow. It can sit in a hospital room. It can cry. It doesn't have to be cheerful, and it doesn't have to be strong every day.\nIf you can't find any hope of your own this morning, borrow these words. Somebody wrote them among the ruins, and they held.",
        },
        live: {
          try: "Put Lamentations 3:22–23 beside your bed, and read it before you look at anything else tomorrow morning.",
          pray: "Tell God where you've lost hope. Then say one thing that you know is true about Him.",
        },
      },
    },
    "ROM.13": {
      guide: {
        heading: "The whole person",
        at: "ROM.12",
        verses: "9-21",
        title: "The sweetness that isn't",
        quote: "Do not be overcome by evil, but overcome evil with good.",
        read: "For eleven chapters Paul has told us about God's mercy. Now he says, “Therefore.” Because of that mercy, he asks us for our whole selves. We're to offer our bodies to God, and to be changed “by the renewing of your mind.” He talks about hearts, too, about love that's sincere, and joy, and tears.\nThen he gets to the hard part. What do you do when somebody hurts you? “Bless those who persecute you.” “Do not repay anyone evil for evil.” Leave it to God, who says, “Vengeance is Mine.”\nIn chapter 13 he says that rulers are God's servants, who are there to punish wrong. So we're to “submit” to the authorities, because God has appointed them, and pay what we owe. And he sums up all the commandments in one. Love your neighbor.\nPaul isn't saying that evil is small. He's telling us how to keep it from getting inside us. This study compares paying people back with overcoming evil with good. As you read, notice what Paul says to do, and not only what to stop doing.",
        asks: [
          ["Look closely", "Read Romans 12:9–21. Which of these things is Paul asking of our hands, and which of our hearts?"],
          ["Mind and body", "Where does it settle in your body when you go over and over what someone did to you?"],
          ["Think it through", "If revenge doesn't make us feel better, why do we keep thinking that it will?"],
          ["Compare", "What do David's men want him to do in the cave, and what does he do instead?"],
          ["Your own life", "Whom are you still arguing with in your head, and what part of making peace is up to you?"],
          ["Pull it together", "How is overcoming evil with good different from letting evil win?"],
        ],
        outside: {
          before: 3,
          title: "Is revenge sweet?",
          read: "Psychologist Kevin Carlsmith set up a game with money in it. If everyone put in the same amount, everyone did well. But one player, who was secretly working for him, talked the others into it and then cheated them. Some of the groups were given a chance to pay a little and punish the cheater.",
          more: "Nearly everyone was angry, and everyone who had the chance took it. They were sure that they'd have felt worse if they hadn't.\nThen he asked them all how they felt. The ones who had gotten even felt worse than the ones who couldn't. And the ones who couldn't thought that they'd have been happier if they had.\nSo both groups were wrong about it. Why? Carlsmith thinks that when we can't pay someone back, we tell ourselves it wasn't such a big thing, and we go on. When we do pay them back, we have to keep thinking about it. Revenge, he says, “keeps the wound open and fresh.”\nIt was only a game, and a small amount of money. Real wounds go much deeper. But it fits with what Paul tells us in Romans 12. Paying someone back keeps the evil going, and now it's in us. That's part of what it means to be “overcome by evil.”",
          from: [
            {
              who: "Michael Price, Monitor on Psychology, June 2009",
              url: "https://www.apa.org/monitor/2009/06/revenge",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1SA.24",
          verses: "1-20",
          title: "The man in the cave",
          read: "King Saul is hunting David to kill him. He goes into a cave alone, and he doesn't know that David and his men are hiding at the back of it. “This is the day,” the men tell him.\nDavid creeps up and cuts off a corner of Saul's robe. Even that bothers him afterward. He won't lift his hand against the king whom God anointed, and he holds his men back.\nThen he goes outside and calls to him. He doesn't pretend that nothing is wrong. “You are hunting me down to take my life,” he says. But “may the LORD judge between you and me.”\nSaul weeps. “You have rewarded me with good, though I have rewarded you with evil.”",
        },
        side: {
          before: 5,
          title: "Getting even, or getting free",
          read: "Revenge says that you'll have peace when they've paid. But it ties you to the person who hurt you.\nDavid let go of the sword, and he put the matter in God's hands. He told the truth out loud, too, and he kept his distance. When Saul went home, David went back to his stronghold. Sparing Saul didn't mean trusting him.\nThat's the way to follow. If someone is hurting you, get safe, and get help. Paul says that rulers are there to stop those who do wrong, so calling the police isn't revenge. Leaving it with God doesn't mean keeping quiet.\nThen, when you're ready, do some good. “If your enemy is hungry, feed him,” Paul says. Or it might be a prayer, or only a kind word that you didn't have to say. God met us that way, when we were His enemies (Romans 5:10).",
        },
        live: {
          try: "When the old argument starts up in your head, stop and pray one sentence for that person. Then do something with your hands.",
          pray: "Tell God just what was done to you. Ask Him to be the judge of it, and to give you your mind back.",
        },
      },
    },
    "HEB.4": {
      outside: {
        title: "They'll be gladder than you think",
        read: "Hebrews 3:13 says to exhort one another daily: to urge and encourage each other. Why don't we? Amit Kumar and Nicholas Epley had people write a letter of thanks to someone who had touched their lives. First the writers guessed how it would go. Then the researchers asked those who got the letters.",
        more: "The writers guessed wrong. They thought it would be more awkward than it was. They didn't expect the other person to be so surprised, or so happy. They worried about finding the right words, while the people who read them cared mostly about the warmth. If we wait until we can say it well, somebody goes without it. “Daily, as long as it is called today,” says Hebrews.",
        by: "Sandra Jones reported this for the University of Chicago.",
        from: [
          {
            who: "Sandra M. Jones, University of Chicago News, September 5, 2018",
            url: "https://news.uchicago.edu/story/people-underestimate-value-sending-letters-appreciation",
          },
        ],
      },
      asks: [
        ["Heart", "What stops you when you think of something kind to say and don't say it?"],
        ["Look closely", "In 3:12–13, what is the danger if nobody encourages us? How would you tell encouraging someone from flattering them?"],
      ],
      live: "Write three lines of thanks to somebody, and send them before you can polish them.",
    },
    "1SA.20": {
      outside: {
        title: "What a friend does to your heartbeat",
        read: "What does a good friend do for you? Zara Abrams gathered what researchers have found. In one study, people did something hard while their hearts were measured. The ones with a friend sitting beside them stayed calmer than those who did it alone. In another, blood pressure stayed lower with a friend who was really on their side than with one they had mixed feelings about.",
        more: "It isn't only the closest friends who count. People are happier on days when they've talked with more neighbors and near strangers than usual. There's a hard number in the article too. In 2021, twelve percent of adults in the United States said that they had no close friends. In 1990 it was three.",
        by: "Zara Abrams writes for the magazine of the American Psychological Association.",
        from: [
          {
            who: "Zara Abrams, Monitor on Psychology, June 1, 2023",
            url: "https://www.apa.org/monitor/2023/06/cover-story-science-friendship",
          },
        ],
      },
      asks: [
        ["The whole person", "When did somebody just being there calm you down? Where did you feel it: your breath, your shoulders, your sleep?"],
        ["Think it through", "Jonathan stands to lose a throne because of this friendship. What does he get? Look at 20:12–17 and 20:41–42."],
      ],
      live: "Send a message to a friend you haven't talked to in months. Two lines will do.",
    },
    "1SA.24": {
      outside: {
        title: "Does getting even feel good?",
        read: "Kevin Carlsmith, a psychologist, set up a game where one player cheated the others out of money. Some groups got the chance to punish the cheater, and everyone who could do it did. They expected to feel better. They felt worse than the people who'd had no chance to get back at anybody.",
        more: "Why? He thinks that revenge makes us go on thinking about it. People who can't do anything tell themselves that it wasn't so important, and they move on. Those who punish keep turning it over in their minds. Revenge, he says, “keeps the wound open and fresh.” The article adds that wanting justice is real, and that good laws help people to leave it in someone else's hands.",
        from: [
          {
            who: "Michael Price, Monitor on Psychology, June 2009",
            url: "https://www.apa.org/monitor/2009/06/revenge",
          },
        ],
      },
      asks: [
        ["The whole person", "What happens in your body when you go over an old wrong again? What helps you to stop?"],
        ["Think it through", "David doesn't say that Saul did nothing wrong. What does he say, and in whose hands does he leave it (24:11–15)?"],
      ],
      live: "When an old hurt comes up today, notice it, and hand it to God in one sentence.",
    },
    "2SA.12": {
      outside: {
        title: "What power does to us",
        read: "Why do people who were kind on the way up sometimes change at the top? Jason Marsh writes that power itself seems to do something to us. Research suggests that people who have it become more impulsive, think more about what they want, and get worse at seeing things the way others see them.",
        more: "The psychologist Dacher Keltner calls it a paradox. We tend to give power to people who understand others, and then having it wears that understanding away. Most of us have power over somebody: a child, a worker, someone waiting for our answer. It doesn't have to be a throne.",
        by: "Jason Marsh is the editor of Greater Good Magazine, from the University of California, Berkeley.",
        from: [
          {
            who: "Jason Marsh, Greater Good Magazine, November 28, 2007",
            url: "https://greatergood.berkeley.edu/article/item/the_psychology_of_power",
          },
        ],
      },
      asks: [
        ["The whole person", "Over whom do you have some power? How would you know if you'd stopped seeing things from their side?"],
        ["Think it through", "How often is somebody “sent” in 2 Samuel 11? Who does the sending in 12:1? What does that show you?"],
      ],
      live: "Ask someone who depends on you, “What is it like on your end?” Then only listen.",
    },
    "2SA.15": {
      outside: {
        title: "When a family stops talking",
        read: "Karl Pillemer asked more than 1,300 Americans about their families. More than one in four had cut off contact with a relative. Then he listened to people who'd found a way back to each other. What had made the difference?",
        more: "Most of them had stopped waiting for the other person to agree about the past, or to say sorry. They thought about their own part in it. They decided on the least they could live with. They stopped trying to change the other person, and thought about now instead of then. Not every distance should be closed, though. Sometimes it's right to stay away, when somebody is abusive or dangerous.",
        by: "Karl Pillemer studies families at Cornell University.",
        from: [
          {
            who: "James Dean, Cornell Chronicle, September 10, 2020",
            url: "https://news.cornell.edu/node/319960",
          },
        ],
      },
      asks: [
        ["The whole person", "What does silence between two people do to the rest of the house?"],
        [
          "Think it through",
          "David brings Absalom home, but for two years he won't see him (14:24, 28). What was still missing? Who else needed to be heard in this family?",
        ],
      ],
      live: "If it's safe, think of one small, true thing you could say to someone you've stopped talking to.",
    },
    "2SA.19": {
      outside: {
        title: "Let me say his name",
        read: "What helps when somebody has died? Researchers asked 372 people who had lost a child, a parent, a partner or a brother or sister. What they valued most was someone who was simply there and didn't try to fix it. One person wrote, “Just letting me mention his name without awkward silence or changing the subject.”",
        more: "What hurt? Advice nobody had asked for, being hurried, and friends who stopped calling. Meals and help with the children were welcome, above all when people didn't wait to be asked. And the ones who got the best marks were the pets. Most of those who answered were women who had lost a child, so it may not be the same for everybody.",
        from: [
          {
            who: "Joanne Cacciatore and others, PLOS ONE, May 27, 2021",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8158955",
          },
        ],
      },
      asks: [
        ["The whole person", "What did somebody do for you in a time of grief that really helped? What didn't?"],
        [
          "Think it through",
          "David says his son's name again and again (18:33). Joab gives him advice (19:5–7). What did David need, and what did his people need?",
        ],
      ],
      live: "Say the name of someone who has died to a person who misses them.",
    },
    "1KI.4": {
      outside: {
        title: "What old people want you to know",
        read: "Karl Pillemer, who studies aging, went looking for wisdom in the place he thought had the most of it. His project collected advice from more than 1,500 older Americans. They talked about marriage, work, children and regret. Worry less, many of them said. Travel more. Don't have favorites among your children.",
        more: "Some of the lines are short enough for a refrigerator door. “Enjoy and love people.” “Choose to be happy.” And about grown children: “Don't interfere!” They weren't all saying the same thing, and not all of it is in the Bible. But they'd been asked, and they had an answer ready.",
        from: [
          {
            who: "George Lowery, Cornell Chronicle, August 15, 2011",
            url: "https://news.cornell.edu/node/270671",
          },
        ],
      },
      asks: [
        ["The whole person", "What has an older person told you that turned out to be true?"],
        [
          "Think it through",
          "David's last advice has two very different parts (2:2–4 and 2:5–9). Which would you want to pass on? What do you do with the rest?",
        ],
      ],
      live: "Ask someone over seventy, “What do you wish more people knew?”",
    },
    "1KI.11": {
      outside: {
        title: "More, and then more",
        read: "Does having more make us happier? Tori DeAngelis asked the researchers. People whose lives are built around money, things and looks tend to have lower moods and more trouble in their relationships. As whole countries have grown richer, happiness hasn't grown along with it.",
        more: "It isn't simple, though. Being poor is hard, and money that pays for food and rent matters very much. Researchers also don't know which comes first. Wanting things may make us unhappy, or being unhappy and unsure may make us want things. Tim Kasser, who has studied it for years, says that people often turn to things when they haven't felt safe.",
        from: [
          {
            who: "Tori DeAngelis, Monitor on Psychology, June 2004",
            url: "https://www.apa.org/monitor/jun04/discontents",
          },
        ],
      },
      asks: [
        ["The whole person", "What do you reach for, or shop for, when you feel unsure of yourself?"],
        ["Think it through", "Chapter 10 lists what Solomon owned. Chapter 11 says what happened to his heart. Where do you see the turn begin?"],
      ],
      live: "Wait one day before you buy something you don't need. See whether you still want it.",
    },
    "1KI.19": {
      outside: {
        title: "Tired and alone",
        read: "Researchers in Berkeley kept eighteen healthy young adults awake for a night. The next day they watched videos of people walking toward them, and pressed a button when someone got too close. After a night without sleep, they wanted others to stay much farther away, up to 60 percent farther. Tired people pull back from others.",
        more: "It went the other way as well. Strangers who watched short videos of the tired people thought that they seemed lonely, and felt a bit lonelier themselves. There was good news at the end. After a single good night's sleep, says Matthew Walker, people feel more outgoing again.",
        by: "Matthew Walker studies sleep at the University of California, Berkeley.",
        from: [
          {
            who: "Yasmin Anwar, University of California, August 22, 2018",
            url: "https://www.universityofcalifornia.edu/news/poor-sleep-can-literally-kill-your-social-life",
          },
        ],
      },
      asks: [
        ["The whole person", "How can you tell when you're lonely, and when you're just very tired?"],
        [
          "Think it through",
          "List what God gives Elijah in chapter 19, in order: sleep, food, a question, company. Why might it come in that order?",
        ],
      ],
      live: "Go to bed half an hour earlier tonight, and let that be your prayer.",
    },
    "2CO.13": {
      outside: {
        title: "It looks different from the outside",
        read: "Think of telling your boss about a big mistake. Anna Bruk and her colleagues asked people to imagine doing that. Others pictured someone else doing it. People thought that their own confession looked weak. When it was someone else, they were more likely to see courage. The researchers call it the “beautiful mess effect.”",
        more: "People who were kinder to themselves saw less of a difference. Bruk doesn't say to tell everyone everything; it can be a real risk, and more so for some people. Paul took that risk with a church that already thought he was weak. He'd asked God three times to take the thorn away. Then he told them the answer: “My power is perfected in weakness” (12:9).",
        by: "Anna Bruk is a social psychologist at the University of Mannheim, Germany.",
        from: [
          {
            who: "Anna Bruk, Scientific American, about 2022",
            url: "https://www.scientificamerican.com/article/other-people-dont-think-youre-a-mess/",
          },
        ],
      },
      asks: [
        ["About you", "When has someone's honesty about a hard thing made you think more of them, not less?"],
        [
          "Think it through",
          "The study is about how we look to other people. Paul is talking about whose power it is. How are those two ideas alike, and where do they part?",
        ],
      ],
      live: "Tell one person you trust about something you usually cover up. Keep it small if you like.",
    },
    "GAL.6": {
      guide: {
        heading: "The whole person",
        at: "GAL.5",
        verses: "16-25",
        title: "Fruit takes time",
        quote: "Since we live by the Spirit, let us walk in step with the Spirit.",
        read: "“It is for freedom that Christ has set us free.” That's how Galatians 5 begins. Paul has spent four chapters saying that we can't earn our way to God. Now he answers the next question. What do we do with our freedom?\nWe use it to love, he says. He gives two lists. One is the acts of the flesh. It begins with sexual immorality, and hatred, rage and drunkenness are on it, too. Paul is plain about it. “Those who practice such things will not inherit the kingdom of God.” The other is what the Spirit grows in us, from love to self-control, and he calls it fruit.\nFruit is a good word for it. Nobody can glue an apple to a branch. In chapter 6 he talks about planting and harvest, and he tells tired people not to give up. He also tells them to carry one another's burdens.\nThis study compares trying to change overnight with growing in step with the Spirit. As you read, notice how many of the words are about walking, planting and waiting.",
        asks: [
          ["Look closely", "Read Galatians 5:16–25. What does Paul say about where the good things in the second list come from?"],
          ["Mind and body", "Which part of the fruit is hardest for you when you're tired or hungry?"],
          ["Think it through", "What makes people give up on something good before it has had time to grow?"],
          ["Compare", "What does the tree in Psalm 1 have that the chaff doesn't?"],
          ["Your own life", "Where have you grown a little in the last year or two, even if nobody else has noticed?"],
          ["Pull it together", "What is one small thing that you could keep doing, so that the Spirit has room to grow something in you?"],
        ],
        outside: {
          before: 3,
          title: "Sixty-six days",
          read: "How long does it take for something new to become a habit? Phillippa Lally and her team at University College London asked people to pick one new thing to do, and to report when it began to happen without thinking.",
          more: "The average was 66 days. That's longer than most of us are willing to wait. Some habits were quicker, and some were slower.\nThere was good news in it, too. Missing one chance didn't spoil it. It made very little difference, as long as people went on. What didn't work was being on and off all the time.\n“It can take much longer than many people think to form a habit,” the team said, “and it is important to persevere.”\nA habit isn't the same as the fruit of the Spirit. We can teach ourselves to floss, but Paul says that love and joy come from God. Still, he tells us to walk, and walking is one step and then another. If yesterday went badly, today is still a day to walk.",
          from: [
            {
              who: "UCL News, August 4, 2009",
              url: "https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.1",
          verses: "1-6",
          title: "A tree by the water",
          read: "The very first psalm is about a tree. It's a picture of someone who loves God's word and thinks about it “day and night.”\n“He is like a tree planted by streams of water, yielding its fruit in season, whose leaf does not wither.”\nThe tree isn't in a hurry. It gives its fruit “in season,” which means that there are months when you don't see any. But its roots are in the water the whole time.\nThen there's chaff, the dry husks that are left when grain is cleaned. It has no roots, and the wind blows it away.",
        },
        side: {
          before: 5,
          title: "Overnight, or in season",
          read: "We'd like to be patient by Friday. When it doesn't happen, we either pretend, or we quit.\nThe tree does neither one. It stays by the water. It can't make a pear by trying harder, but it can keep its roots where the water is.\nThat's the way to follow. Paul doesn't say “produce the fruit of the Spirit.” He says to walk by the Spirit, and to keep sowing. God does the growing. Our part is to stay close to Him, today and again tomorrow, and to help somebody else carry what is heavy for them. “In due time we will reap a harvest,” he says, “if we do not give up.” If you can't see much yet, it may only be winter.",
        },
        live: {
          try: "Pick one small thing to do with God each day this month, at the same time of day. If you miss a day, just begin again the next one.",
          pray: "Read the nine words in Galatians 5:22–23 slowly. Ask the Spirit to grow one of them in you.",
        },
      },
    },
    "EPH.6": {
      outside: {
        title: "Settled by bedtime",
        read: "More than two thousand people were called every day for eight days, and asked how the day had gone. Had there been an argument, or one they'd walked away from? Those who felt that it had been settled were only about half as upset that day. By the next day, the bad feeling hadn't hung on.",
        more: "It didn't matter how old they were. But people of 68 and up were more than 40 percent likelier than those 45 and under to say that things were settled. The researchers can only guess why. “Do not let the sun set upon your anger” (4:26) is far older than the study. Paul doesn't say never to be angry. He gives it an end.",
        by: "Robert Stawski and Dakota Witzel led the study at Oregon State University.",
        from: [
          {
            who: "Molly Rosbach, Oregon State University, March 2021",
            url: "https://synergies.oregonstate.edu/?p=29399",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "Not everything can be fixed by bedtime. What could settling your own part look like, when the other person isn't ready or isn't safe to talk to?",
        ],
        [
          "Look closely",
          "Read 4:25–32 as a list of trades, one thing put down and another picked up. Which trade would change the most at your house?",
        ],
      ],
      live: "If something is still open between you and someone tonight, say one kind sentence about it before you sleep.",
    },
    "COL.4": {
      outside: {
        title: "Three honest days",
        read: "What would happen if you were completely honest with everyone for three days? Emma Levine and Taya Cohen asked people to try it. They expected it to be unpleasant, and to push people away. It turned out better than they'd thought. They enjoyed those talks more, and the people listening took it better than expected.",
        more: "In another part, people told someone close to them something hard, and it went the same way. The researchers think that avoiding honesty may be a mistake. Paul would add how to do it. “Do not lie to one another” (3:9) comes with kindness, humility and patience (3:12), and then with words that are “gracious, seasoned with salt” (4:6).",
        by: "Emma Levine teaches at Chicago Booth, and Taya Cohen at Carnegie Mellon.",
        from: [
          {
            who: "Sandra M. Jones, University of Chicago News, September 21, 2018",
            url: "https://news.uchicago.edu/story/people-can-afford-be-more-honest-they-think",
          },
        ],
      },
      asks: [
        ["About you", "What small untruth do you tell most often, such as “I'm fine”? What does it protect?"],
        ["Think it through", "Is there a kind of honesty that isn't loving, or a kindness that isn't honest? How would you use chapter 3 to tell?"],
      ],
      live: "Say one true and kind thing that you've been putting off.",
    },
    "TIT.3": {
      outside: {
        title: "Not only downhill",
        read: "We talk about getting old as if it only goes one way. Becca Levy and Martin Slade followed more than 11,000 older Americans for up to twelve years. Nearly half of them, 45 percent, got better at something: their thinking, their walking speed, or both. “Improvement in later life is not rare; it's common,” Levy says.",
        more: "People who had started out with a better opinion of growing old were more likely to be among them. That's a link, not a promise, and it doesn't mean that anyone who struggles did something wrong. Paul had plans for the oldest people in Crete. The women were to be “teachers of good” (2:3), and the younger ones needed them.",
        by: "Becca Levy studies how people think about aging, at the Yale School of Public Health.",
        from: [
          {
            who: "Colin Poitras, Yale School of Public Health, March 5, 2026",
            url: "https://ysph.yale.edu/news-article/yale-study-challenges-notion-that-aging-means-decline-finds-many-older-adults-improve-over-time/",
          },
        ],
      },
      asks: [
        ["About you", "What did you grow up believing about old age? Who changed your mind, or proved it right?"],
        [
          "Think it through",
          "In 2:1–8 each age has something to give and something to learn. What would be lost if they only spent time with people their own age?",
        ],
      ],
      live: "Spend half an hour with someone at least thirty years older or younger than you. Ask them to show you something.",
    },
    "JAS.2": {
      outside: {
        title: "What good listening does",
        read: "Guy Itzchakov studies what happens to a person who is really listened to. In five studies, people talked about a time they'd been left out. With a very good listener, they felt less lonely afterward. In other work, people who disagreed came away less extreme, even though the listener hadn't tried to change their minds.",
        more: "Most of us think that we're already good at it. In one study, more than nine out of ten people rated themselves above the middle. His advice: say back what you heard, ask if you got it right, hold the advice, and don't be too quick with “I know what you mean.” James said it in a line: “quick to listen, slow to speak” (1:19).",
        by: "Guy Itzchakov is a professor at the University of Haifa who runs a lab on listening.",
        from: [
          {
            who: "Kim I. Mills, Speaking of Psychology, American Psychological Association, June 2026",
            url: "https://www.apa.org/news/podcasts/speaking-of-psychology/deep-listening",
          },
        ],
      },
      asks: [
        [
          "Connect it",
          "James goes on to warn about hearing the word and not doing it (1:22–25). What does real listening have in common with doing?",
        ],
        ["Think it through", "Who gets listened to in the scene in 2:1–4, and who doesn't? Where have you seen that happen?"],
      ],
      live: "In one conversation today, don't give any advice. Say back what you heard, and ask, “Did I get that right?”",
    },
    "1PE.5": {
      outside: {
        title: "What became of the worries",
        read: "Twenty-nine people who live with a worry disorder did something brave. For ten days, whenever they were prompted, they wrote down what they were worried about. Later they went back and checked. About 91 percent of the things they'd feared hadn't happened. Most people whose fears didn't come true tended to worry less afterward.",
        more: "It was a small study, and it doesn't mean that nothing bad ever comes. Peter's readers had real trouble, and more was on the way. He doesn't tell them that it won't happen. He tells them where to put it: “Cast all your anxiety on Him, because He cares for you” (5:7). When worry takes over your days, a doctor or counselor can help too.",
        by: "Lucas LaFreniere and Michelle Newman did the study at Penn State.",
        from: [
          {
            who: "Sarah Sloat, Inverse, August 4, 2019",
            url: "https://www.inverse.com/article/58272-excessive-worrying-gad-why-most-negative-expectations-don-t-come-true",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "The study says that most worries don't come true. Peter says that someone cares for you either way. Which one helps you more on a bad night?",
        ],
        ["Look closely", "Read 5:6–11. What comes just before verse 7 and just after it? What does that add?"],
      ],
      live: "Write down three worries and today's date, and pray over the list. Look at it again in a month.",
    },
    "EXO.24": {
      guide: {
        heading: "The whole person",
        at: "EXO.22",
        verses: "1-15",
        title: "Sorry, and then what?",
        quote:
          "If a fire breaks out and spreads to thornbushes so that it consumes stacked or standing grain, or the whole field, the one who started the fire must make full restitution.",
        read: "Exodus 21 to 24 is full of laws for ordinary days. What if you hurt someone in a fight? What if your ox gets loose, or the fire that you lit burns up your neighbor's field? Some of these laws are hard to read, especially the ones about servants. But one idea comes up again and again. The person who did the damage has to help put it right.\nIf you hurt a man and he can't work, you pay for his lost time, and you see that he is completely healed (21:19). If you let your animals eat somebody's field, you pay him back from the best of your own.\nIn chapter 24, the people promise to do all of this, and Moses seals the covenant with blood.\nThis study compares saying that we're sorry with making it right. As you read, notice what the law asks for after the harm is done.",
        asks: [
          ["Look closely", "Read Exodus 22:1–15. Which kinds of harm are listed, and what does the person who caused each one have to do?"],
          ["Mind and body", "How do you feel when someone says sorry but nothing changes?"],
          ["Think it through", "Why is an offer to fix it so much harder to give than the word “sorry”?"],
          ["Compare", "What does Zacchaeus say that he will do, and what had Jesus already done for him?"],
          [
            "Your own life",
            "To whom have you said sorry, but not yet made it right?",
            "It may be something small, such as a thing that you borrowed or a promise that you forgot.",
          ],
          ["Pull it together", "How can making something right help to heal the person who did the harm, too?"],
        ],
        outside: {
          before: 3,
          title: "The parts of a good apology",
          read: "What makes an apology work? Roy Lewicki, who taught at Ohio State University, tested it with 755 people. They read different apologies from someone who had made a mistake on a client's taxes, and they said how good each one was. There were six things that an apology could have in it. The more it had, the better it worked.",
          more: "Two things mattered the most. The first was to take responsibility. “Say it is your fault, that you made a mistake,” Lewicki says.\nThe second was an offer to fix what was broken. Talk is cheap, and an offer shows that you mean it.\nAfter those came saying that you regret it, explaining what went wrong, and promising not to do it again. Asking to be forgiven came last. That doesn't mean that forgiveness isn't important. It may be that people don't want to be asked for something before they've been given anything.\nThese people were only reading about a mistake at work, and real life is harder. Lewicki says that a person's voice and eyes matter, too. But it's close to what Exodus 22 says. A thief can't only say that he's sorry. He has to pay back what he took, and more.",
          from: [
            {
              who: "Jeff Grabmeier, Ohio State News, April 12, 2016",
              url: "https://news.osu.edu/the-6-elements-of-an-effective-apology-according-to-science/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.19",
          verses: "1-10",
          title: "Four times as much",
          read: "Zacchaeus is a tax collector in Jericho, and he's rich. People don't like him. He wants to see Jesus, but he's too short to see over the crowd, so he climbs a tree.\nJesus stops, looks up, and calls him by name. “I must stay at your house today,” He says. People grumble about it, but Zacchaeus is full of joy.\nThen he stands up and makes a promise. He'll give half of what he has to the poor. “If I have cheated anyone, I will repay it fourfold.” As far as we're told, nobody had asked him to. Jesus had come to him first, and then he wanted to put things right. “Today salvation has come to this house,” Jesus says.",
        },
        side: {
          before: 5,
          title: "Only words, or words and hands",
          read: "It feels good to say sorry and be done. But the neighbor still has a burned field.\nThe law in Exodus asks for more, and it's kind to both people. The one who was hurt gets back what he lost. The one who did it gets something to do besides feeling bad. Zacchaeus shows how it looks when the heart is in it. He doesn't ask how little he can pay.\nHis is the way to follow. We don't make things right so that Jesus will love us. He came to Zacchaeus's house before a single coin was paid back. We do it because He did. Some things can't be paid back, and sometimes the kindest thing is to leave the other person alone. But when we can mend it, love picks up a hammer.",
        },
        live: {
          try: "Give back one thing, pay one thing, or fix one thing that you owe somebody.",
          pray: "Ask God to show you one person you've hurt. Ask Him what would help them, and not only what would make you feel better.",
        },
      },
    },
    "GAL.2": {
      guide: {
        heading: "The whole person",
        at: "GAL.2",
        verses: "11-21",
        title: "Whose approval?",
        quote: "I do not set aside the grace of God. For if righteousness comes through the law, then Christ died for nothing.",
        read: "Paul is writing to churches that he loves, and he's alarmed. Some people have told these new Christians that trusting Jesus isn't enough. They have to be circumcised, too. Paul says that this is no gospel at all. He tells how he used to attack the church, how Jesus was revealed to him, and how the leaders in Jerusalem gave him their hand.\nThen he tells a story about Peter, whom he calls Cephas. Peter had been eating with Christians who weren't Jews. When some other men arrived, he began to pull away from the table. Paul says why. It was fear.\nOthers followed him, even Barnabas. Paul spoke up in front of them all, because they “were not walking in line with the truth of the gospel.” Then he says what that truth is. “A man is not justified by works of the law, but by faith in Jesus Christ.”\nThis study compares living for people's approval with resting in what Christ has already done. As you read, notice what fear did to one meal.",
        asks: [
          ["Look closely", "Read Galatians 2:11–21. What does Peter do when the other men arrive, and who else is changed by it?"],
          ["Mind and body", "What happens in you when you think that someone disapproves of you?"],
          ["Think it through", "How can wanting to be liked lead a good person to hurt a friend?"],
          ["Compare", "What does Peter say in Acts 15 about how people are saved, and what does he say about the Gentiles?"],
          ["Your own life", "Whose approval is hardest for you to live without, and why?"],
          [
            "Pull it together",
            "“The Son of God, who loved me and gave Himself up for me.” How could those words help you the next time you feel afraid of what people think?",
          ],
        ],
        outside: {
          before: 3,
          title: "What we stand on",
          read: "Jennifer Crocker, a psychologist who was then at the University of Michigan, asked more than 600 new college students what their sense of worth depended on. For many it was their grades, their looks, or doing better than other people. She checked on them again at the end of each semester.",
          more: "Students who rested their worth on things outside themselves, such as how they looked or what others thought, reported more stress, more anger and more trouble with other people. They were also more likely to drink, to use drugs, and to have signs of an eating disorder.\nEven the ones who built it on their grades didn't get better grades for it. They studied more, and they worried more.\nStudents who cared most about something inside, such as doing what is right, did better.\nA survey can't prove what caused what. But Crocker noticed that it helps to have “a goal that is bigger than the self.”\nPaul goes further. He doesn't tell us to find our worth by being good, either. He says that Somebody loved us and gave Himself up for us.",
          from: [
            {
              who: "M. Dittmann, Monitor on Psychology, December 2002",
              url: "https://www.apa.org/monitor/dec02/selfesteem",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.15",
          verses: "5-12",
          title: "Peter stands up",
          read: "The same question comes to a meeting in Jerusalem. Do Gentiles have to be circumcised and keep the law of Moses? People argue about it for a long time.\nThen Peter gets up. He reminds everyone that God gave the Holy Spirit to Gentiles, “just as He did to us.” Why put a yoke on them, he asks, that we couldn't carry ourselves? “We believe it is through the grace of the Lord Jesus that we are saved, just as they are.”\nThe room goes quiet. This is the same man who had trouble with it in Antioch. Bible teachers don't all agree about which of the two happened first.",
        },
        side: {
          before: 5,
          title: "Pulling back, or standing up",
          read: "At the table in Antioch, Peter was thinking about the men at the door. In Jerusalem, he was thinking about what God had done. It was the same Peter, and the same question. What was different was where he was looking.\nStanding up is the way to follow. That doesn't mean that we stop caring about people. Peter's words in Jerusalem were good for everybody in the room. It means that their opinion isn't what holds us up.\nPaul said it to Peter's face, because the truth of the gospel was at stake at that table. If you've pulled away from someone because you were afraid, you can go back, too. Christ didn't love you because you were brave. He loved you first.",
        },
        live: {
          try: "Sit with someone this week whom you'd usually leave to sit alone, whoever may be watching.",
          pray: "Tell Jesus whose opinion you worry about most. Thank Him that He loved you and gave Himself up for you.",
        },
      },
    },
    "GAL.4": {
      guide: {
        heading: "The whole person",
        at: "GAL.4",
        verses: "1-9",
        title: "A place at the table",
        quote: "So you are no longer a slave, but a son; and since you are a son, you are also an heir through God.",
        read: "In Galatians 3 and 4, Paul keeps asking one question in different ways. Did God give you His Spirit because you kept the rules, or because you heard and believed?\nHe goes back to Abraham, who “believed God, and it was credited to him as righteousness.” He says that the law was like a guardian who looked after us until Christ came. And he tells them who they are now. All of them who were baptized into Christ have clothed themselves with Christ, and they are sons of God through faith.\nIn chapter 4 he uses the picture of a family. A servant works for his place in the house. A child has a place already. Paul even uses the story of Hagar and Sarah as a picture of the two.\nThis study compares earning your place with being given one. As you read, notice the word that God's children get to call Him.",
        asks: [
          ["Look closely", "Read Galatians 4:1–9. What did God do to make us His children, and in what order did it happen?"],
          ["Mind and body", "How does your body feel when you think that you have to prove yourself?"],
          ["Think it through", "What might a child do out of fear, and what might the same child do out of love?"],
          ["Compare", "What does Mephibosheth say about himself in 2 Samuel 9, and what does David give him?"],
          ["Your own life", "Where are you still trying to earn something that God has already given you?"],
          ["Pull it together", "What does it change in a hard week to call God “Abba, Father”?"],
        ],
        outside: {
          before: 3,
          title: "Love with a condition",
          read: "Avi Assor, Guy Roth and Edward Deci study what happens when children feel that they're loved more when they do well, and less when they don't. In a study that came out in 2004, they asked college students about it, and mothers and their grown daughters, too.",
          more: "In one way, it worked. Children who felt that kind of pressure often did what their parents wanted.\nBut it cost them something. They did it because they felt that they had to. When they did well, the good feeling didn't last. When they failed, they felt guilt and shame. Many of them were angry at their parents, too.\nThese were people looking back and telling how it felt to them, so the study can't tell us everything about their homes. And no parent gets this right all the time.\nMany of us carry that feeling to God. We think that He's pleased on our good days, and that He pulls back on the bad ones. Paul says that God sent His Son first, while we still needed to be bought free.",
          from: [
            {
              who: "A. Assor, G. Roth and E. Deci, Journal of Personality, February 2004",
              url: "https://www.selfdeterminationtheory.org/SDT/documents/2004_AssorRothDeci.pdf",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.9",
          verses: "1-13",
          title: "Mephibosheth",
          read: "King Saul had tried to kill David. Now Saul is dead, and David is king. He asks whether anyone is left from Saul's family. It isn't for revenge. He wants to show kindness, because Saul's son Jonathan had been his friend.\nThey find Jonathan's son, Mephibosheth, who is lame in both feet. He falls facedown in front of the king. “What is your servant, that you should show regard for a dead dog like me?”\n“Do not be afraid,” David says. He gives him back his grandfather's land. And from then on, Mephibosheth eats at David's table “like one of the king's own sons.”",
        },
        side: {
          before: 5,
          title: "Earning a place, or being given one",
          read: "Mephibosheth comes in as a servant, with his face to the floor. He hasn't done anything for David. He's there because of a promise between David and Jonathan, one that he didn't make.\nHe could have spent the rest of his life trying to pay for his dinner. Instead he sits down and eats. The last thing that the chapter says is that he always ate at the king's table, and that he was still lame in both feet.\nTaking the place that we're given is the way to follow. We still work, and we still obey. Children do, in a good home. But we do it because we belong, and not so that we will. God didn't wait for you to be able to walk in on your own. He sent His Son to bring you.",
        },
        live: {
          try: "Do one kind thing this week for someone who can't pay you back, and don't tell them that they owe you.",
          pray: "Begin with “Father,” and stop there for a minute before you ask for anything.",
        },
      },
    },
    "EXO.27": {
      at: "EXO.25",
      guide: {
        heading: "The whole person",
        at: "EXO.25",
        verses: "1-22",
        title: "Making room",
        quote: "And they are to make a sanctuary for Me, so that I may dwell among them.",
        read: "In Exodus 25 to 27, God gives Moses the plans for a tent. There's an ark covered with gold, a table with bread that is always there, and a lampstand. There's a veil, an altar, and a courtyard with a wide gate. It takes three chapters just to describe it.\nWhy so much detail? God tells us near the beginning. He wants to live among His people, and He wants them to make a place for Him. It would stand in the middle of their life. They would see it when they came out of their own tents.\nGod didn't need a room. He made heaven and earth. But people who are busy and tired need a place and a time set apart, or the day fills up without Him.\nThis study compares fitting God in when there's space left over with making room for Him first. As you read, notice what God says He'll do in the place that they make.",
        asks: [
          ["Look closely", "Read Exodus 25:1–22. Who is asked to give, and what does God promise about the place above the ark?"],
          ["Mind and body", "What do your eyes and your hands go to first when you wake up?"],
          ["Think it through", "How does the way that a room is set up change what we do in it?"],
          ["Compare", "What did the woman in Shunem notice, and what did she do about it?"],
          ["Your own life", "What would have to move, on your table or in your day, to make a little room for God?"],
          ["Pull it together", "God said that He would meet with them and speak with them. What would you most like to talk with Him about?"],
        ],
        outside: {
          before: 3,
          title: "The thing on the table",
          read: "Researchers at the University of Texas at Austin gave nearly 800 people some tests that needed all of their attention. Some had their phone on the desk, some had it in a pocket or bag, and some left it in another room. All of the phones were silent. The people whose phones were in another room did best.",
          more: "Adrian Ward, who led the study in 2017, thinks that it takes effort not to think about something that's right there. That effort is used up before we even begin.\nOther researchers have tried it since then, and they don't all agree. One team repeated part of the study carefully and found no difference. In 2023, others put 22 studies together, and they found a small effect, mostly on memory.\nSo it isn't a big, sure thing. But many of us know the feeling. We sit down to pray or to listen to a friend, and part of us is waiting for the screen to light up.\nWhat we put within reach makes a difference. That can work against us, and it can also help us. A Bible on the table, or an empty chair by the window, can call to us, too.",
          from: [
            {
              who: "University of Texas at Austin, June 26, 2017",
              url: "https://news.utexas.edu/2017/06/26/the-mere-presence-of-your-smartphone-reduces-brain-power",
            },
            {
              who: "A review of 22 studies, Behavioral Sciences, 2023",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10525686/",
            },
            {
              who: "The study that found no difference, Acta Psychologica, 2022",
              url: "https://pubmed.ncbi.nlm.nih.gov/36007374/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.4",
          verses: "8-17",
          title: "A bed, a table, a chair and a lamp",
          read: "The prophet Elisha often walks through a town called Shunem. A woman there invites him to eat, and after that he stops whenever he comes by.\nShe sees that he is a holy man of God, and she has an idea. “Please let us make a small room upstairs,” she says to her husband, “and put in it a bed, a table, a chair, and a lamp for him.”\nWhen Elisha asks what he can do for her in return, she doesn't ask for anything. She has a home among her own people, she says. Then he tells her that she'll have a son. She can hardly believe it, but it happens just as he said.",
        },
        side: {
          before: 5,
          title: "What's left over, or a place made ready",
          read: "Most of us don't decide to leave God out. The day fills up, and we mean to get to Him later. By the time that later comes, we're worn out.\nThe woman in Shunem didn't leave it to chance. She made a room, and she put a lamp in it. Israel put God's tent in the middle of the camp.\nThat's the way to follow. It doesn't have to be a big room or a long time. A chair, ten minutes and a phone in the kitchen will do.\nAnd if you have small children, or you're looking after someone day and night, please don't hear this as one more thing that you've failed at. God is the one who wanted to be near. He told Israel, “I will meet with you there.” Making room isn't how we earn it. It's how we say, “Come in.”",
        },
        live: {
          try: "Choose one chair or corner. Put your Bible there tonight, and leave your phone in another room for ten minutes.",
          pray: "Sit there and say, “Lord, there's room for You here.” Then tell Him what is on your mind.",
        },
      },
    },
    "EXO.37": {
      at: "EXO.36",
      guide: {
        heading: "The whole person",
        at: "EXO.36",
        verses: "1-7",
        title: "When is it enough?",
        quote: "The people are bringing more than enough for doing the work the LORD has commanded us to do.",
        read: "In Exodus 35 to 37, Israel starts to build the tent that God asked for. Moses tells them what is needed, and he invites anyone “whose heart is willing” to bring it. Men and women come with their jewelry, their yarn, their wood and their oil. Others bring what they can do with their hands.\nThen something happens that you don't hear about very often. The workers have to go and tell Moses that there's too much. He sends word through the camp for people to stop. And Bezalel makes the ark, the table and the lamp.\nThese people live in tents in the desert, and they can't know what they'll need next year. It would have been easy to hold on to what they had. They gave until there was “more than enough.”\nThis study compares “a little more, and then I'll be happy” with “I have enough to share.” As you read, notice what kind of heart keeps being mentioned.",
        asks: [
          ["Look closely", "Read Exodus 36:1–7. How often do the people bring gifts, and how does Moses have to answer?"],
          ["Mind", "What do you tell yourself you'd need before you could relax or be generous?"],
          ["Think it through", "How does someone learn to say “enough”?"],
          ["Compare", "What does Paul say about how to give, and what does he say that God gives?"],
          ["Your own life", "Where do you already have enough, even if it doesn't always feel that way?"],
          ["Pull it together", "What is one thing that you could give because you want to, and not because you ought to?"],
        ],
        outside: {
          before: 3,
          title: "Asking millionaires what they'd need",
          read: "How much money would make a person perfectly happy? Grant Donnelly, Michael Norton and two other researchers asked 887 people who were already millionaires. How much more would it take to move them to a ten, the very top of the scale?",
          more: "About one in eight said that they didn't need any more. But about three out of four said that they would need at least twice as much as they had, and about one in four said about ten times as much.\nYou might think that the richest would say something different. They didn't, much. Of the people with more than ten million dollars, most of them also said that it would take at least double.\nMoney does help. In the same research, the people with more than eight million dollars were a little happier than those with one or two. And for anyone who can't pay the rent, “enough” isn't a state of mind. They need help, and it's right to ask for it.\nBut when we already have what we need, “enough” tends to move. That's what makes Exodus 36 so surprising. People who had been slaves not long before gave so much that Moses had to tell them to stop. For once, somebody said, “more than enough.”",
          from: [
            {
              who: "Donnelly, Zheng, Haisley and Norton, Personality and Social Psychology Bulletin, 2018",
              url: "https://dash.harvard.edu/bitstream/1/37221623/1/donnellyzhenghaisleynorton_happiness-of-millionaires.pdf",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2CO.9",
          verses: "6-15",
          title: "A cheerful giver",
          read: "Paul is collecting money for Christians who are in need. The church in Corinth has promised to help.\nHe doesn't want to squeeze it out of them. “Each one should give what he has decided in his heart to give,” he says, “not out of regret or compulsion. For God loves a cheerful giver.”\nThen he tells them where it all comes from. God gives seed to the farmer, and He gives bread. He can give them enough to do good. “You will be enriched in every way to be generous,” Paul says. The riches are for giving, and people will thank God because of them. And he ends with the gift that is bigger than all the others, one that he can't even describe.",
        },
        side: {
          before: 5,
          title: "A little more, or enough to share",
          read: "If “enough” is always a little farther on, we'll never get there. We can have a full house and still feel that we're running out.\nThe Israelites didn't wait until they felt safe. They knew who had brought them out of Egypt, and who sent the bread each morning. So they could open their hands.\nThat's the way to follow. Paul doesn't say that we should give until we feel bad, or that God will pay us back in cash. He says that God is able to give us what we need, and some to share.\nSome of us have very little right now. God doesn't ask for what we don't have. In Exodus some people brought gold, and others brought goat hair. All of it was needed, and all of it came from willing hearts.",
        },
        live: {
          try: "Before you buy something extra this week, say what you already have out loud. Then give something small away.",
          pray: "Tell God, “This is enough,” and name what you mean. Ask Him for a willing heart.",
        },
      },
    },
    "ROM.3": {
      guide: {
        heading: "The whole person",
        at: "ROM.3",
        verses: "9-26",
        title: "Better than most",
        quote: "for all have sinned and fall short of the glory of God,",
        read: "Paul hasn't been to Rome yet, so he writes the Christians there a long letter about the good news. He's “not ashamed” of it, he says. But he starts with the bad news.\nIn chapter 1 he describes people who turn away from God. He names sexual sin, including men with men and women with women, and he names greed, envy, gossip and pride. It's easy to read that list and think of someone else.\nThen comes chapter 2. “You, therefore, have no excuse, you who pass judgment on another.” Why not? “Because you who pass judgment do the same things.” He's talking to the ones who were nodding. By chapter 3 he has reached everybody. “There is no one righteous, not even one.”\nWhy would he tell us that? He isn't trying to crush us. He wants us to stop comparing, so that we can hear what comes next. This study compares measuring ourselves against other people with coming to God as we are. As you read, notice where the word “but” turns everything around.",
        asks: [
          ["Look closely", "Read Romans 3:9–26. What does Paul say is true of everyone, and what does God do about it?"],
          ["Mind", "When you feel bad about something you did, whom do you compare yourself with?"],
          ["Think it through", "What does it cost us to keep on being “better than most”?"],
          ["Compare", "What does Simon see when he looks at the woman, and what does Jesus see?"],
          ["Your own life", "What would be a relief to stop defending?"],
          [
            "Pull it together",
            "If grace is free, and everyone needs it, how does that change the way you look at the person you find hardest to like?",
          ],
        ],
        outside: {
          before: 3,
          title: "I'm more honest than you are",
          read: "Two psychologists in London, Ben Tappin and Ryan McKay, gave 270 people a list of thirty traits. Some had to do with being good, such as honest and fair. Others had to do with being friendly or being able. How well did each one fit them? And how well did it fit the average person?",
          more: "People tend to rate themselves above average on nearly every good thing, and that can't be true of all of us. Some of it makes sense, though. We know ourselves better than we know strangers, so we give the stranger a careful, middle score.\nThe researchers worked out how much could be explained that way. For being friendly, all of it could. For being good, hardly any of it could. We're the most unreasonable just where we feel the most sure, in thinking that we're more honest and more fair than other people.\nIt didn't even seem to go along with feeling better about ourselves.\nThe two of them warn that it can do harm. When both sides of a fight are sure that they're the good ones, it gets harder to stop.\nIt's only one study. But Paul says something like it in Romans 2. We're quick to see what's wrong with someone else, and slow to see it in ourselves.",
          from: [
            {
              who: "Ben Tappin and Ryan McKay, Social Psychological and Personality Science, 2016",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5641986",
            },
            {
              who: "Tania Lombrozo, NPR, January 23, 2017",
              url: "https://www.npr.org/sections/13.7/2017/01/23/511164613/do-you-suffer-from-illusions-of-moral-superiority",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.7",
          verses: "36-50",
          title: "Two people at one table",
          read: "Simon, a Pharisee, has Jesus over for dinner. A woman comes in whom the whole town knows as a sinner. She cries, and her tears fall on Jesus' feet, and she dries them with her hair.\nSimon thinks that if Jesus were a prophet, He'd know what kind of woman she is. Jesus knows. He also knows what Simon is thinking, and He tells him about two men who owed money. One owed a lot and one owed less, and neither one could pay. Both were forgiven.\nThen He asks, “Do you see this woman?” She came with nothing to defend. “Your sins are forgiven,” He tells her. “Your faith has saved you; go in peace.”",
        },
        side: {
          before: 5,
          title: "Comparing, or coming",
          read: "Simon had less to be sorry for, or so he thought. It kept him from asking for anything. He had Jesus at his own table, and he spent the time judging someone else.\nThe woman didn't tell Jesus that others were worse. She came as she was, and she left with peace.\nHers is the way to follow. When we compare, we have to keep on doing it, because there's always someone ahead of us and someone behind. It's tiring, and it makes us hard on people. “For all have sinned” puts us on the same floor as everybody else. And the way out is the same for everybody, too. All who believe “are justified freely by His grace through the redemption that is in Christ Jesus.”\nYou don't have to be better than anyone to be loved by God. You can put that down.",
        },
        live: {
          try: "When you catch yourself thinking “At least I'm not like…,” stop and say, “We both need grace.”",
          pray: "Tell God one true thing about yourself, with no excuses and no comparing. Then thank Him for Romans 3:24.",
        },
      },
    },
    "ROM.11": {
      guide: {
        heading: "The whole person",
        at: "ROM.11",
        verses: "17-36",
        title: "Too deep to figure out",
        quote: "O, the depth of the riches of the wisdom and knowledge of God! How unsearchable are His judgments, and untraceable His ways!",
        read: "These three chapters are some of the hardest that Paul ever wrote, and they begin with tears. Most of his own people, Israel, haven't believed in Jesus. “I have deep sorrow and unceasing anguish in my heart,” he says.\nHas God's promise failed? No, Paul says. In chapter 9 he writes about God's right to choose. God has mercy on whom He wants, and “He hardens whom He wants to harden.” In chapter 10 he writes that “everyone who calls on the name of the Lord will be saved,” and that people need someone to tell them. In chapter 11 he says that God hasn't rejected Israel. Gentiles have been grafted in, like a wild branch into an olive tree. So “do not be arrogant, but be afraid.” God is both kind and severe.\nHow do God's choosing and our believing fit together? Christians who love the Bible have answered that differently for centuries, and also what “all Israel will be saved” means. We won't settle it here.\nBut notice how Paul himself finishes. He ends up praising God. This study compares needing to have God all figured out with trusting Him where we can't see. As you read, watch for the word “mercy.”",
        asks: [
          ["Look closely", "Read Romans 11:17–36. What does Paul warn the Gentile believers about, and how does he end?"],
          ["Heart", "Paul disagrees with people whom he loves, and he grieves for them. How is that different from being angry with them?"],
          ["Think it through", "What makes it so hard to say “I don't know” or “I could be wrong”?"],
          ["Compare", "What does Isaiah 55 say about God's thoughts, and what does it invite people to do anyway?"],
          ["Your own life", "Which question about God would you like to have answered, and how do you live with it for now?"],
          ["Pull it together", "What are you sure of about God that helps you with the things you aren't sure of?"],
        ],
        outside: {
          before: 3,
          title: "I might be wrong",
          read: "Mark Leary, a psychologist at Duke University, studied people who can say, “I might be wrong.” It's called intellectual humility. It doesn't mean having no beliefs, or being weak. He and his coworkers did four studies to find out what difference it makes.",
          more: "In one of them, people read an essay about religion that they might disagree with. The ones who were surest that they couldn't be wrong thought less of the writer. They rated the writer as less honest, less able and less warm. The humbler ones were less likely to judge the writer's character by the essay.\nHumble people were also better at telling a strong argument from a weak one.\nWere religious people more humble about it, or less? There was almost no difference, and there was almost none between liberals and conservatives. It can be learned, or lost, on any side.\nA Christian can be sure of Jesus, and still be humble about how much we understand. Paul was sure that nothing could separate us from God's love. Three chapters later, he's saying that God's ways are beyond him.",
          from: [
            {
              who: "Alison Jones, Duke Today, March 17, 2017",
              url: "https://today.duke.edu/2017/03/modest-personality-trait-intellectual-humility-packs-punch",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ISA.55",
          verses: "6-13",
          title: "Higher than the heavens",
          read: "“For My thoughts are not your thoughts,” God says through Isaiah, “neither are your ways My ways.” They're as far above ours as the sky is above the ground.\nYou could take that to mean that God is far away. But look at what comes just before it. “Seek the LORD while He may be found.” Let the wicked come back, “for He will freely pardon.” That's what is so hard to understand about Him. He forgives more than we would.\nThen He talks about rain and snow. We don't have to know how they do their work. The ground gets wet, and there is bread. God says that His word is like that, and it will do what He sends it to do.",
        },
        side: {
          before: 5,
          title: "Figured out, or trusted",
          read: "It feels safe to have God figured out. But a God who fits inside our heads would be a very small one. And when we're sure that we have all of it right, we start to look down on the people who don't. Paul warns us about that. “You do not support the root, but the root supports you.”\nPaul shows us the better way. He quotes the Scriptures, and he makes his case. Then he comes to the edge of what he knows, and he worships.\nWe can do that, too. Some things are clear. God is merciful, Christ died and rose, and everyone who calls on Him will be saved. We can stand on those. The rest we can keep on studying, and talk about kindly, and leave with God.\nWe don't have to be the ones who know.",
        },
        live: {
          try: "Talk with a Christian who sees something differently from you. Ask one real question, and don't answer back right away.",
          pray: "Pray for someone you love who doesn't believe, as Paul did. Then tell God what you don't understand, and read Romans 11:33 aloud to Him.",
        },
      },
    },
    "ROM.16": {
      guide: {
        heading: "The whole person",
        at: "ROM.15",
        verses: "1-13",
        title: "Not meant to go it alone",
        quote: "Accept one another, then, just as Christ accepted you, in order to bring glory to God.",
        read: "The Christians in Rome didn't all agree. Some ate only vegetables, and some ate everything. Some kept certain days as holy, and others didn't. In Romans 14 Paul tells them not to look down on one another over things like that, and not to judge. Each of them belongs to the Lord. If what I eat will make my brother stumble, I can go without it.\nIn chapter 15 he gives the reason. “Even Christ did not please Himself.”\nThen he tells them his plans, and he asks them to pray for him. And in chapter 16 he says hello to more than twenty people by name. Phoebe has been a great help to him. Prisca and Aquila risked their lives. The mother of Rufus has been a mother to him, too. The great apostle needed people.\nHe also warns them about those who cause divisions with false teaching. So he doesn't say that nothing matters.\nThis study compares going through life alone with letting people in, even when they're different from us. As you read chapter 16, notice what Paul remembers about each person.",
        asks: [
          ["Look closely", "Read Romans 15:1–13. What does Paul ask the strong to do, and whose example does he give?"],
          ["Heart", "Who would be on your list, if you wrote a letter like Romans 16?"],
          ["Think it through", "Why is it often small differences that keep people apart?"],
          ["Compare", "What is wrong with the life of the man in Ecclesiastes 4, and what does he ask himself?"],
          ["Your own life", "Where have you been trying to manage alone, and who could you let in a little?"],
          ["Pull it together", "What would it look like to accept someone “just as Christ accepted you”?"],
        ],
        outside: {
          before: 3,
          title: "Friends and a longer life",
          read: "What helps people live longer? We think of exercise, or of giving up cigarettes. At Brigham Young University, Julianne Holt-Lunstad and Timothy Smith asked about something else. They put together 148 studies, which had followed people for about seven and a half years on average, and they looked at friends and family.",
          more: "The people who had stronger ties to others were more likely to still be alive. Their chances were about 50 percent better. Having few ties seemed to be about as bad for people as smoking fifteen cigarettes a day, and worse than not exercising.\nIt was true at every age, and not only for the old.\nThe studies couldn't tell which friendships were good ones and which were hard. Good ones may do even more. And studies like these can't say what will happen to any one person. Some people who live alone live to be a hundred.\nThe Bible said it long before the studies did. We need each other. Paul says so in Romans 12, where he calls us one body, and his long list of friends in chapter 16 shows it. God said it at the beginning, before anything had gone wrong. “It is not good for the man to be alone” (Genesis 2:18).",
          from: [
            {
              who: "Brett Lee, Brigham Young University News, July 26, 2010",
              url: "https://news.byu.edu/news/stayin-alive-thats-what-friends-are",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ECC.4",
          verses: "7-12",
          title: "Two are better than one",
          read: "The writer of Ecclesiastes sees a man “all alone, without even a son or brother.” He works all the time. He has money, and it's never enough. At last he asks himself, “For whom do I toil?”\n“Two are better than one,” the writer says. He doesn't make it sound grand. If one of them falls down, the other can help him up. On a cold night they can keep each other warm. If someone attacks them, they can stand together. “Pity the one who falls without another to help him up!”\nAnd if two are good, three are better. “A cord of three strands is not quickly broken.”",
        },
        side: {
          before: 5,
          title: "On my own, or one another",
          read: "It can feel safer to do things alone. Nobody lets you down, and nobody eats the wrong thing at your table.\nBut the man in Ecclesiastes had it all to himself, and he didn't know what it was for. Paul, on his way to danger, had a whole page of people to write to.\nThat's the way to follow, and it takes some room. Paul's friends were Jews and Gentiles, and women and men. The Christians in Rome didn't agree about supper. Christ had accepted every one of them, and it had cost Him more than going without meat.\nIf you're lonely, it isn't a sin, and it doesn't mean that something is wrong with you. Jesus asked His friends to stay awake with Him, and they fell asleep. Tell Him about it. Then take one small step toward someone. They may have been waiting for you to do it.",
        },
        live: {
          try: "Ask one person this week to do something ordinary with you, such as a walk, a cup of coffee or an errand.",
          pray: "Go through your own list of names, and thank God for each one. If the list feels short, ask Him for a friend, and ask Him to make you one.",
        },
      },
    },
    "LEV.3": {
      at: "LEV.1",
      guide: {
        heading: "The whole person",
        at: "LEV.1",
        verses: "1-9",
        title: "With your own hands",
        quote: "He is to lay his hand on the head of the burnt offering, so it can be accepted on his behalf to make atonement for him.",
        read: "Leviticus is a hard book for many people. It helps to know what it's for. God has come to live in a tent in the middle of Israel. Now He tells the people how they can come near to Him.\nThe first three chapters are about three offerings. The burnt offering is all given to God. The grain offering is made of flour, oil and salt, and most of it feeds the priests. The peace offering is partly burned, and as we learn later, people eat the rest of it together.\nThere's blood in these chapters, and it isn't easy to read. It showed that sin costs a life, and that God would accept another in the person's place.\nBut notice how much the person does. He walks there with his own animal. He puts his hand on its head. He kills it himself. It would have been hard to do this without paying attention. His hands and his eyes took part, and God wanted his heart there, too.\nThis study compares worship that stays in our heads with worship that takes all of us. As you read, look for everything that the person does with his body.",
        asks: [
          ["Look closely", "Read Leviticus 1:1–9. What does the person do, and what do the priests do?"],
          ["Body", "How do you use your body when you worship or pray, and what does it do for your attention?"],
          ["Think it through", "What might a person feel with a hand on the animal's head that he wouldn't feel by watching from far away?"],
          ["Compare", "What happens to the man with the mirror in James 1, and what does the doer do differently?"],
          ["Your own life", "Where has your faith become something that you mostly think about?"],
          ["Pull it together", "What is one way to bring your mind, your heart and your hands to God together?"],
        ],
        outside: {
          before: 3,
          title: "The pen and the keyboard",
          read: "Does it matter whether we use our hands? In Norway, Audrey van der Meer and her team put a cap with 256 sensors on 36 university students. A word came up on a screen. Sometimes the students wrote it by hand, with a digital pen. Sometimes they typed it.",
          more: "When they wrote by hand, much more of the brain was working together. “Handwriting activates almost the whole brain,” van der Meer said. To write a word, you have to see it, plan each letter and feel your hand move. With typing, every key feels nearly the same.\nShe thinks that this may help people to learn and remember. Other scientists aren't sure yet. The study looked at brain activity, and it didn't test what the students remembered later. So nobody needs to throw away a keyboard.\nStill, it's something that we know from our own lives. Reading about bread isn't like kneading it.\nA word on a screen is a small thing, and Leviticus 1 is about something very great. But they're alike in this way. When our hands take part, more of us is there. God could have let His people think about being forgiven. He had them come, and touch, and see what it cost.",
          from: [
            {
              who: "NBC News, on a study in Frontiers in Psychology, January 2024",
              url: "https://www.nbcnews.com/health/health-news/writing-by-hand-may-increase-brain-connectivity-rcna135880",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JAS.1",
          verses: "22-27",
          title: "The man with the mirror",
          read: "James is writing to people who already know a lot about God. He's worried that they'll stop there. “Be doers of the word, and not hearers only. Otherwise, you are deceiving yourselves.”\nHe tells about a man who looks at his face in a mirror, and then goes away “and immediately forgets what he looks like.” He saw it. It just didn't change anything.\nThen James gets very practical. Watch what you say. Go and care for “orphans and widows in their distress.” Keep yourself clean from the evil around you. He says that the one who does what God says “will be blessed in what he does.”",
        },
        side: {
          before: 5,
          title: "In my head, or all of me",
          read: "We can know every fact about Leviticus and never come near to God. We can sing on Sunday and be planning lunch. James says that hearing is only the beginning.\nThe person at the altar couldn't stay far off. God was asking for all of him.\nThat's the way to follow, though we don't bring animals now. John the Baptist looked at Jesus and said, “Look, the Lamb of God, who takes away the sin of the world!” (John 1:29). He gave His body for us, once. We can't add to that.\nBut we can answer Him with all that we are. We can kneel, or sing out loud, or carry a meal to somebody. If your body is sick or tired, He knows that, too, and a whispered prayer is enough. Jesus said to love God with all your heart, soul, mind and strength (Mark 12:30).",
        },
        live: {
          try: "Write out one Bible verse by hand today, slowly. Then do one thing that it says.",
          pray: "Pray with your body as well as your words. Kneel, or open your hands, and offer God this whole day.",
        },
      },
    },
    "LEV.10": {
      guide: {
        heading: "The whole person",
        at: "LEV.10",
        verses: "1-11",
        title: "A clear head for a holy place",
        quote: "You must distinguish between the holy and the common, between the clean and the unclean,",
        read: "In Leviticus 8, Aaron and his sons become priests. They're washed, dressed and anointed with oil, and they stay at the door of God's tent for seven days. On the eighth day they begin. Fire comes from God and burns up the offering, and the people shout for joy and bow down.\nThen something terrible happens. Two of Aaron's sons, Nadab and Abihu, bring fire that God hadn't told them to bring. Fire comes out from Him again, and they die. Aaron says nothing. Later he doesn't eat the holy meal, after all that has happened to him, and Moses is satisfied.\nIn the middle of it, God speaks to Aaron. When the priests go into His tent, they mustn't drink wine or strong drink, or they'll die. They have to be able to tell what is holy, and to teach it to others. The Bible doesn't say that the two sons had been drinking, so we shouldn't say it either. But God wanted the priests to be fully awake when they came to Him.\nThis study compares coming to God with a clouded mind with coming to Him with a clear one. As you read, notice how many times it says that they did “as the LORD had commanded.”",
        asks: [
          [
            "Look closely",
            "Read Leviticus 10:1–11. What did Nadab and Abihu do, and what reasons does God give in verses 10 and 11 for His command about wine?",
          ],
          ["Body and mind", "What clouds your mind most often, and how can you tell?"],
          ["Think it through", "Why might we be the last to notice that we aren't thinking clearly?"],
          ["Compare", "What does Daniel decide about the king's food and wine, and what does God give the four young men?"],
          ["Your own life", "When in the day does God usually get you, and what shape are you in by then?"],
          ["Pull it together", "What would it look like to give God your best attention, and not only what's left of it?"],
        ],
        outside: {
          before: 3,
          title: "Too tired to know it",
          read: "What happens to a mind that gets a little less sleep than it needs, night after night? At the University of Pennsylvania, Hans Van Dongen and David Dinges followed healthy adults for two weeks. Some of them were only allowed to sleep for four or six hours a night. Every day, they were tested.",
          more: "Each day they did a little worse. They missed more and more signals on the test. By the end, some were doing as badly as people who had been kept awake for more than three nights in a row. They'd have been in danger on the road.\nBut here's what surprised people. They didn't know it. When their scores were at their worst, they said that they felt “only slightly sleepy.” They thought that they'd gotten used to it. The university's report said that some people may be “too sleep-deprived to know it.”\nIt isn't always easy to fix. A new baby, a night job, pain or worry can keep a person awake, and nobody should be blamed for that.\nTiredness isn't the same as wine, but it can do something similar. It clouds the mind, and it also clouds the part of us that would notice. That's why God's words to Aaron make so much sense. The priests had to tell the holy from the common, and they needed a clear head to do it.",
          from: [
            {
              who: "University of Pennsylvania School of Medicine, March 13, 2003",
              url: "https://eurekalert.org/news-releases/802650",
            },
          ],
        },
        connect: {
          before: 4,
          at: "DAN.1",
          verses: "8-20",
          title: "Ten days of vegetables",
          read: "Daniel and his three friends have been taken from Jerusalem to Babylon. The king wants them trained for his service. He sends them food and wine from his own table.\nBut Daniel “made up his mind that he would not defile himself.” He isn't rude about it. He asks the man in charge, very politely, if they can have vegetables and water for ten days, and then be looked at.\nAfter ten days they look healthier than the others. And God gives them “knowledge and understanding.” The king finds no one equal to them.\nThe story isn't a diet plan. It was God who gave them their wisdom. But they had decided what they would let in.",
        },
        side: {
          before: 5,
          title: "Clouded, or awake",
          read: "Nadab and Abihu treated something holy as if it were ordinary. We aren't told that their minds were clouded, or what they were thinking. Daniel had thought about it ahead of time, and he knew what he would say when the plate came.\nHis way is the one to follow. We aren't earning anything from God by being awake. He hears tired people, and He hears people in tears. But He's worth more than the last two minutes of the day.\nSo take care of the mind that He gave you. Rest, if you can. If wine, or anything else, has a hold on you, you don't have to fight it alone. Tell a doctor or someone you trust today. It isn't shameful to ask.\nGod doesn't only want us to be careful. He wants us there. “Draw near to God, and He will draw near to you” (James 4:8).",
        },
        live: {
          try: "Choose the time of day when your mind is clearest, and give God ten minutes of it tomorrow. Go to bed a little earlier tonight, if you can.",
          pray: "Ask God to show you what clouds your mind. Thank Him that He listens, even when you're tired.",
        },
      },
    },
    "LEV.15": {
      at: "LEV.14",
      guide: {
        heading: "The whole person",
        at: "LEV.14",
        verses: "1-9",
        title: "The way back in",
        quote: "The priest is to go outside the camp to examine him, and if the skin disease of the afflicted person has healed,",
        read: "These chapters are about food, childbirth, skin diseases, mold and the body. They can be strange to read. It helps to know one word. “Unclean” here isn't the same as sinful. A mother who had just had a baby was unclean, and so was a son who'd buried his father. It meant that you couldn't come to God's tent just then. God is holy, and people had to learn to tell the difference.\nThe Bible gives a reason: so that people wouldn't die by defiling God's tent, which stood among them (Leviticus 15:31). Some readers think that health was part of it, too. And God says, “be holy, because I am holy.”\nSome of it must have been very hard. A person with a skin disease had to live alone outside the camp, for as long as it lasted.\nBut don't stop at chapter 13. In chapter 14 the priest goes out to that person. There's a way to come home, and it takes eight days.\nThis study compares leaving people on the outside with helping them come back in. As you read, look for each step on the way home.",
        asks: [
          ["Look closely", "Read Leviticus 14:1–9. Where does the priest go, and what are the steps that bring the person home?"],
          ["Body and heart", "What does being sick, or being kept apart, do to more than your body?"],
          ["Think it through", "After someone has been away for a long time, what might make it hard to walk back in?"],
          ["Compare", "How does the woman in Mark 5 come to Jesus, and what does she hear from Him?"],
          ["Your own life", "When have you felt that you were on the outside, and what would have helped?"],
          ["Pull it together", "What does God show us about Himself when He sends the priest out to the person?"],
        ],
        outside: {
          before: 3,
          title: "A short hug",
          read: "What happens to people when nobody touches them, and when somebody does? Researchers in Germany and the Netherlands looked at more than 130 studies from many countries. About 10,000 people had taken part. They wanted to know if a kind touch does any good, and how much.",
          more: "It did. People who had been touched in a kind way had less pain, and they were less anxious and less sad. It helped a little with blood pressure, too. For babies, it was the parents' touch that helped the most.\nIt didn't have to go on for a long time. “Even a short hug has a positive impact,” says Julian Packheiser, one of the researchers.\nThere's a lot that they don't know yet. And not everyone wants to be touched. Some people have been hurt, and it's good to ask first. There are other ways to be close, such as a chair pulled up beside a bed.\nBut think of the person in Leviticus 13, who lived alone and had to call out, “Unclean, unclean!” That's a long time to be without a hand on your shoulder. In chapter 14 the priest himself puts oil on the person's ear and thumb and head. After all that time, someone touches him. Then he goes home. God had made a way back to his people, and to Himself.",
          from: [
            {
              who: "Ruhr University Bochum, April 9, 2024",
              url: "https://www.eurekalert.org/news-releases/1040559",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.5",
          verses: "25-34",
          title: "Who touched Me?",
          read: "A woman has been bleeding for twelve years. By the law in Leviticus 15, she's been unclean all that time, and so is anyone who touches the place where she sits. She has spent all her money on doctors, and she's worse.\nShe comes up behind Jesus in a crowd. “If only I touch His garments, I will be healed.” And she is.\nThen He stops and asks who touched Him. She comes “trembling in fear” and falls down in front of Him, and she tells Him everything.\nHe doesn't scold her. He calls her “Daughter.” “Your faith has healed you. Go in peace and be free of your affliction.”",
        },
        side: {
          before: 5,
          title: "Kept out, or brought home",
          read: "The law in Leviticus kept God's tent holy. It didn't say that the sick person was worth less. God gave more verses to bringing people back than we might expect.\nIt would have been easy for the crowd in Mark 5 to forget about that woman, or for her to slip away. Jesus stopped for her. She was well, and now the crowd could hear Him call her “Daughter.”\nThat's the way to follow. When someone has been away, because of illness, or shame, or grief, they may not know if they're welcome. We can go to them.\nJesus went even further than the priest did. Hebrews says that He “suffered outside the city gate, to sanctify the people by His own blood” (Hebrews 13:12). He went outside so that we could come in.",
        },
        live: {
          try: "Visit or call someone who's been shut in or away for a while. Tell them that there's a place saved for them.",
          pray: "Tell Jesus the thing that makes you feel like staying at the back of the crowd. Listen for what He calls you.",
        },
      },
    },
    "LEV.20": {
      guide: {
        heading: "The whole person",
        at: "LEV.16",
        verses: "20-22",
        title: "Carried away",
        quote: "The goat will carry on itself all their iniquities into a solitary place, and the man will release it into the wilderness.",
        read: "Once a year, Israel had a day when everything stopped. It's called the Day of Atonement, and Leviticus 16 tells about it. The high priest offered a goat for the people's sins, and he took its blood behind the curtain. Then came something that people could see. He put both of his hands on a second goat, and he said the people's sins out loud over it. A man led it away into the wilderness, with the sins on it, until it was gone.\nThe chapters after that tell how forgiven people should live. They mustn't copy Egypt or Canaan. Chapters 18 and 20 say plainly which sexual relations God forbids. Nobody may give a child to the god Molech. For many of these the penalty is death.\nIn the middle is chapter 19. Leave some grain for the poor. Pay the worker today. Don't carry a grudge. “Love your neighbor as yourself.”\nThis study compares carrying our forgiven sins around with letting God take them away. As you read, watch where the goat goes.",
        asks: [
          ["Look closely", "Read Leviticus 16:20–22. What does Aaron do with his hands and his voice, and what happens to the goat?"],
          ["Heart", "What old wrong of your own do you still take out and look at?"],
          ["Think it through", "How might it have helped people to know that the goat was gone for good?"],
          ["Compare", "Where does Micah say that God will put our sins, and why does He forgive?"],
          ["Your own life", "After God has forgiven you, what makes it hard to leave the thing alone?"],
          ["Pull it together", "How would being free of it change the way that you treat a neighbor who has wronged you?"],
        ],
        outside: {
          before: 3,
          title: "The paper in the trash",
          read: "At Nagoya University in Japan, researchers made some people angry on purpose. Each person wrote a short opinion, and then got it back with an insulting comment. After that they all wrote down how they felt. Some of them kept the paper. The others threw it in the trash, or put it through a shredder.",
          more: "The ones who kept the paper were still angry. For the ones who threw it away, the anger went back to about where it had been before the insult. “We were amazed that anger was eliminated almost entirely,” says Nobuyuki Kawai, who led the study.\nIt had to go. Writing it down wasn't enough if it was still there on the desk.\nIt was a small kind of anger, about a rude comment, and nobody should think that a deep hurt goes into the trash that easily. And feelings aren't the same as sin. Sin is real, and throwing away a piece of paper can't take care of it.\nBut it helps us to see what God was doing in Leviticus 16. He could have just told the people that they were forgiven. He gave them something they could see. Their sins were named, and put on another, and taken to a place where nobody would go and get them.",
          from: [
            {
              who: "Nagoya University, April 10, 2024",
              url: "https://en.nagoya-u.ac.jp/news/articles/research_information_202/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MIC.7",
          verses: "18-20",
          title: "Into the depths of the sea",
          read: "Micah has had to say hard things. He has told his people plainly what they've done and what will come of it. His book could have ended there.\nInstead, it ends with a question. “Who is a God like You, who pardons iniquity?” He says that God doesn't stay angry forever, “because He delights in loving devotion.” God isn't forgiving them with a sigh. He's glad to do it.\nThen Micah says where the sins will go. “You will cast out all our sins into the depths of the sea.” In those days nobody could go down and bring anything back.",
        },
        side: {
          before: 5,
          title: "Still carrying it, or letting it go",
          read: "Some of us have been forgiven, and we still go out to the wilderness to look for the goat. It feels like the humble thing to do. But the goat was meant to be gone.\nIsrael did this every year, because it was never quite finished. Then Jesus came, and He did it once. The Bible says that He came “to do away with sin by the sacrifice of Himself” (Hebrews 9:26).\nSo believe Him. That's the way to follow. We say what we did, and we make it right if we can. Then we leave it where He put it.\nIf the thought comes back, that doesn't mean that you aren't forgiven. Tell it where the goat went. And if a weight won't lift for a long time, tell someone who can help you, such as a pastor or a counselor.",
        },
        live: {
          try: "Write down one thing that God has forgiven. Read Micah 7:19 over it, and then tear it up and throw it away. The paper doesn't take it away. Jesus already has.",
          pray: "Put your hand on your heart and name what you did. Then thank Jesus that He has carried it away.",
        },
      },
    },
    "LEV.25": {
      guide: {
        heading: "The whole person",
        at: "LEV.23",
        verses: "33-44",
        title: "Told to rejoice",
        quote: "And you are to rejoice before the LORD your God for seven days.",
        read: "These chapters begin with rules for the priests. Some are hard to hear. A priest with a physical defect couldn't serve at the altar, though he could still eat the holy food with the others. In chapter 24 a man curses God's name, and he's put to death by stoning. God says to give the same justice to everyone, whether born in Israel or not.\nBut in the middle, God hands Israel a calendar. Every seventh day, they rest. Through the year there are feasts. On one day they humble themselves, and atonement is made for their sins. Another feast lasts a week, when the harvest is in, and God tells them to build huts out of branches and be glad.\nIn chapter 25 even the land rests every seventh year. In the fiftieth year, the Jubilee, land goes back to its family, and Israelites who sold themselves go free. The law still let them buy slaves from other nations and keep them for life, which is hard for us to read.\nThis study compares hurrying past God's gifts with stopping to celebrate them. As you read, notice what the people do with their hands, and what they're to remember.",
        asks: [
          ["Look closely", "Read Leviticus 23:33–44. What do the people do for that week, and what is it meant to help them remember?"],
          ["Body", "How do food, rest and being outdoors change the way that you feel about a day?"],
          ["Think it through", "Why might people need to be told to rejoice?"],
          ["Compare", "In Nehemiah 8, how does the day change from weeping to joy, and who gets a share of the food?"],
          ["Your own life", "What good thing from God have you hurried past lately?"],
          ["Pull it together", "How could you make room for joy in a week that has hard things in it, too?"],
        ],
        outside: {
          before: 3,
          title: "What makes a celebration",
          read: "Is a party good for you? Some researchers in business schools spent several years on that question, with thousands of people. They found that a celebration did the most good when it had three things. People were together. They had something to eat or drink. And they stopped on purpose to mark something good that had happened.",
          more: "When all three were there, people felt more sure that others would be there for them if they needed help. Researchers call that social support. Other studies have linked it with less worry and sadness, and with longer life.\nMany parties have the first two. Kelley Wight, one of the researchers, says that the third is the key. Somebody has to say out loud what we're glad about.\nThey noticed something else. People who had felt that support were more willing to give their time or money to others.\nNow look at Israel's feast. They were together. They had the harvest to eat. And they sat in huts made of branches, so that their children would know how God had brought them out of Egypt.\nGod didn't need a study to know what people are like. But the biggest part of the feast isn't in the study at all. They were to rejoice “before the LORD.” He was the reason for it, and He was there.",
          from: [
            {
              who: "Indiana University, December 21, 2022",
              url: "https://news.iu.edu/live/news/28107-more-than-fun-and-games-celebrations-can-benefit",
            },
          ],
        },
        connect: {
          before: 4,
          at: "NEH.8",
          verses: "8-17",
          title: "Go and eat what is rich",
          read: "God's people have come home from Babylon, and the wall around Jerusalem is built again. Ezra reads God's Law out loud, and others help the people to understand it. They begin to cry.\nBut Nehemiah and the others tell them that today isn't a day for tears. “Go and eat what is rich, drink what is sweet, and send out portions to those who have nothing prepared.” Then comes a line that many people love. “The joy of the LORD is your strength.”\nThe next day they find the part about the huts. So they go out to the hills and bring back branches. They build them on their roofs and in their yards, “and there was great rejoicing.”",
        },
        side: {
          before: 5,
          title: "Hurry past, or stop and be glad",
          read: "It's easy to treat joy as something for later, when the work is done and nothing is wrong. Israel's feast came every year, whether the year had been easy or not.\nGod wasn't telling them to pretend. There was a day for repentance, too. In Nehemiah's time, people cried first, and nobody said that it was wrong to care about their sins. But there was a time to dry their eyes.\nStopping to be glad is the way to follow. We eat something good, share it with someone who has none, and say who gave it. It's a kind of trust, too. We can put our work down, because God doesn't put His down.\nAnd if you can't feel glad right now, you can still come and sit with those who can. Paul said to “rejoice in the Lord always” (Philippians 4:4). He wrote it as a prisoner.",
        },
        live: {
          try: "Eat a meal with somebody this week, and mark one good thing that God has done. Say it out loud before you eat.",
          pray: "Tell God one thing that you're glad about, and one that you're sad about. Thank Him that He's there for both.",
        },
      },
    },
    "LEV.27": {
      at: "LEV.26",
      guide: {
        heading: "The whole person",
        at: "LEV.26",
        verses: "40-45",
        title: "The road back",
        quote:
          "Yet in spite of this, when they are in the land of their enemies, I will not reject or despise them so as to destroy them and break My covenant with them; for I am the LORD their God.",
        read: "Leviticus is nearly over, and God lays two roads in front of Israel. If they listen to Him, there will be rain and bread and peace. “I will walk among you and be your God,” He says.\nIf they won't listen, God says that He Himself will act against them, and more each time they refuse to turn back. He'll send sickness and fear, and their enemies will win. There will be hunger so terrible that people eat their own children. In the end they'll lose the land. These words were for Israel, in the covenant that God made with them. They aren't a way to work out why somebody we know is sick or poor.\nThen, when it seems that there's nothing left, the chapter turns. Even there, far from home, they can confess what they've done. God will remember His promise.\nChapter 27 is about gifts and people that were promised to God, and how much silver was to be paid for each.\nThis study compares giving up after we've failed with turning around and going back to God. As you read, look for what the people do, and what God does.",
        asks: [
          ["Look closely", "Read Leviticus 26:40–45. What do the people need to do, and what does God say that He will and won't do?"],
          ["Mind", "When you've done something wrong, what do you tell yourself about it?"],
          ["Think it through", "Why might someone who has slipped once decide to keep going the wrong way?"],
          ["Compare", "In Hosea 14, what words does God give the people to say, and what does He promise?"],
          ["Your own life", "Where have you been thinking that it's too late to turn around?"],
          ["Pull it together", "What is God like, if this is what He says to people who have broken everything?"],
        ],
        outside: {
          before: 3,
          title: "After the doughnut",
          read: "Researchers who studied dieting noticed something. Somebody would eat one thing that they'd meant not to eat. Then they'd decide that they had ruined it, and eat a lot more. The first slip did very little. It was what they told themselves afterward that did the harm.",
          more: "So some researchers tried an experiment. They asked a group of women to eat a doughnut. Then they told some of them not to be too hard on themselves about it. They said nothing like that to the others. After that, everyone was given bowls of candy, and could have as much as they wanted.\nYou might think that the ones who'd been treated kindly would eat more. They ate less than half as much as the others.\nIt isn't only about food. Paula Davis, who writes about the study, quotes the psychologist Kelly McGonigal. After any slip, she says, guilt and shame can make us feel hopeless, and then we do more of the very thing that we were sorry for.\nA doughnut isn't a sin, and being kind to ourselves can't forgive one. What Israel did was serious, and God said so. But He knows what hopelessness does to people. So before they ever failed, He told them that there was a way back. Hope is what gets a person to turn around.",
          from: [
            {
              who: "Paula Davis, Psychology Today, January 31, 2017",
              url: "https://www.psychologytoday.com/us/blog/pressure-proof/201701/how-the-what-the-hell-effect-impacts-your-willpower",
            },
          ],
        },
        connect: {
          before: 4,
          at: "HOS.14",
          verses: "1-7",
          title: "Words to bring with you",
          read: "Hundreds of years later, Israel has done just what Leviticus warned about. They've gone after idols and trusted in other nations. Most of Hosea's book is about how much it has hurt God, and what's coming because of it.\nBut the last chapter opens with an invitation. “Return, O Israel, to the LORD your God, for you have stumbled by your iniquity.”\nGod even tells them what to say. “Take away all our iniquity and receive us graciously.” They don't have to find the right words by themselves.\nAnd He tells them what He'll say. “I will heal their apostasy; I will freely love them.” He'll be like the dew, and they'll bloom like a lily.",
        },
        side: {
          before: 5,
          title: "It's ruined, or I can turn around",
          read: "“I've already ruined it” feels true when we've failed. It can even feel honest. But it keeps us going the wrong way.\nGod's way is different, and it's the one to follow. He doesn't say that it was nothing. He asks His people to say what they did, and to make it right. Then He says, “I will remember My covenant.” The hope was in His promise, not in how well they'd done.\nIn Jesus, God has made that promise even plainer. “If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness” (1 John 1:9).\nSo the best time to turn around is as soon as you notice. If something has a hold on you, such as drinking or drugs, you don't have to fight it alone. Tell someone you trust, and let a doctor or counselor help.",
        },
        live: {
          try: "If you slip this week, say so to God right away. Then do the next right thing, however small it is.",
          pray: "Use Hosea's words. “Take away all our iniquity and receive us graciously.” Then thank God that He hasn't given up on you.",
        },
      },
    },
  },
  general: {
    "GEN.4": {
      guide: {
        heading: "Look closely",
        at: "GEN.4",
        verses: "1-16",
        title: "My brother's keeper",
        quote: "Am I my brother’s keeper?",
        read: "The first four chapters of Genesis tell about the beginning of the world and its first family. This study is called The Great Commandments. When someone asked Jesus which commandment was the greatest, He named two: love God with all your heart, soul and mind, and love your neighbor as yourself. He said that all the Law and the Prophets depend on them (Matthew 22:36–40). We'll look for both as we read, beginning here.\nIn the garden, Adam and Eve have what they need, and one command to keep. They break it, and then they hide from God. In the next chapter the trouble spreads to the family. Cain and Abel each bring God an offering, and God accepts Abel's and not Cain's. Cain is angry. God talks with him and warns him, but Cain kills his brother. When God asks him where Abel is, Cain answers with a question of his own.\nAs you read, notice what happens between people and God, and then what happens between one person and another.",
        asks: [
          ["Look closely", "Read Genesis 4:3–9 again. What does God say to Cain before Cain hurts anyone?"],
          [
            "What it means",
            "How would you answer Cain's question?",
            "God had put Adam in the garden “to cultivate and keep it” (2:15). “Keep” there and “keeper” here come from the same Hebrew word, which is about watching over something.",
          ],
          ["Your own life", "Who do you know that might need somebody to check on them?"],
          ["Compare", "John puts Cain and Jesus side by side. What is the biggest difference that you see between them?"],
          [
            "Pull it together",
            "How do you see loving God and loving other people connected in these four chapters?",
            "Adam and Eve turned away from God in chapter 3, and one of their sons turned on his brother in chapter 4.",
          ],
        ],
        outside: {
          before: 3,
          title: "Who would have knocked on the door?",
          read: "In July 1995 a week of terrible heat hit Chicago. By one count, 739 more people died than in a usual week. Eric Klinenberg, a sociologist, wanted to know why some people lived through it and others didn't. The heat was only part of the answer. Hundreds of those who died were alone.",
          more: "He found that it mattered a great deal whether other people were close by. A neighborhood with a busy street life had a much lower death rate than one that stores, employers and many of the neighbors had left. The people in the most danger lived by themselves, didn't go out every day, or had nobody near them to call on. Older women did better than older men, and he thinks that one reason is that they had kept up their friendships.\nHe also says that fear made things worse, because many people in the city didn't trust their neighbors. His study is about a city in a heat wave, and Genesis 4 is about two brothers in a field. Both of them leave us with the same question about who is looking out for whom.",
          by: "Eric Klinenberg is a sociologist who wrote the book Heat Wave.",
          from: [
            {
              who: "An interview with Eric Klinenberg, University of Chicago Press, 2002",
              url: "https://www.press.uchicago.edu/Misc/Chicago/443213in.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1JN.3",
          verses: "11-18",
          title: "John remembers Cain",
          read: "Near the end of the Bible, John writes to some Christians about loving one another, and he brings up Cain. He tells them not to be like him. Then he tells them what love looks like instead: “Jesus laid down His life for us, and we ought to lay down our lives for our brothers” (3:16).\nJohn doesn't leave it there. He gives an everyday example. If we have what we need, and we see someone who doesn't, love does something about it.",
        },
        live: {
          try: "Check on one person this week who lives alone or has been quiet lately. A call or a knock is enough.",
          pray: "Ask God to show you one person He would like you to look out for.",
        },
        side: {
          before: 5,
          title: "To take a life, or to give one",
          read: "Cain and Jesus stand at opposite ends. Cain was angry at his brother and took his life. Jesus loved people who had done wrong, and He gave His own life for them. Cain asked if he had to look after his brother. Jesus answered that question by how He lived.\nJohn says that most of us will be tested in a smaller way. We will see somebody in need, and we'll either do something about it or walk on by. That is why the answer to Cain's question is yes. Loving God and looking after each other go together, and the rest of this study will show people learning to do both.",
        },
      },
    },
    "GEN.9": {
      guide: {
        heading: "Look closely",
        at: "GEN.6",
        verses: "9-22",
        title: "The man who did what he was asked",
        quote: "So Noah did everything precisely as God had commanded him.",
        read: "Genesis 5 to 9 takes us from Adam's family to Noah's, and then through the flood. By Noah's time the earth is “full of violence.” It hurts God to see it. The Bible says that He “was grieved in His heart.”\nIn the middle of all that is one man who lives differently. Genesis says that Noah “walked with God.” God tells him what is coming and gives him work to do. It's a huge job, and it isn't only for himself. It's for his wife, his sons, their wives, and every kind of animal.\nHere is something you might miss. In all the time that he is building, Genesis doesn't record one word that Noah says. It tells us what he did. This study looks for the two great commandments, to love God and to love your neighbor, in the lives of the people we meet. As you read, notice how much you can learn about a person from what they do.",
        asks: [
          ["Look closely", "Read Genesis 6:9–22. How is Noah different from the world around him?"],
          [
            "What it means",
            "What do you think it means to walk with God?",
            "Chapter 5 says the same thing about Enoch, Noah's great-grandfather (5:22).",
          ],
          ["Think it through", "Why do you think the people of Le Chambon didn't see themselves as heroes?"],
          ["Compare", "What do the villagers have in common with the people the King thanks?"],
          [
            "Pull it together",
            "Can a person love God without it showing in how they treat others, and why do you think so?",
            "You've now seen three stories in which people did more than they said.",
          ],
          ["Your own life", "What is one good thing you could simply do, without waiting until you feel ready?"],
        ],
        outside: {
          before: 3,
          title: "The village that opened its doors",
          read: "During the Second World War, the villagers of Le Chambon, in the hills of southern France, took in thousands of people who were running from the Nazis. Most of them were Jews, and many were children. The villagers fed them, made false papers for them, and helped some of them reach Switzerland. When the police came, they hid them in barns and fields.",
          more: "Their pastor, André Trocmé, liked to end his sermons by telling people to love their neighbors and then to go and practice it. His wife, Magda, was asked later how they had decided to do something so dangerous. She said that there wasn't a decision to make. They did what they thought had to be done.\nIt was a secret that a whole village kept. Joseph Atlas, who was a refugee there, said that nobody in all that time ever asked him if he was a Jew. After the war, the villagers hardly talked about it. Many of them told their stories only in the 1980s, when people from outside came and asked. “It was normal for us to help,” says a man who works in the town today.",
          from: [
            {
              who: "The Christian Science Monitor, May 15, 2008",
              url: "https://www.csmonitor.com/World/Europe/2008/0515/p01s01-woeu.html",
            },
            {
              who: "Facing History & Ourselves, updated August 2016",
              url: "https://www.facinghistory.org/resource-library/le-chambon-village-takes-stand",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.25",
          verses: "31-40",
          title: "“When did we see You?”",
          read: "Near the end of His life, Jesus tells His friends about a day when all the nations will stand before a King. The King thanks some of them for what they did for Him. He was hungry, and they fed Him. He was sick, and they looked after Him. “I was a stranger,” He says, “and you took Me in.”\nThey are surprised. They don't remember doing any of that for Him, and they ask, “Lord, when did we see You?” The King tells them, “whatever you did for one of the least of these brothers of Mine, you did for Me.” They had only been helping the person in front of them.",
        },
        live: {
          try: "Do one kind thing that you've been meaning to do, and do it before you talk about it.",
          pray: "Ask God what He would like you to do next, even if it's a small thing. Then sit quietly for a minute.",
        },
        side: {
          before: 5,
          title: "Love that does something",
          read: "The people in Jesus' story didn't know that they had done anything special. They saw somebody hungry or sick, and they helped. They weren't keeping count, and they weren't doing it to be thanked.\nNoah had a huge job to do, and it kept his family and the animals alive. The people of Le Chambon opened their doors, again and again. None of them made a speech about it.\nThis is where the two great commandments meet. Noah loved God, and we can see it because he did what God asked. The people whom the King thanks loved their neighbors, and He tells them that they were loving Him, too. Love, in the Bible, is something that you can watch a person do.",
        },
      },
    },
    "GEN.11": {
      guide: {
        heading: "Look closely",
        at: "GEN.11",
        verses: "1-9",
        title: "What are we building?",
        quote: "let us build for ourselves a city with a tower that reaches to the heavens",
        read: "Genesis 10 and 11 cover the years between Noah and Abram. Chapter 10 is a list of families that grew into nations. Then chapter 11 tells about a city and a tower that never got finished.\nThere is nothing wrong with bricks, or with working together. The people of Babel are good at both. So it helps to listen closely to what they say. “Let us build for ourselves a city,” they tell each other, and they want to “make a name” for themselves. God had told Noah's family to fill the earth. These people want to stay in one place.\nNow think about the two great commandments, to love God and to love your neighbor. Look for either one in what the builders say. We build things, too. We build houses, careers, families and savings, and they take up most of our days. As you go through this study, ask who each thing is being built for.",
        asks: [
          ["Look closely", "Read Genesis 11:1–9. Who do the builders leave out when they talk about their plans?"],
          [
            "What it means",
            "Why do you think God stops this work, when He could have let them finish?",
            "The Bible gives one reason in verse 6, and readers have understood it in different ways.",
          ],
          ["Compare", "How is the way Gaudí thought about his tower different from the way the builders of Babel thought about theirs?"],
          ["Connect it", "What does the farmer have in common with the builders of Babel?"],
          ["Pull it together", "How could you tell, from the outside, who a person is building for?", "You've now seen two towers and a barn."],
          ["Your own life", "Who are you building for right now?"],
        ],
        outside: {
          before: 3,
          title: "A tower that stops short on purpose",
          read: "In 2026 the tallest tower was finished on a church in Barcelona, Spain, called the Sagrada Família. It is 172.5 meters high, which makes this the tallest church in the world. It could have been higher. The architect, Antoni Gaudí, planned for it to stay a little lower than Montjuïc, a hill in the city, because he didn't want what people make to rise above what God made.",
          more: "Gaudí took over the work in 1883, and he gave the rest of his life to it. He knew that it was going slowly. “My client is not in a hurry,” he is remembered for saying, and he meant God. In his last years he slept in a small room in his workshop there. In 1926, on his way to church, he was hit by a streetcar. People thought that he was a homeless man, and he didn't get help right away. He died a few days later.\nHe never saw the tower. It was finished about a hundred years after his death, by people who weren't born when he started, and the church still isn't done. It may take ten more years. Not everyone is happy about that, because finishing the front would mean tearing down homes across the street.",
          by: "Antoni Gaudí (1852–1926) was a Catholic architect from Catalonia, in Spain.",
          from: [
            {
              who: "Alexandra F. Coego, The Art Newspaper, June 4, 2026",
              url: "https://www.theartnewspaper.com/2026/06/04/gaudis-sagrada-familia-finally-shakes-off-its-incompletable-tag-as-pope-prepares-to-inaugurate-tallest-and-final-tower",
            },
            {
              who: "Angela Serratore, National Geographic, March 12, 2026",
              url: "https://www.nationalgeographic.com/culture/article/sagrada-familia-barcelona-tower-complete",
            },
            {
              who: "Joan Faus, Reuters, in The Star, June 8, 2026",
              url: "https://www.thestar.com.my/news/world/2026/06/08/gaud039s-legacy-celebrated-by-papal-visit-a-century-after-his-humble-death",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.12",
          verses: "13-21",
          title: "Bigger barns",
          read: "A man in the crowd wanted Jesus to settle a family argument over money. Jesus answered with a story about a farmer whose land gave him more than he knew what to do with.\nThe farmer talks it over, but only with himself. “I will tear down my barns and will build bigger ones,” he says. He plans to store it all, and then to rest, eat, drink and be merry for many years. That very night God tells him that his life is over, and asks, “Then who will own what you have accumulated?” Jesus says that this is how it goes for a person who stores up treasure for himself but isn't rich toward God.",
        },
        live: {
          try: "Pick one thing that you spend a lot of time on, and find a way for it to help somebody else this week.",
          pray: "Tell God about something you're working hard on. Ask Him what He would like it to be for.",
        },
        side: {
          before: 5,
          title: "For ourselves, or for God",
          read: "The builders say “us” and “ourselves.” The farmer says “my barns” and “my grain.” They have good things, and they work hard. But God isn't in their plans, and neither is anybody else.\nThat is the trouble with what they build. It isn't the bricks or the barns. The two great commandments ask us to love God and to love our neighbor, and there is no room for either one when everything is for ourselves.\nGaudí built a tower, too. But he worked for God, he kept it lower than the hill, and he was willing to leave it for others to finish. It's better to build something for God that you may never see finished than to build something for yourself that you can't keep.",
        },
      },
    },
    "GEN.14": {
      guide: {
        heading: "Look closely",
        at: "GEN.14",
        verses: "11-24",
        title: "Not even a sandal strap",
        quote: "I will not accept even a thread, or a strap of a sandal, or anything that belongs to you",
        read: "Genesis 12 to 14 begins with a promise. God tells Abram that he will be blessed, and that he will be a blessing to others. So this is a good place to ask whether he is.\nIn chapter 14, four kings go to war against five. The city of Sodom loses, and the winners carry off everything in it, along with Lot, Abram's nephew. This is the same Lot who took the best land for himself. Abram could have said that Lot had made his own choice. He takes 318 men and goes after him, and he brings everyone home.\nTwo kings come out to meet him. Melchizedek, a priest of God Most High, blesses him and says that it was God who gave him the victory. Abram gives him a tenth of everything. The king of Sodom offers to let him keep the goods. Abram won't take so much as a thread. As you read, look for the two great commandments, to love God and to love your neighbor, in what Abram does and in what he turns down.",
        asks: [
          ["Look closely", "Read Genesis 14:14–16. Who does Abram bring back besides Lot?"],
          ["What it means", "What reason does Abram give the king of Sodom for refusing the goods?", "Read what he says in 14:22–24."],
          ["Think it through", "What do you think is gained when a person does something good and doesn't cash in on it?"],
          ["Compare", "Elisha and Gehazi are looking at the same silver. What does each one see?"],
          [
            "Your own life",
            "When do you find it hardest to do good without getting something for it?",
            "It might be money. More often it's thanks, or credit, or a favor that we expect back.",
          ],
          ["Pull it together", "How does Abram's love for God show in the way he treats Lot and the people of Sodom?"],
        ],
        outside: {
          before: 3,
          title: "Sold for a dollar",
          read: "A hundred years ago, a child with type 1 diabetes didn't have long to live. In January 1922, a boy in Toronto named Leonard Thompson was given a new medicine called insulin. He was 14, and he had been sick for three years. “The boy became brighter, more active, looked better and said he felt stronger,” says one account. In time he went home.",
          more: "Insulin had been found by Frederick Banting and Charles Best, with James Collip and John Macleod. It could have made them very rich. Instead, Banting, Best and Collip sold their patent to the University of Toronto, and each of them was paid one dollar. The paper that they signed still exists.\nThe next year Banting and Macleod won the Nobel Prize. They thought that the other two should have been included, so they shared the prize money with them. The story didn't end perfectly. Companies went on to earn a great deal from insulin, and it can still be hard for some people to afford. But on that day, the men who had found it chose not to be the ones who got rich.",
          from: [
            {
              who: "The Nobel Prize, November 13, 2024",
              url: "https://nobelprize.org/the-miracle-discovery-that-reversed-the-diabetes-death-sentence",
            },
            {
              who: "Caroline Wazer, Snopes, June 17, 2024",
              url: "https://ca.news.yahoo.com/fact-check-claim-scientist-sold-130000852.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.5",
          verses: "14-27",
          title: "The servant who ran after the silver",
          read: "Naaman was a commander from Syria who had a skin disease. The prophet Elisha told him to wash in the Jordan River, and he was healed. He came back full of thanks, and he wanted to give Elisha a gift. Elisha wouldn't take it. God had healed Naaman, and it hadn't cost anything.\nElisha's servant, Gehazi, thought that was a waste. He ran after Naaman and made up a story about two visitors who needed help. Naaman was happy to give him silver and clothing. Gehazi hid it in the house. When Elisha asked where he had been, he said that he hadn't gone anywhere. But Elisha knew.",
        },
        side: {
          before: 5,
          title: "A gift, or a price",
          read: "Abram and Elisha both had a chance to be paid for something that God had done. They both said no. They wanted it to be clear who deserved the thanks. Gehazi saw the same chance, and all he could see was what he might get out of it. He used Naaman's gratitude, and then he lied about it.\nAbram's and Elisha's is the better way. It isn't wrong to be paid for your work, and Abram makes sure that his friends get their share. But some good things lose their meaning when we put a price on them. Abram loved God, so he gave Him the credit. He loved Lot, so he went after him, and he never sent a bill.",
        },
        live: {
          try: "Help someone this week, and when they offer you something for it, say, “I was glad to.”",
          pray: "Thank God for something good that you had no part in earning.",
        },
      },
    },
    "GEN.22": {
      guide: {
        heading: "Look closely",
        at: "GEN.20",
        verses: "8-18",
        title: "Making it right",
        quote: "Then Abraham prayed to God, and God healed Abimelech and his wife and his maidservants",
        read: "Genesis 19 to 22 goes from the end of Sodom to the mountain where Abraham's faith is tested. In between there is a chapter that people often skip, and it's about doing wrong to a neighbor.\nAbraham moves to a place called Gerar, and he is afraid again. He tells people that Sarah is his sister, just as he did in Egypt. The king, Abimelech, takes her into his house. He has no idea that she is married. God warns him in a dream, and early the next morning Abimelech gives her back. Then he asks Abraham a fair question: “What have you done to us?”\nListen carefully to the answer. Abraham explains what he was thinking, and why, and how it was partly true. He never says that he was wrong. But by the end of the chapter he is praying for the man he hurt, and God heals Abimelech's household. As you read, notice what it takes to love a neighbor after you've harmed him.",
        asks: [
          ["Look closely", "Read Genesis 20:9–13. What reasons does Abraham give for what he did?"],
          ["What it means", "What do you think Abimelech needed to hear from Abraham?"],
          ["Think it through", "Why is it so hard to say “I was wrong” and then stop talking?"],
          ["Compare", "What does the younger son say to his father that Abraham doesn't say to Abimelech?"],
          ["Your own life", "Is there someone who is still waiting to hear you say that you're sorry?"],
          [
            "Pull it together",
            "How is making things right with a person part of loving God?",
            "In Matthew 5:23–24, Jesus says to leave your gift at the altar and go make peace with your brother first.",
          ],
        ],
        outside: {
          before: 3,
          title: "Why “sorry” gets stuck",
          read: "The psychologist Karina Schumann studies apologies. She says that we avoid good ones because they threaten something we care about, which is seeing ourselves as a good person. So we protect ourselves. We make excuses, or we explain why it was reasonable. We say that it wasn't that bad, or we blame the person we hurt.",
          more: "All of that helps us feel better for a moment, and it makes things worse with the other person. What helps most, she says, is to be sincere, to take responsibility, and to say what the harm was. That last part is nearly always missing. In the apologies she has studied, 85 to 90 percent leave it out.\nShe also looked for something that would make it easier. In two studies, some people first spent time thinking about the values that matter most to them. Afterward they gave fuller apologies, with fewer excuses. When we remember who we want to be, one mistake doesn't feel like the whole story, and we can afford to be honest about it.",
          by: "Karina Schumann is a psychology professor at the University of Pittsburgh.",
          from: [
            {
              who: "Speaking of Psychology, American Psychological Association, October 2022",
              url: "https://www.apa.org/news/podcasts/speaking-of-psychology/apologize",
            },
            {
              who: "Karina Schumann, Society for Personality and Social Psychology, June 23, 2015",
              url: "https://spsp.org/news-center/character-context-blog/self-affirmation-promotes-better-apologies",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.15",
          verses: "17-24",
          title: "What the son had to say",
          read: "Jesus tells a story about a young man who asks for his share of the family's money, leaves home, and wastes all of it. When he is hungry enough to want the pigs' food, he comes to his senses and decides what he will say.\nIt's short. “Father, I have sinned against heaven and against you.” He doesn't mention the famine, or the people who wouldn't help him. He says that he doesn't deserve to be called a son any more. His father sees him while he is still a long way off, and runs to him. The son says his piece anyway. Then his father calls for the best robe, and they begin to celebrate.",
        },
        side: {
          before: 5,
          title: "Explaining, or owning it",
          read: "Abraham gives reasons. Every one of them may be true, and none of them helps Abimelech. The son gives no reasons at all. He says what he did, and he says who was hurt by it.\nThe son's is the better response. It's harder, because there is nothing to hide behind. But it's the kind of answer that lets two people start again.\nAbraham's story in this chapter doesn't stop with his excuses, though. He prays for Abimelech, and God uses that prayer to heal the family. That is a second lesson from the same day. When we've hurt someone, words are only the beginning. Loving them means that we want good things for them, and that we do what we can to bring those about.",
        },
        live: {
          try: "Make one plain apology this week. Say what you did and how it hurt them, and leave out the “but.”",
          pray: "Pray for someone you've hurt, by name. Ask God to do them good.",
        },
      },
    },
    "GEN.25": {
      guide: {
        heading: "Look closely",
        at: "GEN.24",
        verses: "15-31",
        title: "Water for ten camels",
        quote: "I will also draw water for your camels, until they have had enough to drink.",
        read: "Genesis 23 to 25 has two burials at the same cave. Between them is the longest chapter in Genesis, and most of it happens beside a well.\nAbraham has sent his servant on a long journey to find a wife for Isaac. The servant stops outside a town with ten camels, and he prays. He asks God for a sign that has to do with kindness. The right young woman will give him a drink, and then she'll offer to water the camels, too.\nRebekah comes out before he has finished praying. She doesn't know who he is or that anyone is watching for a sign. He asks for a little water. She gives it to him, and then she runs back and forth to the well until all ten camels have had enough. Nobody has offered her anything. As you read, notice how fast people move in this chapter, and what it is that gets each of them moving.",
        asks: [
          ["Look closely", "Read Genesis 24:17–20 and then verses 29–31. What does Rebekah see before she helps, and what does Laban see?"],
          ["What it means", "Why do you think the servant asked for a sign that had to do with kindness?"],
          ["Think it through", "What makes a person keep serving after the first good feeling wears off?"],
          ["Compare", "How would James have welcomed the servant if he had come in worn-out clothes?"],
          ["Your own life", "Who has asked you for a little lately, when they may have needed more?"],
          ["Pull it together", "How does serving a stranger show that we love God?"],
        ],
        outside: {
          before: 3,
          title: "A boy and a well",
          read: "In 1998 Ryan Hreljac was six years old and in first grade in Ontario, Canada. His teacher told the class that some people were getting sick and dying because they didn't have clean water. Ryan went home and asked for $70, because he thought that was what a well cost. His parents told him that he would have to earn it.",
          more: "He did extra chores for four months. Then he found out that $70 would only buy a hand pump. A whole well in Uganda would cost about $2,000. He said that he would raise the rest, and he went and talked to school classes and clubs until he had it. The well was built beside Angolo Primary School.\nHe didn't stop there. By 2014, when he was 22, more than 800,000 people were drinking clean water because of the work that began with his chores. He also got to know Jimmy Akana, a boy who lived near that first well. After Jimmy escaped from the fighting in Uganda, he came to Canada to speak with Ryan, asked to stay as a refugee, and became part of the family. “We're not friends,” Ryan said when he was 15. “We're brothers.”\nRyan had been told that he needed $70, and then that he needed $2,000. Each time, he did the next thing.",
          by: "Ryan Hreljac's work became Ryan's Well Foundation, which still helps communities get clean water.",
          from: [
            {
              who: "Ryan's Well Foundation, “Our Story,” read in December 2026",
              url: "https://ryanswell.ca/about-us/our-story",
            },
            {
              who: "Joanne Schnurr, CTV News Ottawa, May 8, 2014",
              url: "https://www.ctvnews.ca/ottawa/article/return-to-ryans-well-15-years-later/",
            },
            {
              who: "Sara Loftson, The Catholic Register, October 3, 2006",
              url: "https://catholicregister.org/item/8521-ryan-and-jimmy-tell-their-story-together",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JAS.2",
          verses: "1-9",
          title: "The man with the gold ring",
          read: "James asks his readers to picture two men who come to their meeting. One has a gold ring and fine clothes. The other is poor, and his clothes are shabby. The first man gets the best seat. The second one is told, “You must stand,” or “Sit at my feet.”\nJames says that this is wrong, and he says why. God has chosen people who are poor in this world to be rich in faith. When we treat people according to what they have, we've made ourselves judges. Then he reminds them of what he calls the royal law, “Love your neighbor as yourself.” If they really keep it, he says, they are doing well.",
        },
        side: {
          before: 5,
          title: "Before the gold, or after it",
          read: "Rebekah serves first. When she lowers her jar, the servant is only a thirsty traveler. The gold comes out after the camels have finished drinking.\nLaban is welcoming, too, and his welcome is a real help to the servant. But look at when he hurries. It's “as soon as he saw the ring, and the bracelets on his sister's wrists.” The chapter doesn't tell us what was in his heart. It only tells us what he saw.\nRebekah's is the kindness to follow. It didn't depend on who the man was or on what he could give her. That is what James means by loving your neighbor. It's also how God has loved us, before we had anything to offer Him.",
        },
        live: {
          try: "When somebody asks you for a small thing this week, look for the “camels.” Do the part they didn't ask for.",
          pray: "Ask God to help you see who is thirsty near you, and to give you quick feet.",
        },
      },
    },
    "GEN.28": {
      guide: {
        heading: "Look closely",
        at: "GEN.26",
        verses: "12-33",
        title: "Another well",
        quote: "At last the LORD has made room for us, and we will be fruitful in the land.",
        read: "Genesis 26 to 28 is mostly remembered for Jacob, who tricks his father and then dreams of a ladder. But it begins with a quieter chapter, the only one that is mainly about Isaac.\nIsaac does well in Gerar, and his neighbors envy him. They fill his father's wells with dirt, and the king asks him to leave. In a dry land, a well is what keeps your family and your animals alive. Isaac moves to the valley and digs again. His men find water, and the local herdsmen say that it's theirs. He digs another well, and they quarrel over that one, too.\nHe names the first one Esek, which means “contention,” and the second one Sitnah, which means “hostility.” Then he moves on and digs a third, and nobody fights him for it. Notice what Isaac does each time, and what he doesn't do. The king himself has said that Isaac is powerful, so he may have had a choice.",
        asks: [
          ["Look closely", "Read Genesis 26:17–22. What does Isaac do after each quarrel?"],
          ["What it means", "What do the names of the three wells tell you about how it felt?"],
          ["Think it through", "How can you tell when to let something go and when to speak up?"],
          ["Compare", "What do James and John want to do about being turned away, and what does Jesus do?"],
          ["Your own life", "Where could you dig another well instead of fighting over this one?"],
          [
            "Pull it together",
            "How can giving up something that is yours be a way of loving your neighbor?",
            "At the end of the chapter, the people who sent Isaac away come to him for peace, and he makes them a feast.",
          ],
        ],
        outside: {
          before: 3,
          title: "Let it go, or talk about it?",
          read: "Jordan Raynor is a Christian author who writes about faith and work. He says that the Bible gives us two good choices when somebody wrongs us. Sometimes it's wise to overlook it, as Proverbs 19:11 says. At other times, the loving thing is to go and talk about it. The hard part is to know which one this is.",
          more: "He suggests three steps. The first is to write down what happened in one sentence, beginning with “I feel a lack of peace with” and the person's name. The second is to pray for wisdom, because God promises to give it (James 1:5). The third is to ask some honest questions. Has it damaged the relationship? Is somebody getting hurt? Does it keep happening? Will I go on thinking about it if I say nothing?\nIf the answer to all of them is no, he says, let it go. And letting go has to be real. He quotes Ken Sande, who has spent years helping Christians make peace, and who calls it “a deliberate decision not to talk about it, dwell on it, or let it grow into pent-up bitterness or anger.”\nThat's different from staying quiet and keeping score. Isaac shows that, too. When the king finally comes to see him, Isaac tells him plainly, “You hated me and sent me away.” Then he feeds him.",
          by: "Jordan Raynor writes books and devotionals for Christians about their daily work.",
          from: [
            {
              who: "Jordan Raynor, November 3, 2024",
              url: "https://www.jordanraynor.com/blog/3-steps-to-decide-if-you-should-overlook-or-address-an-offense",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.9",
          verses: "51-56",
          title: "On to another village",
          read: "Jesus is on His way to Jerusalem, and He knows what is waiting for Him there. He sends messengers ahead to a Samaritan village to find a place to stay. The people won't have Him, because He is going to Jerusalem. Jews and Samaritans had been at odds for a very long time.\nJames and John are furious. “Lord, do You want us to call down fire from heaven to consume them?” they ask. Jesus turns around and rebukes them. He doesn't rebuke the village. Luke ends the story in one short line: “And He and His disciples went on to another village.”",
        },
        side: {
          before: 5,
          title: "Fire, or another village",
          read: "James and John have been insulted, and they want to make somebody pay. They even want God to do it for them. The herdsmen of Gerar have a well that they want, and they fight for it.\nIsaac and Jesus both have the power to do something, and they both walk on. It isn't weakness. Isaac trusts that God has room for him somewhere, and Jesus has more important work to do than to win an argument with a village.\nTheirs is the better response. It leaves the door open. Isaac's enemies end up at his table. And in Acts 8, people in Samaria hear about Jesus and believe, and John is one of the two apostles who are sent to them.",
        },
        live: {
          try: "Pick one argument that you don't need to win this week, and let the other person have the last word.",
          pray: "Ask God for enough trust to believe that He has room for you.",
        },
      },
    },
    "GEN.31": {
      guide: {
        heading: "Look closely",
        at: "GEN.31",
        verses: "1-13",
        title: "Wages changed ten times",
        quote: "And although he has cheated me and changed my wages ten times, God has not allowed him to harm me.",
        read: "Genesis 29 to 31 is a love story, and it's also a story about work and pay. Jacob comes to his uncle Laban with nothing. At first Laban sounds fair. “Just because you are my relative, should you work for nothing?” he asks. “Tell me what your wages should be.”\nThey agree on seven years for Rachel, and at the wedding Laban puts Leah in her place. Jacob, who once fooled his own father, has now been fooled himself. He works seven more years, and then six more for a flock. In that time Laban keeps changing the deal.\nWe often keep our faith in one place and our work in another. This chapter doesn't. It tells us that God was watching the pay. “I have seen all that Laban has done to you,” He says. As you read, notice how Laban treats somebody who can't easily leave, and think about what loving your neighbor looks like on payday.",
        asks: [
          ["Look closely", "Read Genesis 31:4–13. What did Laban do, and what did God see?"],
          ["What it means", "Why do you think God cares about something as ordinary as wages?"],
          ["Think it through", "What do people learn about God from the way a Christian does business?"],
          ["Compare", "What does Boaz do for his workers and for Ruth that Laban doesn't do for Jacob?"],
          ["Your own life", "Who does work for you that you hardly notice?"],
          ["Pull it together", "How can you love your neighbor through your work this week?"],
        ],
        outside: {
          before: 3,
          title: "The people who built it",
          read: "Bob Moore and his wife, Charlee, started a flour mill in Oregon in 1978. It hadn't been a straight road. An earlier business of his had failed, and in 1988 someone set fire to the mill, and he lost it all. He built it up again, and Bob's Red Mill came to sell more than 400 foods.",
          more: "Other companies would have liked to buy it. In February 2010, the week that he turned 81, Moore called his workers together and told them that he was giving the company to them. There were 209 of them. “I don't think there's anybody worthy to run this company but the people who built it,” he said.\nMoore was a Christian, and he didn't keep that apart from his business. He believed in sharing the profits with the workers every month, and he said that the idea came from Scripture. He called his book People Before Profits.\nNot many of us will ever have a company to give away. But most of us have a chance to be fair when nobody would know, to pay on time, to say who really did the work, or to leave a good tip.",
          by: "Bob Moore died in 2024, when he was 94. By then the company belonged entirely to the people who worked there.",
          from: [
            {
              who: "Christine Brozyna, ABC News, February 18, 2010",
              url: "https://abcnews.com/amp/WN/owner-multi-million-dollar-company-hands-business-employees/story?id=9875038",
            },
            {
              who: "Richard Hunt, K-LOVE, February 25, 2020",
              url: "https://www.klove.com/news/Faith/founder-of-bob-s-red-mill-committed-christian-generous-boss-9757",
            },
            {
              who: "Fortune, February 14, 2024",
              url: "https://fortune.com/2024/02/14/who-founded-bobs-red-mill-obituary-bob-moore/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "RUT.2",
          verses: "1-16",
          title: "A good man to work for",
          read: "Boaz owns a field near Bethlehem. When he comes out to see the harvest, he greets his workers first. “The LORD be with you,” he says, and they answer, “The LORD bless you.” Then he notices someone new. She is Ruth, a foreigner and a widow, and she is picking up what the workers leave behind.\nBoaz makes sure that she is safe. He tells the young men not to touch her or to insult her. He tells her to drink from their water, and at mealtime he hands her roasted grain. Then he quietly tells his men to pull some stalks out of the bundles and leave them for her.",
        },
        side: {
          before: 5,
          title: "What can I get, or what can I give?",
          read: "Laban and Boaz are both owners, and both of them have somebody in their field who has come from far away with nothing. Laban asks how much he can get out of Jacob. He even says at the end, “Everything you see is mine!”\nBoaz asks what Ruth needs. The law already said that poor people could gather what was left behind. He does more than the law, and he does it in a way that doesn't embarrass her.\nBoaz is the one to follow. His faith shows up in his field, in how he talks and in what he leaves on the ground. When Jesus says to love your neighbor as yourself, that includes the neighbor who works for you, and the one you work beside.",
        },
        live: {
          try: "Thank someone by name for work that usually goes unnoticed. Tell their boss, too, if you can.",
          pray: "Ask God to help you to be fair in one place where you could get away with less.",
        },
      },
    },
    "GEN.36": {
      at: "GEN.35",
      guide: {
        heading: "Look closely",
        at: "GEN.35",
        verses: "1-7",
        title: "Under the oak",
        quote: "Get rid of the foreign gods that are among you.",
        read: "Genesis 32 to 36 brings Jacob home. He wrestles in the dark and receives a new name. He makes peace with Esau. Then he settles near Shechem, and something terrible happens there to his daughter Dinah, and his sons take a bloody revenge. The family is in danger, and it's a mess.\nThen God speaks. He tells Jacob to go up to Bethel, the place where he once slept on a stone and saw heaven open. Before they leave, Jacob tells everyone to get rid of their foreign gods.\nIt's a surprise to hear that there were any. This is the family that God had been leading all along. We know that Rachel had taken her father's idols and hidden them under her saddle, and it seems that there were others. People gather them up, along with their earrings, and Jacob buries them under an oak tree. As you read, notice when it happens, and what they're getting ready to do.",
        asks: [
          ["Look closely", "Read Genesis 35:1–7. What reasons does Jacob give for going to Bethel?"],
          ["What it means", "Why do you think they had held on to those idols for so long?"],
          ["Think it through", "How can something good become too important to us?"],
          ["Compare", "What do Jacob's family do that the man in Mark 10 can't bring himself to do?"],
          ["Your own life", "What would be the hardest thing for you to put under the oak?"],
          ["Pull it together", "How does letting go of something help us to love God with all our heart?"],
        ],
        outside: {
          before: 3,
          title: "Good things in the wrong place",
          read: "Most of us don't have a statue in the house. The pastor Tim Keller wrote a book about idols, called Counterfeit Gods, for people like us. He said that an idol is “anything more important to you than God.” It doesn't have to be a bad thing. In fact, the better something is, the more likely we are to ask too much of it.",
          more: "Keller wrote about love, money, success and power. Each of them can be good. The trouble begins when we feel that we couldn't go on without it, or that we would do anything to keep it. He also said that some idols are hard to see because everyone around us has the same ones, and they seem normal.\nSo what do we do about them? He didn't think that we could just try harder. He said that an idol can't only be taken out. It has to be replaced, or something else will move in. What we need is a living encounter with God. The answer isn't to love our family or our work less. It's to love God more, so that the good things can go back to being gifts.\nThat is close to what happens in Genesis 35. The family doesn't only bury the idols. They get up and go to meet God.",
          by: "Tim Keller was a pastor and author in New York City who died in 2023. Tim Challies reviewed the book.",
          from: [
            {
              who: "Tim Challies, review of Counterfeit Gods, October 20, 2009",
              url: "https://www.challies.com/book-reviews/book-review-counterfeit-gods-by-tim-keller",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.10",
          verses: "17-27",
          title: "The man who went away sad",
          read: "A man runs up to Jesus and kneels down. He wants to know what he must do to inherit eternal life. He has tried to keep the commandments since he was young. Mark says that Jesus “looked at him, loved him,” and told him the truth. “There is one thing you lack.” He tells him to sell what he owns, give to the poor, and come and follow Him.\nThe man's face falls. He goes away in sorrow, because he is very rich. The disciples ask who can be saved, then. “With man this is impossible,” Jesus says, “but not with God.”",
        },
        side: {
          before: 5,
          title: "Holding on, or handing it over",
          read: "Both of these stories have people in them who want to be close to God, and who are holding something. The man in Mark is sincere. But when Jesus puts His finger on the one thing, he holds on to it, and he goes home sad.\nJacob's household hands theirs over. They don't seem to argue. They give up everything they had been hiding, and they leave it in the ground and walk away from it.\nTheirs is the response to follow, and it's worth seeing why they could do it. Jacob had just reminded them who God was. “He has been with me wherever I have gone.” It's easier to open your hand when you remember who is holding you. And Jesus loved the man in Mark before he answered, and He says that nothing is impossible with God.",
        },
        live: {
          try: "Go one day this week without the thing that you reach for first. Notice when you miss it.",
          pray: "Name one good thing that has become too big. Thank God for it, and give it back to Him.",
        },
      },
    },
    "GEN.41": {
      guide: {
        heading: "Look closely",
        at: "GEN.40",
        verses: "1-23",
        title: "The man who forgot",
        quote: "The chief cupbearer, however, did not remember Joseph; he forgot all about him.",
        read: "Genesis 37 to 41 takes Joseph from his father's house to a pit, to a slave's quarters, to a prison, and at last to Pharaoh's side. Nearly everyone fails him along the way. But look at what he is doing while he waits.\nIn prison, two of the king's men are put in his care. One morning he sees that something is wrong. “Why are your faces so downcast today?” he asks. He has every reason to think only about himself, and he notices them. He listens to their dreams, and he gives God the credit for what they mean.\nThen he asks the cupbearer for one thing. “Please remember me.” The man gets out, he goes back to his good job, and he forgets. Joseph waits two more years. Serving God often looks like this, with small kindnesses that nobody sees. As you read, notice who pays attention, and who doesn't.",
        asks: [
          ["Look closely", "Read Genesis 40:6–15 and 23. What does Joseph do for the two men, and what does he ask for?"],
          ["What it means", "What does it tell you about Joseph that he noticed their faces?"],
          ["Think it through", "Why is it so easy to forget people once we're all right ourselves?"],
          ["Compare", "What does Onesiphorus do for Paul that the cupbearer doesn't do for Joseph?"],
          ["Your own life", "Who has helped you that you've never thanked?"],
          ["Pull it together", "Who could you remember this week, and how?"],
        ],
        outside: {
          before: 3,
          title: "Remembered at Christmas",
          read: "Mary Kay Beard robbed banks. She was angry at life, and she ended up in an Alabama prison with a long sentence. In jail, a church group gave her a Christmas present, and in those years God changed her. She also noticed something. At Christmas, church groups brought the women small things such as soap and toothpaste.",
          more: "Many of the mothers didn't keep them. They wrapped them up and gave them to their children. It was all they had to give.\nBeard got out, and she finished school. Then she went to work for Prison Fellowship, and she was asked to plan a Christmas project. She remembered those mothers. In 1982 she put up trees in two shopping malls, with paper angels on them. Each angel had the name of a child on it, whose mother or father was in prison. People took an angel and bought the gift, and it was given to the child from the parent. That first year, 556 children got presents.\nIt's called Angel Tree, and it's still going. In 2023 it was expected to reach 250,000 children. When children get a gift like that, Beard said, “they know that they are loved and remembered.”",
          by: "Mary Kay Beard told her story to Janet Chismar in 2002.",
          from: [
            {
              who: "Janet Chismar, Crosswalk, December 2002",
              url: "https://www.crosswalk.com/faith/spiritual-life/an-interview-with-angel-tree-founder-mary-kay-beard-1176428.html",
            },
            {
              who: "The Washington Times, December 21, 2023",
              url: "https://m.washingtontimes.com/news/2023/dec/21/fellowships-angel-tree-christmas-program-helps-kee/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2TI.1",
          verses: "15-18",
          title: "The friend who kept looking",
          read: "Paul is in prison in Rome, and he is writing to Timothy. It's a lonely letter. “Everyone in the province of Asia has deserted me,” he says, and he names two of them.\nThen he names somebody else. Onesiphorus had already helped Paul back in Ephesus. When he came to Rome, he could have left Paul alone, because it could be dangerous to be the friend of a prisoner. But he “was unashamed of my chains,” Paul says. “He searched diligently until he found me.” He had often refreshed Paul. Paul never forgot it, and he prays for him and for his whole family.",
        },
        side: {
          before: 5,
          title: "Moving on, or going back",
          read: "The cupbearer wasn't cruel. He got his life back, and he was busy again, and Joseph slipped his mind. When he does remember, two years later, he calls it by its right name. “Today I recall my failures,” he says.\nOnesiphorus had a life, too. He went looking anyway. It took time to find one prisoner in a city as big as Rome, and he kept at it.\nHe is the one to follow. We love our neighbor when we're the ones who remember, after everybody else has gone back to normal. And if you're the one who has been forgotten, look at the line that comes again and again in Joseph's story. “The LORD was with Joseph.” God didn't forget him for a single day.",
        },
        live: {
          try: "Write or call someone who helped you once, and tell them what it meant.",
          pray: "Ask God to bring one forgotten person to your mind. Then ask what you can do for them.",
        },
      },
    },
    "GEN.45": {
      guide: {
        heading: "Look closely",
        at: "GEN.44",
        verses: "18-34",
        title: "“In place of the boy”",
        quote: "Now please let your servant stay here as my lord’s slave in place of the boy.",
        read: "Genesis 42 to 45 is one long scene of recognition, and the turning point is a speech by Judah. To feel its weight, remember where he has been. In chapter 37, when Joseph was in the pit, it was Judah who said, “Come, let us sell him.” He saw his father's grief, and he didn't tell him the truth.\nNow, more than twenty years later, it's happening again. Joseph has had his silver cup hidden in Benjamin's sack. By the governor's order, Benjamin is to stay in Egypt as a slave, and the rest are free to go home. Once again the brothers could leave their father's favorite son behind.\nThis time Judah steps forward. He tells the governor about his father. Then he offers himself. Take me, he says, and let the boy go home. This study compares the man who sold his brother with the man who takes his brother's place. As you read, notice whom he is thinking about.",
        asks: [
          ["Look closely", "Read Genesis 37:26–27 and 44:30–34. How has Judah changed?"],
          ["What it means", "What does Judah see now that he didn't seem to see before?"],
          ["Think it through", "What helps a person to put someone else first when it really costs something?"],
          ["Compare", "How is what Judah offers like what Jesus does, and how is it different?"],
          ["Your own life", "What have you done in the past that you'd like to answer differently now?"],
          ["Pull it together", "What would it look like to lay down something of your own for somebody this week?"],
        ],
        outside: {
          before: 3,
          title: "Four men and four life jackets",
          read: "In February 1943, a ship called the Dorchester was carrying 902 people to a base in Greenland. Just after midnight, a German submarine hit it with a torpedo. The lights went out, and the ship began to sink into freezing water. Four Army chaplains were on board. George Fox was a Methodist, Clark Poling was Dutch Reformed, John Washington was a Catholic priest, and Alexander Goode was a rabbi.",
          more: "They went among the men in the dark. They calmed them, looked after the wounded, and showed them the way out. On deck they opened a locker and handed out life jackets. When the jackets were gone, all four of them took off their own and gave them to four frightened young men.\nMen in the rafts looked back as the ship went down. They saw the chaplains standing with their arms linked, praying and singing. “It was the finest thing I have seen or hope to see this side of heaven,” one of them said. Only 230 people lived.\nBefore he left home, Poling had asked his father to pray for him. “Not for my safe return, that wouldn't be fair,” he said. In 1961 the chaplains were given a special medal that Congress had approved just for them.",
          by: "John Brinsfield wrote this account for the U.S. Army.",
          from: [
            {
              who: "John Brinsfield, U.S. Army, January 28, 2014",
              url: "https://www.army.mil/article/34090/chaplain_corps_history_the_four_chaplains",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.15",
          verses: "9-17",
          title: "“Greater love has no one than this”",
          read: "It's the night before Jesus dies, and He is talking with His disciples. “Love one another as I have loved you,” He says. Then He tells them how far that love goes. “Greater love has no one than this, that he lay down his life for his friends.”\nHe calls them His friends, and He means it. He doesn't treat them like servants who are only told what to do. He has told them everything that He heard from His Father. He chose them, He says, and they didn't choose Him. By the next afternoon He will have done what He was talking about.",
        },
        side: {
          before: 5,
          title: "What will we gain, or take me instead",
          read: "When he was younger, Judah asked, “What profit will we gain?” Joseph was worth twenty pieces of silver to him. He knew that Joseph was his brother, and he even said so, but it didn't stop him.\nIn chapter 44 he doesn't ask what he will gain. He thinks about his father, and he can't bear to hurt him again. He is ready to be a slave for the rest of his life so that Benjamin can go home. That is the Judah to follow, and it's good to know that people can change that much.\nJudah offered, and Joseph didn't let him do it. Jesus offered, and He went through with it. He came from Judah's family, many generations later. What Judah said for one brother, Jesus did for all of us.",
        },
        live: {
          try: "Take someone's place this week in something small, such as a chore, a shift or a long wait.",
          pray: "Thank Jesus for taking your place. Ask Him who needs you to step forward.",
        },
      },
    },
    "GEN.50": {
      guide: {
        heading: "Look closely",
        at: "GEN.50",
        verses: "15-21",
        title: "“Am I in the place of God?”",
        quote: "As for you, what you intended against me for evil, God intended for good,",
        read: "Genesis 46 to 50 closes the first book of the Bible. The whole family moves to Egypt. Jacob blesses his sons, he dies, and they carry him home to be buried. Then the brothers get worried. What if Joseph was only being kind for their father's sake? What if he pays them back now?\nThey send him a message, and they throw themselves down in front of him. He could do whatever he wants with them. Nobody would stop him.\nJoseph cries. Then he says one of the most important things in Genesis. He doesn't say that it wasn't so bad. He calls it evil. He also says that God was working in it for good, to keep many people alive. And he won't take the job of judging them. “Am I in the place of God?” As you read, notice that Joseph tells the truth and shows mercy at the same time.",
        asks: [
          ["Look closely", "Read Genesis 50:15–21. What are the brothers afraid of, and what does Joseph promise them?"],
          ["What it means", "What is the difference between saying that God used something for good and saying that it was good?"],
          ["Think it through", "Can we forgive someone before we feel like it?"],
          ["Compare", "Which of Paul's instructions in Romans 12 do you see in what Joseph does?"],
          ["Your own life", "Is there anyone you're still waiting to see paid back?"],
          ["Pull it together", "What changes when we leave the judging to God?"],
        ],
        outside: {
          before: 3,
          title: "The hand she didn't want to shake",
          read: "Corrie ten Boom and her family hid Jewish people in their home in the Netherlands during the Second World War. They were caught. She and her sister Betsie were sent to a concentration camp called Ravensbrück, and Betsie died there. In 1947, Corrie was speaking about God's forgiveness in a church in Munich. Afterward, a man came toward her, and she knew him. He had been a guard at the camp.",
          more: "He told her that he had become a Christian. He held out his hand and asked her to forgive him. Everything she had just said was true, and she couldn't do it. She stood there. She felt cold.\n“Forgiveness is an act of the will,” she wrote later, “and the will can function regardless of the temperature of the heart.” So she prayed for help. She could lift her hand, she told Jesus. She could do that much. God would have to give her the feeling.\nShe put her hand in his. She said that warmth seemed to flood through her, and she was in tears. “I forgive you, brother!” she cried. She was honest about what came later, too. When some friends hurt her, she had to learn it all over again.",
          by: "Corrie ten Boom told the story of her family in The Hiding Place. She wrote this article in 1972.",
          from: [
            {
              who: "Corrie ten Boom, Guideposts, November 1972",
              url: "https://guideposts.org/?p=21828",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ROM.12",
          verses: "14-21",
          title: "“Overcome evil with good”",
          read: "Paul is writing to Christians in Rome about how to live with people who hurt them. He doesn't say that it will always work out. “If it is possible on your part,” he says, “live at peace with everyone.”\nHe tells them not to pay back evil with evil, and not to take revenge. That belongs to God. “Vengeance is Mine; I will repay, says the Lord.” Then he goes further. If your enemy is hungry, feed him. If he is thirsty, give him something to drink. “Do not be overcome by evil, but overcome evil with good.”",
        },
        side: {
          before: 5,
          title: "Getting even, or getting free",
          read: "The brothers expected Joseph to do what they might have done. All through Genesis, people have been getting even. Lamech brags about revenge. Dinah's brothers destroy a whole town.\nJoseph does what Paul would write about hundreds of years later. He leaves the judging to God. He feeds the men who once sat down to eat while he was in a pit. And he speaks kindly to them.\nHis is the way to follow. It doesn't mean pretending, or going back to a place where you aren't safe. It means that you put down the job of paying them back, because it was never yours. Corrie ten Boom found out that you can begin with your hand, and ask God for the rest.",
        },
        live: {
          try: "Do one quiet kindness for someone who has been unkind to you. Don't tell anyone.",
          pray: "Give God the name of the person who hurt you. Ask Him to be the judge, and ask Him to help you.",
        },
      },
    },
    "EXO.4": {
      guide: {
        heading: "Look closely",
        at: "EXO.4",
        verses: "10-17",
        title: "“Send someone else”",
        quote: "Now go! I will help you as you speak, and I will teach you what to say.",
        read: "Exodus 1 to 4 begins with a people in slavery and ends with a man on his way to help them. God's people are crying out, and He hears them. He finds Moses, who is 80 years old and is looking after his father-in-law's sheep, and He speaks to him from a bush that burns and doesn't burn up.\n“I am sending you to Pharaoh,” God says. Moses has five answers, one after another. Who am I? What is Your name? What if they don't believe me? I'm not a good speaker. And at last, “Please, Lord, send someone else.”\nGod answers every one of them, and His answers are nearly all about Himself. “I will surely be with you.” He never tells Moses that he is more gifted than he thinks. This study compares two people whom God called, one who said “not me” and one who said “send me.” As you read, notice what each of them was looking at.",
        asks: [
          ["Look closely", "Read Exodus 3:11–14 and 4:10–13. What are Moses' reasons, and how does God answer each one?"],
          ["What it means", "Why does God say so much about Himself, and so little about Moses' abilities?"],
          ["Think it through", "What is the difference between being humble and making excuses?"],
          ["Compare", "What has happened to Isaiah just before he says “Send me”?"],
          ["Your own life", "What have you been asking God to give to someone else?"],
          [
            "Pull it together",
            "What is in your hand right now that God could use?",
            "That's what God asked Moses, and all he had was a shepherd's staff.",
          ],
        ],
        outside: {
          before: 3,
          title: "“We can't use you”",
          read: "Gladys Aylward cleaned houses in London. She had left school at 14. When she was in her twenties, she became a Christian, and she was sure that God wanted her in China. A mission agency took her in for training. After three months, they sent her away. She couldn't pass the classes, and they didn't think that she would ever learn Chinese.",
          more: "So she went back to cleaning, and she saved her wages for a train ticket. In October 1932 she left with an old suitcase and about two pounds in her pocket. She crossed Europe and Asia by herself, and she was caught in the middle of a war along the way.\nShe learned to speak Chinese, and to read and write it, too. The local ruler gave her a job as an inspector, to see that girls' feet were no longer being bound. In time, he became a Christian himself. When war with Japan broke out in 1938, a hundred orphaned and abandoned children were in her care. She led them over the mountains to safety. It took twelve days, and the food ran out.\nNo one would have picked her. She had good reasons to say that somebody else should go, and she went.",
          by: "Gladys Aylward was born near London in 1902 and died in 1970.",
          from: [
            {
              who: "Linda Finlayson, Ligonier Ministries, February 1, 2023",
              url: "https://learn.ligonier.org/articles/missionary-gladys-aylward",
            },
            {
              who: "Christian History, issue 19, 1988",
              url: "https://christianhistoryinstitute.org/magazine/article/were-sorry-gladys-but-god-cant-use-you-in-china",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ISA.6",
          verses: "1-8",
          title: "“Here am I. Send me!”",
          read: "Isaiah sees the Lord on a high throne, and angels are calling out, “Holy, holy, holy.” The doorposts shake. Isaiah doesn't feel ready for anything. “Woe is me, for I am ruined,” he says, “because I am a man of unclean lips.” Like Moses, he is thinking about his mouth.\nOne of the angels takes a burning coal from the altar and touches his lips with it. His sin is taken away. Then he hears the Lord ask, “Whom shall I send? Who will go for Us?”\nNobody has told Isaiah that he has to go. He says, “Here am I. Send me!”",
        },
        side: {
          before: 5,
          title: "“Who am I?” or “Here am I”",
          read: "Both men are standing on holy ground, and both of them know that they aren't good enough. That part is true, and it isn't wrong to say it. God isn't angry the first time that Moses asks, or the second. He is patient through four objections. It's when Moses says “send someone else” that His anger burns, and even then He sends Aaron to help.\nIsaiah looks at himself, too, and he's ruined. But when God has forgiven him, he looks up. He doesn't ask where he is being sent, or whether he'll do well.\nHis is the response to follow. We serve the Lord because of who He is and what He has done for us. We don't have to be the right person. Moses went in the end, and he had the best promise anyone could have. “I will surely be with you.”",
        },
        live: {
          try: "Say yes to one small thing this week that you'd usually leave for somebody more able.",
          pray: "Tell God your real reasons for holding back. Then tell Him, “Here am I.”",
        },
      },
    },
    "EXO.7": {
      guide: {
        heading: "Look closely",
        at: "EXO.5",
        verses: "19-23",
        title: "When obeying makes it harder",
        quote: "Lord, why have You brought trouble upon this people? Is this why You sent me?",
        read: "In Exodus 5 to 7, Moses finally does what God has told him to do. He goes to Pharaoh and says, “Let My people go.” And everything gets worse.\nPharaoh says that he doesn't know the LORD, and he won't let them go. He takes away the straw that they need for making bricks, and he wants just as many bricks as before. The foremen are beaten, and they blame Moses.\nSo Moses goes back to God and asks why. He doesn't pretend that he is fine with it. God doesn't scold him. He says, “Now you will see what I will do,” and He gives him a promise for the people. When Moses tells them, they can't even listen, because their spirit is broken. And God sends him to Pharaoh again. Many people have done the right thing and watched it go badly. This study is about giving up, and about going back to God. As you read, notice where Moses takes his complaint.",
        asks: [
          ["Look closely", "Read Exodus 5:19–6:8. What does Moses say to God, and what does God promise?"],
          ["What it means", "How many times does God say “I will,” and why might that matter to Moses?"],
          ["Think it through", "Why are we so quick to think that trouble means we did the wrong thing?"],
          ["Compare", "What does God give Elijah before He gives him anything to do?"],
          ["Your own life", "Where are you tired of doing what is right?"],
          ["Pull it together", "What would it look like to keep serving God without seeing results yet?"],
        ],
        outside: {
          before: 3,
          title: "Six years, and then one",
          read: "Adoniram and Ann Judson sailed from America in 1812. They went to India first, and then on to Burma, to tell people about Jesus. Their first baby was born dead on the ship. Their next child, Roger, lived for about eight months. They learned a hard language, and they told people the good news. For six years, not one person became a Christian.",
          more: "Then, in 1819, there was one. His name was Moung Nau. Judson wrote that he “drank in the truths of the gospel, and gave his heart, we trust, to the Lord Jesus.”\nIt didn't get easy after that. Judson spent two years in prison, and he was tortured there. Ann and their little daughter died of smallpox. He kept working on the Bible in Burmese until it was finished.\nWhen he died in 1850, he knew of 74 churches in Burma. People there still use his Bible today. He couldn't have known any of that in the fifth year, when there was nothing to show for it. All he knew then was who had sent him.",
          by: "Adoniram Judson, a Baptist, was one of the first missionaries sent out from America.",
          from: [
            {
              who: "Jason Duesing, Desiring God, February 11, 2023",
              url: "https://www.desiringgod.org/articles/six-years-no-converts",
            },
            {
              who: "Shiloh Lane and Mary Jane Welch, Baptist Press, October 2, 2012",
              url: "https://www.baptistpress.com/resource-library/news/200-years-later-judsons-mission-still-changing-world-2/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1KI.19",
          verses: "1-18",
          title: "“I have had enough, LORD”",
          read: "Elijah has just seen fire come down from heaven. Then the queen promises to kill him. He runs into the desert, sits under a bush, and asks God to let him die. “I have had enough, LORD.”\nGod doesn't argue. He lets him sleep. An angel wakes him up and gives him warm bread and water, twice. Then he walks a long way to the same mountain where Moses saw the burning bush. God speaks to him there in a still, small voice. Elijah thinks that he is the only one left. God tells him that there are seven thousand others, and He gives him work to do.",
        },
        side: {
          before: 5,
          title: "Walk away, or go back to God",
          read: "Elijah wanted it to be over, and Moses wondered why he had been sent at all. God's servants do get that tired. The Bible doesn't hide it, and it doesn't call them failures.\nLook at where they take it. The foremen in Egypt go to Pharaoh, and he calls them lazy. Moses takes his question to the LORD, and he gets a promise. Even Elijah is talking to God when he says that he's finished.\nThat is what to follow. You don't have to feel brave, and you may need to sleep and eat first. But bring it to Him, and don't walk away from Him with it. “I will bring you out,” He says. The part that belongs to us is to go back in the morning. Loving God with all your heart includes trusting Him on a day like that.",
        },
        live: {
          try: "Do the next small thing in the work that you're tired of. Then rest, and leave the results with God.",
          pray: "Pray like Moses. Ask God your honest “why,” and stay long enough to listen.",
        },
      },
    },
    "EXO.11": {
      at: "EXO.9",
      guide: {
        heading: "Look closely",
        at: "EXO.9",
        verses: "27-35",
        title: "Sorry until the hail stops",
        quote: "When Pharaoh saw that the rain and hail and thunder had ceased, he sinned again and hardened his heart—he and his officials.",
        read: "Exodus 8 to 11 tells about eight of the plagues in Egypt, and it gives the warning before the last one. Frogs, gnats, flies, sickness, hail, locusts and darkness come one after another. \nWatch Pharaoh as you read. He isn't always stubborn. When the frogs come, he asks Moses to pray. When the hail comes, he says, “This time I have sinned.” When the locusts come, he asks for forgiveness. Each time, Moses prays, and the trouble stops. And each time, he refuses again. Exodus says that Pharaoh hardened his heart (8:15), and also that the LORD hardened it (10:20). Christians explain that in different ways.\nHe also tries to bargain. They may go, but not very far. Only the men may go. They may go, but without their animals. This study compares being sorry about the trouble with being sorry enough to change. As you read, notice what Pharaoh does when he feels better.",
        asks: [
          ["Look closely", "Read Exodus 8:8–15 and 9:27–35. What does Pharaoh promise, and when does he break it?"],
          ["What it means", "Moses tells Pharaoh that he still doesn't fear the LORD. How can Moses tell?"],
          ["Think it through", "How can you tell the difference between being sorry and being sorry that you got caught?"],
          ["Compare", "What does Zacchaeus do that shows he has changed?"],
          ["Your own life", "Is there something that you've promised God more than once?"],
          ["Pull it together", "What is one thing that you could make right with somebody this week?"],
        ],
        outside: {
          before: 3,
          title: "He pleaded guilty",
          read: "Chuck Colson was one of the most powerful men in Washington. He worked for President Nixon, and he was known for doing whatever it took to win. In 1973, when the White House was in deep trouble, a friend read to him from a book by C. S. Lewis about pride. Afterward, Colson sat in his car and cried, and he prayed.",
          more: "Many people didn't believe it. A powerful man in trouble had suddenly found God, and it looked too easy. One newspaper writer made fun of him for it.\nThen Colson did something that he didn't have to do. In June 1974, he pleaded guilty to obstructing justice. His own lawyer had told him not to. He had spread damaging information about Daniel Ellsberg, who was facing trial, and he said so in court. He was sentenced to one to three years, and he served seven months. He lost his law license.\nIn prison he read the Bible, and he prayed with other prisoners. When he got out, he didn't forget them. He started Prison Fellowship, and it has taken the good news into prisons all over the world.\nNobody can see into another person's heart. But the change was still there after the trouble was over.",
          by: "Chuck Colson died in 2012. Jonathan Aitken, who wrote about him, had been to prison himself.",
          from: [
            {
              who: "Jonathan Aitken, Christianity Today, 2012",
              url: "https://christianitytoday.com/?p=196700",
            },
            {
              who: "Jenny Rogers, Baptist Press, September 30, 2003",
              url: "https://www.baptistpress.com/resource-library/news/chuck-colsons-life-transformation-chronicled-in-new-bio/",
            },
            {
              who: "Emily Belz, WORLD, read in December 2026",
              url: "https://wng.org/articles/setting-captives-free-1620624155",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.19",
          verses: "1-10",
          title: "“I will repay it fourfold”",
          read: "Zacchaeus is a chief tax collector, and he's rich. The people of Jericho don't like him. He wants to see Jesus, but he is short and the crowd is in the way, so he climbs a tree.\nJesus stops and looks up. “Zacchaeus, hurry down, for I must stay at your house today.” The crowd grumbles, because Jesus is going to eat with a sinner.\nNobody has told Zacchaeus what to do. He stands up and says it himself. He'll give half of what he owns to the poor. If he has cheated anyone, he'll pay back four times as much. “Today salvation has come to this house,” Jesus says.",
        },
        side: {
          before: 5,
          title: "Sorry for the trouble, or ready to change",
          read: "Pharaoh and Zacchaeus both have power, and both have taken from other people. Pharaoh says all of the right words. “I have sinned.” “Forgive my sin.” But he wants the hail to stop, and when it does, he's finished. He bargains to see how little he can give up.\nZacchaeus doesn't bargain. There's no hail falling on his house. Jesus has been kind to him, and it changes what he wants. He starts to work out how much he can give back.\nHis is the way to follow. God heard Pharaoh's cry every time, and He took the trouble away. He is that patient with us, too. But words are where turning around begins. You can tell that it's real when the storm has passed and you're still walking in the new direction.",
        },
        live: {
          try: "Go back to one promise you made to God when things were hard. Do the first part of it today.",
          pray: "Ask God to show you where you've been bargaining with Him. Thank Him for being patient.",
        },
      },
    },
    "EXO.15": {
      guide: {
        heading: "Look closely",
        at: "EXO.14",
        verses: "10-31",
        title: "Between the army and the sea",
        quote: "The LORD will fight for you; you need only to be still.",
        read: "Exodus 12 to 15 is the night that Israel never forgets. Each family brushes the blood of a lamb on its doorframe, and death passes over the house. They leave Egypt so quickly that the bread hasn't had time to rise.\nA few days later, they're camped beside the sea, and they look up. Pharaoh has changed his mind again, and his chariots are coming. There is water in front of them and an army behind them. They're terrified. They tell Moses that they would rather have stayed slaves.\n“Do not be afraid,” Moses says. “Stand firm and you will see the LORD's salvation.” God opens a road where there wasn't one, and on the other side they sing. Three days after that, they're thirsty, and they grumble again. This study compares looking at the trouble with looking at God. As you read, notice what they're looking at each time.",
        asks: [
          ["Look closely", "Read Exodus 14:10–31. What do the people say when they're afraid, and what does Moses answer?"],
          ["What it means", "Moses tells them to be still, and then God tells them to go forward. How can both be true?"],
          ["Think it through", "How do you decide when to act and when to wait for God?"],
          ["Compare", "What do the people of Judah do while they're still in danger?"],
          ["Your own life", "Where do you feel trapped, with no way out that you can see?"],
          ["Pull it together", "What has God already brought you through that could help you trust Him now?"],
        ],
        outside: {
          before: 3,
          title: "The north wind and the broken boiler",
          read: "George Müller took care of orphans in Bristol, England. He ran homes for them, and he prayed for everything they needed. In December 1857, the boiler that kept one of the houses warm began to leak. To mend it, they would have to put out the fire. Then a freezing north wind began to blow, and the house was full of small children.",
          more: "The boiler had to be fixed, and Müller couldn't do anything about the weather. So he asked God for two things. He asked for the wind to change, and he asked that the workers would have “a mind to work.”\nThe wind turned around and blew from the south. And the workmen offered to go on through the night, so that the job would be finished sooner.\nYou can say that the weather changes by itself, and it often does. Müller took it as the answer to his prayer. The repair still had to be done, and people worked hard to do it. What they couldn't do, he had left to God. He was still caring for orphans many years later.",
          by: "Müller, who was born in Prussia, was a leader among the Christians called the Brethren.",
          from: [
            {
              who: "Dan Graves, Christian History, issue 128, 2018",
              url: "https://christianhistoryinstitute.org/magazine/article/even-the-wind-obeyed",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2CH.20",
          verses: "1-24",
          title: "“Our eyes are upon You”",
          read: "Hundreds of years later, a huge army is on its way to attack Judah. King Jehoshaphat is alarmed, and he calls everyone together to pray, even the little children. He reminds God, and maybe himself, of what God has done before. He ends with one of the most honest prayers in the Bible. “We do not know what to do, but our eyes are upon You.”\nGod's answer sounds a lot like the one at the sea. “Stand firm, and see the salvation of the LORD.” In the morning they march out, and the king puts singers in front of the soldiers. They're giving thanks before anything has happened. When they get there, the battle is already over.",
        },
        side: {
          before: 5,
          title: "Singing after, and singing before",
          read: "At the Red Sea, the people see the army and forget everything else. They've just watched God break the power of Egypt, and they don't mention it. They sing when they're safe on the other side, and it's a wonderful song. But three days later there's no water, and the singing has stopped.\nJehoshaphat's people are afraid, too. The difference is where they look. They remember first, and then they ask, and then they sing while the enemy is still there.\nThat's the way to follow. It isn't pretending. “We do not know what to do” is about as plain as you can be. It's telling God the truth about the trouble, and telling yourself the truth about God. He was just as faithful to the people who grumbled. But they missed a good deal of peace along the way.",
        },
        live: {
          try: "Before you ask God for help with something this week, thank Him out loud for one time He helped you before.",
          pray: "Use Jehoshaphat's prayer for whatever you're facing. “I do not know what to do, but my eyes are upon You.”",
        },
      },
    },
    "EXO.18": {
      guide: {
        heading: "Look closely",
        at: "EXO.18",
        verses: "13-27",
        title: "“You cannot handle it alone”",
        quote: "You cannot handle it alone.",
        read: "In Exodus 16 to 18, God's people are free, and they're finding out how much they need. They need food, and God sends manna every morning. They need water, and it comes out of a rock. They need protection from an army. Every time, the LORD provides.\nBut look at Moses. In chapter 17 he stands on a hill with his hands raised, until he is so tired that two friends have to hold them up. In chapter 18 he sits from morning until evening while people line up to have him settle their quarrels.\nHis father-in-law, Jethro, comes for a visit and watches for a day. Then he says it plainly. “What you are doing is not good.” This study compares carrying God's work alone with sharing it. As you read, notice who comes to help Moses.",
        asks: [
          ["Look closely", "Read Exodus 17:8–13 and 18:13–27. Who helps Moses, and how does each of them do it?"],
          ["What it means", "Jethro says that this isn't good for Moses or for the people. How were the people being hurt by it?"],
          ["Think it through", "Why do we hold on to work that others could do?"],
          ["Compare", "What happens in Acts 6 when the apostles let others share the work?"],
          ["Your own life", "Who is wearing themselves out near you?"],
          ["Pull it together", "Which part of the load could you pick up, or hand to somebody else?"],
        ],
        outside: {
          before: 3,
          title: "The man who held the rope",
          read: "In 1792, a few pastors in England started a society to send missionaries. It was like looking down into a deep mine that nobody had explored, one of them said. William Carey was ready to go. “Well, I will go down,” he said, “if you will hold the rope.” The others promised that they wouldn't let go as long as they lived.",
          more: "Carey went to India, and he became famous. Andrew Fuller stayed home and held the rope. He was a pastor in a small town. For more than 21 years, he traveled and spoke, raised the money, chose the new missionaries, and wrote to the ones who were far away. He did it on top of his work at church.\nIt wasn't an easy life. He and his first wife, Sarah, had eleven children, and eight of them died when they were very young. Sarah died, too, two months before the society began.\nFuller kept his promise until he died in 1815. Most people have never heard of him. But Carey couldn't have gone down if nobody had been standing at the top.",
          by: "Both men were Baptists. John Piper is a pastor and author in Minnesota.",
          from: [
            {
              who: "John Piper, Desiring God, May 7, 2019",
              url: "https://desiringgod.org/articles/he-stayed-at-home-to-save-the-world",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.6",
          verses: "1-7",
          title: "Seven people for the job",
          read: "The church in Jerusalem is growing fast, and something has gone wrong. Food is given out every day, but some of the widows are being missed. They're the ones who speak Greek, and people are starting to complain.\nThe twelve apostles could try to do it all themselves. They don't, and they don't brush it off either. They ask the church to choose seven men who are wise and full of the Spirit. Those seven will take care of the food, and the apostles will keep on praying and teaching.\nThe apostles pray and lay their hands on them. And Luke tells us what came of it. “So the word of God continued to spread.”",
        },
        side: {
          before: 5,
          title: "Doing it all, or sharing it",
          read: "Moses isn't being proud. The people come to him, and they need help. It's easy to end up like that. But by evening he's worn out, and there are still people standing in line.\nThe apostles see it sooner. They know what they've been given to do, and they trust others with the rest. More people are cared for, and more people get to serve.\nThat's the way to follow, and in the end it's what Moses does, too. He listens to Jethro and does everything he said. It takes humility to say “I can't do this alone.” God never asked him to. He gave him Aaron and Hur, Joshua and Jethro, and a whole camp full of capable people. He has put people around you, too.",
        },
        live: {
          try: "Offer to do one definite thing for somebody who is carrying too much. Name the thing and the day.",
          pray: "Pray for the people who lead your church. Ask God whose hands you could hold up.",
        },
      },
    },
    "EXO.20": {
      guide: {
        heading: "Look closely",
        at: "EXO.20",
        verses: "1-17",
        title: "Rescued first",
        quote: "I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.",
        read: "In Exodus 19 and 20, Israel comes to Mount Sinai. There is thunder and smoke, and the whole mountain shakes. Then God speaks the Ten Commandments.\nMost of us could name a few of them. It's easy to miss how they begin. Before the first command, there's a sentence that isn't a command at all. “I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.”\nLook at the order. God didn't send Moses to Egypt with a list and tell the people that He would rescue them once they had learned to keep it. He rescued them first. He carried them “on eagles' wings,” and now He shows them how to live as His people. This study compares obeying God so that He'll love us with obeying Him because He already does. As you read, look for what God has done before He asks for anything.",
        asks: [
          ["Look closely", "Read Exodus 19:3–8 and 20:1–17. What has God already done for Israel?"],
          ["What it means", "Which commandments are about God, and which are about other people?"],
          ["Think it through", "How might it change a rule if you know that the one who made it loves you?"],
          ["Compare", "In Ephesians 2, what comes first, and what comes after it?"],
          ["Your own life", "Which commandment do you find it hardest to be glad about?"],
          ["Pull it together", "What would you do differently this week if you obeyed out of thankfulness?"],
        ],
        outside: {
          before: 3,
          title: "Rules or a relationship?",
          read: "You may have heard somebody say that being a Christian isn't about rules, it's about a relationship. Jen Wilkin, who teaches the Bible in Texas, says that we don't have to choose. “Rather than threaten relationship, rules enable it,” she writes. Every good relationship has some, whether anyone has written them down or not.",
          more: "She points to the order in Exodus. God doesn't give the law while Israel is still in Egypt. “How could they serve two masters?” she asks. First He sets them free, and then He teaches them how free people live.\nShe warns about two mistakes. One is to think that we can earn God's favor by keeping the rules. The other is to think that the rules don't matter any more. She says that the law and grace are friends, because they come from the same God.\nAnd she gives a simple reason to love these ten words. Jesus kept every one of them. “To obey the law is to look like Jesus Christ.”",
          by: "Jen Wilkin wrote Ten Words to Live By, a book on the Ten Commandments.",
          from: [
            {
              who: "Jen Wilkin, Crossway, March 31, 2021",
              url: "https://www.crossway.org/articles/we-need-both-rules-and-relationship-with-god/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "EPH.2",
          verses: "1-10",
          title: "By grace, for good works",
          read: "Paul is writing to people who have become Christians. He reminds them of what they were like before. They were dead in their sins, and dead people can't rescue themselves.\n“But because of His great love for us,” he says, God “made us alive with Christ.” It was a gift. Nobody can boast about it. “For it is by grace you have been saved through faith.”\nThen comes the next verse, and we sometimes stop too soon to read it. We are “created in Christ Jesus to do good works, which God prepared in advance.” It's the same order as at Sinai. God saves His people, and then He gives them a good way to live.",
        },
        side: {
          before: 5,
          title: "To be loved, or because we're loved",
          read: "Two people can keep the same commandment for very different reasons. One is afraid. He keeps a careful count, and he never knows if it's enough. When he fails, he wants to hide from God, and when he does well, he looks down on everybody else.\nThe other has been carried out of Egypt. She knows that she couldn't have done it herself. She fails, too, and it makes her sad, but she knows where to go with it. She wants to please the One who came to get her.\nThat is the way to follow. God's commands matter, and He means them. But they were never a ladder for slaves to climb out on. They're the way that His own people live after He has brought them home.",
        },
        live: {
          try: "Read the Ten Commandments aloud. Before each one, say, “God brought me out, and so …”",
          pray: "Thank God for rescuing you before you had done anything to deserve it. Then ask for help with one commandment.",
        },
      },
    },
    "EXO.24": {
      guide: {
        heading: "Look closely",
        at: "EXO.23",
        verses: "1-9",
        title: "Your enemy's donkey",
        quote: "If you see the donkey of one who hates you fallen under its load, do not leave it there; you must help him with it.",
        read: "After the Ten Commandments, Exodus 21 to 24 gets down to everyday life. What if my ox hurts someone? What if a fire that I lit burns up my neighbor's field? What if I borrow an animal and it dies? Some of these laws are hard for us to read today, such as the ones about servants. Many of them come down to one thing. If you caused the harm, you make it right.\nThen, in chapter 23, there's a law about a donkey. It belongs to somebody who hates you. It has fallen down under its load, and you happen to be walking by.\nNobody would blame you if you kept on walking. God says to stop and help. You'd have to work side by side with the very person who can't stand you.\nIn chapter 24, the people promise to do all that God has said, and Moses seals the covenant with blood.\nThis study compares walking past an enemy in trouble with stopping to help. As you read, notice that God doesn't wait for the two of them to make up first.",
        asks: [
          ["Look closely", "Read Exodus 23:1–9. What does God say to do for someone who hates you?"],
          ["What it means", "How might it change two people to lift a load together?"],
          ["Think it through", "What goes through your mind when something goes wrong for a person who has hurt you?"],
          ["Compare", "What does Elisha tell the king to do with the soldiers, and what comes of it?"],
          ["Your own life", "Who have you been walking past?"],
          ["Pull it together", "How does God treat people who are against Him?"],
        ],
        outside: {
          before: 3,
          title: "He couldn't shoot",
          read: "On December 20, 1943, Charlie Brown was flying an American bomber over Germany. He was 21. The plane had been shot to pieces, one of his crew was dead, and others were hurt. A German fighter plane pulled up beside him. The pilot was Franz Stigler. One more bomber would have earned him a high medal.",
          more: "Stigler looked across and saw the wounded men inside. “I saw them and I couldn't shoot them down,” he said later. To him it would have been like shooting at someone in a parachute.\nHe could have been put on trial for letting them go. Instead, he flew next to the bomber until it was out over the sea. Then he saluted, and he turned back. Brown made it to England.\nFor years, Stigler kept it to himself. Brown never forgot it, and in 1986 he started to look for the man who had let him live. Four years later, a letter came from Canada. “All these years I wondered what happened to the B-17,” Stigler wrote.\nThey became close friends, and called each other brothers.\nExodus 23 asks for the same kind of thing. When your enemy's donkey is lying under its load, you don't walk past. Stigler saw an enemy in trouble, and he helped him get home.",
          from: [
            {
              who: "John L. Frisbee, Air Force Magazine, January 1997",
              url: "https://www.airandspaceforces.com/article/valor-when-an-enemy-was-a-friend/",
            },
            {
              who: "Theresa Civantos Barber, Aleteia, October 18, 2020",
              url: "https://aleteia.org/2020/10/18/the-act-of-mercy-in-wwii-that-made-former-enemies-brothers/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.6",
          verses: "18-23",
          title: "Dinner for an army",
          read: "The army of Aram has come to capture the prophet Elisha. God keeps them from seeing where they are, and Elisha leads them right into Samaria, the capital of Israel. When their eyes are opened, they're standing in the middle of their enemies.\nThe king of Israel can hardly believe it. “Shall I kill them? Shall I kill them?” he asks.\nElisha says no. “Set food and water before them, that they may eat and drink and then return to their master.” So the king puts on a great feast for them and sends them home. And the raiders from Aram “did not come into the land of Israel again.”",
        },
        side: {
          before: 5,
          title: "Walking past, or stopping",
          read: "The king of Israel sees his chance to get even. Elisha sees men to be fed and sent home. Because the king listens to Elisha, the raids stop.\nIt doesn't always turn out that way. You may help someone who hates you, and he may go on hating you. The law about the donkey doesn't promise that he'll thank you. It just says to help.\nStopping is still the way to follow. It doesn't mean that what he did was all right, or that you have to put yourself in danger. It means that his trouble isn't your chance to get even. Jesus said it just as plainly. “Love your enemies and pray for those who persecute you” (Matthew 5:44). And it's how God loved us. “While we were still sinners, Christ died for us” (Romans 5:8).",
        },
        live: {
          try: "Do one small, useful thing for somebody you don't get along with. You don't have to tell anyone.",
          pray: "Name the person before God. Ask Him to be good to them, even if you can't mean it yet.",
        },
      },
    },
    "EXO.27": {
      at: "EXO.25",
      guide: {
        heading: "Look closely",
        at: "EXO.25",
        verses: "1-9",
        title: "Every heart that was willing",
        quote: "You are to receive My offering from every man whose heart compels him.",
        read: "In Exodus 25 to 27, Moses is up on the mountain, and God is telling him how to build a tent for worship. There's a gold-covered chest, a table, a lampstand, an altar, and curtains of blue, purple and scarlet. It's a lot of detail, and it's easy to get lost in it.\nSo look at how it starts. Before God says what to build, He says why. “So that I may dwell among them.” He wants to live with His people.\nAnd He says how to pay for it. God made the world, and He doesn't need anybody's gold. He could have told every family what it owed. Instead, Moses is to take gifts from the people whose hearts move them to give. Some would have gold to bring. Others would have goat hair or a bit of oil, and that was on the list, too.\nThis study compares giving because we have to with giving because we want to. As you read, notice how many different kinds of gifts God asks for.",
        asks: [
          ["Look closely", "Read Exodus 25:1–9. What are the people invited to bring, and what will God do with it?"],
          ["What it means", "Why might God want only the gifts that people are glad to give?"],
          ["Think it through", "How can you tell when you're giving because you feel that you have to?"],
          ["Compare", "What is surprising about the way that the Macedonians gave?"],
          ["Your own life", "What do you have that might look too small to give?"],
          ["Pull it together", "What has God given you that makes you want to give something back?"],
        ],
        outside: {
          before: 3,
          title: "A lifetime of laundry",
          read: "Oseola McCarty lived in Hattiesburg, Mississippi, and washed other people's clothes for a living. She lived very simply, and she put her money in the bank. In 1995, she gave $150,000, most of what she had saved, to the University of Southern Mississippi. It was to help students pay for college.",
          more: "She was making her will, and she found out that she had more money than she would ever spend. “I just commenced to thinking I'd give it to the school,” she said.\nHer gift made other people want to give. By 2025, about 1,400 of them had added to it, and the fund had reached a million dollars. It had helped 133 students, and from then on it could help twenty more every year.\nStephanie Bullock Ferguson, who got the scholarship, says, “Nothing's too small. Everything counts.”\nThat's how God asked for gifts in Exodus 25, too. He wanted them from everyone whose heart was willing. Nobody made Oseola McCarty give. She wanted to.",
          from: [
            {
              who: "University of Southern Mississippi, March 7, 2025",
              url: "https://www.usm.edu/news/2025/release/oseola-mccarty.php",
            },
            {
              who: "Oseola McCarty, interview with Shana Walton, February 22, 1996",
              url: "https://history.hanover.edu/courses/excerpts/227mccarty.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2CO.8",
          verses: "1-9",
          title: "They begged to give",
          read: "Paul is collecting money for Christians who are in need. He writes to the church in Corinth about some other churches, up north in Macedonia.\nThose churches were very poor, and they were going through terrible trouble. Nobody would have expected much from them. But they gave as much as they could, and then more. They pleaded with Paul to let them help. He says that they “gave themselves first to the Lord.”\nPaul won't order the Corinthians to do the same. “I am not giving a command,” he says. Instead he reminds them of Jesus, who was rich and became poor for them.",
        },
        side: {
          before: 5,
          title: "Have to, or want to",
          read: "You can make people give. A tax does it, and so does guilt. But as soon as nobody is looking, that kind of giving stops.\nGod asks for something else at Sinai, and He gets it from the churches in Macedonia. They give because they're glad. It isn't about having plenty. The Macedonians were poor, and the people at Sinai had been slaves only a few months before.\nBeing glad to give is the way to follow. If you don't feel it, you don't have to pretend. Start where Paul starts, with what Jesus gave. God came to live among His people in a tent made from their gifts. Later He came closer still, and that time the gift was His own Son. When we remember that, giving starts to feel like saying thank you.",
        },
        live: {
          try: "Give something this week that nobody asked you for. It can be small.",
          pray: "Hold out your hands, open. Thank God for what He has put in them, and ask Him what it's for.",
        },
      },
    },
    "EXO.31": {
      guide: {
        heading: "Look closely",
        at: "EXO.28",
        verses: "9-30",
        title: "Names over his heart",
        quote: "Whenever Aaron enters the Holy Place, he shall bear the names of the sons of Israel over his heart",
        read: "In Exodus 28 to 31, God tells Moses how to make the special clothes for the priests, how to set them apart for their work, and how they'll serve Him in the tent. It's a long list. There is gold, blue and purple cloth, and little bells along the bottom of a robe.\nSlow down when you come to the stones. Aaron will wear two on his shoulders, and the names of Israel's twelve tribes are cut into them. On his chest he'll wear twelve more, with one name on each. When he goes in to stand before God, he doesn't go alone. He carries everyone's name with him, over his heart.\nThey weren't all easy people to carry. In chapter 32, they'll make a golden calf.\nThis study compares seeing people as a crowd with carrying them by name. As you read, notice where the names are, and what they're for.",
        asks: [
          ["Look closely", "Read Exodus 28:9–30. Where are the names, and what does God say that they're for?"],
          ["What it means", "What is the difference between praying for “everyone” and praying for someone by name?"],
          ["Think it through", "What makes it easy to stop seeing people one at a time?"],
          ["Compare", "Zion thinks that God has forgotten her. What does He say, and where has He written her?"],
          ["Your own life", "Whose names would be on your stones?"],
          [
            "Pull it together",
            "Hebrews 7:25 says that Jesus “always lives to intercede” for those who come to God through Him. What does it mean to you that He carries your name?",
          ],
        ],
        outside: {
          before: 3,
          title: "The scrapbook",
          read: "In the winter of 1938, a young man named Nicholas Winton went to Prague. There were camps there full of families who had run away from the Nazis. A friend had asked him to come and see. He started to take down the names of children whose parents wanted to get them out.",
          more: "Winton went home to London and kept his job. The rest of his time went into getting those children out. He raised money, and he found families in Britain who would take them in. Other people were working hard in Prague, too. Between March and August of 1939, eight groups of children left the city. About 669 of them reached Britain safely.\nThen the war began, and it was over. Most people never knew what he had done. In 1988, almost fifty years later, his wife Grete found an old scrapbook. It had the children's names in it, and their pictures.\nThat's what connects him to Exodus 28. Aaron carried the names of Israel over his heart, so that each tribe was remembered. Winton needed a home for every single child, so he had to know them by name, too.",
          from: [
            {
              who: "United States Holocaust Memorial Museum, last edited September 30, 2026",
              url: "https://encyclopedia.ushmm.org/content/en/article/nicholas-winton-and-the-rescue-of-children-from-czechoslovakia-1938-1939",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ISA.49",
          verses: "13-18",
          title: "Written on His hands",
          read: "God's people have been through terrible things. Their city, Zion, is speaking here as if she were a person. “The LORD has forsaken me,” she says. “The Lord has forgotten me!”\nGod answers with a question. Can a mother forget the baby that she's nursing? Even if she could, He says, “I will not forget you!”\nThen He says something that you can almost see. “Behold, I have inscribed you on the palms of My hands.” Aaron had the names on stones, and he could take them off. God says that His people are written on Him.",
        },
        side: {
          before: 5,
          title: "A crowd, or a name",
          read: "It's easier to care about “people” in general. It doesn't cost very much. A name is different. When you know someone's name, you begin to wonder how they are.\nGod told Aaron to take the names in with him every time, so that they'd be remembered before Him. And God Himself says that He doesn't forget even one.\nThat's the way to follow. We can't carry everybody, and He hasn't asked us to. We can carry a few people by name, before God and in what we do. And we're being carried, too. Aaron grew old and died, but Jesus “lives forever,” and He's praying for us now. When you feel like one face in a very big crowd, remember that He knows which one you are.",
        },
        live: {
          try: "Write five names on a card, and keep it somewhere close to you this week.",
          pray: "Say each name slowly to God, and ask for one thing for each person. Then add your own.",
        },
      },
    },
    "EXO.34": {
      guide: {
        heading: "Look closely",
        at: "EXO.32",
        verses: "7-14",
        title: "Standing up for the guilty",
        quote: "But Moses sought the favor of the LORD his God",
        read: "Exodus 32 to 34 is one of the saddest parts of the story, and one of the kindest. Moses is up on the mountain with God, and it's taking a long time. The people get tired of waiting. They ask Aaron for a god that they can see, and he makes them a calf out of gold. Only weeks before, they'd promised to obey.\nGod is angry, and He tells Moses about it. Moses pleads for them, and God relents. He doesn't destroy them (32:14). Then Moses goes down and sees it for himself, and he is angry, too. He breaks the stone tablets. About three thousand people die that day, and later there's a plague. It's hard to read, and the Bible doesn't hide it. Sin is serious.\nBut listen to Moses in between. He doesn't say that they aren't so bad. He says, “Oh, what a great sin these people have committed!” And then he asks God to forgive them.\nThis study compares walking away from guilty people with standing before God for them. As you read, notice what Moses is willing to give up.",
        asks: [
          ["Look closely", "Read Exodus 32:7–14 and 32:30–32. What does Moses ask God for, and what reasons does he give?"],
          ["What it means", "What does it take to say that something is a great sin, and still ask for mercy?"],
          ["Think it through", "Whom do we find it hardest to pray for, and why?"],
          ["Compare", "What does Jesus ask His Father for on the cross, and for whom?"],
          ["Your own life", "Who has stood up for you when you were in the wrong?"],
          ["Pull it together", "Read Exodus 34:6–7. How does God describe Himself after all of this?"],
        ],
        outside: {
          before: 3,
          title: "The chaplain at Nuremberg",
          read: "After the Second World War, the men who had led Nazi Germany were put on trial in the city of Nuremberg. The army asked Henry Gerecke to be a pastor to them. He was a Lutheran preacher from St. Louis, and two of his sons had been serving in the army. He thought and prayed about it for a long time. Then he said yes.",
          more: "Fifteen of the prisoners were Protestants, and he went to see them in their cells. He didn't tell them that what they'd done was all right. When Hermann Goering asked for communion without believing in Jesus, Gerecke told him no. He gave it only to those who, as far as he could tell, were truly sorry and trusted in Christ.\nThere was a rumor that he might be sent home. So the prisoners wrote a letter to his wife, Alma, and asked her to let him stay. “We simply have come to love him,” they said. He stayed. He walked to the gallows with some of them, and he prayed with them there.\nAfterward, some people thought that he should never have gone to those men at all. It's not hard to understand why. Only God knows what was in their hearts at the end.\nIn Exodus 32, Moses did something like this. He was angry about the people's sin, and he still went back up to ask God to forgive them (32:30–32). Both men told the truth about the guilt, and stayed.",
          from: [
            {
              who: "Daria Labinsky, National Archives, May 20, 2014",
              url: "https://text-message.blogs.archives.gov/2014/05/20/the-chaplain-at-nuremberg/",
            },
            {
              who: "Kimberly Winston, The Christian Century, August 25, 2014",
              url: "https://www.christiancentury.org/article/2014-08/how-american-pastor-ministered-nazis-nuremberg",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.23",
          verses: "32-43",
          title: "“Father, forgive them”",
          read: "Jesus is nailed to a cross between two criminals. The soldiers are throwing dice for His clothes. The leaders are laughing at Him. “Let Him save Himself,” they say.\nHe prays for them. “Father, forgive them, for they do not know what they are doing.”\nOne of the criminals makes fun of Him, too. The other one says that the two of them are getting what they deserve, and that Jesus has done nothing wrong. Then he asks, “Jesus, remember me when You come into Your kingdom!”\nThere's nothing left that this man can do to make up for his life. Jesus tells him, “Today you will be with Me in Paradise.”",
        },
        side: {
          before: 5,
          title: "Walking away, or standing between",
          read: "Moses had every reason to walk away. God had even offered to start over with him. He could have been the father of a great nation. Instead, he goes back up the mountain and asks God to forgive the people. If not, he says, “please blot me out of the book that You have written.”\nGod tells him no. Moses can't take their place. But many years later, Jesus could, and He did.\nStanding before God for guilty people is the way to follow. It doesn't mean that we call wrong right, or that nobody has to face what they've done. It means that we don't stop hoping. We aren't anyone's judge. We can ask God to have mercy, because we know how much we've needed it.",
        },
        live: {
          try: "Speak kindly about somebody whom everyone else has given up on.",
          pray: "Pray for one person whom you find it hard to forgive or to feel sorry for. Then read Exodus 34:6 out loud.",
        },
      },
    },
    "EXO.37": {
      at: "EXO.36",
      guide: {
        heading: "Look closely",
        at: "EXO.35",
        verses: "20-29",
        title: "What they had in their hands",
        quote: "And all the skilled women whose hearts were stirred spun the goat hair.",
        read: "In Exodus 35 to 37, the work on God's tent begins. After the golden calf, this is a fresh start. Moses tells everyone what is needed, and he says that anyone whose heart is willing may bring something.\nThey all go home, and then they come back. Some of them bring gold, or gemstones, or purple cloth. Others bring wood. Some women know how to spin, so they sit down and spin. They make blue and purple yarn, and they spin the rough hair of goats.\nThe goat hair won't be seen very much. It goes over the beautiful curtains, and then two more covers go on top of it (26:7–14). The Bible takes time to tell us about the women who made it anyway.\nThis study compares thinking that what we have is too small with bringing it to God. As you read, notice how many different kinds of gifts there are.",
        asks: [
          ["Look closely", "Read Exodus 35:20–29. What do people bring, and what does the Bible say about their hearts?"],
          ["What it means", "Why do you think the Bible tells us about the goat hair as well as the gold?"],
          ["Think it through", "What makes us think that our gift is too small to matter?"],
          ["Compare", "In John 6, what does Andrew say about the boy's lunch, and what does Jesus do with it?"],
          ["Your own life", "What can you do with your hands, or your time, that could help somebody?"],
          ["Pull it together", "God could have made the tent by Himself. What does it tell you about Him that He let the people help?"],
        ],
        outside: {
          before: 3,
          title: "Four thousand quilts",
          read: "Charlotte Kirkegaard is 94, and she lives in Iowa. She started making quilts in the 1960s, when her husband was a pastor. The basement of their house was so full of cloth that it was called the “quilt factory.” The quilts are for people whom she has never met. Her family thinks that she has made about 4,000 of them.",
          more: "When she was at her busiest, she finished a quilt or more every day. People gave her the cloth. When she was running low, she did what she always did. “I pray for fabric,” she says.\nThe quilts go to Lutheran World Relief, along with thousands more from other churches. In 2025, almost 320,000 of them were sent to 15 countries. Some went to a refugee camp in the Democratic Republic of Congo, and some went to people here in the United States who had been through a disaster.\n“I think about how these go to so many places people will never travel to,” she says.\nThe women in Exodus 35 did the same thing. They spun goat hair, because that was what they knew how to do. A skill can be a gift, whether it's spinning or sewing.",
          from: [
            {
              who: "Lutheran World Relief, 2026",
              url: "https://lwr.org/blog/2026/charlotte-kirkegaards-quilting-journey-finding-purpose-through-serving-others",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.6",
          verses: "1-13",
          title: "Five loaves and two fish",
          read: "A huge crowd has followed Jesus, and they're hungry. Philip does the math. Even eight months' pay wouldn't buy enough bread for everyone to have a bite.\nAndrew has found a boy with some food, five small loaves and two fish. “But what difference will these make among so many?” he asks.\nJesus doesn't say that it's too little. He takes it, gives thanks, and passes it around. About five thousand men eat, and everybody has as much as they want. When they pick up what is left, there are twelve baskets full. We're never even told the boy's name.",
        },
        side: {
          before: 5,
          title: "What difference will it make?",
          read: "Andrew's question is a very natural one. We look at how much is needed, and we look at what we've got, and we'd rather not embarrass ourselves.\nThe women with the goat hair didn't have any gold, as far as we're told. They had a skill, and they used it. The boy had his lunch. God used both of them.\nTheirs is the way to follow. He isn't asking us to bring what somebody else has. He asks for what's in our hands, and for a willing heart, and He takes care of what happens after that. We may never see where it ends up. That's all right. The priests who served God in that tent stood under a roof that somebody's grandmother may have spun.",
        },
        live: {
          try: "Make, cook, mend or write something this week, and give it away.",
          pray: "Hold out your hands, and look at them. Ask God what He would like to do with them today.",
        },
      },
    },
    "EXO.40": {
      guide: {
        heading: "Look closely",
        at: "EXO.40",
        verses: "16-38",
        title: "God comes to stay",
        quote: "Then the cloud covered the Tent of Meeting, and the glory of the LORD filled the tabernacle.",
        read: "Exodus 38 to 40 is the end of the book. The last pieces are finished, and everything is counted. The priests' clothes are sewn. Moses looks over all the work, and he blesses the people who did it. Then, on the first day of a new year, he puts the tent up.\nAnd God comes. The cloud covers the tent, and His glory fills it, so that even Moses can't go in.\nRemember what God said before any of it was made. “I will dwell among the Israelites and be their God” (29:45). That's why He brought them out of Egypt. He wasn't looking for a building. He wanted to live with them, right there in the middle of the camp, with the cooking fires and the crying babies.\nThis study compares keeping God in one special place with living every day in His company. As you read, notice where the cloud is, and when.",
        asks: [
          ["Look closely", "Read Exodus 40:16–38. What happens when the work is finished, and what does the cloud do after that?"],
          ["What it means", "What does it tell you about God that He wanted His tent in the middle of the camp?"],
          ["Think it through", "When do you find it easy to forget that God is with you?"],
          ["Compare", "John writes that Jesus “made His dwelling among us.” How is that like Exodus 40, and what is new?"],
          ["Your own life", "Which ordinary part of your day could you spend with God?"],
          ["Pull it together", "Exodus starts with slaves crying out, and it ends like this. What has God shown you about Himself along the way?"],
        ],
        outside: {
          before: 3,
          title: "God in the kitchen",
          read: "In the 1600s there was a cook named Lawrence in a monastery in Paris. He had been a soldier, and he had been hurt. He didn't even like kitchen work. But he decided to do every small thing out of love for God, and to talk with Him all through the day. After he died, people put his letters and some of his talks into a little book.",
          more: "Christians of many kinds still read it. It's called The Practice of the Presence of God.\nLawrence didn't think that he had to go somewhere quiet to be with God. “The time of business does not with me differ from the time of prayer,” he said. In the middle of all the noise, with several people calling for different things at once, he was as calm as if he were on his knees.\nIt hadn't always been easy. The book says that his first ten years were hard ones. When he noticed that his mind had wandered, he just came back to God and went on.\nAt the end of Exodus, Israel could see the cloud over God's tent every day, wherever they went. Lawrence couldn't see anything over his kitchen. But he believed the same thing, that God was right there with him.",
          from: [
            {
              who: "Brother Lawrence (died 1691), The Practice of the Presence of God",
              url: "https://www.gutenberg.org/ebooks/5657",
            },
            {
              who: "Christianity Today, August 8, 2008",
              url: "https://www.christianitytoday.com/history/people/innertravelers/brother-lawrence.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.1",
          verses: "9-18",
          title: "He lived among us",
          read: "John wants us to know who Jesus is. He's the One through whom the world was made, and He came into it. Many people didn't know Him. But to everyone who received Him, He gave the right to become children of God.\nThen John says, “The Word became flesh and made His dwelling among us. We have seen His glory.” The word that he uses for “made His dwelling” has a tent in it. It's as if he said that God had pitched His tent with us.\nIn Exodus, the glory was so great that Moses couldn't go in. In Jesus, people could see Him, sit down at the table with Him, and touch His hand.",
        },
        side: {
          before: 5,
          title: "A place to visit, or a life together",
          read: "It's easy to think of God as someone we go and see. We do it on Sunday, or when we're in trouble, and then we go home.\nExodus ends in another way. The cloud is there by day, and the fire is there by night, “in the sight of all the house of Israel through all their journeys.” When it moves, they move. God isn't waiting at the end of the road. He's walking it with them.\nLiving every day in His company is the way to follow. We still need to come together and worship, just as Israel did. But He doesn't stay behind when we leave. Through Jesus, God came nearer than the cloud ever was, and those who belong to Him are never without Him. That's true in the kitchen, too.",
        },
        live: {
          try: "Choose one chore, and do it for God today, start to finish.",
          pray: "Stop three times today, wherever you are, and say, “You're here.”",
        },
      },
    },
    "LEV.3": {
      at: "LEV.1",
      guide: {
        heading: "Look closely",
        at: "LEV.1",
        verses: "1-17",
        title: "Something that costs",
        quote: "When any of you brings an offering to the LORD, you may bring as your offering an animal from the herd or the flock.",
        read: "Leviticus begins with God calling to Moses from the tent. His people live around Him now, and He tells them how to come near.\nThe first three chapters are about gifts. In chapter 1 there's the burnt offering, when the whole animal is given to God. In chapter 2 there's grain, made into bread or cakes with oil and salt. In chapter 3 there's the peace offering, and only part of that one is burned.\nIt can be hard to read. Animals die, and there's a lot of blood. God takes sin seriously, and coming near to a holy God wasn't a small thing.\nNotice what kind of animal they bring. It has to be “without blemish.” For a family that lived on its animals, that was a real gift. Nobody could clear out the ones that they didn't want and call it worship.\nThis study compares giving God what we have left over with giving Him something that costs us. As you read, look for the words that tell you how good each gift had to be.",
        asks: [
          ["Look closely", "Read Leviticus 1:1–17. What does the person who brings the animal do, and what do the priests do?"],
          ["What it means", "What do you think God wanted His people to learn from bringing an animal with nothing wrong with it?"],
          ["Think it through", "What's the difference between a gift that costs you something and one that doesn't?"],
          ["Compare", "In 2 Samuel 24, what does Araunah offer to David, and why does David say no?"],
          ["Your own life", "What does God most often get from you, the first of your day or what's left at the end?"],
          ["Pull it together", "How does what we give show what we love?"],
        ],
        outside: {
          before: 3,
          title: "The man who kept ten percent",
          read: "R. G. LeTourneau built giant machines for moving earth. By his account, his company made more than half of the earthmoving equipment that was used in combat in World War II. His motto was “God is my partner.”",
          more: "When he was a young man, he told his pastor that he wanted to do more for God. The pastor told him, “God needs businessmen too.”\nIt didn't start out well. At about the time he got married, he was 100,000 dollars in debt from a job that had gone wrong.\nLater on, the business grew, and he and his wife, Evelyn, turned the usual numbers around. Many Christians give ten percent and live on ninety. The LeTourneaus became known for giving away ninety percent and living on ten. The money went to Bible schools, camps and missions, and they started the school that is now LeTourneau University in Texas.\nMost of us could never do that, and God doesn't ask everyone to. But in Leviticus 1 to 3, people brought God an animal without a flaw, and not the one they could easily spare. His story leaves us with the same question. Do we give God our best, or what's left?",
          from: [
            {
              who: "Tim Challies, October 20, 2013",
              url: "https://www.challies.com/articles/the-philanthropists-r-g-letourneau",
            },
            {
              who: "LeTourneau University library exhibit, read December 2026",
              url: "https://letu.edu/library/exhibit/panel-faith.html",
            },
            {
              who: "Emma Perley, WORLD Radio, September 2, 2024",
              url: "https://wng.org/podcasts/history-book-a-talent-for-building-machinery-1725068652",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.24",
          verses: "17-25",
          title: "David pays for it",
          read: "King David has sinned by counting his fighting men, and a plague has come on the people. A prophet tells him to build an altar on a piece of ground that belongs to a man named Araunah.\nDavid goes to buy it. Araunah bows, and he wants to give him everything. Here's the ground, he says. Here are the oxen, and here's wood for the fire. It won't cost the king a thing.\n“No,” David says. “I insist on paying a price, for I will not offer to the LORD my God burnt offerings that cost me nothing.” He pays fifty shekels of silver, and he builds the altar. God answers, and the plague stops.",
        },
        side: {
          before: 5,
          title: "What's left over, or what it costs",
          read: "David had a good excuse. The gift was free, it was offered kindly, and nobody would have blamed him for taking it.\nBut he knew that it would have been Araunah's gift, and not his own. He wanted to bring something that came from him.\nHis is the way to follow. We aren't buying anything from God. We couldn't. He loved us first, and the gift that takes away our sin is one that He gave Himself. But love doesn't look for the cheapest thing in the store. It might cost you an hour of sleep, or a Saturday, or some money that you'd planned to use another way. God sees what it cost, even when it looks small to everyone else.",
        },
        live: {
          try: "Give God something this week before you give it to anything else, such as the first ten minutes of your day.",
          pray: "Thank Jesus for what He gave for you. Then ask Him what He'd like you to bring.",
        },
      },
    },
    "LEV.7": {
      guide: {
        heading: "Look closely",
        at: "LEV.5",
        verses: "1-13",
        title: "A handful of flour",
        quote: "In this way the priest will make atonement for him for any of these sins he has committed, and he will be forgiven.",
        read: "Leviticus 4 to 7 is about what to do when you've sinned. There's an offering for a priest, one for the whole nation, one for a leader, and one for “the common people.” Nobody is too important to need it.\nAgain and again you'll read the same words. “And he will be forgiven.”\nIn chapter 6, someone who has cheated his neighbor has to give it all back, and add a fifth. Loving God and treating your neighbor right go together. Chapter 7 has rules for the priests, and for a meal of thanks.\nBut look at chapter 5. If you can't afford a lamb, you may bring two birds. If you can't afford two birds, you may bring some flour. It isn't much, and God takes it. The poorest person in the camp goes home just as forgiven as the richest.\nThis study compares help that is only for people who can pay with mercy that makes room for everyone. As you read, notice every time that you see the words “cannot afford.”",
        asks: [
          ["Look closely", "Read Leviticus 5:1–13. What different offerings may people bring, and what is the same for all of them at the end?"],
          ["What it means", "What does it show you about God that He thought ahead about the people who had very little?"],
          ["Think it through", "What does it do to a person to be told that something good isn't for people like them?"],
          ["Compare", "What do Mary and Joseph bring to the temple in Luke 2, and what does that tell you about their family?"],
          ["Your own life", "Who might feel that they can't afford to come to your church, your table or your home?"],
          ["Pull it together", "How do these chapters bring loving God and loving our neighbor together?"],
        ],
        outside: {
          before: 3,
          title: "The five-dollar doctor",
          read: "In 1955, Dr. Russell Dohner opened his office in the little town of Rushville, Illinois. A visit cost two dollars. Years later he raised it to five, so that he could pay his nurses. Then he left it there for the rest of his working life.",
          more: "He saw patients every day of the week. Nobody needed an appointment. You came in, sat down and waited your turn, and it was five dollars whether or not you had insurance. Sometimes he paid for a patient's care out of his own pocket.\nHis nephew remembers a woman from another town who needed him at half past midnight. She drove in, and he saw her.\nHe could do it because most of his income came from a family farm. When a reporter asked him about it, he said that if there were things he could do for people, “that's what I'm here for.”\n“Money isn't the object,” he once said. “Taking care of people is my job – and I love it.”\nHe worked there for 59 years.\nLeviticus 5 keeps the price low, too. If a person couldn't afford a lamb, two birds would do, and if not, a little flour. God set a price that even the poorest person could pay, so that nobody was kept away.",
          from: [
            {
              who: "Rich Egger, Tri States Public Radio, October 1, 2024",
              url: "https://www.nprillinois.org/2024-10-01/leave-a-legacy-of-good-exhibit-remembers-rushvilles-5-doctor",
            },
            {
              who: "Dean Reynolds, CBS News, November 19, 2012",
              url: "https://www.cbsnews.com/news/doctors-visit-costs-just-5-in-illinois-town",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.2",
          verses: "21-24",
          title: "Two birds",
          read: "Jesus is a few weeks old. Mary and Joseph carry Him to the temple in Jerusalem to present Him to the Lord. The law says that a new mother should bring a lamb and a bird. But if she can't afford a lamb, she may bring two birds instead (Leviticus 12:8).\nLuke tells us what this family brought. It was the sacrifice of “a pair of turtledoves or two young pigeons.”\nSo God's own Son was carried into God's house by people who brought the offering of the poor. The law that made room for them had been waiting there for hundreds of years.",
        },
        side: {
          before: 5,
          title: "If you can pay, or whoever you are",
          read: "Most doors have a price on them, even when nobody says it out loud. You need the right clothes, or enough money, or a family that people know.\nGod made a way in for the person with a handful of flour. And when His Son came, He came in by that same door.\nThat's the way to follow. We can look at what we're part of, and ask who can't afford it. It may not be about money. It may be the way that we talk, or how quickly we look past somebody new. We can't open every door. But we can open ours, because Somebody opened His to us. None of us could have paid for it.",
        },
        live: {
          try: "Make something easier for someone this week without being asked. Give a ride, cover a cost, or save them a seat.",
          pray: "Thank God that His forgiveness was never only for people who had enough. Ask Him to show you who is standing outside.",
        },
      },
    },
    "LEV.10": {
      guide: {
        heading: "Look closely",
        at: "LEV.8",
        verses: "1-13",
        title: "Love that listens",
        quote: "So Aaron and his sons did everything the LORD had commanded through Moses.",
        read: "Leviticus 8 to 10 is about the first priests. For seven days Aaron and his sons are washed, dressed, anointed and taught. Then Aaron makes the offerings for the first time. God's glory appears, and the people shout for joy and fall facedown.\nRight after that, two of his sons bring fire that God didn't ask for. Fire comes out from the LORD and consumes them. It's a shock. The chapter doesn't say what was in their hearts, only that it was “contrary to His command.”\nWhat are we to do with a story like this? It helps to know what the priests were for. They stood between God and the people. They made the offerings, and they taught everyone else what God had said. If they made up their own way, the people couldn't know Him truly, and lives were at stake.\nThis study compares giving God what we feel like giving with listening to what He asks. As you read, notice how much care Moses takes with every step.",
        asks: [
          ["Look closely", "Read Leviticus 8:1–13. What does Moses do for Aaron and his sons before they do anything for God?"],
          ["What it means", "What reason does God give in Leviticus 10:10–11 for asking the priests to be so careful?"],
          ["Think it through", "When someone you love asks for one thing and gets another, what does it say to them?"],
          ["Compare", "What does Jesus say in John 14 about love and His commands, and what does He promise?"],
          ["Your own life", "What has God clearly asked of you, and what have you been offering Him instead?"],
          ["Pull it together", "How would you explain to a friend that obeying God can be a way of loving Him?"],
        ],
        outside: {
          before: 3,
          title: "One page that saved lives",
          read: "Surgeons spend years in training. Would it help them to read out a checklist? Eight hospitals tried it, from Seattle to New Delhi to a small town in Tanzania. The list was one page long, and it took only a few minutes. The team stopped to go through it three times: before the patient went to sleep, before the first cut, and before the patient left the room.",
          more: "They followed 7,688 patients in all, before the list and after. The number of people who died after a big operation went from about 15 in a thousand to 8 in a thousand. Serious problems dropped by more than a third.\n“The results are startling,” said Dr. Atul Gawande, who helped to lead the study.\nThese were good doctors. They knew how to operate. The list was there for the ordinary things that a busy, skilled person can skip on a normal day.\nLeviticus isn't a checklist for surgery, and God isn't a hospital. But the study shows something that we often forget. When a life is in your hands, going step by step isn't cold. It's one of the ways to care for someone. A nurse who checks your name twice is being kind to you.",
          from: [
            {
              who: "Harvard Gazette, January 14, 2009",
              url: "https://news.harvard.edu/gazette/story/2009/01/surgical-safety-checklist-drops-deaths-and-complications-by-more-than-one-third/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.14",
          verses: "15-24",
          title: "If you love Me",
          read: "It's the night before Jesus dies, and He's saying goodbye to His friends. “If you love Me, you will keep My commandments,” He tells them.\nHe doesn't say it like a boss. In the same breath He promises them a Helper, the Holy Spirit, who will be with them forever. “I will not leave you as orphans,” He says.\nOne of them asks Him a question, and He says it again. The person who loves Him will keep His word. Then He adds something wonderful. “My Father will love him, and We will come to him and make Our home with him.” Obeying and being close to God go together here. You can't pull them apart.",
        },
        side: {
          before: 5,
          title: "What I'd like to give, or what He asks",
          read: "Think of someone who never listens to you, but brings you flowers. The flowers are nice. But after a while you'd trade them all for being heard.\nNadab and Abihu brought God something, but it wasn't what He had said. Jesus shows us a different kind of love. It listens first. He lived that way Himself. In John 14:31 He says that He does what the Father has commanded, so that the world will know that He loves the Father.\nHis is the way to follow. We don't obey so that God will start to love us. He washed the priests and dressed them before they ever lit a fire. We obey because He has been good to us, and because His words keep us, and the people around us, safe.",
        },
        live: {
          try: "Ask someone you love, “What would help you most this week?” Then do that, and not what you would have picked.",
          pray: "Tell God, “I'm listening.” Ask Him to bring to mind one thing that He has already asked of you.",
        },
      },
    },
    "LEV.15": {
      at: "LEV.14",
      guide: {
        heading: "Look closely",
        at: "LEV.13",
        verses: "45-46",
        title: "Close enough to touch",
        quote: "He must live alone in a place outside the camp.",
        read: "Leviticus 11 to 15 can be slow going. It tells Israel what is “clean” and what is “unclean.” Some animals could be eaten, and others couldn't. Childbirth, a skin disease, mildew on a wall, or a flow of blood could make someone unclean for a while.\nIt helps to know that unclean didn't mean sinful, or dirty, or not worth much. It meant that a person had to wait and wash before coming to God's tent. God gives the reason in chapter 11. He is holy, and His people were to be holy, too, and different from the nations around them.\nBut rules like these can go wrong in our hands. It's a short step from “you must wait” to “you aren't one of us.”\nThis study compares keeping people at a distance with coming close. As you read, notice what it cost a sick person to be unclean, and what God provided for them.",
        asks: [
          [
            "Look closely",
            "Read Leviticus 13:1–8 and 13:45–46. How does the priest make sure before he decides, and what does the sick person lose?",
          ],
          ["What it means", "In Leviticus 11:44–45, what reason does God give for all of this?"],
          ["Think it through", "How can wanting to be holy turn into looking down on people?"],
          ["Compare", "What does God show Peter in Acts 10, and what does Peter do that he had never done before?"],
          ["Your own life", "Whom do you keep at arm's length, and what are you afraid of?"],
          ["Pull it together", "How can we love someone up close and still stay faithful to God?"],
        ],
        outside: {
          before: 3,
          title: "A hand on his shoulder",
          read: "Dr. Paul Brand was a Christian surgeon who treated people with leprosy in India. One day he was looking at a young man's hands. In his broken Tamil, he told him that the disease could be stopped, and that he might be able to move his fingers better. He expected the man to smile.",
          more: "The young man began to sob instead. Dr. Brand turned to his assistant. Had he said something wrong?\nShe asked the man, and then she told the doctor what he said. “No, doctor. He says he is crying because you put your hand around his shoulder.” Until he came there, nobody had touched him for many years.\nPhilip Yancey, who wrote books with Dr. Brand, tells that story. He says that leprosy is hard to catch. About 95 out of 100 people are naturally protected from it. Today it can be cured with medicine. But for a long time, people were so afraid of it that the loneliness hurt as much as the disease.\nThe skin diseases in Leviticus weren't all what we call leprosy. But someone who had to call out “Unclean, unclean!” would have understood that young man.",
          from: [
            {
              who: "Philip Yancey, December 9, 2019",
              url: "https://philipyancey.com/the-holy-disease/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.10",
          verses: "9-35",
          title: "Peter goes inside",
          read: "Peter has kept the food laws of Leviticus all his life. One day he's praying on a roof, and he sees a sheet come down from heaven, full of animals. A voice tells him to eat. “No, Lord!” he says. “I have never eaten anything impure or unclean.”\n“Do not call anything impure that God has made clean,” the voice says. It happens three times.\nWhile he's still wondering about it, three men come to the gate. They've been sent by Cornelius, a Roman officer. The next day Peter goes with them, and he walks into a Gentile's house. “God has shown me that I should not call any man impure or unclean,” he says.",
        },
        side: {
          before: 5,
          title: "At arm's length, or close",
          read: "God gave Israel those laws, and Peter was right to keep them. But now God was doing something new. Because of Jesus, people from every nation could come in. Peter could have stayed on his roof. He went, and a whole household heard the good news.\nJesus had shown him how. He touched people with leprosy, and it didn't make Him unclean. It made them clean.\nThat's the way to follow. We can keep away from sin without keeping away from people. It doesn't mean that we have no limits. A nurse wears gloves, and some people really aren't safe for us to be near. But most of the people whom we avoid aren't dangerous. They're sick, or strange to us, or sad. Someone may be waiting for a hand on the shoulder.",
        },
        live: {
          try: "Sit next to someone who usually sits alone. If it's welcome, shake their hand.",
          pray: "Ask God to show you a person you've been avoiding, and to help you see what He sees.",
        },
      },
    },
    "LEV.20": {
      guide: {
        heading: "Look closely",
        at: "LEV.19",
        verses: "9-18",
        title: "Leave the edges",
        quote: "Do not seek revenge or bear a grudge against any of your people, but love your neighbor as yourself. I am the LORD.",
        read: "Someone once asked Jesus which commandment was the greatest. He gave two answers, and the second one comes from Leviticus. “Love your neighbor as yourself.” It's here, in chapter 19.\nWhat leads up to it? In chapter 16, on the Day of Atonement, God makes a way for the people's sins to be taken away. In 17 and 18 He tells them not to live like the nations around them, in worship or in sex, and chapter 20 gives the penalties, some of them death. Between them, chapter 19 says what love looks like on an ordinary day.\nIt's very practical. Don't lie. Pay people when you said you would. Don't trip a blind man. Don't spread stories about anyone. And when you cut your grain, don't go all the way to the edge of the field. Leave some for the poor and for the foreigner.\nThis study compares keeping everything that we have a right to with leaving some of it for someone else. As you read, notice how many kinds of neighbors there are.",
        asks: [
          ["Look closely", "Read Leviticus 19:9–18. Which people does God name here, and what does each one need?"],
          ["What it means", "The poor could come and gather for themselves. What does that give a person that a handout doesn't?"],
          ["Think it through", "How does love that has to be planned differ from love that we feel?"],
          ["Compare", "What did the rich man in Luke 16 have at his own gate, and what did he do about it?"],
          ["Your own life", "What does the edge of your field look like? Think of time, money, food or attention."],
          ["Pull it together", "Why do you think Jesus put this command right beside loving God?"],
        ],
        outside: {
          before: 3,
          title: "They still leave the edges",
          read: "In Bedford, Virginia, Danny Johnson grows apples and peaches. On many farms, some of the crop gets left behind. It may have a spot on it, or it wouldn't pay to send workers back for it. So Johnson lets other people come and get it.",
          more: "They're called gleaners, just as in the Bible. A Christian group called the Society of St. Andrew sends them. In 2010, more than 30,000 of them saved 18 million pounds of food, and it went to pantries, churches and shelters.\nFrom Johnson's orchards alone, over the years, they had carried away more than 900,000 pounds.\nJennifer Rich, who belongs to a Baptist church, was there with family one October day when 1,500 pounds of apples were gathered for a food pantry. “Gleaning is a way for me to feel like I'm being a better steward of what God provided,” she said.\nA farmer in North Carolina, Brent Barbee, gives thousands of pounds a year. Why does he do it? “It's the right thing to do,” he said.\nThis is Leviticus 19:9–10, still being done. In both, the farmer leaves some of the crop on purpose, and people who need it are fed. Most of us don't have a field, but we can plan to leave something, too.",
          from: [
            {
              who: "Baptist News Global, December 5, 2011",
              url: "https://baptistnews.com/article/salvagedproducemeetsneedsofhungerministries/",
            },
            {
              who: "Leah Chester-Davis, Carolina Country, May 2018",
              url: "https://www.carolinacountry.com/story/extending-the-harvest-for-the-hungry",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.16",
          verses: "19-31",
          title: "The man at the gate",
          read: "Jesus tells a story about a rich man who eats well every day. At his gate lies a man named Lazarus, who is covered with sores. Lazarus would be glad just to have the crumbs from the table.\nWe aren't told that the rich man was cruel to him, or that he sent him away. He seems to have done nothing at all.\nThey both die. Now Lazarus is comforted, and the rich man is in torment. He begs for someone to go and warn his brothers. “They have Moses and the Prophets,” Abraham says. “Let your brothers listen to them.” Leviticus is one of the books of Moses. It had been telling them all along to leave something for the poor.",
        },
        side: {
          before: 5,
          title: "All of it, or some for you",
          read: "A farmer in Israel could have said, “I plowed it, I planted it, and it's mine.” He'd have been right about the plowing. But God had given him the land and the rain, and He asked him to stop before he got to the edge.\nThe rich man in Luke never stopped to look. The need was right there at his gate, and he got used to it.\nGod's way is the one to follow. It isn't about feeling guilty for having a good harvest. He doesn't tell the farmer to give up the whole field. He asks him to plan to have something left, so that a neighbor can come and find it.\nIf we use up every hour and every dollar, there's nothing at the edge when someone needs us. Love leaves a little room.",
        },
        live: {
          try: "Leave an edge this week. Keep one evening free, or set some food or money aside, before you know who it's for.",
          pray: "Ask God to show you who is at your gate. Then ask Him to help you not to get used to it.",
        },
      },
    },
    "LEV.25": {
      guide: {
        heading: "Look closely",
        at: "LEV.25",
        verses: "35-43",
        title: "The debt somebody else paid",
        quote:
          "Now if your countryman becomes destitute and cannot support himself among you, then you are to help him as you would a foreigner or stranger, so that he can continue to live among you.",
        read: "These chapters are about giving God His due. In 21 and 22, the priests must be careful with holy things, and nobody may bring God the animal that isn't good enough. In 23 there's a year of feasts, with days to rest, to be sorry and to be glad. In 24 a man curses God's name and is put to death, and penalties are made to fit the harm that was done.\nThen, in chapter 25, love for God turns toward the neighbor who has run out of money. He may have sold his field. He may even have sold himself. God says to lend to him without interest, and to sell him food without making a profit. A relative can buy him back. And in the fiftieth year, the Jubilee, he goes home free.\nWhy? “Because the Israelites are My servants, whom I brought out of the land of Egypt.” They'd all been set free once. The law still let them keep slaves from other nations (25:44–46), but God never lets them forget what He did for them.\nThis study compares holding on to what we're owed with letting it go. As you read, look for God's reasons.",
        asks: [
          ["Look closely", "Read Leviticus 25:35–43. What may a person not do to a neighbor who has become poor?"],
          ["What it means", "How does remembering Egypt change the way that they should treat someone who owes them?"],
          ["Think it through", "What is it like to receive a gift that you could never pay back?"],
          ["Compare", "What does the servant in Matthew 18 forget when he walks out of the king's door?"],
          ["Your own life", "Who owes you something, such as money, thanks or an apology, and what would it look like to loosen your grip?"],
          ["Pull it together", "What does letting go of a debt have to do with loving God?"],
        ],
        outside: {
          before: 3,
          title: "A letter about a bill",
          read: "At Easter one year, Pathway Church in Wichita, Kansas, did something with about $22,000. They gave it to a group that buys up old medical bills. Those bills are so hard to collect that they sell for pennies on the dollar. The money was enough to wipe out $2.2 million that 1,600 people owed.",
          more: "The people got letters saying that their debt was gone. They hadn't asked for it, and they didn't have to do anything.\nPathway's pastor, Larry Wren, saw it as a picture of Easter. Someone had paid a debt that they could never have paid themselves.\nOther churches did it, too. Fincastle Baptist Church in Virginia helped to clear more than $2.7 million, most of all for veterans. A church in Maryland wiped out $1.9 million for 900 families, and didn't put its name on the letters. The pastor, Kenny Camacho, wanted it to be a gift with no strings.\nIn about a year and a half, eighteen churches had cleared $34.4 million. It isn't a Jubilee, but it has the same heart. In Leviticus 25, people who couldn't pay were set free because God had set all of them free. These churches gave because Christ had paid for them.",
          from: [
            {
              who: "Roxie Hammill, KFF Health News, June 3, 2019",
              url: "https://kffhealthnews.org/news/churches-wipe-out-millions-in-medical-debt-for-others/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.18",
          verses: "21-35",
          title: "Ten thousand talents",
          read: "Peter asks Jesus how many times he has to forgive someone. Would seven be enough? Jesus answers with a story.\nA servant owes his king ten thousand talents, far more than he could ever pay. He begs for more time. Instead, the king “forgave his debt, and released him.”\nThe same man goes out and finds another servant who owes him a much smaller amount. He chokes him. “Pay back what you owe me!” That man begs, too, and is thrown into prison.\n“Shouldn’t you have had mercy on your fellow servant, just as I had on you?” The king angrily hands him over to the jailers until he repays it all. Jesus says that His Father will do the same to us, unless we forgive from the heart.",
        },
        side: {
          before: 5,
          title: "Holding on, or letting go",
          read: "The servant wasn't wrong about the money. The other man did owe it. But he'd just been forgiven a fortune, and it hadn't gotten as far as his hands.\nGod told Israel to begin somewhere else. Don't begin with what he owes you. Begin with Egypt. You were slaves, and I brought you out.\nThat's the way to follow. Loving God with all our heart means remembering what He has done for us, and then we have something to give. For Christians the cross is where we begin.\nIt doesn't mean that we have to pretend nothing happened. If someone has hurt you or cheated you, you may still need to be careful, or to get help, and you don't have to hand them more money. But you can stop choking them in your heart. You can leave it with the King, and walk home free yourself.",
        },
        live: {
          try: "Let one thing go this week that you could rightly ask for, and don't mention it.",
          pray: "Tell God about something He forgave you. Then name the person who is hardest for you to release, and ask Him for help.",
        },
      },
    },
    "LEV.27": {
      at: "LEV.26",
      guide: {
        heading: "Look closely",
        at: "LEV.26",
        verses: "3-20",
        title: "A warning is a kindness",
        quote: "I will walk among you and be your God, and you will be My people.",
        read: "Israel is still camped at Mount Sinai, and Leviticus is almost over. Before they go, God tells them plainly what is ahead.\nChapter 26 begins with good things. If they keep His commandments, there will be rain, full barns and quiet nights, and best of all, God will walk among them. Then come the warnings, and they're long and frightening. If they turn away, He'll send trouble. If they still won't listen, there will be more, until they lose their homes and their land.\nNotice how often it says “if.” At every step there is a chance to stop and turn around. And at the very end God promises that He won't break His covenant with them.\nChapter 27 is about vows. When you've promised something to God, don't trade it for something cheaper.\nHow can such hard words be loving? This study compares keeping quiet to be nice with telling the truth because you care. As you read, notice what God wants for them.",
        asks: [
          ["Look closely", "Read Leviticus 26:3–20. What does God want to give His people, and what does He say will happen if they refuse?"],
          ["What it means", "What is the difference between a warning and a threat?"],
          ["Think it through", "Why do people stop paying attention to a warning after a while?"],
          ["Compare", "What is the watchman's job in Ezekiel 33, and what does God say that He takes no pleasure in?"],
          ["Your own life", "Who has loved you enough to tell you something you didn't want to hear?"],
          ["Pull it together", "How can we speak the truth to someone so that they can tell we're on their side?"],
        ],
        outside: {
          before: 3,
          title: "The stone on the hill",
          read: "In Aneyoshi, a little village on the coast of Japan, there's a stone tablet ten feet high at the edge of the village. It was put up long ago for the people who would come later. “Remember the calamity of the great tsunamis,” it says. “Do not build any homes below this point.”",
          more: "In many places people built their homes right down by the water. The people of Aneyoshi believed the stone. They taught the children about it in school.\nOn March 11, 2011, there was a huge earthquake, and then the sea came in. Yuto Kimura was twelve. His mother picked him up from school, and the whole village climbed to higher ground. The houses above the stone were still standing.\nThere are many such stones along that coast. In other places people had forgotten them, or had trusted in sea walls. Thousands died, and we shouldn't blame them. A professor there, Fumihiko Imamura, says that it takes about three generations for people to forget.\nLeviticus 26 is something like that stone. It was given ahead of time, it's plain, and it's hard to hear. The people who listened to the stone lived. God wanted His people to listen and live, too.",
          from: [
            {
              who: "Associated Press, CBS News, April 6, 2011",
              url: "https://www.cbsnews.com/news/ancient-stone-markers-warned-of-tsunamis",
            },
            {
              who: "Danny Lewis, Smithsonian Magazine, August 31, 2015",
              url: "https://www.smithsonianmag.com/smart-news/century-old-warnings-against-tsunamis-dot-japans-coastline-180956448/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "EZK.33",
          verses: "1-11",
          title: "The watchman on the wall",
          read: "Ezekiel lives among the exiles in Babylon. The things that Leviticus 26 warned about are coming true, and God gives him a job. He's to be a watchman.\nA watchman stands where he can see. If danger is coming, he blows the horn. He can't make anybody listen. But if he sees the danger and says nothing, God holds him responsible.\nThen God tells Ezekiel what is in His own heart. “I take no pleasure in the death of the wicked, but rather that the wicked should turn from their ways and live.” And then He pleads with them. “Turn! Turn from your evil ways! For why should you die, O house of Israel?”",
        },
        side: {
          before: 5,
          title: "Being nice, or being loving",
          read: "It's easier to say nothing. The watchman could have kept quiet, and nobody would have been upset with him until it was too late.\nGod doesn't do that. And there's a difference between Him and that stone. This trouble wouldn't come from the sea. It would come from God Himself. “I will proceed to punish you,” He says. He warns His people because He wants them to turn and live.\nThat's the kind of love to follow, with care. We aren't God. We don't know why things happen to other people, and it isn't our place to tell them that their trouble is a punishment. But if a friend is walking toward harm, love says so, gently, and it stays.\nAnd when a hard word comes to us from the Bible, we can remember who put it there. He wants us to live.",
        },
        live: {
          try: "If there's a hard thing that you need to say to someone you love, pray first, then say it kindly, face to face.",
          pray: "Thank God for telling you the truth. Ask Him which warning you've been walking past.",
        },
      },
    },
    "NUM.4": {
      guide: {
        heading: "Look closely",
        at: "NUM.4",
        verses: "4-20",
        title: "Who carries the tent pegs?",
        quote:
          "In order that they may live and not die when they come near the most holy things, do this for them: Aaron and his sons are to go in and assign each man his task and what he is to carry.",
        read: "Israel is about to leave Mount Sinai, and Numbers starts with a great deal of counting. The fighting men are counted, tribe by tribe. Every tribe is given its place to camp, on one of the four sides of God's tent.\nThen God gives the Levites their work. They belong to Him in a special way, and they'll take care of the tent. When the camp moves, somebody has to carry it. One family carries the holy things, such as the ark and the lampstand. They mustn't touch them or look at them, or they'll die. Another family carries the curtains. A third carries the frames, the posts, the pegs and the ropes.\nThese chapters can feel like a packing list. But this is worship, too. It's what loving God looked like on a moving day.\nThis study compares wanting the work that people notice with doing the work that God has given us. As you read, notice how carefully each job is described.",
        asks: [
          ["Look closely", "Read Numbers 4:4–20, and then 4:29–33. What does each family carry, and who decides?"],
          ["What it means", "What would have happened on the first night if no one had brought the pegs?"],
          ["Think it through", "What makes small jobs easy to look down on, even in a church?"],
          ["Compare", "What does the foot say in 1 Corinthians 12, and how does Paul answer?"],
          ["Your own life", "What are you carrying right now that hardly anybody sees?"],
          ["Pull it together", "How can a plain, tiring job become a way to love God and other people?"],
        ],
        outside: {
          before: 3,
          title: "The laundry trailer",
          read: "In the spring of 2011, tornadoes tore through Alabama. Many people came to help. Some of them cleared trees and fixed roofs. And some of them did the wash. Baptist Disaster Relief sent trailers with a few washers and dryers inside, and two volunteers in each one.",
          more: "People dropped off a bag of dirty clothes, and it was tagged with their name. The volunteers washed it, dried it, folded it and gave it back. A lot of the clothes belonged to other helpers, who had been out in the mud all day, and to soldiers and Red Cross workers.\nIn Tuscaloosa a huge pile came in one Tuesday, and they washed all night long.\nGary Green, who was in charge of those trailers, told why it mattered. “The feel and smell of clean clothes help your morale,” he said, “and you just rest better.”\nBob Norris had come from South Carolina to help run one of them. “We're happy to be here,” he said.\nWashing clothes in a trailer is a lot like carrying tent pegs in Numbers 4. Few people see it, and nothing works without it. Both are ways to serve God by doing the job that needs to be done.",
          from: [
            {
              who: "Carrie Brown McWhorter, The Alabama Baptist, in Baptist Press, May 24, 2011",
              url: "https://www.baptistpress.com/resource-library/news/laundry-units-boost-morale-after-disasters/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1CO.12",
          verses: "12-27",
          title: "If the foot could talk",
          read: "The church in Corinth is having trouble. Some people think that their gifts are the ones that count. Paul asks them to think about a body.\nSuppose that the foot said, “Because I am not a hand, I do not belong to the body.” That wouldn't make it true. Or suppose that the whole body were an eye. How would it hear?\nGod “has arranged the members of the body, every one of them, according to His design.” The eye can't tell the hand that it isn't needed. In fact, the parts that seem weaker are the ones we can't do without.\n“If one part suffers, every part suffers with it; if one part is honored, every part rejoices with it.”",
        },
        side: {
          before: 5,
          title: "To be seen, or to be faithful",
          read: "If the Levites had voted on it, how many of them would have asked for the pegs? The ark was covered in gold. The pegs were pegs.\nBut the tent couldn't stand without them. And God had thought about it. He gave that job to one family, and He told Moses to “assign by name the items that they are responsible to carry.”\nThat's the way to follow. We don't need to have the job that everybody sees. We can take the one that's ours, and do it for God. He sees it. And when we notice someone else doing a hidden job, we can say thank you.\nIt works the other way, too. If your work does get noticed, somebody is probably carrying the pegs for you.\nJesus knew that He had come from God. Then He got up from supper and washed His friends' feet (John 13:3–5).",
        },
        live: {
          try: "Thank someone who does a job that nobody talks about, and tell them what it has meant to you.",
          pray: "Tell God about the thing you're carrying. Offer it to Him, and ask Him for strength to pick it up tomorrow.",
        },
      },
    },
    "NUM.9": {
      guide: {
        heading: "Look closely",
        at: "NUM.9",
        verses: "6-14",
        title: "A place for those who missed it",
        quote:
          "We are unclean because of a dead body, but why should we be excluded from presenting the LORD’s offering with the other Israelites at the appointed time?",
        read: "Israel is almost ready to leave Sinai. In Numbers 5 to 9, God gives them the last things they'll need.\nWhoever has wronged another person must confess it, and pay it back with something added. A husband who suspects his wife has to bring the matter to God. She drinks water that carries a curse, and if she's innocent, it won't harm her. Someone who wants to be set apart for a time may take a vow. The priests are given a blessing to say. The tribes bring gifts, the same from each one, and the Levites start their work.\nChapter 9 goes back a few weeks, to the Passover. Some men come to Moses with a problem. They've touched a dead body, so they're unclean, and they have to stay away. They want to be there. Why should they be left out?\nMoses tells them to wait while he asks God. And God makes a second Passover, a month later.\nThis study compares telling people that they've missed it with making a place for them. As you read, notice what Moses does before he answers.",
        asks: [
          ["Look closely", "Read Numbers 9:6–14. What do the men ask, what does Moses do, and whom does God include?"],
          ["What it means", "God keeps the Passover holy and He makes room. How do these verses show both?"],
          ["Think it through", "Who might want to come to your church, and find that something is in the way?"],
          ["Compare", "What isn't right about the Passover in 2 Chronicles 30, and what does Hezekiah do about it?"],
          ["Your own life", "When has someone made a place for you, though they didn't have to?"],
          ["Pull it together", "How can a church hold on to what God says and still move the chairs so that someone can get in?"],
        ],
        outside: {
          before: 3,
          title: "A night with a crown",
          read: "On a Friday in February 2026, Tomoka Christian Church in Ormond Beach, Florida, rolled out a red carpet. It was for people with disabilities, and it was their prom. More than six hundred volunteers came to help. Someone did the guests' hair and shined their shoes. They rode in limousines, danced and sang.",
          more: "Churches all over the world do this on the same night. It's called Night to Shine, and the Tim Tebow Foundation helps them with it. In eleven years there have been more than half a million guests.\nWhat's lovely is how much the church had thought about. Loud music can be too much for some people, so there was a quiet room. The parents and caregivers, about eight hundred of them, had a place to rest.\nAnd before the night was over, every guest was crowned a king or a queen.\nOne party doesn't take care of everything. Those guests and their families need friends in March, too. And having a disability isn't at all like being unclean. But one thing is the same as in Numbers 9. Something was keeping people away from a celebration, and a way was made for them to come.",
          from: [
            {
              who: "Ormond Beach Observer, February 19, 2026",
              url: "https://www.observerlocalnews.com/news/2026/feb/19/tomoka-christian-church-welcomes-hundreds-for-2026-night-to-shine-celebration",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2CH.30",
          verses: "1-20",
          title: "The second month",
          read: "Hundreds of years later, Hezekiah is king. The people haven't kept the Passover together as they should, and the priests aren't ready in time. So he does what Numbers 9 allows. He holds it in the second month.\nHe sends letters all over the land, even to the northern tribes, and asks them to come home to God. Many people laugh. But some of them come.\nMany of those who come haven't made themselves clean, and they eat the Passover anyway, “contrary to what was written.” Hezekiah doesn't pretend that it's all right, and he doesn't throw them out. He prays. “May the LORD, who is good, provide atonement for everyone who sets his heart on seeking God.”\nAnd God hears him, and heals them.",
        },
        side: {
          before: 5,
          title: "You missed it, or here's a place",
          read: "Moses could have told those men, “I'm sorry. Those are the rules.” Many of us would have. It's quicker, and it sounds as if we're standing up for God.\nHe said something better. “Wait here until I find out what the LORD commands concerning you.” He went and asked. It turned out that God had a place for them.\nThat's the way to follow. God didn't cancel the Passover, or say that it didn't matter how it was kept. Someone who could come and didn't was to be “cut off from his people.” But He made a way for the ones who couldn't.\nLove God, and love your neighbor. We don't have to choose one of them. When someone is standing at the edge, we can go and find out what God has said, and we can go and get another chair.",
        },
        live: {
          try: "Think of one person who's been missing from your church or your table. Ask them what would make it easier to come.",
          pray: "Thank God for making a place for you. Ask Him to show you who is standing outside and wishing that they could come in.",
        },
      },
    },
    "NUM.14": {
      guide: {
        heading: "Look closely",
        at: "NUM.11",
        verses: "24-30",
        title: "Room for someone else",
        quote: "Are you jealous on my account? I wish that all the LORD’s people were prophets and that the LORD would place His Spirit on them!",
        read: "Israel leaves Mount Sinai at last. The people complain almost at once, and fire burns at the edge of the camp. They want meat. Moses tells God that he can't carry all these people by himself. So God gives His Spirit to seventy elders, to help him.\nTwo of them, Eldad and Medad, aren't at the tent with the others, but the Spirit comes on them anyway. Joshua wants them stopped. Moses doesn't. The meat comes, too, and with it a terrible plague.\nIn chapter 12 Moses' own sister and brother criticize him over his wife, who's from Cush. “Does the LORD speak only through Moses?” they ask. God is angry, and Miriam is struck with a skin disease. Moses prays for her, and she's kept outside the camp for seven days.\nThen the people hear about the land, and they're too afraid to go in. They'll spend forty years in the wilderness, and only Caleb and Joshua, of all the grown men who were counted, will live to enter it.\nThis study compares being jealous when God uses someone else with being glad about it. As you read chapters 11 and 12, notice how Moses answers each time.",
        asks: [
          ["Look closely", "Read Numbers 11:24–30. What is Joshua worried about, and what does Moses wish for?"],
          ["What it means", "What does Moses' answer tell you about whose work this is?"],
          ["Think it through", "Why can somebody else's good news feel like a loss to us?"],
          ["Compare", "What do John's followers tell him in John 3, and how does he explain his joy?"],
          ["Your own life", "Whose gift or success is hard for you to be happy about right now?"],
          ["Pull it together", "How does loving God make it easier to be glad for other people?"],
        ],
        outside: {
          before: 3,
          title: "Two golds",
          read: "At the Tokyo Olympics in 2021, two high jumpers finished exactly even. Mutaz Barshim was from Qatar, and Gianmarco Tamberi was from Italy. An official asked if they wanted to keep jumping until one of them won. Barshim had a question of his own. “Can we have two golds?”",
          more: "They could.\n“Neither of us wanted to take this immense joy away from the other,” Tamberi said afterward. “We didn't even need to discuss it.”\nThere was a story behind it. Five years earlier, Tamberi had torn a ligament in his ankle and missed the Olympics. When he tried to come back, he did so badly at a meet in Paris that he shut himself in his hotel room. The next day Barshim came and knocked. He kept on knocking until Tamberi let him in. Tamberi cried, and Barshim told him not to rush. A year later, Barshim had the same injury.\nUsually only one person can win a gold medal, and athletes know that better than anybody. But each of these two had wanted the other one to do well.\nMoses felt that way in Numbers 11, about something much bigger than a medal. Joshua seems to have been afraid that there'd be less honor for Moses. Moses wished that God would give His Spirit to everyone.",
          from: [
            {
              who: "Nicole Jeffery, World Athletics, August 2, 2021",
              url: "https://worldathletics.org/news/feature/barshim-tamberi-friendship-tokyo-olympics-gold",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.3",
          verses: "22-30",
          title: "That joy is mine",
          read: "John the Baptist has had great crowds. Now they're leaving him to go to Jesus. His followers come to him about it, and they sound upset. “Everyone is going to Him,” they say.\nJohn isn't upset. “A man can receive only what is given him from heaven,” he tells them. He has always said that he isn't the Christ. He was sent ahead of Him.\nThen he talks about a wedding. The bride isn't there for the bridegroom's friend. The friend stands and listens, and when he hears the bridegroom's voice, he's full of joy. “That joy is mine, and it is now complete. He must increase; I must decrease.”",
        },
        side: {
          before: 5,
          title: "Less for me, or more for God",
          read: "Joshua loved Moses, and John's followers loved John. They were trying to look out for them. But they were counting, as if there were only so much to go around.\nMiriam and Aaron were counting, too. God had spoken through them, and it didn't seem to be enough.\nMoses and John show us the way to follow. The work was God's. If He gave some of it to other people, then more of it would get done. They could lose their place in the front and not lose anything that mattered.\nIt may take practice. We can tell God the truth when we feel jealous, and then ask Him to bless that very person. That's what Moses did for Miriam. She had spoken against him, and he “cried out to the LORD, ‘O God, please heal her!’”",
        },
        live: {
          try: "Tell someone what they do well, especially if it's something that you wish you did as well. Mean it.",
          pray: "Name the person whom you've been jealous of. Ask God to bless them today, and to make you glad about it.",
        },
      },
    },
    "NUM.19": {
      at: "NUM.17",
      guide: {
        heading: "Look closely",
        at: "NUM.16",
        verses: "41-50",
        title: "The man who ran in",
        quote: "He stood between the living and the dead, and the plague was halted.",
        read: "These chapters come right after Israel refuses to enter the land. Chapter 15 has rules about offerings, and a man is put to death for working on the Sabbath.\nThen Korah, Dathan and Abiram lead a rebellion. They tell Moses and Aaron, “You have taken too much upon yourselves!” God judges them. The earth opens under them and their families, though Korah's sons lived (Numbers 26:11). Fire kills 250 men who offered incense. The next day, the whole camp blames Moses and Aaron.\nGod is angry, and He tells the two of them to move away from the people. They fall on their faces instead. The plague has already begun, and it's from Him. Moses sends Aaron with fire from God's own altar to make atonement for them, and Aaron runs.\nAfter that, God makes Aaron's staff bloom, to show whom He has chosen. He gives the priests and Levites their work, and He gives the people a way to be made clean when they've touched the dead.\nThis study compares staying away from people in trouble with going to them. As you read, notice what the people have said to Aaron, and what he does for them.",
        asks: [
          ["Look closely", "Read Numbers 16:41–50. What do the people say about Moses and Aaron, and what do the two of them do next?"],
          ["What it means", "Aaron was the high priest. What was he doing for the people that they couldn't do for themselves?"],
          ["Think it through", "What makes it hard to help people who have been unfair to us?"],
          ["Compare", "What did Epaphroditus risk in Philippians 2, and how does Paul ask the church to treat him?"],
          ["Your own life", "Who is having trouble near you, and what has kept you from going closer?"],
          ["Pull it together", "What do you see of Jesus in a priest who runs toward guilty people?"],
        ],
        outside: {
          before: 3,
          title: "The ones who stayed",
          read: "In 1793, yellow fever came to Philadelphia. People were dying every day, and nobody knew why. Between 10,000 and 20,000 people left the city, and so did many of its officials. Then a newspaper asked the city's free Black people to come and help. Many of them did.",
          more: "Two Christian leaders, Absalom Jones and Richard Allen, went out to visit the sick. They found nurses, and they carried away the dead when no one else would. They “sought not fee nor reward,” they wrote. Later they took some pay, but by their own count they lost money. They said that they'd buried several hundred poor people for nothing.\nA well-known doctor had thought that Black people couldn't catch the fever. He was wrong. More than two hundred of them died. Allen caught it, too, and he lived.\nWhen it was over, a printer named Mathew Carey praised Jones and Allen, but he wrote that some of the Black nurses had charged too much and had robbed the sick. The two men answered him in a little book. The mayor wrote that he approved of how they had worked.\nThey're like Aaron in Numbers 16. People were dying, and thousands had left. These two went in. Both of them had been born in slavery. They knew that not everyone in that city wished them well, and they helped its people anyway.",
          from: [
            {
              who: "National Park Service, on Jones and Allen's Narrative of 1794, updated April 2, 2025",
              url: "https://www.nps.gov/articles/000/inde-ajones-rallen-yellow-fever-1794.htm",
            },
            {
              who: "Alicia Ault, Smithsonian Magazine, March 3, 2021",
              url: "https://www.smithsonianmag.com/smithsonian-institution/how-politics-race-played-out-during-1793-yellow-fever-epidemic-180977133/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PHP.2",
          verses: "25-30",
          title: "He nearly died for it",
          read: "Paul is a prisoner, and the church in Philippi wants to help him. They send Epaphroditus with their gift. He gets so sick that he almost dies.\nNow Paul is sending him home. Epaphroditus isn't worried about himself. He's upset because his friends have heard that he was ill. “But God had mercy on him,” Paul says, “and not only on him but also on me, to spare me sorrow upon sorrow.”\nThen he tells them how to meet a man like that. “Welcome him in the Lord with great joy, and honor men like him, because he nearly died for the work of Christ.”",
        },
        side: {
          before: 5,
          title: "Keeping away, or going in",
          read: "Nobody would have been surprised if Aaron had stood still. These people had just said that he was a killer.\nBut he didn't wait for them to be sorry. They needed someone to stand in front of God for them, and that was his work, so he ran.\nHis way is the one to follow. It doesn't have to be a plague. It might be a hospital room, or a friend whom others are avoiding. We should be wise about it, and we can't do everything. If someone is a danger to you, you can help by calling for help.\nAaron could only stop it for that day. Later on there came a better Priest. The Bible says that Jesus “is able to save completely those who draw near to God through Him, since He always lives to intercede for them” (Hebrews 7:25).",
        },
        live: {
          try: "Go and see someone who is sick, or grieving, or left alone, or call them if you can't go. You don't have to know what to say.",
          pray: "Thank Jesus that He came to you when you were in the wrong. Ask Him whom He wants you to go to.",
        },
      },
    },
    "NUM.21": {
      guide: {
        heading: "Look closely",
        at: "NUM.20",
        verses: "2-13",
        title: "Must we bring you water?",
        quote:
          "Because you did not trust Me to show My holiness in the sight of the Israelites, you will not bring this assembly into the land that I have given them.",
        read: "Israel is back at Kadesh, near the land. Miriam has just died. There's no water, and the people blame Moses and Aaron, as they have so many times before.\nGod doesn't say a word against the people this time. He tells Moses to take his staff and speak to the rock, and He'll give them water. Moses gathers everyone. But he scolds them. “Listen now, you rebels, must we bring you water out of this rock?” Then he hits it twice.\nThe water comes, and everybody drinks. But God tells Moses and Aaron that they won't bring the people into the land.\nEdom won't let them pass, and Aaron dies. After that the people complain again, and God sends poisonous snakes. Then He gives them a way to live. By the end of chapter 21, they've beaten two kings.\nThis study compares drawing attention to ourselves with pointing people to God. As you read, look for the difference between what God told Moses to do and what he did.",
        asks: [
          ["Look closely", "Read Numbers 20:2–13. What did God tell Moses to do, and what did Moses say and do?"],
          ["What it means", "God gave water even though Moses was wrong. What does that show you about Him?"],
          ["Think it through", "What can being tired, or sad, or blamed do to the way we talk to people?"],
          ["Compare", "What do the people of Lystra want to do for Paul and Barnabas, and how do the two of them answer?"],
          ["Your own life", "Whose help have you left out when you told a story about something that you did?"],
          ["Pull it together", "How can the way that we do a good thing help people to see God, or make it harder?"],
        ],
        outside: {
          before: 3,
          title: "The names he didn't say",
          read: "On April 12, 1955, there was wonderful news. A new vaccine against polio worked. Parents had been afraid of that disease every summer. When Dr. Jonas Salk stood up to speak at the University of Michigan, there was an “avalanche of applause.” Some of the people who had worked with him were sitting there, too.",
          more: "He thanked many people. He didn't thank them.\n“Some of them were crying after we left,” said Julius Youngner, who had worked out a fast way to test for the virus. Fifty years later it still hurt. Salk, he said, “made the world think that he had done it all by himself.”\nWe should be fair. Howard Markel, who studies the history of medicine, says that Salk was flustered. His son Peter thinks that he only wanted to be brief, and that he was sorry afterward. The vaccine was still good, and it kept many children well.\nBut it's a little like the day at the rock. The gift was real, and people drank. Then there was the word “we.” Moses said, “Must we bring you water?” and nobody listening would have heard who was really bringing it. We can do something good and still let people look in the wrong place for whom to thank.",
          from: [
            {
              who: "Associated Press, News On 6, April 11, 2005",
              url: "https://www.newson6.com/story/5e368bc02f69d76f620a2d72/salk-had-help-developing-polio-vaccine",
            },
            {
              who: "Howard Markel, PBS NewsHour, April 12, 2013",
              url: "https://www.pbs.org/newshour/health/the-day-polio-began-losing-its-grip-on-america",
            },
            {
              who: "Pittsburgh Tribune-Review, on the vaccine's 50th anniversary, 2005",
              url: "https://archive.triblive.com/news/youngner-proud-to-be-a-part-of-history-still-angered-by-salks-slight",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.14",
          verses: "8-18",
          title: "Only men, like you",
          read: "In a town called Lystra, there's a man who has never walked. Paul sees that he has faith, and calls out to him, “Stand up on your feet!” The man jumps up.\nThe crowd goes wild. They think that the gods have come down. They call Barnabas Zeus and Paul Hermes, and a priest brings out bulls to sacrifice to them.\nPaul and Barnabas tear their clothes and run into the crowd. “We too are only men, human like you,” they shout. They tell them about the living God, who made everything, and who sends the rain and fills their hearts “with food and gladness.”\nEven then, they can hardly make the people stop.",
        },
        side: {
          before: 5,
          title: "Look at me, or look at Him",
          read: "It's easy to feel for Moses. He was old, his sister had just died, and he'd been blamed for years. Psalm 106 says that he “spoke rashly with his lips.” But God says that Moses and Aaron didn't trust Him, that they went against His command (Numbers 20:24), and that they didn't treat Him as holy in front of the people (Deuteronomy 32:51). Readers differ on which part mattered most: the angry words, the “we,” or hitting the rock.\nPaul and Barnabas had a crowd that adored them, and they ran to give it away.\nTheirs is the way to follow. When something good comes through us, we can say where it came from, and name the people who helped, too. That's one way to love God and our neighbor at once.\nAnd God was still kind to Moses. Luke 9:30–31 shows him on a mountain, talking with Jesus.",
        },
        live: {
          try: "Think of something you're proud of. Tell one person who helped you with it, and thank them by name.",
          pray: "Thank God for the good things that you've been given credit for. Tell Him that you know where they came from.",
        },
      },
    },
    "NUM.25": {
      at: "NUM.24",
      guide: {
        heading: "Look closely",
        at: "NUM.22",
        verses: "1-12",
        title: "While they didn't know",
        quote: "Do not go with them. You are not to curse this people, for they are blessed.",
        read: "Israel is camped by the Jordan River. Picture people cooking supper and putting children to bed. Meanwhile, a frightened king is trying to have them cursed.\nHis name is Balak, and he has sent for Balaam. But God speaks to Balaam first, and tells him no. Later He lets him go, but only to say what He tells him. He's angry as Balaam goes, and He stops him on the road, with an angel and a donkey that talks. Then, from three hilltops, God turns every curse into a blessing. The Bible never says that the people down in the tents heard about it that day.\nIn chapter 25 we see what kind of people they were. The men fall into sexual sin with women of Moab, and they worship their god, Baal of Peor. God is angry, and 24,000 die in a plague. They weren't blessed because they were good. They were blessed because God had promised.\nThis study compares thinking that God is only at work when we see it with trusting that He cares for us when we don't. As you read, notice who is talking about Israel, and who isn't there.",
        asks: [
          ["Look closely", "Read Numbers 22:1–12. What does Balak want, and what does God say about Israel?"],
          ["What it means", "Israel turned to other gods right after this. What does that tell you about why God had protected them?"],
          ["Think it through", "Why is it easier to notice the trouble that came than the trouble that didn't?"],
          ["Compare", "What does Jesus tell Peter in Luke 22 that Peter hadn't known?"],
          ["Your own life", "Looking back, where can you see that God was caring for you before you knew it?"],
          ["Pull it together", "How could you do good this week for someone who may never find out?"],
        ],
        outside: {
          before: 3,
          title: "The night nobody heard about",
          read: "Just after midnight one night in 1983, an alarm went off in a bunker near Moscow. The screens said that five missiles were on their way from the United States. Stanislav Petrov was the officer on duty. He had about fifteen minutes to decide what to tell the men above him.",
          more: "“My cozy armchair felt like a red-hot frying pan and my legs went limp,” he said later.\nIt didn't seem right to him. Why would anyone start a war with only five missiles? And the radar on the ground didn't show any. So he reported that it was a false alarm. He was right.\nAll over the world, people got up the next morning and had breakfast. They didn't know. It was fifteen years before the story came out. He'd left the military by then, and for a while he was so poor that he grew potatoes to live on. He died in 2017, and it was months before most of the world heard about it.\nWe've all been kept safe by people whose names we don't know. It's something like that in Numbers 22. As far as we're told, nobody in the camp knew what God had just stopped, so nobody could thank Him for it. He had cared for them anyway.",
          from: [
            {
              who: "Jason Daley, Smithsonian Magazine, September 18, 2017",
              url: "https://www.smithsonianmag.com/smart-news/man-who-saved-world-nuclear-annihilation-dies-77-180964934/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.22",
          verses: "31-34",
          title: "I have prayed for you",
          read: "It's the night before Jesus dies, and His friends are at the table with Him. He turns to Peter and calls him by his old name.\n“Simon, Simon, Satan has asked to sift all of you like wheat. But I have prayed for you, Simon, that your faith will not fail.”\nThis is the first that Peter has heard of it. He's sure that he'll be all right. “I am ready to go with You even to prison and to death,” he says. Before morning he'll say three times that he doesn't know Jesus.\nJesus knows that already. He has still prayed for him, and He's already thinking about what comes afterward. “And when you have turned back, strengthen your brothers.”",
        },
        side: {
          before: 5,
          title: "What I can see, or what He's doing",
          read: "Israel didn't see the king on the hill, and Peter didn't see the one who wanted to sift him. Each of them was in more danger than he knew, and each was better cared for than he knew.\nWe can live as if God is only there when we notice Him. Or we can trust that He's awake while we sleep.\nThe second is the way to follow. It doesn't mean that nothing bad ever reaches us. People who love God get hurt, and we often can't say why. Peter did fall that night. But he was held, and he came back.\nPaul says that Christ Jesus is “at the right hand of God,” and that He “is interceding for us” (Romans 8:34). Somebody is speaking for you right now, in a room that you can't see into.",
        },
        live: {
          try: "Do one kind thing today that nobody will ever trace back to you. Pray for someone without telling them.",
          pray: "Thank God for the things that He has kept from you, though you can't name them. Then thank Jesus for praying for you.",
        },
      },
    },
    "NUM.30": {
      at: "NUM.27",
      guide: {
        heading: "Look closely",
        at: "NUM.27",
        verses: "12-23",
        title: "Who will take care of them?",
        quote: "so that the congregation of the LORD will not be like sheep without a shepherd.",
        read: "Forty years have almost passed. Israel is counted again, and nearly everyone on the list is new. Of the men who were counted at Sinai, only Caleb and Joshua are alive. Five sisters ask for their father's share of the land, and God says that they're right.\nThen God tells Moses to climb a mountain and look at the land. He'll see it, and then he'll die, as his brother did. God reminds him why. He and Aaron went against God's command at the water.\nLook at what Moses says next. He asks God to give the people a leader. God names Joshua. Moses lays his hands on him in front of everybody, and gives him some of his own authority.\nAfter that come two chapters about offerings, for every day and every feast, and one about keeping promises made to God.\nThis study compares holding on to our place with caring about the people who will need someone after us. As you read, listen for what Moses asks for, and for whom.",
        asks: [
          ["Look closely", "Read Numbers 27:12–23. What does God tell Moses, and what does Moses ask Him for?"],
          ["What it means", "Moses calls them “the congregation of the LORD.” What difference does it make whose people they are?"],
          ["Think it through", "What can make it hard to help someone else do the thing that we used to do?"],
          ["Compare", "What does Jesus see in the crowd in Mark 6, and what does He do about it?"],
          ["Your own life", "Who will need what you know, and how could you begin to give it to them?"],
          ["Pull it together", "How can stepping back be a way to love people?"],
        ],
        outside: {
          before: 3,
          title: "The pastor who came back part time",
          read: "Mark Biel had been the pastor of Rock of Grace, a church in northeastern Ohio, since 1992. On the last day of December 2017, he stood with his church while his son Jordan was given the work that had been his. It was “incredibly gratifying,” he said, to see him there.",
          more: "It hadn't happened overnight. The church's leaders had begun teaching younger leaders about five years before. Then they took a whole year to make the change. They told the staff, and then the board, and then everyone.\nAfter that Mark, who was 68, did something thoughtful. He went away for six weeks, so that the church could get used to following Jordan.\nThen he came back to help. He worked part time. He taught on Wednesday nights, and he met with couples who were getting married. He kept in touch with families during the week.\nMoses did it in front of everyone, too. He laid his hands on Joshua, where all the people could see, so that they'd know whom to follow. Neither man was saying that the work didn't matter to him. Each was making sure that the people would still have a shepherd.",
          from: [
            {
              who: "Kenneth C. Walker, AG News, May 8, 2018",
              url: "https://news.ag.org/news/passing-the-torch-internally",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.6",
          verses: "30-44",
          title: "Sheep without a shepherd",
          read: "The disciples have been working so hard that they haven't had time to eat. Jesus takes them away in a boat to rest. But the people see where they're going, and run ahead on foot. When He steps out, there's a big crowd on the shore.\nMark tells us what He feels. “He had compassion on them, because they were like sheep without a shepherd.” They're the words that Moses had used.\nSo He teaches them. When it gets late, the disciples want to send them off to buy food. “You give them something to eat,” He says.\nHe has them sit down on the green grass, and He feeds over five thousand people with five loaves and two fish.",
        },
        side: {
          before: 5,
          title: "My place, or their good",
          read: "God had just told Moses that he wouldn't go into the land. The Bible doesn't tell us here how he felt. It tells us what he prayed. He asked for somebody to lead them out and bring them in.\nIn Deuteronomy we learn that he did ask God to let him cross over, and God said no (Deuteronomy 3:23–27). So it mattered to him. He still helped Joshua.\nThat's the way to follow. When something is passing out of our hands, we can ask who will need care, and then help the one who's coming next.\nJoshua was a good leader, but he died, too. Moses' prayer was answered best in Jesus. “I am the good shepherd,” He said. “The good shepherd lays down His life for the sheep” (John 10:11). Nobody ever has to take His place.",
        },
        live: {
          try: "Teach one person something that you know how to do. Let them do it their own way.",
          pray: "Name the people you care for. Ask the good shepherd to look after them, and to show you whom you can help to lead.",
        },
      },
    },
    "NUM.36": {
      guide: {
        heading: "Look closely",
        at: "NUM.32",
        verses: "1-23",
        title: "While you sit here",
        quote: "Shall your brothers go to war while you sit here?",
        read: "These are the last chapters of Numbers, and there's one river left to cross.\nChapter 31 is hard to read. God tells Israel to go to war with Midian, whose women had drawn them into sin at Peor. The men are killed. Moses orders the boys killed too, and every woman who has been with a man. The girls are kept alive as captives. The Bible tells it plainly.\nThen two tribes, Reuben and Gad, look around. The grass is good here, and they have a lot of cattle. They'd like to stop. Moses speaks sharply to them. He reminds them of the spies who frightened everybody forty years ago. Are these tribes going to do the same?\nThey come back with a promise. Their families can live here, but the men will cross over and stay with the others until everyone has a home.\nThe rest is a list of old camps, the borders of the land, safe cities for people who have killed by accident, and a rule about marriage for the five sisters.\nThis study compares being content once we're settled with helping until others are, too. As you read, notice what changes between the first request and the second.",
        asks: [
          ["Look closely", "Read Numbers 32:1–23. What do Reuben and Gad ask for at first, and what do they promise in the end?"],
          [
            "What it means",
            "Moses says that not helping would be a sin against the LORD. Why would it be against Him, and not only against the other tribes?",
          ],
          ["Think it through", "How does being comfortable change what we notice about other people?"],
          ["Compare", "What does Philippians 2 ask us to do, and how did Jesus do it first?"],
          ["Your own life", "Who is still struggling with something that you've already come through?"],
          ["Pull it together", "What would it look like for you to stay with someone until they're home, too?"],
        ],
        outside: {
          before: 3,
          title: "He could have gone home",
          read: "Tibor Rubin was a Jewish boy from Hungary who lived through a Nazi concentration camp. American soldiers freed him in May 1945. He promised himself that he'd go to America and join the Army, to thank them. He did, and he was sent to Korea, where he was captured.",
          more: "He was a prisoner for more than two and a half years. Many men around him were dying of hunger and sickness.\nThe Chinese officials who held him offered to send him back to Hungary. He could have left. He said no, and he stayed with the other Americans.\nHe knew from the first camp how to keep people alive. He risked his life to steal food, and he shared it. He made soup out of grass. He picked the lice off men who were too weak to do it. The soldiers said later that he had saved more than forty of them. “He saved my life when I could have laid in a ditch and died,” said Leo Cormier, a sergeant.\nIn 2005 he was given the Medal of Honor. “The real heroes are those who never came home,” he said.\nReuben and Gad had found what they wanted, and Rubin had a way out. In both stories, the good thing was to stay until the others could go home.",
          from: [
            {
              who: "Patty Nieberg, Task & Purpose, January 26, 2024",
              url: "https://taskandpurpose.com/history/holocaust-survivor-medal-of-honor/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PHP.2",
          verses: "1-8",
          title: "The interests of others",
          read: "Paul is a prisoner, and he's writing to friends whom he loves. He asks them for one thing that would make him very happy. He wants them to love each other and be of one mind.\nThen he tells them how. “In humility consider others more important than yourselves.” Each of them should look “not only to your own interests, but also to the interests of others.”\nHe doesn't say that their own needs don't count. He says not only.\nAnd he shows them where to look. Jesus existed “in the form of God,” and He didn't hold on to that. He became a servant, and He was obedient “to death— even death on a cross.” He was already home, and He came to get us.",
        },
        side: {
          before: 5,
          title: "I'm settled, or we're home",
          read: "There was nothing wrong with wanting good grass. Moses gave them the land in the end. What worried him was the thought that they would sit down while their brothers still had to fight.\nReuben and Gad changed their plan, and years later we hear how it went. “You have not deserted your brothers,” Joshua told them, and he blessed them and sent them home (Joshua 22:3–6).\nThat's the way to follow. God often gives us something good, and then lets us help somebody else to get there.\nWe can't fight every battle, and even strong people need rest. But we can keep the promises that we've made. Moses said it to these tribes in a sentence that people still use. “Be assured that your sin will find you out.” He was talking about a promise to help.",
        },
        live: {
          try: "Think of a hard thing that's behind you now. Call someone who's in the middle of it, and offer one kind of help.",
          pray: "Thank Jesus that He didn't stay where He was comfortable. Ask Him who still needs you to stand beside them.",
        },
      },
    },
  },
  audience: {
    "GEN.9": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.9",
        verses: "18-27",
        title: "The tent door",
        quote: "Their faces were turned away so that they did not see their father’s nakedness.",
        read: "Genesis 5 to 9 tells about Noah and the flood. By the end of it Noah has done something that nobody else in the story did. He trusted God when the world around him had turned to violence, and his family is alive because of it.\nThen comes a scene that is often left out of the children's books. Noah plants a vineyard. He drinks too much of the wine, and he ends up uncovered inside his tent. His son Ham sees him and goes outside to tell his brothers. Shem and Japheth take a garment, lay it across their shoulders and walk in backward. They cover their father without looking at him.\nWhat Noah says when he wakes up is hard to read, and people have long wondered about it. For this study, stay at the door of the tent. Three sons came upon the same man on the worst day we know of in his life. The Bible doesn't tell us why he drank. He had lived through the end of the world he knew, and he may have been carrying more than anyone could see.",
        asks: [
          ["Look closely", "Read Genesis 9:20–23. What does each son do when he learns about his father?"],
          ["Change places", "If you were Noah, what might it mean to you later to know how Shem and Japheth came in?"],
          [
            "Think it through",
            "What else was true about Noah besides what happened in the tent?",
            "Stevenson says that we need to understand the other things a person is.",
          ],
          ["Compare", "What does Simon see when he looks at the woman, and what does Jesus see?"],
          [
            "Weigh it",
            "How can you tell the difference between protecting someone's dignity and hiding something that needs to be told?",
            "Shem and Japheth didn't pretend that nothing had happened. They covered their father, and they didn't pass the story on.",
          ],
          ["Your own life", "Who do you know mostly by their worst day?"],
        ],
        outside: {
          before: 3,
          title: "More than the worst thing",
          read: "Bryan Stevenson is a lawyer who has spent about thirty years with people who are in prison, some of them on death row, and some of them children. In a television interview, he told what he has learned from them. “We are all more than the worst thing we have ever done,” he said.",
          more: "He explained what he meant. Someone who tells a lie isn't just a liar. Someone who takes something isn't just a thief. He said it is even true of a person who has killed someone. He wasn't saying that those things don't matter. “We can't do justice until we understand the other things you are,” he said.\nHe began to learn this as a law student, when he was sent to visit a man on death row in Georgia. He felt that he had very little to offer. But he found that just showing up made a difference to the man, and it changed Stevenson, too. He came away believing that we have to get close to people before we can see them clearly.",
          by: "Bryan Stevenson founded the Equal Justice Initiative and wrote the book Just Mercy.",
          from: [
            {
              who: "Bryan Stevenson on PBS NewsHour, December 9, 2020",
              url: "https://www.pbs.org/newshour/show/changing-the-criminal-justice-system-on-behalf-of-children",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.7",
          verses: "36-50",
          title: "“Do you see this woman?”",
          read: "A Pharisee named Simon invited Jesus to dinner. While they were at the table, a woman came in. The whole town knew her as a sinner. She stood behind Jesus and wept, and her tears fell on His feet. She wiped them with her hair and poured perfume on them.\nSimon didn't say anything out loud. He thought that if Jesus were really a prophet, He would know what kind of woman this was. Jesus did know. He turned toward her and asked Simon, “Do you see this woman?” Then He went through everything she had done for Him since she came in, one thing after another. He told her that her sins were forgiven.",
        },
        live: {
          try: "When someone's bad day comes up in conversation, tell something good that you know about them.",
          pray: "Think of someone you know mostly by one thing they did. Ask God to show you the rest of who they are.",
        },
        side: {
          before: 5,
          title: "Two ways to look at a person",
          read: "Ham and Simon both see something true. Noah really was drunk, and the woman really had sinned. But that is all they see, and neither of them does anything to help.\nShem, Japheth and Jesus know the same facts, and they respond with care. The two brothers cover their father. Jesus lets the woman come close, He speaks up for her, and He forgives her.\nTheirs is the better way to look at a person. It doesn't mean pretending that nothing is wrong. Jesus says openly that her sins are many. It means that we don't use what we saw to shame someone, and that we remember there is more to them than this.",
        },
      },
    },
    "GEN.11": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.11",
        verses: "1-9",
        title: "The day the words changed",
        quote: "so that they will not understand one another’s speech",
        read: "Genesis 10 and 11 tell how one family spread out and became many nations. Chapter 10 names them, clan by clan and language by language. Chapter 11 tells about the day when everybody stopped understanding each other.\nPicture the building site. Some people are shaping bricks, some are baking them, and some are carrying tar. All of them speak the same language. Then God mixes up their speech. The Bible gives us no names here, and it doesn't describe what it was like. It only says that they stopped building and were scattered.\nSo we have to wonder about the people. Somebody may have asked for a brick and gotten a blank look. Somebody may have thought that a friend was making fun of them. Some may have been frightened, and some may have been angry. As you read, think about how it feels when you can't make yourself understood, and about the people near you who feel that way every day.",
        asks: [
          ["Look closely", "Read Genesis 11:5–9. What changes for the builders in these verses?"],
          ["Change places", "Imagine that you're one of the builders. What would you do first when nobody understood you?"],
          ["Think it through", "What did the travelers and the people they met do that helped them understand each other?"],
          ["Compare", "At Babel people hear each other and can't understand. What is different for the crowd in Acts 2?"],
          [
            "Think it through",
            "Why might it have mattered to them to hear it in their own language?",
            "Many people in that crowd probably knew some Greek and could have gotten by. They heard about God in the words they grew up with.",
          ],
          [
            "Your own life",
            "Who near you might be tired of not being understood?",
            "It isn't always a matter of language. A person can be hard of hearing, or grieving, or new.",
          ],
        ],
        outside: {
          before: 3,
          title: "“We communicated”",
          read: "Two travelers spent ten days in China, and neither of them could speak Mandarin. On the flight over, they tried to greet the man beside them. He seemed unfriendly at first. Then he began to correct the way they said their numbers. He kept it up for the rest of the flight, and they ended up laughing together.",
          more: "It went on like that. In one town, people kept pressing them to come and eat in their restaurants. Then the travelers took out their phrase book and asked for help with it, and everyone wanted to teach them. One woman poured them tea and taught them silly sentences.\nIn a village, some children were afraid of them at first. One of the travelers started a game of tag, and it went on for a long time. Afterward a girl took the phrase book, looked something up, and read it to them: “Funny. Funny. Funny.” They had made plenty of mistakes with their words. What people answered to was the open book, the shared food, and the willingness to look a little foolish.",
          from: [
            {
              who: "“Our actions and outlook spoke for us,” The Christian Science Monitor, May 2, 2002",
              url: "https://www.csmonitor.com/2002/0502/p18s02-hfes.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.2",
          verses: "1-12",
          title: "Each in their own language",
          read: "This happens in Jerusalem, about seven weeks after Jesus rose from the dead. His followers are together in one place, and the city is full of visitors who have come for a feast. They are from Rome, Egypt, Arabia, and Mesopotamia, which is the part of the world where Babel was.\nThe Holy Spirit comes, and the followers begin to speak in other languages. A crowd gathers, and they can hardly believe it. “How is it then that each of us hears them in his own native language?” they ask. God didn't give everybody one language again. He spoke to each of them in the one they had.",
        },
        live: {
          try: "Learn how to say hello in the language of someone you see often, and use it.",
          pray: "Pray for someone who has just moved to a new place, and ask God how you could make it easier for them.",
        },
        side: {
          before: 5,
          title: "Scattered, and gathered",
          read: "At Babel, people who had been close suddenly became strangers. In Jerusalem, strangers suddenly understood the same good news. Many readers have seen the second story as an answer to the first.\nLook at how God does it. He doesn't make the visitors learn the disciples' language. He has the disciples speak in theirs. God goes to where the people are.\nThat is something we can do, too. The travelers in China didn't wait for others to learn English. They opened the book, and they were willing to get it wrong. When we want to understand someone, the better question isn't why they don't talk like us. It's what we could do to come closer.",
        },
      },
    },
    "GEN.14": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.12",
        verses: "10-20",
        title: "The one nobody asked",
        quote: "Please say you are my sister",
        read: "Genesis 12 to 14 is usually told as Abram's story. God calls him, and he goes. But he isn't alone. His wife, Sarai, leaves home, too. She sleeps in the same tents, walks the same roads, and goes hungry in the same famine.\nWhen they get near Egypt, Abram is afraid that someone will kill him to have her. He asks her to say that she is his sister. Soon Pharaoh's men notice how beautiful she is, and she is taken into the palace. Abram is given sheep, cattle, donkeys, servants and camels.\nRead it again and listen for Sarai. She doesn't say one word in this chapter. The Bible doesn't tell us if she agreed to the plan, or what those days were like for her. She may have been frightened, or angry, or she may have thought that she was saving her husband's life. As you read, stand next to her in that palace, and notice who is thinking of her.",
        asks: [
          ["Look closely", "Read Genesis 12:10–20. Who makes the decisions about Sarai in this story?"],
          ["Change places", "If you could have a few minutes with Sarai in the palace, what would you ask her?"],
          ["Think it through", "Why do you think it helps a person just to be asked?"],
          ["Compare", "Sarai and Esther are both taken into a king's palace. What does Esther have that Sarai doesn't?"],
          [
            "Your own life",
            "Who in your life is always there, and hardly ever gets asked?",
            "In Genesis 12:17 God acts, and the Bible says that it was “because of Abram's wife Sarai.”",
          ],
        ],
        outside: {
          before: 3,
          title: "“The gift of listening”",
          read: "In 2003 Dave Isay started StoryCorps. Two people who know each other sit down in a small booth, and one of them asks the other about their life. The conversation is recorded, and a copy can be kept at the Library of Congress. Isay says that people cry in almost every one, because we are so seldom listened to that closely.",
          more: "The question that opens people up the most, he says, is some form of this one: Is there anything you've wanted to tell me that you haven't told me before? One grandmother used it to tell something painful from her childhood that she had never told anybody. Later she had the recording played at her ninetieth birthday party.\nA man named George Caywood was interviewed by his daughter. In that booth he talked about his father's death by suicide. According to Isay, nobody had ever asked him about it before. The people who loved him may have thought that it was kinder not to. “The greatest gift you can give,” Isay says, “is this gift of listening.”",
          by: "Dave Isay is a radio producer and the founder of StoryCorps.",
          from: [
            {
              who: "Andrea Sachs, TIME, December 11, 2007",
              url: "https://time.com/archive/6908630/dave-isay-tell-me-a-story/",
            },
            {
              who: "Democracy Now!, December 3, 2007",
              url: "https://www.democracynow.org/2007/12/3/listening_is_an_act_of_love",
            },
          ],
        },
        connect: {
          before: 4,
          at: "EST.4",
          verses: "8-17",
          title: "Another woman in a palace",
          read: "Esther lives more than a thousand years later. She is a young Jewish woman who has been taken into the house of the king of Persia, and now she is the queen. A law has been made to destroy her people.\nHer cousin Mordecai sends her a message. He tells her everything, and he urges her to speak to the king. She answers that she could be put to death for going in without being called. They send messages back and forth. At last it is Esther who decides what will be done. She asks all the Jews in the city to fast for her, and she says, “If I perish, I perish!”",
        },
        side: {
          before: 5,
          title: "Talked about, or talked with",
          read: "Both women are in danger in a king's house. Around Sarai, the men talk about her. Abram decides, the officials praise her, Pharaoh takes her in, and nobody asks. Mordecai talks with Esther. He tells her the truth, he listens to what she is afraid of, and he leaves the choice with her.\nMordecai's is the better way to treat a person. Abram was afraid, and in that moment he saw what Sarai could do for him and not what it might do to her.\nNobody in Egypt was looking out for Sarai, but God was. He saw her, and He acted for her sake. When we learn to notice the person who hasn't been asked, we're learning to see people the way He does.",
        },
        live: {
          try: "Ask someone you know well, “Is there anything you've wanted to tell me that you haven't?” Then just listen.",
          pray: "Ask God to bring to mind someone who has been overlooked, and to show you how to notice them.",
        },
      },
    },
    "GEN.18": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.16",
        verses: "7-14",
        title: "Somebody asked her",
        quote: "where have you come from, and where are you going?",
        read: "Genesis 15 to 18 follows Abram and Sarai as they wait for a child. In the middle of their story there is somebody else, and it's easy to read right past her. Her name is Hagar. She is an Egyptian, and she is Sarai's servant.\nListen to how people talk about her in chapter 16. Sarai says “my maidservant.” Abram says “your servant.” They decide that she will have Abram's child, and the Bible doesn't say that anyone asked her. When she becomes pregnant, she looks down on Sarai, and Sarai treats her so harshly that she runs away.\nNow she is by a spring in the desert, pregnant and alone. She may be wondering if anybody will come after her. Sit down near that spring for a few minutes. The angel of the LORD finds her there, and the first thing he says is her name. Then he asks her two questions.",
        asks: [
          ["Look closely", "Read Genesis 16:1–8. What does the angel do for Hagar that Sarai and Abram don't?"],
          ["Change places", "What do you think it was like for Hagar to be asked where she had come from?"],
          ["Think it through", "Why might one small question change the way we see a person?"],
          ["Compare", "What do Hagar and the woman in the crowd have in common?"],
          ["Your own life", "Whose name could you learn, or use, this week?"],
          [
            "Pull it together",
            "What does it mean to you that God sees people whom others look past?",
            "Hagar gives God a name: “You are the God who sees me” (16:13).",
          ],
        ],
        outside: {
          before: 3,
          title: "Would they like carrots?",
          read: "Susan Fiske studies how we see one another. She and Lasana Harris showed people photographs while a scanner watched their brains. One part of the brain usually becomes active when we think about another person's mind. When people looked at someone who was homeless, that part stayed unusually quiet. It was as if they were not quite seeing a person.",
          more: "In some early research, they added one small question. They asked if the person in the picture would like a certain vegetable. That was all. To answer it, you have to imagine what it's like to be that person, sitting down to a meal, with likes and dislikes of their own. And the quiet part of the brain became active again.\nA question about vegetables doesn't fix anybody's troubles, and Fiske is careful about that. It didn't make people think more highly of someone's abilities. But it did help them to see that somebody was there. The angel's questions to Hagar are bigger than that, of course. They are about her past and her future, and he waits for her to answer.",
          by: "Susan Fiske is a psychologist at Princeton University who has studied prejudice for many years.",
          from: [
            {
              who: "Michael Price, Monitor on Psychology, October 2010",
              url: "https://www.apa.org/monitor/2010/10/compassion",
            },
            {
              who: "Susan Fiske, Annals of the New York Academy of Sciences, June 2009",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3777639",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.8",
          verses: "43-48",
          title: "“Someone touched Me”",
          read: "A crowd is pressing in on Jesus. He is on His way to the house of an important man whose daughter is dying. Behind Him is a woman who has been bleeding for twelve years. She has spent everything she had on doctors. She touches the edge of His cloak, and she is healed.\nShe could have slipped away. But Jesus stops and asks, “Who touched Me?” Peter points out that everybody is touching Him. Jesus keeps asking. She comes forward, trembling, and in front of all those people she tells Him why she touched Him. Then He calls her “Daughter,” and He tells her to go in peace.",
        },
        side: {
          before: 5,
          title: "Used, or seen",
          read: "In Sarai and Abram's tent, Hagar was a way to solve a problem. That is how a hurting person can come to treat somebody else, and in that moment they both did. At the spring she had a name, a past, and a future. In the crowd, Jesus could have kept walking, because the woman was already well. He stopped, and He called her “Daughter.”\nStopping to see the person is the better way, and God does it first. He finds Hagar when no one else is looking for her.\nIt's a hard story. The angel tells her to go back, and the Bible doesn't explain everything that we would like to know about that. But she doesn't go back unseen. She goes with a promise, and with a name for the God who found her.",
        },
        live: {
          try: "Learn the name of someone who serves you this week. Ask them one real question.",
          pray: "Thank God that He sees you. Then ask Him who else He would like you to see.",
        },
      },
    },
    "GEN.22": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.22",
        verses: "1-14",
        title: "The two walked on together",
        quote: "And the two walked on together.",
        read: "Genesis 19 to 22 ends on a mountain. People have thought about this chapter for thousands of years, and it is still hard to read. God tests Abraham, and He asks him to offer Isaac, the son he waited for all those years. We know from the first line that it's a test. Abraham doesn't.\nMost of the time we follow Abraham. This time, walk beside Isaac. He is carrying the wood, so he is old enough to climb with a load on his back. The Bible doesn't tell us his age. He can see the fire and the knife, and he has noticed that something is missing. “My father!” he says. “Where is the lamb?”\nAbraham answers him gently, and the two of them walk on together. The chapter says that twice. It doesn't tell us what either of them was feeling. God stops Abraham before any harm is done, and there is a ram caught in the bushes. As you read, notice how much is carried by that one word, “together.”",
        asks: [
          ["Look closely", "Read Genesis 22:6–8. What do Abraham and Isaac say to each other on the way up?"],
          ["Change places", "What do you think Isaac may have noticed about his father that morning?"],
          ["Think it through", "Why does it help to have someone near us, even when they can't change what is happening?"],
          ["Compare", "How do Jesus' friends and Isaac's father each answer when someone needs them near?"],
          ["Your own life", "Who is walking through something hard right now, and might like some company?"],
          [
            "Pull it together",
            "What does the name “The LORD Will Provide” mean to you after reading this chapter?",
            "Many Christians also think of Jesus here, a beloved Son who carried the wood up a hill.",
          ],
        ],
        outside: {
          before: 3,
          title: "What a hand can do",
          read: "James Coan is a psychologist who wanted to know what happens in us when somebody is near. In 2006 he and his team asked sixteen married women to lie in a brain scanner. They were told that a mild electric shock might be coming. Some of the time they lay there alone. Some of the time they held a stranger's hand, or their husband's.",
          more: "Their brains were watching for danger. With a stranger's hand to hold, that response went down a little. With their husband's hand, it went down a lot, and it went down most for the women who were happiest in their marriages.\nIt was a very small study, so Coan's team did it again later with a larger and more varied group of people, and it held up. They've seen it with mothers and children, too.\nThe threat of the shock was just the same each time. Nobody took it away. What changed was that someone was there. We often stay away from people in trouble because we don't know what to say. This suggests that we may not need to say much.",
          by: "James Coan is a psychologist at the University of Virginia.",
          from: [
            {
              who: "Chris Palmer, Monitor on Psychology, June 2019",
              url: "https://www.apa.org/monitor/2019/06/power-love",
            },
            {
              who: "University of Virginia, December 19, 2006",
              url: "https://news.virginia.edu/node/133028",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.14",
          verses: "32-42",
          title: "“Stay here and keep watch”",
          read: "It's the night before Jesus dies. He takes Peter, James and John into a garden with Him, and He tells them how He feels. “My soul is consumed with sorrow to the point of death,” He says. “Stay here and keep watch.”\nThen He goes a little farther and prays. He asks His Father to take the cup of suffering away, and He says, “Yet not what I will, but what You will.” When He comes back, His friends are asleep. “Were you not able to keep watch for one hour?” He asks Peter. It happens twice more. They don't know what to say to Him.",
        },
        side: {
          before: 5,
          title: "Near, or near and awake",
          read: "Jesus' friends were only a few steps away, but they weren't really with Him. They were tired, and Jesus knew that. “The spirit is willing,” He said, “but the body is weak.” Still, He had asked them for one thing, and it was to stay awake with Him.\nAbraham and Isaac walk side by side. This is a hard chapter, and Abraham doesn't tell Isaac everything. But when his son speaks, he doesn't turn away. He answers, “Here I am, my son.” That much we can learn from. When someone we love is troubled, we can stay awake to them, and we can listen.\nAnd when even good friends fall asleep, God doesn't. On the mountain, He had a ram ready.",
        },
        live: {
          try: "Sit with someone who is having a hard time. Put your phone away, and don't try to fix it.",
          pray: "Tell God about a walk that you're on now. Ask Him to help you notice that He is with you.",
        },
      },
    },
    "GEN.25": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.24",
        verses: "62-67",
        title: "His mother's tent",
        quote: "And Isaac loved her and was comforted after his mother’s death.",
        read: "Genesis 23 to 25 tells us about Sarah's death from her husband's side. Abraham weeps for her. He bargains for a field, and he buries her in the cave there. Then he sends his servant to find a wife for Isaac, and the story follows the servant for a whole chapter.\nBut Sarah had a son, too. Isaac isn't mentioned at the burial, and the Bible doesn't tell us where he was or how he took it. If you add up the ages in Genesis, he was about 37 when she died, and he was 40 when he married. So about three years go by.\nThen we see him walking in a field by himself, early in the evening. He brings Rebekah into “the tent of his mother Sarah,” and only then does the chapter let us know that he had still needed comfort. All that time, he had been carrying it. As you read, ask who in this family may have noticed.",
        asks: [
          ["Look closely", "Read Genesis 24:62–67. What clues are there about how Isaac has been?"],
          ["Change places", "What do you think Isaac may have missed most about his mother?"],
          ["Think it through", "Why do people often stop asking about a loss after a few months?"],
          ["Compare", "What does Jesus do with Mary's sadness before He does anything about her brother?"],
          ["Your own life", "Who do you know who lost someone a year ago or more?"],
          ["Pull it together", "What would you want people to understand about you when you are grieving?"],
        ],
        outside: {
          before: 3,
          title: "Grief, and grieving",
          read: "Mary-Frances O'Connor studies what grief does in the brain. She says that it helps to separate two words. Grief is the feeling that comes over you in a moment, like a wave. Grieving is the way that grief changes over time, and it never completely goes away. A wave can come years later, and it doesn't mean that anything has gone wrong.",
          more: "She thinks of grieving as a kind of learning. When we love somebody, our brain comes to count on them being there. After they die, it has to learn a new world, one day at a time. That's why people still reach for the phone to call someone who is gone. It takes a long time, and it doesn't move in a straight line. Birthdays and holidays can bring it all back.\nFriends often want to cheer a grieving person up. O'Connor says that it's better simply to be with them. We don't have to make the sadness stop. When somebody who understands shares the moment with us, we feel less alone in it.\nFor a small number of people, grief stays so strong for so long that they can't get back to living. There is good help for that, and it doesn't ask them to stop loving the person they lost.",
          by: "Mary-Frances O'Connor teaches psychology at the University of Arizona. She wrote The Grieving Brain.",
          from: [
            {
              who: "Speaking of Psychology, American Psychological Association, March 2022",
              url: "https://www.apa.org/news/podcasts/speaking-of-psychology/grieving-changes-brain",
            },
            {
              who: "Niranjana Rajalakshmi, University of Arizona News, October 2, 2023",
              url: "https://news.arizona.edu/news/how-brain-handles-grief-qa-mary-frances-oconnor",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.11",
          verses: "17-37",
          title: "Jesus wept",
          read: "Lazarus has been dead for four days when Jesus gets to Bethany. The house is full of people who have come to be with his sisters. Martha goes out to meet Jesus, and she wants to talk. He talks with her. “I am the resurrection and the life,” He tells her.\nThen Mary comes. She says the very same words that Martha said, “Lord, if You had been here, my brother would not have died,” but she falls at His feet, and she is crying. This time Jesus doesn't explain anything. He is “deeply moved in spirit and troubled.” He asks where they have laid Lazarus. And then He weeps.",
        },
        side: {
          before: 5,
          title: "Fixing it, or being there",
          read: "Jesus already knew what He was going to do. In a few minutes Lazarus would walk out of the tomb. He could have told Mary to stop crying because everything was about to be all right. He cried with her first.\nWe often do it the other way around. We hurry to say something that will make it better, or we wait for the person to get over it. In Genesis, nobody says anything about Isaac's sadness until it's being comforted.\nWhat Jesus does is the better way to love someone who is grieving. He sees that the two sisters need different things, and He gives each of them what she needs. God sees a sadness that nobody else has mentioned, and He doesn't put a deadline on it.",
        },
        live: {
          try: "Write to someone who lost a person they love more than a year ago. Say the person's name.",
          pray: "Tell God about someone you miss. You don't have to be finished being sad.",
        },
      },
    },
    "GEN.28": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.27",
        verses: "30-40",
        title: "Is there one left for me?",
        quote: "Haven’t you saved a blessing for me?",
        read: "Genesis 26 to 28 is usually told as Jacob's story. He gets the blessing, he runs away, and he sees heaven open in a dream. This time, stay behind in the tent with the others.\nThere are four people in this family, and they've been divided for a long time. Back in chapter 25 we read that Isaac loved Esau, and that Rebekah loved Jacob. Everybody in the house may have known it. Now Isaac is old, and he can't see. He is about to give his blessing, and he has told only one son.\nEsau does what his father asked. He hunts, he cooks, and he carries the food in. “Who are you?” his father asks. Isaac begins to shake. Then Esau, a grown man and a hunter, begs like a child. Jacob has done something wrong here, and so has Rebekah. But try to stand where each of them is standing, and notice what each one is afraid of losing.",
        asks: [
          ["Look closely", "Read Genesis 27:30–38. What does Esau ask for, and how many times does he ask?"],
          ["Change places", "What do you think Isaac may have felt when he understood what had happened?"],
          ["Another side", "What do you think it was like for Jacob to know that his father loved his brother more?"],
          ["Compare", "What does the father in Jesus' story say that Isaac can't say to Esau?"],
          ["Your own life", "Who near you may feel that there is nothing left for them?"],
          ["Pull it together", "How would it change a family if everyone believed that God had enough love for all of them?"],
        ],
        outside: {
          before: 3,
          title: "Do parents have a favorite?",
          read: "In 2025, researchers led by Alexander Jensen put together 30 studies, with more than 19,000 people, to see whether parents treat their children differently. They often do. On average, parents were more likely to favor daughters, and children who were responsible and organized. Older children were usually given more freedom.",
          more: "The studies couldn't say why, and Jensen is careful about that. They also can't tell you about any one family. But he does say what is known about the child who gets less. That child tends to have a harder time with mental health and with getting along in the family.\nHe hopes that parents will notice their own habits. Often one child is simply easier to get along with, or likes the same things we do. That may be what happened with Isaac. “Isaac had a taste for wild game,” Genesis says, and so he loved Esau, the hunter. It may have seemed harmless.\n“It is crucial to ensure all children feel loved and supported,” Jensen says. Treating children exactly the same isn't always possible, since they need different things. But a child shouldn't have to wonder if there is anything left.",
          by: "Alexander Jensen studies families at Brigham Young University in Utah.",
          from: [
            {
              who: "American Psychological Association, January 16, 2025",
              url: "https://www.apa.org/news/press/releases/2025/01/parental-favoritism",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.15",
          verses: "25-32",
          title: "The son in the field",
          read: "You met this family in the first study. The younger son has wasted everything and come home, and his father is giving him a party. The older son has been out working. When he hears the music and finds out what it's for, he is so angry that he won't go in.\nHis father comes out to him and pleads with him. The son says what has been on his mind for years. “You never gave me even a young goat so I could celebrate with my friends.” His father answers, “Son, you are always with me,” and he tells him that everything he has belongs to him, too. Jesus stops there. We never find out if the older brother went in.",
        },
        side: {
          before: 5,
          title: "One blessing, or enough for both",
          read: "Both of these sons have been working while their brother got what they wanted. Both of them feel that nothing is left for them. But their fathers answer differently.\nIsaac says, “What is left that I can do for you, my son?” In that family there was one blessing for the firstborn, and it was gone. The father in Jesus' story goes outside to find his angry son, and he tells him that there has always been enough.\nJesus is showing us what God is like. He doesn't have to take from one child to love another. When we believe that, we can stop competing, and we can go out and look for the person who is standing in the field. Everyone in that tent needed to be seen, Jacob and Rebekah, too.",
        },
        live: {
          try: "Tell someone in your family one thing that you love about them. Choose the one who hears it least.",
          pray: "Tell God where you've felt passed over. Then thank Him for something that He has given you.",
        },
      },
    },
    "GEN.31": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.29",
        verses: "16-35",
        title: "The one who wasn't chosen",
        quote: "This time I will praise the LORD.",
        read: "Genesis 29 to 31 is usually told as the love story of Jacob and Rachel. He sees her at the well, and he works for years to marry her. But there are two sisters in this house. Try reading it as Leah.\nHer father puts her in her sister's place at the wedding. We aren't told if anyone asked her. In the morning, the first thing she hears from her husband is an argument about how she isn't the one he wanted. Then he marries Rachel, too.\nWhen Leah's sons are born, she gives each one a name, and the names are like pages from a diary. “Surely my husband will love me now,” she says. And later, “Now at last my husband will become attached to me.” Rachel is watching, and she has the love that Leah wants, but she has no children. Each of them looks at the other and sees what is missing. As you read, notice who does see Leah.",
        asks: [
          ["Look closely", "Read Genesis 29:31–35. How do Leah's words change from one son to the next?"],
          ["Change places", "What do you think Rachel may have felt each time that Leah had a baby?"],
          ["Think it through", "Why is it so easy to see what someone else has, and so hard to see what they're missing?"],
          ["Compare", "What do the first workers in Jesus' story miss because they're watching the others?"],
          ["Your own life", "Who do you compare yourself with the most?"],
          ["Pull it together", "What would change if you believed that God sees you the way He saw Leah?"],
        ],
        outside: {
          before: 3,
          title: "One pie, or a different way to look",
          read: "Jennifer Lerner studies feelings and decisions at Harvard. She describes envy as a mix of feeling smaller than somebody, being angry about it, and resenting them for it. It doesn't pass quickly. It can hang on and take over.",
          more: "She says that it feeds on one idea, which is that life is like a pie. If you get a bigger piece, there must be less for me. Sometimes that's true, but usually it isn't. A friend's good news doesn't use up all the good news.\nLerner doesn't say to stop comparing. Nearly everyone does it, and seeing so much of other people's lives online makes it worse. She suggests that we compare ourselves with the person we used to be, instead of with other people. She has lupus, and there was a time when she was much sicker than she is now. When she looks back at that, she isn't envious of anybody. She is thankful.\nLeah and Rachel didn't have an easy way out. They lived in one household, with one husband between them. But by the time Judah is born, Leah has stopped measuring. For that moment, at least, she isn't looking at Rachel or at Jacob.",
          by: "Jennifer Lerner is a psychologist at the Harvard Kennedy School.",
          from: [
            {
              who: "Harvard Gazette, March 29, 2022",
              url: "https://news.harvard.edu/gazette/story/2022/03/whats-a-little-envy-amongst-friends/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.20",
          verses: "1-16",
          title: "The workers who were counting",
          read: "Jesus tells a story about a man who hires workers for his vineyard. Some start early in the morning, and they agree on a day's pay. He goes back and hires more, again and again, until there is only an hour left in the day.\nThat evening he pays them all, beginning with the last ones. They get a full day's pay. The first workers see it, and they expect to get more. When they get what they were promised, they grumble. “You have made them equal to us,” they say.\nThe owner answers one of them kindly. “Friend, I am not being unfair to you.” Then he asks, “Are you envious because I am generous?”",
        },
        side: {
          before: 5,
          title: "Watching each other, or looking up",
          read: "The first workers were happy with their pay until they saw what somebody else got. Rachel and Leah live like that for years. Each of them has something good, and neither one can enjoy it, because the other one has something different.\nThen Leah has a fourth son. This time she doesn't say anything about her husband. “This time I will praise the LORD,” she says. Nothing in her house has changed, but she is looking in another direction.\nThat is the better way, even if she couldn't stay there all the time, and we can't either. God had seen her long before Jacob did. And it's from Judah, the son she named that day, that King David came, and Jesus after him.",
        },
        live: {
          try: "When you catch yourself comparing this week, say one good thing about the other person out loud.",
          pray: "Tell God where you feel overlooked. Then thank Him for one thing without comparing it to anyone's.",
        },
      },
    },
    "GEN.36": {
      at: "GEN.35",
      guide: {
        heading: "Inside the scene",
        story: false,
        at: "GEN.34",
        verses: "1-7",
        title: "What about Dinah?",
        quote: "a thing that should not be done.",
        read: "Genesis 32 to 36 has some happy scenes. Jacob and Esau meet and weep. The family goes back to Bethel. But chapter 34 is one of the saddest in the book, and people often hurry past it. If it's too close to something in your own life, you can skip this one.\nDinah is Jacob's daughter. She goes out to visit the young women who live nearby, and the prince of that place, Shechem, takes her by force. The Bible is plain about it. It calls it an outrage, “a thing that should not be done.”\nThen everybody starts talking. Shechem wants to marry her. His father talks about land and trade. Jacob keeps silent until his sons get home. Her brothers are full of grief and fury, and they make a cruel plan. Shechem does speak to her tenderly, after what he has done. But the chapter never shows anyone asking her what she needs, and we never hear a word from her. As you read, listen for the one who is missing from the conversation.",
        asks: [
          ["Look closely", "Read Genesis 34:1–7 and 30–31. Who speaks, and what is each of them worried about?"],
          ["Change places", "What do you wish that someone had said to Dinah?"],
          ["Think it through", "Why do people sometimes stay silent when someone has been hurt this way?"],
          ["Compare", "What does Jesus do for the woman in the synagogue that we never see anyone do for Dinah?"],
          ["Your own life", "How could you become a person who is safe to tell?"],
          ["Pull it together", "What does it say about God that He kept Dinah's story in the Bible?"],
        ],
        outside: {
          before: 3,
          title: "What helps someone who has been hurt",
          read: "RAINN is a group in the United States that helps people who have been sexually assaulted. Its staff are often asked what to say to a friend. They say that what helps is to listen, and to let the person know that you believe them.",
          more: "They suggest a few plain sentences. “I believe you.” “It's not your fault.” “You are not alone.” “I'm sorry this happened.” Many people who have been hurt are afraid that nobody will believe them, or that they'll be blamed, so those words matter a great deal.\nThen keep on being there. Check in from time to time. There isn't a timetable for healing, so don't tell the person that they should be over it by now. Learn what help there is, so that you can tell them about it. Dinah's brothers were angry for her sake, but what they did wasn't about helping her. Many people died, and we aren't told that anyone asked her.\nIf this has happened to you, it wasn't your fault. In the United States you can call RAINN at 1-800-656-4673, and somebody will listen.",
          by: "RAINN stands for the Rape, Abuse & Incest National Network. It runs the National Sexual Assault Hotline.",
          from: [
            {
              who: "RAINN, “Tips for Talking with Survivors of Sexual Assault,” read in December 2026",
              url: "https://rainn.org/node/2157",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.13",
          verses: "10-17",
          title: "“Daughter of Abraham”",
          read: "Jesus is teaching in a synagogue on the Sabbath. A woman is there who has been bent over for eighteen years. She can't stand up straight. She doesn't ask for anything. Jesus sees her, and He stops what He is doing. He calls her over, He speaks to her, and He puts His hands on her. She stands up and praises God.\nThe leader of the synagogue is annoyed. He talks to the crowd about rules, as if she weren't there. Jesus won't have it. He calls her a “daughter of Abraham,” and He says that she should be free. She belongs, and He says so in front of everyone.",
        },
        side: {
          before: 5,
          title: "Talking about her, or talking to her",
          read: "In Genesis 34, everyone talks about Dinah. To Shechem she is somebody to get. To his father she is part of a trade. Her own father thinks about the danger to the family, and her brothers think about the insult. Some of them do care about her. But we aren't told that any of them asked her what she needed.\nIn Luke 13 there is also a crowd, and a woman, and men who are arguing. The difference is Jesus. He sees her first, and He speaks to her before He speaks to them.\nHe is the one to follow. When someone has been hurt, the first question isn't what it means for the rest of us. It's what they need. Dinah was a daughter of Abraham, too, and she mattered to God, even if nobody thought to ask her.",
        },
        live: {
          try: "Save a helpline number in your phone, so that you'll have it if a friend ever needs it.",
          pray: "Pray for someone whose story has never been heard. If it's yours, God is listening.",
        },
      },
    },
    "GEN.41": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.38",
        verses: "24-26",
        title: "“More righteous than I”",
        quote: "She is more righteous than I, since I did not give her to my son Shelah.",
        read: "Genesis 37 to 41 follows Joseph, except for one chapter. Chapter 38 stops and tells us about his brother Judah and a woman named Tamar. It's an uncomfortable story. Try reading it from where she stands.\nTamar has been married to two of Judah's sons, and both have died. In that world a widow without a child had very little to live on. The custom was that the next brother would marry her and care for her. Judah promises that he will see to it, and then he doesn't. He sends her back to her father's house, and she waits for years.\nSo she takes a desperate step. She covers her face, and Judah takes her for a prostitute and sleeps with her. When he hears that she is pregnant, he is ready to have her put to death. Then she sends him his own seal and staff. As you read, notice how sure he is, and how fast it changes.",
        asks: [
          ["Look closely", "Read Genesis 38:11–14 and 24–26. What did Judah promise, and what did he do?"],
          ["Change places", "What do you think those years of waiting may have been like for Tamar?"],
          ["Think it through", "Why is it easier to be angry about someone else's wrong than about our own?"],
          ["Compare", "What helps Judah and David each to see themselves?"],
          ["Your own life", "When has someone shown you something true about yourself?"],
          ["Pull it together", "How would you like to respond the next time you find out that you were wrong?"],
        ],
        outside: {
          before: 3,
          title: "The lawyer who wrote a letter",
          read: "In 1984 a man named Glenn Ford was sentenced to death in Louisiana for a murder that he didn't commit. He spent almost thirty years on death row. In 2014 new evidence showed that somebody else had done it, and he was let go. A year later, a letter was printed in the Shreveport newspaper. It came from Marty Stroud, the lawyer who had put him there.",
          more: "Stroud didn't make excuses. He said that he hadn't had any evidence that would have cleared Ford, but that this was no excuse. He had heard rumors about other men, and he should have looked into them. “I was arrogant, judgmental, narcissistic and very full of myself,” he wrote. “I was not as interested in justice as I was in winning.”\nHe apologized to Ford “for all the misery I have caused him and his family.” He apologized to the family of the man who was killed, too, for the false hope he had given them. He told the court that he was sorry that evidence hadn't been shared. He asked the state to pay Ford for the years he had lost. As for mercy, he said that he didn't deserve any himself.\nFord was very sick by then. A letter couldn't give him back thirty years. But Stroud told the truth about it in public, with his name on it.",
          by: "Debra Cassens Weiss wrote about the letter for the American Bar Association's magazine.",
          from: [
            {
              who: "Debra Cassens Weiss, ABA Journal, March 25, 2015",
              url: "https://www.abajournal.com/news/article/prosecutor_i_was_arrogant_judgmental_narcissistic_in_capital_prosecution_of",
            },
            {
              who: "Equal Justice Initiative, March 27, 2015",
              url: "https://eji.org/news/prosecutor-apologizes-for-sending-innocent-glenn-ford-to-death-row",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.12",
          verses: "1-13",
          title: "“You are that man!”",
          read: "King David has taken another man's wife, and he has had the man killed. Months go by, and he hasn't said a word about it. God sends the prophet Nathan, who tells him a story.\nA rich man had many sheep, he says. A poor man had only one little lamb, and it was like a daughter to him. The rich man took it and served it for dinner. David is furious. “The man who did this deserves to die!” he says.\n“You are that man!” says Nathan. David could have sent him away, or worse. He says, “I have sinned against the LORD.”",
        },
        side: {
          before: 5,
          title: "“Burn her,” or “I was wrong”",
          read: "Judah and David both start out as judges. Each of them is told about somebody's sin, and each of them wants the harshest punishment. Neither one sees that he is talking about himself.\nThen each of them is shown the truth, and this is the moment to watch. Judah had the power to say that the staff was stolen. David had the power to silence Nathan. Neither of them does it. Judah says out loud that she is more in the right than he is. David says, “I have sinned.”\nThat second response is the one to follow. It's much better to be quick to say “I was wrong” than to be quick to judge. The Bible remembers Tamar. When Matthew lists the family of Jesus, her name is in it.",
        },
        live: {
          try: "If there's something you need to own up to, say it this week. Leave out the word “but.”",
          pray: "Ask God to show you what you can't see about yourself. Then listen for a minute.",
        },
      },
    },
    "GEN.45": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.45",
        verses: "1-8",
        title: "“Please come near me”",
        quote: "But they were unable to answer him, because they were terrified in his presence.",
        read: "Genesis 42 to 45 is usually told from Joseph's side. This time, stand with the brothers. They have come to Egypt because their families are hungry. The governor is a hard man to understand. He accuses them, he feeds them, he puts them in order by age, and he seems to know too much.\nThey have carried a secret for more than twenty years. When things go wrong, it's the first thing they think of. “Surely we are being punished because of our brother,” they say. They remember how he begged.\nThen the governor sends everybody else out of the room. He is weeping, and he says the last thing they ever expected to hear. “I am Joseph!” No one can speak. The person they hurt the most is standing in front of them, and he has all the power now. As you read, imagine what each of them may have been thinking, and notice what Joseph asks them to do.",
        asks: [
          ["Look closely", "Read Genesis 42:21–23 and 45:1–5. What are the brothers carrying, and how does Joseph speak to them?"],
          ["Change places", "If you were one of the brothers, what would you be most afraid of?"],
          ["Think it through", "What does it take for two people to live near each other again after a great wrong?"],
          ["Compare", "How does Jesus calm His disciples, and how does Joseph calm his brothers?"],
          ["Your own life", "Is there somebody who may be afraid of what you'll say to them?"],
          ["Pull it together", "What does God do with people who are afraid to face Him?"],
        ],
        outside: {
          before: 3,
          title: "Neighbors in Rwanda",
          read: "In 1994, in the African country of Rwanda, about 800,000 people were killed in a hundred days. Most of them were Tutsi, and many of the killers were Hutu people who had lived near them. Years later, a Christian group called Prison Fellowship Rwanda started a village where people from both sides could live next to each other.",
          more: "Jeanette Mukabyagaju is Tutsi, and she lost most of her family. Afterward, she hated Hutu people so much that she wouldn't meet them. Anastasie Nyirabashyitsi is Hutu. In 1994 she saw Tutsi people being stopped at the roadblocks, and she knew that they would be killed.\nThey ended up as neighbors in the village. One day in 2007, Jeanette needed somebody to watch her child, and she asked Anastasie. “If she can ask me to keep her child, it's because she trusts me,” Anastasie said. They have been friends ever since.\nWomen from both sides meet every week to weave baskets. It wasn't quick. “It wasn't easy to trust one another,” Anastasie says. But they go on living side by side.",
          by: "The Associated Press visited the village thirty years after the killing began.",
          from: [
            {
              who: "Associated Press, in Voice of America, April 6, 2024",
              url: "https://www.voanews.com/a/women-s-collaborative-efforts-at-rwandan-reconciliation-village-give-hope-for-unity-/7559953.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.24",
          verses: "36-49",
          title: "“Peace be with you”",
          read: "It's the evening of the day that Jesus rose. His disciples are together in a room. Only a few days ago, most of them ran away when He was arrested, and Peter said that he didn't know Him. Now they are hearing that He is alive.\nSuddenly He is standing there. The first thing He says is “Peace be with you.” They're terrified, and they think that they're seeing a ghost. He tells them to look at His hands and feet, and to touch Him. He asks if they have anything to eat, and He eats a piece of fish in front of them. Then He sends them out to tell the world about forgiveness.",
        },
        side: {
          before: 5,
          title: "What they expected, and what they heard",
          read: "In both of these rooms, there are people who have let down somebody they should have stood by. In both of them, he is suddenly right there, alive. And in both of them, the first feeling is fear.\nListen to what is said to them. Joseph says, “Please come near me.” Jesus says, “Touch Me and see.” Neither one keeps his distance, and neither one begins with a list of what they did. Joseph does name it. He says, “the one you sold into Egypt.” But he says “your brother” first.\nIf you've been hurt, and it's safe, theirs is a way to begin. And if you're the one who is afraid, look at the brothers. They couldn't say a word, and they came near anyway. That was enough for a start.",
        },
        live: {
          try: "Think of someone who may feel awkward around you. Be the first one to say something kind.",
          pray: "Tell God what you've been afraid to face with Him. Imagine Him saying, “Peace be with you.”",
        },
      },
    },
    "GEN.50": {
      guide: {
        heading: "Inside the scene",
        at: "GEN.50",
        verses: "15-21",
        title: "Seventeen years, and still afraid",
        quote: "What if Joseph bears a grudge?",
        read: "Genesis 46 to 50 has a move to a new country, a family blessing and a great funeral. Then, at the very end, there is a small scene that is easy to miss. It's about the brothers.\nJoseph forgave them back in chapter 45. He kissed each one of them, and he gave them homes and food. That was seventeen years ago. All that time, it seems, they have been wondering if he meant it. When their father dies, the fear comes right back. They send Joseph a message first. Maybe they're afraid to face him. Then they come, and they offer to be his slaves.\nJoseph weeps when he hears it. The Bible doesn't tell us why. This study is about the difference between being forgiven and believing it. Stand with the brothers as you read, and then with Joseph. What might each of them have been carrying?",
        asks: [
          ["Look closely", "Read Genesis 50:15–21. How do the brothers try to protect themselves?"],
          ["Change places", "Why do you think Joseph wept when he got their message?"],
          ["Think it through", "What makes it hard to believe that we've really been forgiven?"],
          ["Compare", "What does Jesus give the man on the mat before he can do anything for himself?"],
          ["Your own life", "Is there something that you still offer to pay for, though it's been forgiven?"],
          ["Pull it together", "What would you do differently if you were sure that God had forgiven you?"],
        ],
        outside: {
          before: 3,
          title: "The young man next door",
          read: "In 1993, Mary Johnson's only child, Laramiun Byrd, was shot at a party in Minneapolis. He was 20. The boy who did it, Oshea Israel, was 16, and he went to prison. Mary was angry at him for twelve years. Then she asked if she could meet him.",
          more: "They met in the prison, and they talked. She told him about her son, and he began to see her son as a real person. “He became human to me,” he said. When she left, she knew that the anger was gone. After he got out, he moved into the building where she lived, right next door. She called him her son.\nYou might think that this would be the end of it for him. But listen to what he told her. “Sometimes I still don't know how to take it,” he said, “because I haven't totally forgiven myself yet.” He told her that it was amazing to have her still believe in him, after all the pain he had caused, and that it helped him to stay on the right path.\nShe had truly forgiven him. It was real, whether he could feel it that day or not. It takes some of us a long time to live as if it's true.",
          by: "Mary Johnson started a group for mothers whose children had been killed. She died in 2024.",
          from: [
            {
              who: "NPR staff, on WUNC, May 20, 2011",
              url: "https://www.wunc.org/2011-05-20/forgiving-her-sons-killer-not-an-easy-thing",
            },
            {
              who: "Steve Hartman, CBS News, June 8, 2011",
              url: "https://www.cbsnews.com/news/love-thy-neighbor-sons-killer-moves-next-door",
            },
            {
              who: "MPR News, April 9, 2024",
              url: "https://www.mprnews.org/episode/2024/04/09/mary-johnson-roy-dies-71",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.2",
          verses: "1-12",
          title: "“Son, your sins are forgiven”",
          read: "Jesus is teaching in a house in Capernaum, and it's so crowded that no one else can get in. Four men come with a friend who can't walk. They climb up, open the roof, and let him down on his mat, right in front of Jesus.\nEveryone can see what he needs. Jesus says something they don't expect. “Son, your sins are forgiven.” The man hasn't said anything. He can't get up yet. Some of the teachers of the law are thinking that only God can forgive sins. Jesus knows it. So that they will know that He has the right to do it, He tells the man to get up, take his mat, and go home. And he does.",
        },
        side: {
          before: 5,
          title: "“We are your slaves,” or walking home",
          read: "The brothers have already been forgiven, and they're still trying to pay. “We are your slaves!” they say. They're offering Joseph the very thing that they did to him. He doesn't want it. He tells them twice not to be afraid.\nThe man on the mat has nothing to offer. He is told that he is forgiven, and he is told to get up. He takes Jesus at His word, and he walks out carrying the thing that used to carry him.\nHis is the response to follow. Being sorry is right, and so is making things right when we can. But forgiveness isn't a loan. When God gives it, He isn't waiting for the day when He can take it back. We can get up and go home.",
        },
        live: {
          try: "Write down one thing you know God has forgiven. Under it, write “forgiven,” and put it away.",
          pray: "Thank God for forgiving you. If you can't feel it yet, tell Him that, too.",
        },
      },
    },
    "EXO.4": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.1",
        verses: "15-21",
        title: "Two midwives and a king",
        quote: "The midwives, however, feared God and did not do as the king of Egypt had instructed; they let the boys live.",
        read: "Exodus 1 to 4 is where we meet Moses. But before he can grow up, five women have to keep him alive. Look at the story from where they are standing.\nTwo of them are midwives, Shiphrah and Puah. The king of Egypt calls them in and tells them to kill every boy who is born to a Hebrew mother. He is the most powerful man they'll ever see, and they work with their hands. They go home and don't do it. Then there is a mother who hides her baby, and a sister who watches over a basket. And there is Pharaoh's own daughter, who opens the basket and finds a little boy crying.\nThe Bible never tells us the name of this Pharaoh. It tells us the names of the midwives. As you read, notice what the king sees when he looks at these babies, and what the women see.",
        asks: [
          ["Look closely", "Read Exodus 1:15–21 and 2:1–10. What does each of the five women do?"],
          ["Change places", "What do you think Shiphrah and Puah may have talked about on the way home?"],
          ["Think it through", "How does fearing God change the way we feel about powerful people?"],
          ["Compare", "What does Rahab have in common with the midwives, and with Pharaoh's daughter?"],
          ["Your own life", "Who is easy to ignore where you live, and what do they need?"],
          ["Pull it together", "What small thing could you do to protect someone who can't protect themselves?"],
        ],
        outside: {
          before: 3,
          title: "The midwife who said no",
          read: "Stanisława Leszczyńska was a midwife in Poland. During the Second World War, her family smuggled food and false papers to Jewish people, until they were found out. She was sent to the Auschwitz concentration camp, and she was put to work with women who were having babies there. She was ordered to help kill the babies after they were born. She refused.",
          more: "She was taken to the camp's senior doctor, and she refused again. Her son said that no one knew why they didn't kill her for it.\nShe stayed for two years, and she took care of the mothers with almost nothing to work with. She said later that she had delivered about 3,000 babies. She couldn't save most of them. Many were killed by others, or they died of hunger and cold. Some were taken away and given to German families, and she secretly marked them, so that their mothers might find them one day. About thirty lived to leave the camp.\nShe rarely spoke of it until she retired in 1957. Many years afterward, a mother named Maria Saloman said, “My Liz owes her life to Stanislawa Leszczyńska. I cannot think of her without tears coming to my eyes.”",
          by: "Erin Blakemore wrote this story for the History Channel's website in 2018.",
          from: [
            {
              who: "Erin Blakemore, History, 2018",
              url: "https://www.history.com/news/auschwitz-midwife-stanislawa-leszczynska-saint",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JOS.2",
          verses: "1-14",
          title: "The woman on the city wall",
          read: "Years later, God's people are about to enter the land He promised them. Two spies slip into the city of Jericho, and they stay in the house of a prostitute named Rahab. The king finds out. He sends her an order to bring the men out.\nShe has already hidden them on her roof, under stalks of flax. She sends the soldiers off in the wrong direction. Then she goes up and tells the spies why. She has heard what God did at the Red Sea. “The LORD your God is God in the heavens above and on the earth below,” she says. She asks them to spare her family, and they promise that they will.",
        },
        side: {
          before: 5,
          title: "What the king sees, and what they see",
          read: "In both stories, a king gives an order, and he expects to be obeyed. Pharaoh looks at a baby and sees a danger. The king of Jericho wants the men brought out. Neither of them seems to think that a midwife, or a woman like Rahab, could stand in his way.\nThe women look at the same people, and they see somebody who will die if they do nothing. They're afraid of something greater than the king. The midwives “feared God.” Rahab has heard about Him, and it changes whose side she is on. Pharaoh's daughter may not have known Him at all, and “she had compassion.”\nTheirs is the way to follow. They couldn't end slavery or stop a war. Each of them kept one person alive, or two, or a houseful. God built the rescue of a whole people on that.",
        },
        live: {
          try: "Find out about one group near you that helps mothers, babies or children, and ask what they need.",
          pray: "Pray for someone who is in danger or has no one to speak for them. Ask God what is yours to do.",
        },
      },
    },
    "EXO.7": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.5",
        verses: "6-21",
        title: "Bricks without straw",
        quote: "No straw has been given to your servants, yet we are told, ‘Make bricks!’",
        read: "Exodus 5 to 7 is usually read as a contest between Moses and Pharaoh. This time, go down to where the bricks are made, and stand with the people in the middle.\nThe Israelite foremen are slaves, too, but they've been put in charge of the others. When Pharaoh stops giving out straw, the people have to find their own, and the number of bricks stays the same. The foremen are beaten when they come up short. They go to Pharaoh and beg him to be fair. “Slackers!” he shouts.\nThey come out, and there is Moses. They're furious with him. He had promised them freedom, and now it's worse. When he tells them again that God will set them free, they can't take it in. The Bible says that it was “on account of their broken spirit and cruel bondage.” This study compares two voices that speak to tired people. As you read, notice what Pharaoh calls them, and what God says about them.",
        asks: [
          ["Look closely", "Read Exodus 5:6–21 and 6:5–9. What does Pharaoh say about the people, and what does God say?"],
          ["Change places", "If you were one of the foremen, what would you have said to Moses?"],
          ["Think it through", "Why is it hard to believe good news when you're worn out?"],
          ["Compare", "What does Jesus offer to tired people that Pharaoh doesn't?"],
          ["Your own life", "Who do you know that is too tired to hope right now?"],
          ["Pull it together", "How could you help somebody like that without giving them one more thing to do?"],
        ],
        outside: {
          before: 3,
          title: "They're still making bricks",
          read: "In parts of India today, families are held as slaves and made to make bricks. The International Justice Mission, a Christian organization, helps to set them free. At one brick kiln in the city of Bangalore, 18 people were set free. Some had been there for seven years. They worked from sunrise to sunset, every day of the week.",
          more: "The parents had been promised good jobs. Then they were told that they owed money, and the debt was false, and it kept growing. Children as young as five had to work.\nOne man, who is called Ankit in the story, had three children. When his father died, the owner let him go to the funeral, but he kept the children there so that Ankit would have to come back. “The kiln owner told me he would break my legs if I attempted to leave this place,” he said. Another father, Sunil, had only wanted to earn enough to send his daughter to school. She was seven, and she was making bricks.\nOn the day they were freed, each of them was given an official paper that said so. People from the mission would go on helping them for two years.",
          by: "The men's names were changed to protect them. The page doesn't say what year it happened.",
          from: [
            {
              who: "International Justice Mission, read in December 2026",
              url: "https://www.ijm.org/news/five-families-rescued-from-years-of-bonded-labor-slavery",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MAT.11",
          verses: "25-30",
          title: "“Come to Me”",
          read: "Jesus has been teaching in the towns of Galilee, and many people haven't listened. He stops and thanks His Father that the good news has been shown to little children, and not only to the wise.\nThen He speaks to everyone who is worn out. “Come to Me, all you who are weary and burdened, and I will give you rest.” He talks about a yoke, the wooden bar that lets an ox pull a heavy load. His yoke is different. “I am gentle and humble in heart,” He says, “and you will find rest for your souls. For My yoke is easy and My burden is light.”",
        },
        side: {
          before: 5,
          title: "“Slackers,” or “Come to Me”",
          read: "Pharaoh looks at exhausted people and says that they're lazy. If they have time to talk about God, they must need more to do. He doesn't know them, and he doesn't ask.\nGod has been listening. “I have heard the groaning of the Israelites,” He says. When they're too crushed to believe Him, He doesn't call them names, and He doesn't take the promise back. He goes ahead and rescues them.\nJesus speaks to tired people in the same way. He doesn't tell them to pull harder. He says that He is gentle, and He tells them to come. That's the voice to listen to, and it's the voice to use. When someone is too worn out to hope, they may not need a lecture about faith. They may need someone who will stay close and carry some of the straw.",
        },
        live: {
          try: "Do one chore or errand for someone who is worn out. Don't wait for them to ask.",
          pray: "If you're the tired one, tell Jesus only that. If you're not, pray for someone who is.",
        },
      },
    },
    "EXO.11": {
      at: "EXO.9",
      guide: {
        heading: "Inside the scene",
        at: "EXO.9",
        verses: "13-26",
        title: "The Egyptians who listened",
        quote: "Those among Pharaoh’s officials who feared the word of the LORD hurried to bring their servants and livestock to shelter",
        read: "We usually read about the plagues in Exodus 8 to 11 from Israel's side. This time, stand with the Egyptians. Your king is in a contest with a God you don't know, and it's your well, your cattle and your field that are being ruined.\nBy the seventh plague, something is changing. Moses gives a warning. Tomorrow there will be hail such as Egypt has never seen, and anyone left outside will die. But this time he also tells the Egyptians how to be safe. Bring everything in.\nAnd some of them do. Pharaoh's own officials split into two groups overnight. Some fear the word of the LORD, and they hurry. Others pay no attention, and they leave their servants and animals in the field. The same words reached all of them. This study compares hearing a warning with acting on it. As you read, think about who was standing in those fields.",
        asks: [
          ["Look closely", "Read Exodus 9:13–26. What does God tell the Egyptians to do, and who does it?"],
          ["Change places", "If you were a servant in one of those fields, what would you hope that your master believed?"],
          ["Think it through", "Why do people ignore a warning, even when it's a kind one?"],
          ["Compare", "How is the king of Nineveh different from the king of Egypt?"],
          ["Your own life", "Has anyone ever warned you out of love, and how did you take it?"],
          ["Pull it together", "Who depends on you to listen well to God?"],
        ],
        outside: {
          before: 3,
          title: "The girl who knew what the water meant",
          read: "In December 2004, Tilly Smith was 10 years old, and she was on vacation with her family at Maikhao Beach in Thailand. She noticed that the sea was full of bubbles, and that the tide had suddenly gone out. Other people stood and watched. Tilly had learned about this at school two weeks before. She told her mother that a tsunami was coming.",
          more: "Her parents could have said that she was only a child on vacation. They listened. They warned the other tourists and the people who worked at the hotel, and the beach was quickly cleared. A few minutes later, the wave came in.\nThat tsunami was one of the worst disasters of our time, and a great many people died along those coasts. On that beach, no one was killed or badly hurt. About a hundred people were safe because a girl had paid attention in class, and because the grown-ups believed her.\nTilly gave the credit to her geography teacher, Andrew Kearney. He had taught the lesson. She had remembered it and spoken up, and her parents had acted on it. If any one of them hadn't, it might have ended differently.",
          by: "Tilly Smith is from Surrey, in England.",
          from: [
            {
              who: "Irish Examiner, January 1, 2005",
              url: "https://www.irishexaminer.com/world/arid-30182792.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JON.3",
          verses: "1-10",
          title: "A king who got up from his throne",
          read: "Jonah walks into Nineveh, a great city that belongs to Israel's enemies, and he gives them a very short sermon. “Forty more days and Nineveh will be overturned!” He doesn't say that there's any way out.\nThe people believe God. All of them, “from the greatest of them to the least,” put on sackcloth, the rough clothes that people wore when they were in grief. When the king hears about it, he gets up from his throne, takes off his robe, and sits down in ashes. He tells everyone to turn away from violence. “Who knows?” he says. “God may turn and relent.” And God spares the city.",
        },
        side: {
          before: 5,
          title: "Two kings who were warned",
          read: "Pharaoh hears Moses again and again, and he keeps his seat. He has seen more than Nineveh ever saw. The people around him pay for it. The servants who were left outside in the hail hadn't made the choice. Somebody made it for them.\nThe king of Nineveh gets one sentence from a stranger, and he gets up. He doesn't know if it will help. He only knows that it's true, and that a whole city is looking to him.\nHis is the response to follow, and so is that of the Egyptians who hurried. God's warnings are a kindness. He could have sent the hail without a word. He told them the day before, and He told them where to be safe. When we listen, we aren't the only ones who are safer for it. Our children may be, too.",
        },
        live: {
          try: "Think of one warning in the Bible that you tend to skip. Read it again as if a friend had written it.",
          pray: "Pray for the people who depend on you. Ask God to make you quick to listen.",
        },
      },
    },
    "EXO.15": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.12",
        verses: "37-49",
        title: "Room for the ones who came along",
        quote: "The same law shall apply to both the native and the foreigner who resides among you.",
        read: "Exodus 12 to 15 takes Israel out of Egypt in the middle of the night, through the sea, and out the other side, singing. There is so much happening that it's easy to miss one short sentence. “And a mixed multitude also went up with them” (12:38).\nSo the people who left weren't all Israelites. Others went, too. The Bible doesn't tell us who they were, or why they came. They were outsiders in the middle of somebody else's rescue, and it would have been easy to leave them at the edge of the camp.\nBut God speaks about foreigners before the chapter is over. A foreigner who wants to keep the Passover can come near, once the males in his household are circumcised, just as in Israel. Then “he shall be like a native of the land.” God made room for them.\nThis study compares leaving newcomers at the edge with making room for them. As you read, picture that night from the outside, as somebody who didn't belong to any of the twelve tribes.",
        asks: [
          ["Look closely", "Read Exodus 12:37–49. What does God say about a foreigner who wants to keep the Passover?"],
          ["Change places", "You're walking in that crowd, and you don't belong to any of the tribes. What might you be wondering?"],
          ["Think it through", "What makes a group of people hard to join, even when nobody means it to be?"],
          ["Compare", "What does Boaz do that makes room for Ruth?"],
          ["Your own life", "When have you been the new one, and who made room for you?"],
          [
            "Pull it together",
            "God told Israel to remember that they had been foreigners. How does remembering that change the way we treat a newcomer?",
          ],
        ],
        outside: {
          before: 3,
          title: "The church that was about to close",
          read: "All Saints was a small church in Smyrna, Tennessee. A split had left it with about a dozen members, and it couldn't pay for its building. Michael Spurlock was sent there to close it. Then a group of families came to the door. They were Karen people, Christians who had fled from Burma, and they needed help.",
          more: "They were farmers, and the church had land. In 2007 they asked if they could grow food on it. The church said yes, though it had almost nothing itself. “I don't see how we could honestly claim the title of Christian, and done anything differently,” Spurlock said.\nThey planted spinach, sour leaf and other vegetables. Some of it fed the families, and some was sold to help pay the bills. The work was hard, and there were bumps on the road.\nTen years later, the church was still open. The mortgage was paid. Between 130 and 150 people came on Sundays, many of them Karen, and they prayed and sang in both languages.\nThe church thought that it was making room for the newcomers. In the end, the newcomers helped to keep its doors open.",
          by: "The story became a film, All Saints, in 2017.",
          from: [
            {
              who: "Amy Sowder, Episcopal News Service, August 25, 2017",
              url: "https://www.episcopalnewsservice.org/2017/08/25/all-saints-movie-details-how-refugees-saved-struggling-episcopal-church/",
            },
            {
              who: "Efrem Graham, CBN News, August 25, 2017",
              url: "https://cbn.com/news/news/strange-and-wonderful-miracle-how-burmese-refugees-helped-save-struggling-church",
            },
          ],
        },
        connect: {
          before: 4,
          at: "RUT.2",
          verses: "1-13",
          title: "A foreigner in the field",
          read: "Ruth comes from Moab, and she has followed her mother-in-law, Naomi, to Bethlehem. They have nothing to eat. So Ruth goes out to pick up the grain that the workers leave behind.\nThe field belongs to a man named Boaz. He sees her and asks who she is. “She is the Moabitess,” his foreman says.\nBoaz goes and talks to her. He tells her to stay in his field, to walk with the women who work for him, and to drink from their water when she's thirsty. He has told the men not to touch her. Ruth bows down to the ground. Why would he take notice of her, she asks, “even though I am a foreigner?”",
        },
        side: {
          before: 5,
          title: "At the edge, or in the middle",
          read: "Leaving someone at the edge doesn't take any meanness. The foreman wasn't unkind. He even said how hard Ruth had worked. But the first thing he said about her was where she came from.\nBoaz went over to her. He gave her a place to work, people to walk with, and water to drink. He made room, and it cost him very little.\nHis is the way to follow, because it's how God treats people. On Israel's first night of freedom, He was already speaking about the foreigner. Ruth became the great-grandmother of King David. And if you belong to Jesus, this is your story, too. “You are no longer strangers and foreigners,” Paul writes, “but fellow citizens with the saints and members of God's household” (Ephesians 2:19). Somebody made room for you.",
        },
        live: {
          try: "Find one person who's new, at church, at work or on your street. Ask them to sit with you or eat with you.",
          pray: "Thank God that He made room for you. Ask Him to show you who is standing at the edge.",
        },
      },
    },
    "EXO.18": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.17",
        verses: "8-16",
        title: "The man on the other side",
        quote: "Then Aaron and Hur held his hands up, one on each side, so that his hands remained steady until the sun went down.",
        read: "In Exodus 16 to 18, everybody is watching Moses. The people complain to him when they're hungry, and they shout at him when they're thirsty. When an army attacks, he climbs a hill and holds up the staff of God, and as long as his hands are up, Israel is winning.\nThis time, don't watch Moses. Watch the two men beside him. You know Aaron. The other one is called Hur, and the Bible says very little about him. When Moses' hands grow heavy, the two of them find a stone for him to sit on, and then they each take an arm, and they stay there until the sun goes down.\nDown below, probably nobody is looking at Hur. This study compares being the one whom everyone sees with being the one who holds him up. As you read, think about how his own arms must have felt.",
        asks: [
          ["Look closely", "Read Exodus 17:8–16. What does each person do that day?"],
          ["Change places", "If you were Hur, what do you think would be the hardest part?"],
          ["Think it through", "Why do we tend to notice only one person when many have helped?"],
          ["Compare", "What did Epaphroditus do for Paul, and what does Paul ask the church to do for him?"],
          ["Your own life", "Who has held up your arms when you couldn't?"],
          ["Pull it together", "Whose arms are getting tired, and how could you help without being asked?"],
        ],
        outside: {
          before: 3,
          title: "Half a step apart",
          read: "Jerome Avery was one of the fastest men in America, but not quite fast enough. He missed the Olympic team in 2000, and again in 2004. Then he took a job that few people know about. He became a guide for runners who are blind. A short band joined his right hand to the left hand of a sprinter named David Brown, and they ran as one.",
          more: "It's harder than it sounds. Avery shortened his own stride so that it would match Brown's. He called out what was coming. “Twenty meters in! Ten to go! Lean!” If Brown began to drift, he gave him a nudge. And the rules say that the blind runner has to cross the line first. A guide who gets there ahead of him has lost the race for both of them.\nIn 2016, in Rio, Brown won the gold medal in the 100 meters. Avery was so happy that he forgot to tell him he had won.\n“For someone to trust another to run full throttle, with his eyes closed and just listening to my voice, is magnificent,” Avery said. He had wanted to win a race. He helped someone else to win one, and he was right beside him.",
          by: "In 2021, an injury kept Avery from running with Brown in Tokyo.",
          from: [
            {
              who: "Alex Prewitt, Sports Illustrated, July 23, 2021",
              url: "https://www.si.com/olympics/2021/07/23/david-brown-tokyo-paralympics-sprinting",
            },
            {
              who: "Steve Brenner, The Guardian on Yahoo, August 2, 2021",
              url: "https://ca.finance.yahoo.com/news/david-brown-world-fastest-blind-090024629.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PHP.2",
          verses: "25-30",
          title: "“Honor men like him”",
          read: "Paul is in prison, and a church that loves him has sent someone to help. His name is Epaphroditus. He isn't famous, and he didn't write any of the Bible. He came a long way to look after Paul's needs, and he got so sick that he almost died.\nNow Paul is sending him home. He calls him “my brother, fellow worker, and fellow soldier.” The man has been upset because his friends heard that he was ill, and he didn't want them to worry.\nPaul wants to be sure that they know what he did. “Welcome him in the Lord with great joy,” he writes, “and honor men like him.”",
        },
        side: {
          before: 5,
          title: "The one we see, and the one beside him",
          read: "We remember Moses on the hill, and Paul in prison. We'd have to look up the names of the men who helped them. That's how most stories get told.\nBut it isn't how the Bible tells them. Someone took the trouble to write down Hur's name. Paul stops in the middle of a letter to make sure that a tired man gets a warm welcome.\nThere's a lesson here for each side. If you're the one whom everybody sees, do what Paul did, and say their names. If you're the one holding up the arm, don't think that it's a smaller job. The battle turned on it. God saw who was on that hill, and it was three people, not one.",
        },
        live: {
          try: "Thank someone whose work nobody sees, and do it where other people can hear you.",
          pray: "Thank God by name for the people who have held you up. Ask Him for strong arms for somebody else.",
        },
      },
    },
    "EXO.20": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.20",
        verses: "12-17",
        title: "The person on the other side of the rule",
        quote: "You shall not bear false witness against your neighbor.",
        read: "In Exodus 19 and 20, Israel stands at the foot of a mountain that smokes and shakes, and God gives them the Ten Commandments. We usually read them from our own side. What am I not allowed to do?\nTry standing on the other side of them. Behind every “You shall not,” there's somebody who will be safer because of it. There's a neighbor whose life can't be taken, and a wife whose husband keeps his promise. There's a poor man whose only donkey is still there in the morning. There are parents who are getting old. There's a servant who gets to sit down on the seventh day (20:10).\nThese people had been slaves. In Egypt, no rule had protected them. This study compares seeing a command as a fence around me with seeing it as a wall around my neighbor. As you read, put a face to each one.",
        asks: [
          ["Look closely", "Read Exodus 20:8–17. Whom does each commandment protect?"],
          ["Change places", "If you had just been a slave, which of these would you be most thankful for?"],
          ["Think it through", "Why is it easier to do right by somebody when you can picture them?"],
          ["Compare", "How does Paul sum up the commandments in Romans 13?"],
          ["Your own life", "When did somebody's honesty protect you?"],
          ["Pull it together", "Which commandment could you keep this week with a certain person in mind?"],
        ],
        outside: {
          before: 3,
          title: "Seventeen thousand lost wallets",
          read: "Researchers turned in more than 17,000 “lost” wallets in 40 countries. They handed them over at banks, hotels, museums and other places, and waited to see who would write to the owner. Some wallets had no money in them, and some had about thirteen dollars. The researchers expected that fewer of the ones with money would come back.",
          more: "They were wrong. About 40 out of 100 wallets were reported when they were empty. With money inside, it was 51. When the researchers tried it with about 94 dollars in three countries, it went up to 72.\nWhy would people do that? One reason seems to be that nobody wants to think of himself as a thief. In a survey, people said that the more money there was, the more it would feel like stealing.\nThe other reason was a key. A key is worth nothing to the person who finds it, but it matters a lot to the one who lost it. When a wallet with money had a key in it, more people reported it. They were thinking about the owner. Somebody was standing outside a locked door.",
          by: "Alain Cohn of the University of Michigan was one of the researchers.",
          from: [
            {
              who: "Laurel Thomas, University of Michigan, June 20, 2019",
              url: "https://www.si.umich.edu/about-umsi/news/moral-concerns-override-desire-profit-finding-lost-wallet",
            },
            {
              who: "Sujata Gupta, Science News, June 20, 2019",
              url: "https://www.sciencenews.org/article/lost-wallets-are-more-likely-be-returned-if-they-hold-cash",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ROM.13",
          verses: "8-10",
          title: "The debt that's never paid off",
          read: "Paul is writing to the Christians in Rome about how to live. Pay what you owe, he has just told them. Then he says that there's one debt we'll never finish paying. “Be indebted to no one, except to one another in love.”\nHe lists some of the commandments, about adultery and murder, stealing and wanting what isn't ours. And he says that they all come down to one. “Love your neighbor as yourself.”\nThen he explains it as simply as anyone could. “Love does no wrong to its neighbor. Therefore love is the fulfillment of the law.”",
        },
        side: {
          before: 5,
          title: "A fence around me, or a wall around you",
          read: "If a command is only a fence around me, I'll walk along it and look for a gap. How close can I get? What counts as stealing? Is it really a lie if I leave something out? I can keep every rule that way and never think about anybody but myself.\nPaul looks over the fence and sees a person. If I love my neighbor, I won't take his things, and I won't ruin his name or his marriage. I'm not looking for the gap any more.\nThat is the way to follow. The rules don't change. What changes is that I can see who they're for. God had heard His people cry when nobody protected them. At Sinai, He made sure that the people who used to be slaves would protect each other.",
        },
        live: {
          try: "Before you say something about someone who isn't in the room, picture them standing beside you.",
          pray: "Go through the commandments, and pray for one person whom each of them protects.",
        },
      },
    },
    "EXO.24": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.22",
        verses: "21-27",
        title: "What else will he sleep in?",
        quote: "And if he cries out to Me, I will hear, for I am compassionate.",
        read: "Exodus 21 to 24 is a list of laws for everyday life in Israel. It covers accidents, stolen animals, loans, and fair trials. Some of it is hard to read now, especially the parts about servants. Go slowly, and look for the people behind the rules. In chapter 24 the people promise to obey, and Moses seals the covenant with blood.\nHere's one of them. A poor man needs a loan. He has nothing to promise in return except the cloak on his back, so he hands it over. The lender may think that he can keep it until he's paid.\nThen God turns our eyes to the man. It's evening, and it's getting cold. That cloak is his blanket. “What else will he sleep in?” God asks. So the lender has to bring it back before the sun goes down.\nThis study compares seeing what a person owes with seeing what a person needs. As you read, look for the people whom God says He is listening to.",
        asks: [
          ["Look closely", "Read Exodus 22:21–27. Which people does God speak up for, and what does He say about each of them?"],
          ["Step inside", "You're the man who handed over his cloak, and it's getting dark. What might be going through your mind?"],
          ["Think it through", "What makes it easy to see a debt, a mess or a mistake, and miss the person?"],
          ["Compare", "What did Tabitha notice about the widows in Joppa?"],
          ["Your own life", "Who do you know mostly by what they owe you, or by what they've done wrong?"],
          ["Pull it together", "God says, “I will hear, for I am compassionate.” What does that tell you about how He sees people?"],
        ],
        outside: {
          before: 3,
          title: "A coat that turns into a bed",
          read: "Veronika Scott was a college student in Detroit when she designed a winter coat for people who sleep outside. It opens up into a sleeping bag. She was at a shelter, handing out the coats, when a woman shouted at her that coats were pointless. “We need jobs!”",
          more: "Scott could have been hurt, or decided that the woman was ungrateful. She listened. She knew something about it herself. When she was a child, her family had sometimes had no home, and she remembered how people looked at them, “as if you're worthless.”\nSo she started to hire people who were living in shelters to make the coats. Many of them are single mothers. They're paid to work for part of the week, and to study and learn for the rest of it. After about two years, they move on to other jobs. By 2019, more than sixty people had left homelessness that way.\nThe coat was a good gift. It still keeps people warm at night. But the woman who shouted could see something that Scott couldn't, and Scott was willing to look again through her eyes.",
          by: "Scott's group is called the Empowerment Plan.",
          from: [
            {
              who: "Kathy Schiffer, Aleteia, December 11, 2014",
              url: "https://aleteia.org/2014/12/11/college-student-finds-innovative-way-to-keep-homeless-warm-and-get-them-jobs",
            },
            {
              who: "Ben Johnson, Acton Institute, November 13, 2019",
              url: "https://www.acton.org/publications/transatlantic/2019/11/13/dead-end-job-has-delivered-dozens-homelessness",
            },
            {
              who: "Mary Ellen Geist, PBS NewsHour, July 22, 2019",
              url: "https://www.pbs.org/newshour/show/this-detroit-nonprofit-provides-jobs-clothing-and-shelter-all-at-once",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ACT.9",
          verses: "36-42",
          title: "The clothes that Tabitha made",
          read: "Tabitha lives by the sea, in the town of Joppa. Some people call her Dorcas. She is a follower of Jesus, and she's always doing something kind for somebody.\nThen she gets sick and dies. Her friends send for Peter. When he walks into the room, it's full of widows, and they're crying. They hold out their clothes to show him. Tabitha made these.\nIn those days, a widow could easily be forgotten. Tabitha hadn't forgotten them. Peter kneels down and prays, and God brings her back to life. Then Peter calls the widows in and gives them back their friend.",
        },
        side: {
          before: 5,
          title: "What they owe, or what they need",
          read: "The lender has a cloak in his hands, and he can look at it in two ways. It can be what's owed to him. Or it can be another man's only blanket.\nTabitha looked at people the second way. She saw women who needed something to wear, and she sat down and sewed. When she died, they held up what she had made.\nHers is the way to follow. God doesn't say that debts don't matter, because the loan is still a loan. He says that the person matters more, and that He is listening when that person cries out. He knows who is cold tonight. When we notice, too, we're starting to see people the way that He does.",
        },
        live: {
          try: "Before you deal with somebody's mistake this week, ask how they're doing. Wait for the answer.",
          pray: "Think of someone who may be cold, hungry or worried tonight. Ask God to hear them, and ask what you could do.",
        },
      },
    },
    "EXO.27": {
      at: "EXO.25",
      guide: {
        heading: "Inside the scene",
        at: "EXO.25",
        verses: "1-9",
        title: "God moves in",
        quote: "And they are to make a sanctuary for Me, so that I may dwell among them.",
        read: "In Exodus 25 to 27, God tells Moses how to build Him a tent. There are measurements for everything, from the gold lampstand to the tent pegs. It can feel like reading somebody else's building plans.\nTry reading it as one of the people down in the camp. Not long ago you were a slave in Egypt. Now you live in the desert, and home is a tent. You've seen God's fire on top of the mountain, and it scared you. You asked Moses to do the talking.\nThen Moses brings you this news. God wants to live with you. He isn't waiting for you to build Him a palace in a city some day. He wants a tent, with curtains made of goat hair, one that can be packed up and carried when you move.\nThis study compares caring about people from far away with coming to live close to them. As you read, imagine what those words, “dwell among them,” might have sounded like in that camp.",
        asks: [
          ["Look closely", "Read Exodus 25:1–9. What does God want the people to make, and why does He want it?"],
          ["Step inside", "You've always lived in somebody else's country. How might it feel to hear that God wants to live next to you?"],
          ["Think it through", "What can you learn about people by living near them that you'd never learn from far away?"],
          ["Compare", "How does Paul describe the way that he lived with the people in Thessalonica?"],
          ["Your own life", "Whose life do you know about, but only from a distance?"],
          ["Pull it together", "What changes for you if God wants to be near you, and not only to help you?"],
        ],
        outside: {
          before: 3,
          title: "The coach who stayed",
          read: "In the 1970s, Wayne Gordon, who had grown up in Iowa, moved to Lawndale, on the West Side of Chicago. Many of the people there were poor, and there was a lot of crime. He was white, and most of his neighbors were African American. He came to coach football and wrestling at the high school, and he lived there, too.",
          more: "It wasn't easy. In the first three years after he got married, his house was broken into at least ten times. Some people called him names on the street.\nBut the athletes came to his house after school to study the Bible. He asked them why they didn't go to church. They told him that they didn't have the clothes or the money for it. So they started a church together.\nThirty years later, about a thousand people went there. The church had helped 200 families to buy their first home. It had built a health center, and one of its doctors had been living in the neighborhood for 27 years.\nGordon said that the ideas weren't his. Mostly, he listened to the people who lived there.",
          by: "This was reported on television in 2007, and the numbers are from that year.",
          from: [
            {
              who: "Religion & Ethics NewsWeekly, PBS, September 14, 2007",
              url: "https://www.pbs.org/wnet/religionandethics/2007/09/14/september-14-2007-lawndale-community-church/3960/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1TH.2",
          verses: "1-12",
          title: "Our own lives as well",
          read: "Paul is writing to a church that he started in the city of Thessalonica. He reminds them of what it was like when he and his friends were with them.\nThey hadn't come to get money or praise. They worked night and day, so that nobody would have to pay for them. Paul says that they were as gentle as a mother with her little children, and that they cheered people on the way a father does.\n“We cared so deeply,” he says, “that we were delighted to share with you not only the gospel of God, but our own lives as well.”",
        },
        side: {
          before: 5,
          title: "From far away, or from next door",
          read: "You can do a lot of good from far away. You can send money, and you can pray, and people need both. But some things can only happen up close. You learn people's names. You find out what they're afraid of, and what makes them laugh. And they find out the same about you.\nPaul didn't only bring a message to Thessalonica. He brought himself. That's the way to follow whenever we can, because it's how God loves. He told a camp full of people who had been slaves that He was coming to live with them, in a tent like theirs.\nAnd one day He came closer than that. “The Word became flesh and made His dwelling among us” (John 1:14). He came as a neighbor, and He knew their names.",
        },
        live: {
          try: "Learn the name of someone you see often and don't know. Use it the next time you meet.",
          pray: "Tell God about the place where you live, room by room. Thank Him that He isn't far away.",
        },
      },
    },
    "EXO.31": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.31",
        verses: "1-11",
        title: "The same work, seen another way",
        quote: "And I have filled him with the Spirit of God, with skill, ability, and knowledge in all kinds of craftsmanship,",
        read: "Exodus 28 to 31 tells how the priests will dress, how they'll be set apart, and how they'll serve in God's tent. Then, in chapter 31, God talks about the people who will make it all.\nHe calls one of them by name. Bezalel can work with gold, and he can carve wood and cut stones. Another man, Oholiab, will help him. God says that He has filled Bezalel with His Spirit, so that he can do this work.\nFrom the outside, you'd see a man at a bench with dust on his arms. You might walk right by him on your way to see the priest in his fine robe. God sees someone doing holy work.\nThis study looks at one thing from two angles, and this time it's about our own eyes. It compares seeing our work as only a job with seeing it as something that we do for God. As you read, notice what God calls Bezalel's skill.",
        asks: [
          ["Look closely", "Read Exodus 31:1–11. What does God say about Bezalel, and where does his skill come from?"],
          [
            "Step inside",
            "You're Bezalel, and someone tells you what God has said about your work. How might you look at your tools the next morning?",
          ],
          ["Think it through", "What makes some work look important to us, and other work look small?"],
          ["Compare", "What does Paul say in Colossians 3 about whom we're working for?"],
          ["Your own life", "Which part of your day would look different if you saw it as something you do for God?"],
          ["Pull it together", "Who does work around you that you could learn to see in a new way?"],
        ],
        outside: {
          before: 3,
          title: "“That's part of me”",
          read: "Amy Wrzesniewski, who studies work, once talked with 28 people who cleaned rooms at a hospital. They all had the same job. But when she asked about it, it sounded like two different jobs. Some said that it was mostly about the pay. They did what they had to, and they didn't enjoy it much.",
          more: "Others said that their work meant a great deal to them. They did things that weren't on any list. They spent time with patients who were upset, and they walked visitors back to their cars, even though they could have been in trouble for it.\nShe asked one of them why she did it. “That's not part of my job,” the woman said, “but that's part of me.”\nNobody had given her a new title or more money. She'd found another way to see what she was there for. She wasn't only cleaning a floor. She was helping sick people.\nThat doesn't make a bad job good. If it's unfair or unsafe, it's right to say so. But it helps us understand Exodus 31. Bezalel cut stone and carved wood, and God said that He had filled him with His Spirit to do it. The cleaner and the craftsman both show us that ordinary work can be more than it looks.",
          by: "Amy Wrzesniewski was a professor at Yale when this was written.",
          from: [
            {
              who: "Shana Lebowitz, World Economic Forum, December 4, 2015",
              url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/how-successful-people-find-meaning-in-their-work/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "COL.3",
          verses: "12-24",
          title: "Whatever you do",
          read: "Paul is writing to Christians in the city of Colossae. He talks about how to treat each other, with kindness, patience and forgiveness. “And whatever you do, in word or deed,” he says, “do it all in the name of the Lord Jesus.”\nThen he speaks to different people in the house, one after another. Some of them were slaves. Their work was hard, and it wasn't fair, and hardly anybody would have thanked them for it. Paul doesn't say that slavery was good. He tells them that Someone sees them. “It is the Lord Christ you are serving.”\nAnd he tells masters that they have a Master in heaven, too (4:1).",
        },
        side: {
          before: 5,
          title: "Just a job, or a gift to God",
          read: "Two people can do the very same thing, side by side, and see something completely different. One of them sees a dirty floor. The other sees a person who'll sleep better in a clean room.\nGod looked at a man with a chisel, and He said that His own Spirit was in the work. Paul looked at people whom nobody noticed, and he said that they were serving Christ.\nSeeing it as a gift to God is the way to follow. It doesn't mean that you have to love every minute. Some days, work is just hard. But you can ask, “Who is this for?” That question may change how you do it. It can also change how you see the person who brings your food, or fixes the road. God may know that person as a Bezalel.",
        },
        live: {
          try: "Thank someone whose work you usually don't notice. Tell them what it did for you.",
          pray: "Before you start work or a chore tomorrow, say, “Lord, this is for You.”",
        },
      },
    },
    "EXO.34": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.32",
        verses: "1-8",
        title: "The view from the bottom of the mountain",
        quote: "we do not know what has happened to him!",
        read: "In Exodus 32 to 34, two things are happening at the same time. At the top of the mountain, God is giving Moses the plans for a tent, because He wants to live with His people. At the bottom, the people are looking up at a cloud, and nobody has come down.\nIt's been weeks. “We do not know what has happened to him!” they say. So they fill in the blank themselves. They decide that Moses is gone, and they make a god that they can see.\nIf they could have seen the top of the mountain, they'd have known that God was planning something good for them. But they couldn't. They did have His promise. They also had His command not to make idols (20:4), and they'd said that they would obey (24:3).\nThis study looks at waiting from both places. It compares filling the silence with our own story and trusting God in the part that we can't see. As you read, notice what the people know, and what they only guess.",
        asks: [
          ["Look closely", "Read Exodus 32:1–8. What do the people know for sure, and what do they decide without knowing?"],
          ["Step inside", "You're standing in the camp, and it's been more than a month. What are people around you saying?"],
          ["Think it through", "When we don't know what's going on, why do we so often imagine the worst?"],
          ["Compare", "What does Saul see while he waits for Samuel, and what does he miss?"],
          ["Your own life", "Where are you waiting right now, and what story have you been telling yourself about it?"],
          ["Pull it together", "What did God say about Himself in Exodus 34:6–7, and how could that help you while you wait?"],
        ],
        outside: {
          before: 3,
          title: "Worse than knowing",
          read: "Researchers in London asked 45 people to play a computer game. They had to turn over rocks, and some of the rocks had snakes under them. If there was a snake, the person got a small, real shock on the hand. The researchers watched how much people sweated, and how large the dark part of their eyes grew.",
          more: "You might think that people would be the most upset when they knew that a shock was coming. They weren't. They were the most upset when the chance was fifty-fifty.\n“It turns out that it's much worse not knowing you are going to get a shock than knowing you definitely will or won't,” said Archy de Berker, who led the study.\nIt isn't all bad. The people whose stress went up and down along with the danger were also better at guessing which rocks had snakes. That uneasy feeling can help us to pay attention.\nBut it's strong, and it wants to be over. That may help us to understand the people in the camp. A calf that they could see may have felt better than a cloud that they couldn't see through. Understanding them doesn't make it right. It may help us to notice when we're doing the same.",
          from: [
            {
              who: "University College London, March 29, 2016",
              url: "https://www.ucl.ac.uk/news/2016/mar/uncertainty-can-cause-more-stress-inevitable-pain",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1SA.13",
          verses: "5-14",
          title: "Seven days",
          read: "Saul is Israel's first king, and he's in trouble. A huge army is coming, and his own soldiers are hiding in caves. Samuel, the prophet, has told him to wait for seven days. Then Samuel will come and offer the sacrifice.\nSaul waits. The seventh day comes, and Samuel isn't there. More and more of his men are leaving. So Saul stops waiting, and he offers it himself.\n“Just as he finished offering the burnt offering, Samuel arrived.”\nSaul explains what he saw. The men were leaving, the enemy was close, and Samuel was late. All of that was true. But he'd had a command from God, and he let go of it.",
        },
        side: {
          before: 5,
          title: "My story, or God's promise",
          read: "From where Saul stood, it looked as if there was nothing else that he could do. From where the people stood, it looked as if Moses was never coming back. What they could see was real. It just wasn't all there was.\nMoses couldn't see everything, either. Later, on the mountain, he asked to see God's glory. God didn't show him everything. He told him who He is, “compassionate and gracious, slow to anger, abounding in loving devotion.”\nHolding on to that is the way to follow. When we don't know what God is doing, we can still go by what we know about Him. Waiting is hard, and He knows that it is. You may be standing at the bottom of the mountain today. You can't see the top from there. He can see you.",
        },
        live: {
          try: "The next time someone doesn't answer you, think of three kind reasons why before you decide what it means.",
          pray: "Tell God what you don't know. Then tell Him three things that you do know about Him.",
        },
      },
    },
    "EXO.37": {
      at: "EXO.36",
      guide: {
        heading: "Inside the scene",
        at: "EXO.36",
        verses: "1-7",
        title: "Enough",
        quote: "The people are bringing more than enough for doing the work the LORD has commanded us to do.",
        read: "In Exodus 35 to 37, the people build the tent for God. They're so glad to help that they keep on bringing things, “morning after morning.” It's a beautiful picture, and it's also turning into a problem.\nLook at it through the eyes of the workers. Every morning there's another pile. They have to stop what they're doing, and in the end all of them leave their work and go to Moses. “The people are bringing more than enough,” they tell him.\nA leader could easily have said, “Wonderful! Bring some more.” Moses sends a message through the whole camp. Stop. We have enough.\nThis study is about how we see our own choices. It compares adding more with knowing what is enough, so that the most important thing can get done. As you read, notice what the workers can do again once the giving stops.",
        asks: [
          ["Look closely", "Read Exodus 36:1–7. What do the workers tell Moses, and what does he do about it?"],
          ["Step inside", "You were on your way with one more gift when you heard the message. What might you have thought?"],
          ["Think it through", "Why is it often harder to stop a good thing than to start one?"],
          ["Compare", "What does Jesus say to Martha, and what does He say about Mary?"],
          ["Your own life", "What good thing could you take out of your week, so that something better has room?"],
          ["Pull it together", "How would you decide what the most important thing is?"],
        ],
        outside: {
          before: 3,
          title: "The answer we forget to look for",
          read: "When we want to make something better, what do we do first? In 2021, researchers at the University of Virginia tested it with more than 1,500 people. In one test, 91 people had to make a pattern match on both sides. They could add colored boxes or take some away. Only 18 of them took any away.",
          more: "They tried it with Lego blocks, too. Adding a block cost ten cents, and taking one away was free. Without a hint, fewer than half of the people took a block away. When somebody reminded them that they could, most of them did.\nThey also looked at 651 ideas that people had sent to the new president of a university. Only about one in ten was an idea for stopping something.\nIt isn't that we can't do it. It just doesn't come to mind. Taking something away takes “more effort to find,” says Benjamin Converse, who worked on the study. And when we're busy or have a lot on our minds, we miss it even more often.\nMoses had a whole nation to look after. He still thought of it, because he listened to the people who were doing the work.",
          from: [
            {
              who: "Diana Kwon, Scientific American, 2021",
              url: "https://www.scientificamerican.com/article/our-brain-typically-overlooks-this-brilliant-problem-solving-strategy/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.10",
          verses: "38-42",
          title: "One thing",
          read: "Jesus comes to visit two sisters. Martha invites Him in, and there's a lot to get ready. Mary sits down at His feet and listens to Him.\nMartha is doing something good. She's taking care of her guests. But she's upset, and it comes out. “Lord, do You not care that my sister has left me to serve alone?”\nJesus isn't harsh with her. He says her name twice. “You are worried and upset about many things,” He tells her. “But only one thing is necessary.” He doesn't say that the dinner is wrong. He says that Mary has chosen the good part, and that nobody is going to take it away from her.",
        },
        side: {
          before: 5,
          title: "One more thing, or the one thing",
          read: "From where Martha stood, there was too much to do and nobody to help. From where Jesus sat, there was a friend whom He'd come to see.\nMore looks good. It looks generous and hard-working. That's why it's so easy to miss when it gets in the way. The workers in Exodus had to stop their work, because of all the gifts for it.\nKnowing what is enough is the way to follow. It isn't about being lazy, or giving less than we should. Israel gave with all their hearts, and Moses blessed them for it (39:43). But he kept his eyes on what God had asked them to do. When you don't know what to cut, start where Mary did. Sit down first and listen. It helps you to see the rest.",
        },
        live: {
          try: "Take one thing off your list this week, and don't put another in its place.",
          pray: "Read Luke 10:41–42 with your own name in it. Then sit with Jesus for five minutes, and listen.",
        },
      },
    },
    "EXO.40": {
      guide: {
        heading: "Inside the scene",
        at: "EXO.39",
        verses: "32-43",
        title: "One peg at a time",
        quote: "The Israelites had done all the work just as the LORD had commanded Moses.",
        read: "Exodus 38 to 40 finishes the tent, and the book. If you're reading quickly, it can feel slow. There are clasps, posts, ropes and tent pegs. We've heard about all of them before.\nNow read it as one of the people who made them. You've spent months on curtains, or on fifty little clasps. You can't see the whole thing yet. It's lying in pieces all over the camp.\nThen comes the day when everybody carries their piece to Moses. He puts it together, one board and one peg at a time. In chapter 40, the Bible says again and again that it was done “just as the LORD had commanded him.” And then God's glory fills it.\nThis study compares looking only at the finish with being faithful in the next small step. As you read, notice how many small things had to be done before the big day came.",
        asks: [
          ["Look closely", "Read Exodus 39:32–43. How many different pieces can you count, and what does Moses do when he has seen them all?"],
          ["Step inside", "You made one tent peg. How do you think you'd feel when you saw the cloud come down?"],
          ["Think it through", "What makes us give up on something when we can't see that it's getting anywhere?"],
          ["Compare", "What does God say to Zerubbabel about small things, and whose power will finish the work?"],
          ["Your own life", "What is one small step that you could take again tomorrow?"],
          [
            "Pull it together",
            "God led them on from there, one day at a time (40:36–38). How might that change the way you look at your own progress?",
          ],
        ],
        outside: {
          before: 3,
          title: "What do you do on Tuesday?",
          read: "James Clear writes about habits. His book Atomic Habits has helped many people to make small changes that last. He says that most of us think about goals, but that what we do every day matters more. A coach's goal is to win the championship. What gets him there is how he runs practice.",
          more: "Clear calls that a system. He doesn't mean anything complicated. It's the thing that you do on an ordinary day.\nHe gives some reasons. The winner and the loser usually had the same goal, so the goal can't be what made the difference. And when all that we want is the finish, we tell ourselves that we can't be happy until we get there. If we stumble, we feel like failures. It's better, he says, to “fall in love with the process.”\nIt's a good way to look at a Bible study, too, or at a friendship, or at getting well again. One missed day isn't the end. You pick up the next piece.\nThere's something that a book about habits can't promise. The people of Israel did the work faithfully, and it still wasn't what made the tent holy. That happened when God came.",
          by: "James Clear is the author of Atomic Habits (2018).",
          from: [
            {
              who: "James Clear, from Atomic Habits, October 28, 2013 (updated 2020)",
              url: "https://jamesclear.com/goals-systems",
            },
          ],
        },
        connect: {
          before: 4,
          at: "ZEC.4",
          verses: "6-10",
          title: "The day of small things",
          read: "Hundreds of years later, God's people are building again. They've come home from Babylon, and the temple is in ruins. A leader named Zerubbabel has laid the foundation, but the work has gone slowly. It doesn't look like much beside the one that they lost.\nGod sends him a message through the prophet Zechariah. “Not by might nor by power, but by My Spirit.” Zerubbabel's hands started this house, God says, and his hands will finish it.\nThen comes a question for anyone who is shaking their head over how small it is. “Who has despised the day of small things?” God is glad to see the builder with a simple tool in his hand.",
        },
        side: {
          before: 5,
          title: "Only the finish, or the next step",
          read: "If you only look at the finish, today seems like a waste. You made a clasp. You laid a stone. Who would call that worship?\nGod does. He had the clasps and the pegs written down in His book. He told Zerubbabel that He was glad about a builder with a plumb line in his hand.\nBeing faithful in the next small step is the way to follow. It keeps us from giving up, and it keeps us from being proud, because we know who does the part that we can't do. We bring the pieces, and He brings the glory. You may be a long way from done today, in your work, in your family, or in your own heart. Set up one more post. He's in the middle of the camp.",
        },
        live: {
          try: "Pick one small, good thing, and do it at the same time every day this week. If you miss a day, start again the next.",
          pray: "Tell God about something that's going slowly. Ask Him to help you with the next piece, and to do what only He can.",
        },
      },
    },
    "LEV.3": {
      at: "LEV.1",
      guide: {
        heading: "Inside the scene",
        at: "LEV.1",
        verses: "1-9",
        title: "Going through the motions",
        quote: "He is to lay his hand on the head of the burnt offering, so it can be accepted on his behalf to make atonement for him.",
        read: "In Leviticus 1 to 3, God tells Israel how to bring Him an offering. It might be a bull, a sheep or a bird. It might be grain with oil and salt. In chapter 3 it's a peace offering, and only part of it is burned.\nFrom where we sit, it can look like a list of steps. Cut this. Wash that. Put it on the wood.\nNow try it from inside the camp. You've picked out the animal yourself. You've walked it to the entrance of the tent. You put your hand on its warm head, and you know that it's going to die, and why. You wouldn't be thinking about steps.\nBut what if you'd done it many times? Would you still feel it?\nThis study compares going through the motions with meaning what we do. It looks at one act of worship from the outside, and then from the inside. As you read, notice what the person has to do with his own hands.",
        asks: [
          ["Look closely", "Read Leviticus 1:1–9. What does the person who brings the offering have to do himself?"],
          ["Step inside", "You're standing at the entrance with your hand on the animal's head. What goes through your mind?"],
          ["Think it through", "How does something that once meant a lot to us turn into something that we just do?"],
          ["Compare", "What questions does the person in Micah 6 ask, and what answer does he get?"],
          ["Your own life", "Which part of your worship have you been doing without thinking about it?"],
          ["Pull it together", "What would help you to mean it again?"],
        ],
        outside: {
          before: 3,
          title: "The same thing, done two ways",
          read: "Michael Norton teaches at Harvard Business School, and he wrote a book called The Ritual Effect. He says that two people can do exactly the same thing, and for one of them it's only a habit. For the other it's a ritual. What is different is what it means to them.",
          more: "A habit gets something done. You could do it “like a robot.” A ritual has feeling in it. It can be as small as the way that an athlete ties his shoes, or a family that says what they're thankful for before they eat.\nNorton found that couples and families who have rituals like these say that they're happier together. He's careful about it. It may be that happy families are the ones who start them. And he says that rituals don't always help.\nHe suggests looking at the things that you already do, and naming them. Sometimes when we notice them, they begin to mean something again.\nHe's writing about people in general, and not about worship. But in Leviticus, a person laid a hand on the animal's head and brought it to God. It could be done like a robot, or with the whole heart. We can sing a song in both ways, too.",
          from: [
            {
              who: "Emiliana R. Simon-Thomas, Greater Good Magazine, May 6, 2024",
              url: "https://greatergood.berkeley.edu/article/item/how_everyday_rituals_can_add_meaning_to_your_life",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MIC.6",
          verses: "3-8",
          title: "What does God want?",
          read: "Hundreds of years later, God's people are still bringing offerings, but something has gone wrong. He asks them, “My people, what have I done to you?” He reminds them how He brought them out of Egypt.\nThen someone asks what he should bring. Calves? Thousands of rams? “Ten thousand rivers of oil?” The numbers get bigger and bigger. He even asks about giving his own child, which God had told them never to do.\nThe answer is quiet. “He has shown you, O man, what is good.” Then come three things that you can't put on an altar. “To act justly, to love mercy, and to walk humbly with your God.”",
        },
        side: {
          before: 5,
          title: "More of it, or all of you",
          read: "When worship feels empty, it's natural to think that we need more of it. The person in Micah thinks so, too. He keeps raising the price.\nGod is looking at something else. He had asked for the offerings Himself, and He never said that they didn't matter. But He wanted the person who was holding the animal, and the life that this person went home to.\nWalking with Him is the way to follow. You can do what you've always done on Sunday, in the same seat, with the same words. Only this time, know whom you're talking to. Then be fair to people on Monday, and be kind. From the outside it may look like the same old thing. From God's side, it doesn't.",
        },
        live: {
          try: "Choose one thing that you do every week in worship. This time, stop for a moment first and say to yourself why you're doing it.",
          pray: "Pray a prayer that you know by heart, very slowly, and mean each line.",
        },
      },
    },
    "LEV.7": {
      guide: {
        heading: "Inside the scene",
        at: "LEV.4",
        verses: "13-35",
        title: "What I didn't see",
        quote: "When he becomes aware of the sin he has committed, he must bring an unblemished male goat as his offering.",
        read: "Leviticus 4 to 7 has an offering for something that we don't often talk about. It's for the wrong that you did without knowing it.\nIt could be a priest, or a leader, or an ordinary person. It could even be the whole nation, because a whole crowd can miss something together. Then comes a moment that the chapter keeps coming back to. “When he becomes aware.”\nImagine that moment. You thought that everything was fine. Then somebody tells you, or you suddenly see it for yourself. Your face goes hot. What do you do next?\nIn these chapters there's something to do, and it ends the same way, with “he will be forgiven.” In chapter 6, if you've cheated somebody, you also pay it back, and more. Chapter 7 ends with rules for the priests and a shared meal of thanks.\nThis study is about our own eyes. It compares defending ourselves with being willing to be shown. As you read, notice who can be wrong without knowing it.",
        asks: [
          ["Look closely", "Read Leviticus 4:13–35. Who are the different people who sin without knowing it, and what happens once they find out?"],
          ["Step inside", "You've just found out that something you did hurt a neighbor. What do you want to do first?"],
          ["Think it through", "Why is it easier to see what other people do wrong than what we do?"],
          ["Compare", "What is David about to do in 1 Samuel 25, and what does he say to Abigail after she stops him?"],
          ["Your own life", "Who loves you enough to tell you the truth about yourself?"],
          ["Pull it together", "How does knowing that you can be forgiven make it easier to look?"],
        ],
        outside: {
          before: 3,
          title: "Ninety-five out of a hundred",
          read: "Tasha Eurich is a psychologist who studies how well we know ourselves. If you ask people whether they're self-aware, she says, about 95 out of 100 will tell you yes. Her team's research found that only about 10 to 15 of them really are.",
          more: "She says that there are two kinds of knowing. One is knowing yourself on the inside, such as what you care about and what you feel. The other is knowing how you come across to everybody else. Her surprise was that the two hardly go together at all. You can be good at one and have no idea about the other.\nSo how did the most self-aware people get that way? They didn't ask everyone. They had a few people, usually three to five, whom she calls “loving critics.” They picked them by asking two things. Is this person on my side? And will this person tell me the truth?\nThen they asked for a few minutes of honesty, about once a month.\nLeviticus 4 knew about this problem long ago. It talks about people who sin without meaning to, and then find out about it. Someone may have to show them. None of us can see everything about ourselves.",
          from: [
            {
              who: "Tasha Eurich with Brett McKay, The Art of Manliness podcast, June 22, 2022",
              url: "https://www.artofmanliness.com/character/self-improvement/podcast-644-how-to-develop-greater-self-awareness/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1SA.25",
          verses: "18-35",
          title: "Abigail on the road",
          read: "David is angry. A rich man named Nabal has insulted him, after David's men had protected his sheep. David has strapped on his sword, and he's on his way to kill every man in the house.\nNabal's wife, Abigail, hears about it. She loads up food and rides out to meet him. She speaks to him with respect, and she's honest. If he does this, she tells him, he'll have to carry it. One day he'll be king, and he won't want “needless bloodshed” on his conscience.\nDavid stops. “Blessed is your discernment,” he says, “and blessed are you, because today you kept me from bloodshed.”",
        },
        side: {
          before: 5,
          title: "Defending myself, or being shown",
          read: "David had a speech all ready about why he was right. He'd been treated badly, and that was true. What he couldn't see was himself.\nAbigail could. And when she showed him, he didn't tell her to mind her own business. He thanked God for sending her, and he turned around.\nThat's the way to follow. We can't see our own backs. We all do harm at times that we know nothing about, and it isn't the end of the story when we find out. In Leviticus, finding out is where the healing starts. Listen to the people who love you and tell you the truth. Not every critic is an Abigail, and you don't have to agree with everything that's said. But before you answer, look. God already sees it, and He has a way for you to be forgiven.",
        },
        live: {
          try: "Ask one person who loves you, “Is there something that I do that's hard on you?” Then say thank you, and don't explain.",
          pray: "Pray Psalm 19:12, “Cleanse me from my hidden faults.” Then be quiet for a minute.",
        },
      },
    },
    "LEV.10": {
      guide: {
        heading: "Inside the scene",
        at: "LEV.10",
        verses: "1-20",
        title: "When there's nothing to say",
        quote: "And when Moses heard this explanation, he was satisfied.",
        read: "In Leviticus 8 to 10, a family gets the most important job in Israel. Aaron and his four sons are dressed in their new clothes. After seven days, Aaron lifts his hands and blesses the people, and they shout for joy. It could have been a day for him to remember all his life.\nThen his two oldest sons bring fire that God had not told them to bring. Fire comes out from the LORD and consumes them. Moses tells Aaron what God had said about His holiness. “But Aaron remained silent.”\nHe can't go to the burial. He's on duty, with the oil still on his head. Later that day Moses finds that an offering wasn't eaten as it should have been, and he's angry with the two sons who are left. Then Aaron finally speaks.\nThis study compares correcting someone who is hurting with listening to them first. As you read, put yourself in Aaron's place, and then in Moses' place.",
        asks: [
          ["Look closely", "Read Leviticus 10:1–20. When is Aaron silent, when does he speak, and what does he say?"],
          ["Step inside", "If you were Eleazar or Ithamar, what would that afternoon have been like for you?"],
          ["Think it through", "What might make it hard to notice that someone is grieving when there's work to be done?"],
          ["Compare", "What do Job's friends do in the first seven days, and why don't they speak?"],
          ["Your own life", "When you were hurting, who helped you the most, and what did they do?"],
          ["Pull it together", "What did Moses find out by listening that he couldn't have seen by looking?"],
        ],
        outside: {
          before: 3,
          title: "Two visitors",
          read: "Joseph Bayly was a Christian author, and he and his wife lost three of their children. One was a baby, one was five, and one was eighteen. In his book The View from a Hearse, he remembers two people who came to see him while he was grieving.",
          more: "The first one talked the whole time. He spoke of God's plans, and why it had happened, and the hope that we have after death. Bayly believed all of it. But he wasn't moved, he says, “except to wish he'd go away.”\nThe second one came in and sat down next to him. He stayed for more than an hour, and he didn't ask probing questions. When Bayly said something, he listened, and gave a short answer. He prayed a simple prayer, and he left. Bayly was comforted, and he hated to see him go.\nA pastor in Arizona tells that story to people who want to help a friend and don't know how. The first visitor wasn't wrong about God. He just didn't seem to see the man in front of him.\nIn Leviticus 10, Moses begins by talking about the rule, and he's angry with Aaron's sons. Then Aaron speaks, a father who has just lost two sons, and Moses listens. He's more like the second visitor.",
          from: [
            {
              who: "Scottsdale Bible Church, “How to Comfort a Grieving Friend” (page read in 2026)",
              url: "https://scottsdalebible.com/?p=80140",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JOB.2",
          verses: "7-13",
          title: "Seven days on the ground",
          read: "Job has lost his children and everything he owned, and now he's covered with sores. He's sitting in the ashes.\nThree friends hear about it. Each of them leaves home, and they agree to “go and sympathize with Job and comfort him.” From far away they can hardly tell that it's him. They cry out loud. Then they sit down on the ground next to him, for seven days and seven nights, “but no one spoke a word to him because they saw how intense his suffering was.”\nLater they start to explain things to him, for many chapters, and God says that they were wrong. But that first week, they were good friends.",
        },
        side: {
          before: 5,
          title: "Correcting, or listening",
          read: "Moses had a point. There was a rule, and it hadn't been followed. But on that day, of all days, Aaron couldn't sit down and eat as if nothing had happened. He told his brother so, in a few words, and he asked what would be right in God's eyes.\nMoses could have argued. He listened, and he was satisfied.\nThat's the way to follow. It doesn't mean that nothing matters except feelings. God's holiness mattered that day more than anything else. But sometimes what looks like carelessness is a broken heart. If we ask first, we may find that out.\nAnd if you're the one who is silent today, you don't owe anybody an explanation. The Bible doesn't scold Aaron for having no words.",
        },
        live: {
          try: "Go and sit with someone who is grieving, or call them. Don't try to explain anything. Let them talk, or not talk.",
          pray: "If you have words for your own losses, tell God. If you don't, just sit with Him. He knows.",
        },
      },
    },
    "LEV.15": {
      at: "LEV.14",
      guide: {
        heading: "Inside the scene",
        at: "LEV.13",
        verses: "40-46",
        title: "She has a name",
        quote: "A diseased person must wear torn clothes and let his hair hang loose, and he must cover his mouth and cry out, ‘Unclean, unclean!’",
        read: "Leviticus 11 to 15 is a list of what made an Israelite “clean” or “unclean,” from food and childbirth to skin diseases and mildew. We can read it as rules. Try reading it as people, too.\nThere's a mother with a new baby, who has to wait to go back to the tent. There's a man who finds a spot on his arm and has to show it to the priest. He's shut away for seven days, and then maybe for seven more. What did he think about all week?\nBeing unclean wasn't a sin. Often it was over by evening. But for someone with a serious skin disease, it could mean living alone outside the camp, for as long as it lasted. God made a way for them to come back when they were well, and chapter 14 describes it with great care.\nThis study compares seeing a condition with seeing a person. As you read, imagine being the one outside.",
        asks: [
          ["Look closely", "Read Leviticus 13:40–46. What does this person have to wear, say and do, and where do they live?"],
          ["Step inside", "If you were that person's sister or son, what would you miss, and what could you still do for them?"],
          ["Think it through", "What happens to people when everyone calls them by the thing that's wrong with them?"],
          ["Compare", "In Mark 1, what does Jesus do before He says anything, and why does that matter?"],
          ["Your own life", "When have you felt that people saw your problem and not you?"],
          ["Pull it together", "Whom do you know mostly by their illness, their trouble or their past, and what else is true about them?"],
        ],
        outside: {
          before: 3,
          title: "“My name is Olivia”",
          read: "In 1934, Olivia Robello was a young woman in Hawaii, and she was engaged to be married. Then a doctor told her that she had leprosy. She was taken from her home to a hospital, and she became patient number 3306. Three years later she was sent to Kalaupapa, a peninsula that she wasn't allowed to leave.",
          more: "About 8,000 people were sent there between 1866 and 1969. It was the law. Husbands were taken from their wives, and babies from their mothers.\nOlivia lived there for the rest of her life. She worked in the hospital, and she got married. There was a cure by then, from 1946 on, but the law lasted until 1969. When a railing and a fence were finally taken down, she wrote that it gave them a feeling that they “almost belonged to the human race again.”\nIn 1988 she published a book about her life. “My name is Olivia,” she wrote. “It's not L-E-P-E-R.”\nWhat the Bible calls a skin disease wasn't always the same illness as hers. But she helps us hear what it can be like to be known for only one thing.",
          from: [
            {
              who: "National Park Service, Olivia Robello Breitha, updated September 13, 2022",
              url: "https://www.nps.gov/articles/000/olivia-robello-breitha.htm",
            },
            {
              who: "National Park Service, In Their Own Words, updated October 20, 2026",
              url: "https://www.nps.gov/kala/learn/historyculture/words.htm",
            },
            {
              who: "National Park Service, A Brief History of Kalaupapa, updated December 19, 2022",
              url: "https://www.nps.gov/kala/learn/historyculture/a-brief-history-of-kalaupapa.htm",
            },
          ],
        },
        connect: {
          before: 4,
          at: "MRK.1",
          verses: "40-45",
          title: "He reached out His hand",
          read: "A man with leprosy comes to Jesus and gets down on his knees. He doesn't doubt that Jesus can help him. He isn't sure that Jesus wants to. “If You are willing, You can make me clean,” he says.\nMark tells us what Jesus felt. He was “moved with compassion.” Then He “reached out His hand and touched the man.” He could have healed him with a word. He touched him first.\n“I am willing,” He said. “Be clean!”\nThen Jesus sends him to the priest with the offering that Moses commanded. He's keeping Leviticus 14, so that this man can go home to his people.",
        },
        side: {
          before: 5,
          title: "A condition, or a person",
          read: "The priest had to look at the spot. That was his job, and he had to be honest about it. But a spot isn't a person. God knew the name of everyone who ever lived outside that camp.\nJesus saw the man before He saw the disease. The man had asked, “Are You willing?” It may be the question that a lot of people are really asking when they tell us what's wrong with them.\nHis is the way to follow. We can be truthful about sickness, addiction or sin, and still see someone whom God made. We can use their name. We can ask about their garden, or their grandchildren, and not only about their treatment.\nAnd if you're the one who feels as if you've turned into your problem, listen to Jesus. “I am willing,” He said.",
        },
        live: {
          try: "Talk with someone who is ill or going through something hard, and ask them about a part of their life that has nothing to do with it.",
          pray: "Pray for that person by name. Tell God three things about them that you're thankful for.",
        },
      },
    },
    "LEV.20": {
      guide: {
        heading: "Inside the scene",
        at: "LEV.19",
        verses: "13-18",
        title: "In someone else's shoes",
        quote: "You must not curse the deaf or place a stumbling block before the blind, but you shall fear your God. I am the LORD.",
        read: "In Leviticus 16, God tells Moses what Aaron must do on the Day of Atonement, when the people's sins will be taken away. Then He speaks to all the people. In 17, 18 and 20 they hear what they must never do, though the nations around them do it, and what the penalty is. In the middle, in chapter 19, God starts talking about the people next to them.\nImagine that you're standing in that crowd. You're a worker who lives from one day's pay to the next. You're blind, and people have moved things in your way for a joke. You're a foreigner, or you're old and it's hard to get up. Then you hear God say that He has seen you.\nNow imagine that you're none of those. You'd have to think about what a stone in the path is like for a man who can't see it.\nThis study compares judging things by how they are for me with asking how they are for someone else. As you read, notice whom God speaks up for.",
        asks: [
          ["Look closely", "Read Leviticus 19:13–18 and 19:32–34. Whom does God protect here, and from what?"],
          ["Step inside", "Choose one of those people. How might it have felt to hear these words spoken in front of everybody?"],
          ["Think it through", "A deaf man wouldn't hear a curse. Why does it matter to God anyway?"],
          ["Compare", "What does Barzillai tell David about being eighty, and how does David answer him?"],
          ["Your own life", "Who around you is having a harder day than people realize, and how could you find out?"],
          [
            "Pull it together",
            "God told Israel to remember that they had been foreigners. What have you been through that helps you understand someone else?",
          ],
        ],
        outside: {
          before: 3,
          title: "A suit that makes you old",
          read: "At the Massachusetts Institute of Technology, there's a suit called AGNES. It has weights and bungee cords, thick gloves, goggles that blur what you see, and shoes that make it hard to balance. When you put it on, you find out a little of what it may be like to be in your eighties, with some health problems.",
          more: "A reporter put it on to buy groceries, ride the subway and cross a busy street. Joe Coughlin, who runs the lab, says that it gives students “a taste of the friction, frustration, and fatigue that older adults often experience.”\nThe actor Chris Hemsworth wore it for a television series. He's very strong, and at first he tried to push his way through. By the second day he could see that it wouldn't work. He had to slow down, and to let other people help him.\nA suit can't tell anyone everything. You can take it off at the end of the day, and many people in their eighties are doing very well. But the ones who wear it often come away surprised. The suit does what Leviticus 19:14 asks of us. A stone in the path is nothing to someone who can see it. Both of them ask us to think about what it's like for the other person.",
          from: [
            {
              who: "Adam Felts, MIT News, January 20, 2023",
              url: "https://news.mit.edu/2023/unique-mit-suit-helps-people-better-understand-aging-experience-0120",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2SA.19",
          verses: "31-39",
          title: "An old friend says no",
          read: "King David is going home after a terrible war. Barzillai, who is eighty, fed him and his people when they were in trouble, and David wants to thank him. “Cross over with me, and I will provide for you at my side in Jerusalem.”\nIt's a generous offer. But Barzillai tells him what eighty is like. He can't taste his food, and he can't hear the singers. He wants to go back to his own town, near the grave of his father and mother. He asks David to take Chimham instead.\nDavid doesn't argue. “I will do for him what is good in your sight,” he says. He kisses the old man, blesses him, and lets him go home.",
        },
        side: {
          before: 5,
          title: "How it is for me, or how it is for you",
          read: "David's offer was a kind one, but it wasn't what Barzillai needed. Most of us start from what we'd like ourselves. If the path is clear to me, it's clear.\nBut David listened. He let Barzillai tell him what would be good, and then he gave him that.\nThat's the way to follow, and it's what God asks for in Leviticus 19. We can't always know what it's like to be somebody else. We can stop and ask, and believe them when they tell us.\nGod asks this of us because it's how He is. He had seen Israel when they were strangers in Egypt. And in Jesus He didn't only look at our lives from the outside. He got hungry and tired, and He wept. He knows what the path is like from down here.",
        },
        live: {
          try: "Ask an older person, or someone with a disability, “What's something that people don't realize is hard?” Then listen.",
          pray: "Thank God that He sees what your days are really like. Ask Him to help you notice what someone else's day is like.",
        },
      },
    },
    "LEV.25": {
      guide: {
        heading: "Inside the scene",
        at: "LEV.25",
        verses: "1-7",
        title: "The year of empty fields",
        quote: "But in the seventh year there shall be a Sabbath of complete rest for the land—a Sabbath to the LORD.",
        read: "Leviticus 21 to 25 has something for everyone in the camp. Priests hear how they must live. A priest with a physical defect can't serve at the altar, but he may still eat the holy food. Everyone hears the calendar of feasts. In chapter 24 they see a man put to death for cursing God's name.\nThen, in chapter 25, God talks about farming. They don't have a farm yet. They're in the desert, and He's telling them about fields that they'll have some day. For six years they can plant and harvest. In the seventh, they must leave the land alone. Later in the chapter, in the Jubilee, Israelites who sold themselves go home free, though people from other nations could be kept as slaves for life (25:44–46).\nImagine that you're a father or mother standing there. You've been hungry in this desert. What goes through your mind? God already knows, and He says it for them. “What will we eat in the seventh year?”\nThis study compares looking at our lives as something we have to hold up by ourselves with looking at them as something God holds. As you read, notice whose land it is.",
        asks: [
          ["Look closely", "Read Leviticus 25:1–7 and 25:18–22. What are the people told to stop doing, and what does God promise?"],
          ["Step inside", "If you had to explain the seventh year to your children, what might be the hardest part to say?"],
          ["Think it through", "How might a poor man, a servant and a landowner each have looked at that year?"],
          ["Compare", "How many times does the rich man in Luke 12 say “I” or “my,” and whom does he talk to?"],
          ["Your own life", "What are you afraid will fall apart if you stop for a day?"],
          ["Pull it together", "How does it change the way you see your work if the field belongs to God?"],
        ],
        outside: {
          before: 3,
          title: "The farmer who stopped",
          read: "Doron Toweg grew eggplants in Israel, as his father and grandfather had farmed before him. He was the only one who supplied them to one of the country's big food companies. Then, in 2014, the seventh year came around, and he decided to keep it. He destroyed his whole crop.",
          more: "The company thought that something had fallen on his head. It stopped buying from him. Some of his other customers were unhappy, and so were people he owed money to. He says that it was a difficult time.\nTo anyone looking at the numbers, it made no sense. To many religious Jews, he had done something brave. The next time the seventh year came, about 3,000 people visited the farm in two weeks.\nIt isn't simple. The family has had to live on less, and a charity helps farmers like them with some of their costs. Most farmers in Israel keep on working through the year, under an arrangement that some rabbis allow.\nChristians don't have to keep this law. But this farmer shows us what Leviticus 25 felt like from the inside. The company looked at the field and saw a loss. He looked at it and saw something that belonged to God.",
          from: [
            {
              who: "Deborah Danan, Jewish Telegraphic Agency, April 20, 2022",
              url: "https://www.jta.org/2022/04/20/israel/why-these-israeli-farmers-became-heroes-after-killing-their-crops-hint-its-in-the-bible",
            },
            {
              who: "NPR, December 26, 2021",
              url: "https://www.npr.org/2021/12/26/1066377153/israel-gaza-farm-bible-rest",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.12",
          verses: "13-21",
          title: "Bigger barns",
          read: "Jesus tells about a rich man whose land does very well. It does so well that he runs out of room. He thinks it over by himself. “I will tear down my barns and will build bigger ones,” he says. Then he'll have enough for many years, and he can take it easy.\nHe doesn't mention God, or a neighbor. He's sure about the years ahead.\n“You fool!” God says to him. “This very night your life will be required of you. Then who will own what you have accumulated?”\nJesus doesn't say that it was wrong to have a good harvest. He says that the man stored it up for himself, and was “not rich toward God.”",
        },
        side: {
          before: 5,
          title: "My barn, or His field",
          read: "The man in the story looked at his grain and saw safety. He counted on it for years that he didn't have.\nThe farmers in Leviticus were asked to look at an empty field and see God. He had promised a big harvest in the sixth year. They'd see that first, and then they'd have to trust that it would last.\nTheir way is the one to follow. It doesn't mean that saving is wrong, or that we shouldn't plan. Joseph stored up grain in Egypt, and it saved many lives. It means that we don't trust the barn more than the One who fills it.\nFrom where we stand, rest can look like falling behind. From where God stands, it may be the time when we finally look up and see who has been feeding us.",
        },
        live: {
          try: "Pick a few hours this week and leave your work alone. When you start to worry, look at what God has already provided.",
          pray: "Tell God what you're afraid to put down. Ask Him to help you see it as His.",
        },
      },
    },
    "LEV.27": {
      at: "LEV.26",
      guide: {
        heading: "Inside the scene",
        at: "LEV.26",
        verses: "36-45",
        title: "Would He want to hear from me?",
        quote:
          "But for their sake I will remember the covenant with their fathers, whom I brought out of the land of Egypt in the sight of the nations, that I might be their God. I am the LORD.",
        read: "Who first heard Leviticus 26? They were people at Mount Sinai, with the promised land still ahead of them. God tells them about rain and harvest and peace if they'll walk with Him. Then He tells them about hunger, war and exile if they won't. Chapter 27 goes on to vows that they may make, and how to keep them.\nBut there were other listeners. Hundreds of years later it happened, and there were Israelites living far away, in the land of their enemies. This chapter had described them. They'd be so frightened that “even the sound of a windblown leaf will put them to flight.”\nImagine reading that in Babylon. You'd know that your people had been warned. Would you think that God would want to hear from you?\nThen you'd come to verse 44. “I will not reject or despise them.”\nThis study compares how we think God sees us when we've been away with what He says about it. As you read, notice what He's waiting for.",
        asks: [
          ["Look closely", "Read Leviticus 26:36–45. How do the people feel in exile, and what does God say about them?"],
          ["Step inside", "You're in Babylon, and someone reads verse 44 to you. What might you want to ask?"],
          ["Think it through", "Why do we so often guess wrong about how glad someone would be to hear from us?"],
          ["Compare", "What does Daniel admit in his prayer, and what does he count on when he asks God to listen?"],
          ["Your own life", "When you've stayed away from God for a while, how do you imagine that He looks at you?"],
          ["Pull it together", "How might you treat someone who's been gone a long time, if you've seen how God treats you?"],
        ],
        outside: {
          before: 3,
          title: "“It's been too long”",
          read: "Have you ever thought of an old friend, picked up the phone, and put it down again? It's been too long, we think, and it would be strange. Peggy Liu, at the University of Pittsburgh, wondered whether we're right about that. She and three other researchers tested it with more than 5,900 people.",
          more: "In some of the experiments, people sent a short note, or a small gift, to someone they hadn't been in touch with for a while. They guessed how much it would be appreciated. Then the researchers asked the person who got it.\nThe senders guessed too low, again and again. The people on the other end were happier about it than they had expected. A big part of it was the surprise. The ones who got the note noticed that more than the senders had expected.\nAnd it was when the note was the most surprising that the senders were the furthest off.\nWe look at it from our side, where it feels awkward. On the other side somebody is standing at the mailbox, smiling.\nThose are only people, of course. We can't measure God that way. But He has told us what He thinks, so we don't have to guess.",
          from: [
            {
              who: "American Psychological Association, July 11, 2022",
              url: "https://www.apa.org/news/press/releases/2022/07/friends-enjoy-being-reached",
            },
          ],
        },
        connect: {
          before: 4,
          at: "DAN.9",
          verses: "1-19",
          title: "A prayer from far away",
          read: "Daniel is in Babylon. He's been reading Jeremiah, and he sees that the exile is supposed to last seventy years. So he starts to pray.\nHe doesn't make excuses. “We have sinned and done wrong,” he says. He knows that this is what was written in the Law of Moses, and he says that God was right.\nBut listen to how he asks. “O Lord, listen! O Lord, forgive! O Lord, hear and act!” He isn't afraid that God will hang up on him. And he tells us why. “We are not presenting our petitions before You because of our righteous acts, but because of Your great compassion.”",
        },
        side: {
          before: 5,
          title: "What we imagine, or what He says",
          read: "When we've been away, we make up God's side of the conversation. We imagine that He's tired of us, or that He'll want to know where we've been. So we wait a little longer, and it gets harder.\nDaniel didn't go by what he imagined. He went by what he'd read. God had said that if His people confessed and humbled themselves, He would remember. So Daniel confessed, and he asked.\nThat's the way to follow. God doesn't pretend that the sin didn't matter. Leviticus 26 is very clear about that. But the same chapter says that He won't throw His people away.\nJesus told about a father who saw his son “while he was still in the distance” and ran to him (Luke 15:20). That's what it looks like from the other side.",
        },
        live: {
          try: "Send a short note to someone you've lost touch with. You don't have to explain why it's been so long.",
          pray: "If you've been away from God, just start talking. You can borrow Daniel's words: “O Lord, listen! O Lord, forgive!”",
        },
      },
    },
    "NUM.4": {
      guide: {
        heading: "Inside the scene",
        at: "NUM.2",
        verses: "1-9",
        title: "What's in the middle?",
        quote:
          "The Israelites are to camp around the Tent of Meeting at a distance from it, each man under his standard, with the banners of his family.",
        read: "Imagine the camp at Mount Sinai on the day when the orders came. There are more than six hundred thousand fighting men, and wives and children and old people besides. Everyone needs to know where to go.\nNumbers 1 counts the men. Chapter 2 tells each tribe where to put up its tents. In chapters 3 and 4 the Levites get their places, close around God's tent, and each family learns what it will carry on the road. They're warned not to touch the holy things, or to look at them even for a moment, or they'll die.\nNow stand in the door of your own tent. If you're from Judah, you're on the east side. If you're from Dan, you're on the north. Everybody sees the camp from a different place. But wherever you are, when you look toward the middle, you see the same thing.\nThis study compares seeing life with our own tent at the center with seeing it with God's tent there. As you read, notice who is where.",
        asks: [
          ["Look closely", "Read Numbers 2:1–9, and then 2:17. Where is each group, and where is the Tent of Meeting?"],
          ["Step inside", "Choose a tribe. What might you see and hear from the door of your tent in the morning?"],
          ["Think it through", "What do people usually put at the center, and how can you tell?"],
          ["Compare", "What do the people in Haggai 1 say about God's house, and what does God notice about theirs?"],
          ["Your own life", "If someone looked at your week from above, what would they say is in the middle?"],
          ["Pull it together", "How do your problems look different when God is at the center and you aren't?"],
        ],
        outside: {
          before: 3,
          title: "Earth from a window",
          read: "When astronauts look back at the earth, something often happens to them. They had gone up to do a job. Then they saw the whole world at once, hanging there in the dark. Many of them came home talking about the wonder of it.",
          more: "People call it the overview effect. At the University of Pennsylvania, David Yaden and other researchers read what astronauts from many countries had said. The same ideas kept coming up. They talked about how vast it was, and how everything belonged together.\nYaden thinks that it's a very strong form of something that all of us feel at times, as when we watch a sunset. For a moment we aren't the biggest thing in the picture.\nNothing had changed down on the ground. The bills were still there, and so were the arguments. But the astronauts had seen where they fit.\nThe camp in Numbers 2 could do that for people, too. From your own door, your tent looks like the center of everything. But God's tent was in the middle, and when you looked at it you could see where you really were.",
          from: [
            {
              who: "Michele W. Berger, Penn Today, April 18, 2016",
              url: "https://penntoday.upenn.edu/news/penn-psychologists-study-intense-awe-astronauts-feel-viewing-earth-space",
            },
          ],
        },
        connect: {
          before: 4,
          at: "HAG.1",
          verses: "1-14",
          title: "Busy with his own house",
          read: "The exiles have come home from Babylon, and God's house in Jerusalem is still in ruins. The people have an answer ready. “The time has not yet come to rebuild.”\nGod sends the prophet Haggai with a question. “Is it a time for you yourselves to live in your paneled houses, while this house lies in ruins?” Twice He tells them, “Consider carefully your ways.” They work hard, and it's never enough. It's like putting money into a bag with holes in it. God says that He held back the harvest Himself, because each of them was “busy with his own house.”\nThey listen. They go up and start to build. And God says, “I am with you.”",
        },
        side: {
          before: 5,
          title: "My tent, or His",
          read: "From inside our own tent, it's natural to think that we're in the middle. What I need seems the biggest. The people in Haggai's day had put God off until later.\nNone of the twelve tribes that were counted was in the center. God's tent was in the middle, with the Levites around it, and they could find their own place by looking at Him.\nThat's the way to see things. It doesn't make our own needs unimportant. The God in the middle knew every tribe and where it slept. But when He's at the center, we stop asking the world to turn around us, and we can see our neighbors on the other side of the camp. They're looking at Him, too.\nJesus put it simply. “But seek first the kingdom of God and His righteousness, and all these things will be added unto you” (Matthew 6:33).",
        },
        live: {
          try: "Look at your calendar for next week. Put time with God on it first, and then fit in the rest.",
          pray: "Tell God what has been in the middle lately. Ask Him to take that place, and to help you see from there.",
        },
      },
    },
    "NUM.9": {
      guide: {
        heading: "Inside the scene",
        at: "NUM.9",
        verses: "15-23",
        title: "Still here",
        quote:
          "Whether the cloud lingered for two days, a month, or longer, the Israelites camped and did not set out as long as the cloud remained over the tabernacle; but when it was lifted, they would set out.",
        read: "A lot happens in Numbers 5 to 9, and it happens to different people. Someone with a skin disease has to live outside the camp. A person who has cheated a neighbor pays it back. A wife whose husband is jealous stands before the priest, whether she did anything or not, and God is the one who shows the truth. A man or a woman makes a vow. Leaders bring gifts for twelve days.\nAnd everyone, from the priests to the children, watches the cloud.\nIt covers God's tent, and at night it looks like fire. When it lifts, they pack. When it settles, they stop. Nobody tells them how long it will be. It might be one night. It might be a month, or more.\nImagine having just put your little ones to bed when it moves. Or imagine the third week in a place that you don't like, when it doesn't.\nThis study compares waiting as if nothing is happening with waiting for Someone who is leading. As you read, notice how often it says “at the LORD's command.”",
        asks: [
          [
            "Look closely",
            "Read Numbers 9:15–23. What are the different lengths of time that the cloud might stay, and what do the people do each time?",
          ],
          ["Step inside", "It's been a month, and the cloud hasn't moved. What might be said around the fire that night?"],
          ["Think it through", "What makes a wait feel longer, or shorter?"],
          ["Compare", "What are Simeon and Anna doing while they wait, and how do they know the moment when it comes?"],
          ["Your own life", "What are you waiting for now, and how do you picture God while you wait?"],
          ["Pull it together", "How would the wait look different to you if you believed that God was in the camp?"],
        ],
        outside: {
          before: 3,
          title: "The longer walk",
          read: "At the airport in Houston, passengers were unhappy. They had to wait too long for their bags. So the airport hired more people, and soon the bags came out in about eight minutes. That was as good as at other airports. But the passengers kept on complaining.",
          more: "Someone looked more closely. It took people one minute to walk to the bags. Then they stood there for seven, with nothing to do but look at an empty belt.\nSo the airport tried something odd. It made the walk longer. The planes came in farther away, and the bags went to the farthest belt. Now people walked for about six times as long, and the bags were there soon after they were.\nThe complaints almost stopped. They hadn't gotten their bags any sooner. It only felt different.\nWhen we're standing still, every minute is long, and we think that something must have gone wrong. When we're on the way, we hardly notice.\nA cloud over a tent isn't a trick, of course. God wasn't trying to keep Israel busy. But the two are alike in one way. The wait itself didn't change, only how people saw it. Israel could see that God was with them, even on a day when they went nowhere.",
          from: [
            {
              who: "Association for Psychological Science, September 5, 2012, from a story in The New York Times",
              url: "https://www.psychologicalscience.org/news/why-waiting-is-torture.html",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.2",
          verses: "25-38",
          title: "Two people who waited",
          read: "Mary and Joseph bring the baby Jesus to the temple. Two people there have been waiting for Him.\nSimeon has been told by the Holy Spirit that he won't die until he has seen the Lord's Christ. We aren't told how long ago that was. The Spirit leads him into the temple that day, and he takes the child in his arms. “My eyes have seen Your salvation,” he says.\nAnna is a widow, and she's very old. She “worshiped night and day, fasting and praying.” She comes up at that moment, and she starts to tell everyone.\nNeither of them had made it happen. But they were there, and they were looking.",
        },
        side: {
          before: 5,
          title: "Nothing is happening, or God is here",
          read: "From the outside, Simeon and Anna might have looked like two people with nothing going on. From where they stood, every day could be the day.\nIt was the same in the desert. On a day when the cloud didn't move, you could say, “We're stuck.” Or you could look at it and say, “He's still here.” It was the same cloud.\nThe second way is the one to learn. Staying was obeying, just as much as going was. The people who stayed another month were doing exactly what God had asked.\nWe don't have a cloud to look at, and waiting can hurt. It's all right to tell God so. The Psalms do. But Jesus told His friends, “I am with you always, even to the end of the age” (Matthew 28:20). If He's here, then this place isn't nowhere.",
        },
        live: {
          try: "While you wait for something this week, do one small thing that you know God has already asked of you.",
          pray: "Tell God honestly how long it's been. Then say, “You're still here,” and sit with Him for a minute.",
        },
      },
    },
    "NUM.14": {
      guide: {
        heading: "Inside the scene",
        at: "NUM.13",
        verses: "25-33",
        title: "Like grasshoppers",
        quote: "We seemed like grasshoppers in our own sight, and we must have seemed the same to them!",
        read: "Imagine that you've been walking since Mount Sinai. It's been a hard trip. There was fire at the edge of the camp, and then a craving for meat, and a plague. Even Miriam and Aaron turned against Moses, and everyone waited seven days until Miriam could come back into the camp.\nNow you're close to the land. Twelve men went in to look at it, and after forty days they're back. Two of them are carrying a pole with a single bunch of grapes on it.\nAll twelve have seen the same hills and the same walls. Ten of them say, “We cannot go up against the people.” Two of them, Caleb and Joshua, say, “The LORD is with us.” That night the whole camp cries, and they want to go back to Egypt. Because they won't trust Him, God turns them around for forty years. The ten men die in a plague.\nThis study compares measuring our trouble against ourselves with measuring it against God. As you read, notice what the ten say that is true, and what they leave out.",
        asks: [
          ["Look closely", "Read Numbers 13:25–33 and 14:6–9. What do all twelve men agree about, and where do they part?"],
          ["Step inside", "You're a parent in that crowd, holding a child. Which report is easier to believe, and why?"],
          [
            "Think it through",
            "The ten said that they “must have seemed” small to the people of the land. How do we come to think that we know how others see us?",
          ],
          ["Compare", "What does Elisha's servant see before the prayer, and what does he see after it?"],
          ["Your own life", "What looks too big for you this month, and what have you been measuring it against?"],
          ["Pull it together", "How can you be honest about a problem and still see it the way that Caleb did?"],
        ],
        outside: {
          before: 3,
          title: "The hill beside a friend",
          read: "At the University of Virginia, researchers stood at the bottom of a steep hill and stopped students who were walking by. Some students were alone, and some were with a friend. Each one put on a heavy backpack. Then they were asked how steep the hill was.",
          more: "Most hills look steeper to us than they are, and this one did, too. But on average, the students who had a friend beside them saw it as less steep than the ones who were alone. The longer the two had been friends, the less steep it looked.\nIn a second study, in England, people looked at a hill while they only thought about somebody. For those who thought about a person who had been good to them, the hill looked less steep, too.\nThese were small studies, with about 35 people in each, and the researchers say that they couldn't rule out every other reason. But most of us have felt something like it. A long road is shorter with company.\nIt helps us to understand Numbers 13. The ten men looked at the walls, and they looked at themselves. Caleb and Joshua saw the same walls. But they said, “The LORD is with us,” and it changed what they saw. The difference is that God wasn't only a comforting thought. He was really there.",
          from: [
            {
              who: "Simone Schnall and others, Journal of Experimental Social Psychology, 2008",
              url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3291107",
            },
            {
              who: "Tara Parker-Pope, The Citizen, November 4, 2019",
              url: "https://citizen.co.za/lifestyle/friends-can-change-our-view-of-a-challenging-situation-study-suggests",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.6",
          verses: "8-17",
          title: "Open his eyes",
          read: "The king of Aram wants to catch the prophet Elisha. He sends horses, chariots and a great army, and in the night they close in all around the city.\nElisha's servant gets up early and goes outside. There they are. “Oh, my master, what are we to do?”\n“Do not be afraid,” Elisha says, “for those who are with us are more than those who are with them.” The servant can't see anyone else.\nSo Elisha prays. “O LORD, please open his eyes that he may see.” And the young man looks again. The hills are full of horses and chariots of fire.\nThe army is still there. But now he can see who else is.",
        },
        side: {
          before: 5,
          title: "As big as me, or as big as God",
          read: "The ten men weren't lying about the walls. The cities were strong. But they talked about the people, and the giants, and themselves, and in the end they never mentioned God.\nThe servant did the same thing that morning. He counted what he could see.\nCaleb and Elisha show us the better way to look. They saw the army and the walls. They saw God, too, and they started with Him.\nThat isn't the same as pretending. Some giants are real, such as an illness, or a debt, or a loss. God may not take it away when we ask. But we aren't facing it as grasshoppers, and we aren't facing it alone. Paul asks, “If God is for us, who can be against us?” (Romans 8:31).",
        },
        live: {
          try: "Write down what worries you most. Under it, write three things that you know are true about God. Read the list from the bottom up.",
          pray: "Pray Elisha's prayer for yourself. Ask the Lord to open your eyes. Then tell Him what you're looking at.",
        },
      },
    },
    "NUM.19": {
      at: "NUM.17",
      guide: {
        heading: "Inside the scene",
        at: "NUM.16",
        verses: "1-11",
        title: "Is it not enough?",
        quote: "Is it not enough for you that the God of Israel has separated you from the congregation of Israel and brought you near to Himself",
        read: "Imagine how the camp feels now. The land was right there, and you've been sent back. Almost everyone over twenty has been told that they'll die out here. People are sad, and they're angry.\nGod is still talking about the day when they'll live in the land. He gives them laws for it, and tassels to help them remember. A man who breaks the Sabbath is put to death. It's a heavy time.\nThen Korah stands up, with 250 leaders behind him. He's a Levite, from the family that carries the holy things. He looks at Aaron, who is a priest, and he wants that, too. Dathan and Abiram join in, and they call Egypt the land of milk and honey.\nIt ends in a disaster. They die, with their households, and a plague follows. Later, Aaron's staff blooms, and God says plainly what the priests are to do, and what the Levites are to do. He calls their work a gift.\nThis study is about our own eyes. It compares looking at what someone else has with seeing what God has given us. As you read, notice what Moses reminds Korah of.",
        asks: [
          ["Look closely", "Read Numbers 16:1–11. What does Korah say is wrong, and what does Moses say that Korah already has?"],
          ["Step inside", "You've been one of Korah's neighbors for years. What might he have been talking about at supper?"],
          [
            "Think it through",
            "Some of what Korah said was true, since God had called all the people holy. How can something true be used in a wrong way?",
          ],
          ["Compare", "What does the writer of Psalm 84 want most, and what job would he be happy to have?"],
          ["Your own life", "What has God given you that you've stopped noticing?"],
          ["Pull it together", "How would this week look if you began with what you've been given?"],
        ],
        outside: {
          before: 3,
          title: "The wind at your back",
          read: "Psychologist Tom Gilovich asks us to think of a bicycle ride. When the wind is in your face, you notice it all the way. Then the road turns, and the wind is behind you. “You're grateful for about a minute,” he says. After that, you forget that it's there.",
          more: "He and Shai Davidai think that we go through life like that. We see what's in our way very clearly, because we have to push against it. What helps us along is easy to miss.\nThey found it in many places. When a new football schedule came out, most of the fans who wrote about it talked about how hard their own team's games were. When people with one brother or sister were asked about growing up, each one thought that the other had had it easier.\nIt doesn't mean that nobody has a hard road. Some people have the wind in their faces most of the way, and it's right to say so and to help them.\nBut it helps us to see Korah. God had chosen his family out of all Israel to work at His own tent. That was the wind at his back. In Numbers 16, all that he talks about is the one place that he didn't have. Moses asks him to turn around and look. “Is it not enough for you?”",
          from: [
            {
              who: "Stephen J. Dubner, Freakonomics Radio, “Why Is My Life So Hard?”, March 15, 2017",
              url: "https://freakonomics.com/podcast/why-is-my-life-so-hard/",
            },
          ],
        },
        connect: {
          before: 4,
          at: "PSA.84",
          verses: "1-12",
          title: "Happy to hold the door",
          read: "Korah died, but his family didn't come to an end. Numbers 26:11 says so. Many years later, Psalm 84 has their name on it. It's called a psalm of the sons of Korah.\nListen to how it sounds. “How lovely is Your dwelling place, O LORD of Hosts!” The singer is homesick for God's house. He even envies the birds that have a nest there.\nThen he says what he'd be glad to do. “I would rather be a doorkeeper in the house of my God than dwell in the tents of the wicked.”\nTheir ancestor had stood at the door of that tent and wanted more. Later on, some of the family really were doorkeepers there (1 Chronicles 9:19).",
        },
        side: {
          before: 5,
          title: "What I'm missing, or what I have",
          read: "It's the same family, and the same God. One of them looked at the priest's place, and nothing else would do. The others saw how good it was to be near God at all.\nThe second is the better way to see. It isn't pretending to be happy. The psalm knows about crying for God, too.\nAnd it doesn't mean keeping quiet when something is wrong. If a leader is hurting people, it's right to tell the truth and get help. That wasn't Korah's trouble. He wanted a place that God had given to somebody else.\nWhen we start with what God has given us, we can be glad for the person who has something different. “The LORD gives grace and glory,” the psalm says. We've been brought near, too. Paul says that it happened “through the blood of Christ” (Ephesians 2:13).",
        },
        live: {
          try: "Before bed, write down three things that helped you along today and that you didn't have to earn.",
          pray: "Tell God what you wish you had. Then thank Him, slowly, for what's already in your hands.",
        },
      },
    },
    "NUM.21": {
      guide: {
        heading: "Inside the scene",
        at: "NUM.20",
        verses: "22-29",
        title: "His father's robe",
        quote: "After Moses had removed Aaron’s garments and put them on his son Eleazar, Aaron died there on top of the mountain.",
        read: "A lot of people are lost in these two chapters. Miriam dies at Kadesh. Then Moses strikes the rock that he was told to speak to, and God says that he and Aaron won't enter the land, because they went against His command at the water. Aaron dies next. After that the people speak against God. He sends snakes, and many more die before He gives them a bronze snake to look at. The journey goes on, and there are battles.\nStop for a while on Mount Hor. Three men climb it, and everyone watches them go. One is Aaron. One is his brother, Moses. One is his son, Eleazar. God has told Moses and Aaron what will happen at the top.\nMoses takes the high priest's clothes off his brother and puts them on his nephew. These are the robes with the names of Israel over the heart. Then Aaron dies.\nTwo men come down, and one of them is wearing his father's clothes.\nThis study compares seeing a loss only as an end with seeing what's been handed on, too. As you read, notice who is there, and what they do before Aaron dies.",
        asks: [
          ["Look closely", "Read Numbers 20:22–29. What happens to Aaron's clothes, and what do the people do afterward?"],
          ["Step inside", "You're Eleazar, walking back into the camp. What is it like when people look up and see you in those robes?"],
          ["Think it through", "How can something that belonged to a person make their absence hurt more and comfort us, both at once?"],
          ["Compare", "What does Elisha do with his own clothes, and then with Elijah's cloak?"],
          ["Your own life", "What did someone who's gone teach you that you still use?"],
          ["Pull it together", "What would you like to hand on to the people who come after you, and how have you begun?"],
        ],
        outside: {
          before: 3,
          title: "A bear from a red jacket",
          read: "In San Diego, volunteers for Sharp HospiceCare make teddy bears. They don't use new cloth. After someone has died, the family brings a shirt, or a blouse, or a pair of pajamas, and a volunteer cuts it out and sews it into a bear. They've made thousands of them.",
          more: "Joyce Anderson's daughter-in-law, Danielle, was a young mother who died of breast cancer. Soon afterward, Joyce lost her own mother, too. The family chose clothes that each of them had worn. When the bears came, she said, “I was flooded with emotion and appreciation for the love, care and detail.”\nBonnie Sue Patterson has been sewing them for more than twenty years. After her husband died, she made one from his red plaid jacket. It helps the person who is grieving, she says, “and it blesses you too.”\nA bear can't take anyone's place. But a sleeve that somebody used to wear can still be held.\nEleazar had more than a keepsake. He had his father's robes, and his father's work to do. Both show us the same thing about grief. The person is gone, and we cry for them. But not everything they gave us goes with them.",
          from: [
            {
              who: "Sharp Health News, June 27, 2024",
              url: "https://www.sharp.com/health-news/handmade-memory-bears-offer-comfort-to-grieving-families",
            },
          ],
        },
        connect: {
          before: 4,
          at: "2KI.2",
          verses: "9-15",
          title: "The cloak on the ground",
          read: "Elisha has followed the prophet Elijah for years, and he knows that this is the last day. They're walking and talking when a chariot of fire comes between them, and Elijah is taken up in a whirlwind.\n“My father, my father!” Elisha cries. Then he can't see him any more. He takes hold of his own clothes and tears them in two.\nElijah's cloak is lying there. Elisha picks it up and walks back to the river. “Where now is the LORD, the God of Elijah?” he asks, and he strikes the water.\nIt opens for him, too. The prophets who are watching can see it. “The spirit of Elijah rests on Elisha.”",
        },
        side: {
          before: 5,
          title: "Only an ending, or something handed on",
          read: "From the camp, it might have looked as if it was all over. The only high priest whom Israel had ever had was gone. But when Eleazar came down in those robes, people could see that God wasn't finished.\nBoth things were true, and nobody was told to choose. Elisha tore his clothes before he picked up the cloak. The whole nation cried for Aaron for thirty days.\nThat's a good way to see it. Take the time to cry. You don't have to be brave by Friday. Then, when you're able, look at what's been put into your hands.\nAaron's robes went from one priest to another, because each of them died. The Bible says of Jesus that “because Jesus lives forever, He has a permanent priesthood” (Hebrews 7:24). He won't need to hand it on.",
        },
        live: {
          try: "Take out something that belonged to a person you miss. Tell someone the story that goes with it.",
          pray: "Tell God whom you miss. Thank Him for one thing that they gave you, and ask Him to help you use it well.",
        },
      },
    },
    "NUM.25": {
      at: "NUM.24",
      guide: {
        heading: "Inside the scene",
        at: "NUM.22",
        verses: "21-35",
        title: "What the donkey saw",
        quote: "Then the LORD opened Balaam’s eyes, and he saw the angel of the LORD standing in the road with a drawn sword in his hand.",
        read: "Think of this story from three places.\nFrom the hills, Balak looks down at the tents of Israel, and he's afraid. He wants Balaam to curse them. From the road, Balaam is on his way to a king who has promised to honor him. And under Balaam is his donkey. She sees something that the great seer can't.\nThree times she turns away from the angel, and three times he beats her. Then God lets her speak, and she asks a fair question. Has she ever done this before? “No,” he says. Then the LORD opens his eyes. The angel tells him that he had come to oppose him. If she hadn't turned away, he would have killed Balaam. She was saving his life.\nAfter that Balaam can only bless Israel. But later he gives advice that leads them into sin (Numbers 31:16). In chapter 25 Israel's men fall into sexual sin with women of Moab and bow to their gods. God is angry, and 24,000 die in a plague.\nThis study compares being sure that we see everything with letting someone show us what we've missed. As you read, notice how angry Balaam is, and at whom.",
        asks: [
          ["Look closely", "Read Numbers 22:21–35. What does the donkey do each time, and why does she do it?"],
          ["Step inside", "You're one of Balaam's two servants, walking behind. What do you think is going on?"],
          ["Think it through", "What makes us blame the one who slows us down, before we've asked why?"],
          ["Compare", "In John 9, what do the leaders keep saying that they “know,” and what does the man say that he knows?"],
          ["Your own life", "Who has been trying to tell you something, and what have you made of it?"],
          ["Pull it together", "What question could you ask next time, before you decide what somebody is up to?"],
        ],
        outside: {
          before: 3,
          title: "The gorilla on the scan",
          read: "Trafton Drew studies attention. He wanted to know if experts can miss something that's right in front of them. So he took some lung scans, the kind that doctors look at to find cancer, and he put a picture of a gorilla on them. It was about as big as a matchbook.",
          more: "Then he asked radiologists to look for the small spots that might mean cancer. These are people who are trained to look, and do it every day.\nEighty-three percent of them didn't see the gorilla.\nTheir eyes were fine. “They look right at it,” Drew says, “but because they're not looking for a gorilla, they don't see that it's a gorilla.” They were thinking hard about something else.\nIt isn't only doctors. In an older test, people watched a video and counted basketball passes. A person in a gorilla suit walked through, and about half of them missed it.\nBalaam was an expert at seeing, too. Kings sent for him because of it. It wasn't quite the same for him, because the LORD had to open his eyes before he could see the angel. But he was sure that he knew what was going on, and he hit the donkey instead of asking why.",
          from: [
            {
              who: "NPR, on a 2013 study by Trafton Drew and Jeremy Wolfe",
              url: "https://www.npr.org/sections/health-shots/2013/02/11/171409656/why-even-radiologists-can-miss-a-gorilla-hiding-in-plain-sight",
            },
          ],
        },
        connect: {
          before: 4,
          at: "JHN.9",
          verses: "24-41",
          title: "Are we blind too?",
          read: "Jesus has given sight to a man who was born blind. Some of the leaders don't like it, and they send for the man again. “We know that this man is a sinner,” they say about Jesus.\nThe man doesn't pretend to know more than he does. “There is one thing I do know: I was blind, but now I see!”\nThey have the learning, and he used to beg. When he tries to reason with them, they're furious. “You are instructing us?” And they throw him out.\nJesus goes and finds him, and the man believes and worships Him. Some Pharisees overhear. “Are we blind too?” they ask. Jesus tells them that their trouble is that they claim they can see.",
        },
        side: {
          before: 5,
          title: "I know, or show me",
          read: "Balaam was sure about the donkey. The leaders were sure about the beggar. In both stories, the one whom nobody would have asked was the one who could see.\nThe man in John 9 had a better way. He said what he knew, and he said what he didn't know. When Jesus spoke to him, he asked, “Who is He, Sir?”\nThat's the way to look at things. It doesn't mean that everyone who disagrees with us is right. It means that we can stop and ask, before we get angry.\nBalaam did get there, at least on the road. “I did not realize that you were standing in the road,” he told the angel. God could have let him ride on. He opened his eyes instead. We can ask Him for that, too, even when it's a child, or a stranger, whom He uses to do it.",
        },
        live: {
          try: "The next time someone gets in your way, ask one question before you say anything else. “What do you see?”",
          pray: "Tell God that you don't see everything. Ask Him to open your eyes, and to help you listen to whomever He sends.",
        },
      },
    },
    "NUM.30": {
      at: "NUM.27",
      guide: {
        heading: "Inside the scene",
        at: "NUM.27",
        verses: "1-11",
        title: "In front of everyone",
        quote: "So Moses brought their case before the LORD,",
        read: "Try standing in two places in this story.\nFirst, stand with five sisters named Mahlah, Noah, Hoglah, Milcah and Tirzah. The people have just been counted, 601,730 men, and the land will be shared out by that list. Their father is dead, and he had no sons. So they walk up to God's tent. Moses is there, and the priest, and the leaders, and all the people. They say what they've come to say.\nNow stand with Moses. Many people have come to him with complaints. This is a question, and no law answers it yet. He could tell them that it isn't the time. He takes their question to God.\nGod says that the sisters are right. In the same chapter, Moses learns that he'll only see the land from a mountain, and Joshua is chosen to lead. The next chapters are about offerings and vows. In chapter 30 a father may cancel a young daughter's vow, and a husband his wife's, on the day that he hears of it. That can sound strange to us now.\nThis study compares brushing a person's question aside with stopping to hear it. As you read, watch what Moses does before he answers.",
        asks: [
          ["Look closely", "Read Numbers 27:1–11. Who is standing there when the sisters speak, and what does Moses do with what they say?"],
          ["Step inside", "You're one of the sisters, and Moses has gone to ask God. What is going through your mind while you wait?"],
          ["Think it through", "What tells you that it's safe to ask somebody a hard question?"],
          ["Compare", "How does the judge in Luke 18 treat the widow, and how is God different from him?"],
          ["Your own life", "Who might be waiting for you to ask what they think?"],
          ["Pull it together", "How could you make it easier for the people around you to tell you the truth?"],
        ],
        outside: {
          before: 3,
          title: "The teams that told",
          read: "When Amy Edmondson was a student at Harvard, she studied teams of people who worked together in hospitals. She wanted to know if the better teams made fewer mistakes. When she looked at the numbers, they were upside down. The better teams had reported more mistakes than the others.",
          more: "She thought about it for a while. Maybe they weren't making more of them. Maybe they were just more willing to talk about them.\nThat's what her later work showed. On the best teams, everybody felt free to speak up, even the newest person with the smallest job. On other teams, people saw things and kept quiet.\nShe also tells about an engineer at NASA who knew that something was wrong before the space shuttle Challenger was lost. He couldn't get his worry through to the people at the top.\nSo she tells leaders to ask good questions, and to say that they might miss something themselves. When someone does speak, they should do something about it.\nIt's a good picture of Moses in Numbers 27. The sisters were brave to speak. But it also mattered that the man in charge would listen. He didn't act as if he knew the answer. He took it to God, and because of that, the law was changed for every family like theirs.",
          from: [
            {
              who: "Gabrielle Redford, Association of American Medical Colleges, November 12, 2019",
              url: "https://www.aamc.org/news/amy-edmondson-psychological-safety-critically-important-medicine",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.18",
          verses: "1-8",
          title: "She kept coming",
          read: "Jesus tells His disciples a story, because He wants them to keep praying and not lose heart.\nThere's a judge who doesn't care about God or people. There's also a widow, and somebody has wronged her. She has no one to speak for her, so she goes to the judge herself. “Give me justice against my adversary.” He won't. She comes back, again and again.\nAt last he gives in. He hasn't become a kinder man. He only wants her to stop.\nJesus isn't saying that God is like that. He's saying that if even a judge like that will listen in the end, how much more will God, who loves His people, hear them when they “cry out to Him day and night”?",
        },
        side: {
          before: 5,
          title: "Not now, or tell me",
          read: "The widow had to wear the judge down. The sisters asked one time, and Moses went straight to God for them. We can see which of those men we'd want to bring a question to.\nThat's the way to treat people. We don't have to agree with everyone who comes to us, and we don't have to know what to say. We can stop, and hear all of it, and then find out what's right.\nAnd look at who else heard them. God could have given this law without them. But the Bible keeps what they said, and it writes down all five of their names more than once.\nWhen we pray, we aren't coming to the judge in the story. We're coming to the God who said, “The daughters of Zelophehad speak correctly.”",
        },
        live: {
          try: "Ask someone younger or quieter than you what they think about something. Don't interrupt until they've finished.",
          pray: "Tell God what you've been afraid to say out loud. Then ask Him to make you a person others can talk to.",
        },
      },
    },
    "NUM.36": {
      guide: {
        heading: "Inside the scene",
        at: "NUM.33",
        verses: "1-9",
        title: "Every place they slept",
        quote: "At the LORD’s command, Moses recorded the stages of their journey.",
        read: "From this camp you can see the land across the river. A lot happens here first.\nThere's a war with Midian, and it's terrible to read. God commands it, because of what was done at Peor. The men are killed, and then, by Moses' order, the boys and every woman who has been with a man. Only the girls are kept alive, as captives. Two tribes ask to settle on this side, and they promise to help the others first.\nThen Moses writes a list, because God has told him to. It has more than forty places on it, starting with the day they left Egypt, while the Egyptians buried the firstborn whom the LORD had struck down. It's easy to skip. But picture a woman who was a small child back then, hearing it read. The sea is on it, and the twelve springs at Elim. So are the camp with no water, and the mountain where Aaron died.\nAfter that God tells them about borders, about safe cities, and about the land that five sisters will keep.\nThis study compares only wanting to get past a hard road with looking back to see who brought us down it. As you read, find the places that you remember.",
        asks: [
          ["Look closely", "Read Numbers 33:1–9. Who told Moses to write this down, and which of these places do you remember?"],
          ["Step inside", "You've lived in a tent all your life. Which stop on the list would you want your children to ask about?"],
          ["Think it through", "Why would God want the hard places written down along with the good ones?"],
          ["Compare", "When does Samuel set up his stone, and what does he say about it?"],
          ["Your own life", "If you wrote a list like this for your own life, which two or three places would be on it?"],
          ["Pull it together", "How could remembering where God has helped you change the way you see what's ahead?"],
        ],
        outside: {
          before: 3,
          title: "What looking back can do",
          read: "In the late 1600s, a doctor in Switzerland saw soldiers who were far from home. They couldn't sleep, and they felt sick and anxious. He decided that it was a disease of the brain, and he called it nostalgia. For hundreds of years, people thought that looking back was bad for you.",
          more: "Then researchers began to test it, and they found something else. When people think about times that mattered to them, it can lift their mood and make them feel closer to others. Even writing about a sad or a hard memory often helped people to feel more hopeful, and to see meaning in it.\nClay Routledge, who studies this, says that when we're anxious about what's coming, the past can steady us. We can say, “I've had a good life.” He also says that it's like exercise, and too much can do harm. Nobody can live back there.\nIsrael had tried the harmful kind. They kept wishing for the fish and the melons of Egypt, and forgot that they'd been slaves.\nThe list in Numbers 33 is a truer way to look back. It tells where they really were, thirsty nights and all. And it's read by people who are facing forward, with a river to cross. If God had been with them at every one of those stops, they could trust Him for the next one.",
          from: [
            {
              who: "Brittany Edelmann, Discover Magazine, December 3, 2022",
              url: "https://www.discovermagazine.com/nostalgia-and-thinking-about-the-future-can-be-good-for-you-44353",
            },
          ],
        },
        connect: {
          before: 4,
          at: "1SA.7",
          verses: "7-12",
          title: "Thus far",
          read: "Samuel has called all Israel together to turn back to God. While they're praying, the Philistine army comes up the road. The people are frightened. “Do not stop crying out to the LORD our God for us,” they beg Samuel.\nHe prays, and God answers with thunder. The Philistines run, and Israel is saved.\nThen Samuel finds a stone and stands it up where people will pass by. He gives it a name, Ebenezer, which means “stone of help.” “Thus far the LORD has helped us,” he says.\nHe doesn't say that there won't be any more trouble. He says who has brought them this far.",
        },
        side: {
          before: 5,
          title: "Glad it's over, or see who was there",
          read: "When a hard time ends, most of us want to shut the door on it. That's easy to understand. Some memories hurt, and nobody has to open them all at once, or alone.\nBut God didn't let Israel's road disappear. He had it written down, one camp after another. Next to it we could write what Moses told them later. “Your clothing did not wear out and your feet did not swell during these forty years” (Deuteronomy 8:4).\nThat's the better way to look back. We don't pretend that it was easy. We look for the One who was there.\nThen, like Samuel, we can put up a stone and keep going. Jesus promised His friends, “I am with you always, even to the end of the age” (Matthew 28:20). That covers the next stop, too.",
        },
        live: {
          try: "Draw a line for your life and mark five stops on it. Beside each one, write how God helped you there, if you can see it.",
          pray: "Thank God for one place where He helped you. Then tell Him about the river that's in front of you now.",
        },
      },
    },
  },
};

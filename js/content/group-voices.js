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
      outside: {
        title: "The goats came back",
        read: "God asks Job if he knows when the mountain goats give birth (39:1). About a hundred years ago, zoologists looked for those goats, called ibex, in the same hills. They couldn't find any. Guns had become common after World War I, and people had hunted them almost out of existence there.",
        more: "Later, hunting was banned, and little by little the herds grew. In good times there have been as many as a thousand. Then a drought that lasted from 2000 to 2009 cut them down to about a quarter of that. Alon Tal, who tells the story, also finds the goats in Psalm 104 and in the story of David hiding from Saul. God asks Job about creatures that Job doesn't take care of, and that God does.",
        by: "Alon Tal is a professor of public policy at Tel Aviv University.",
        from: [
          { who: "Alon Tal, The Times of Israel blogs, October 16, 2019", url: "https://blogs.timesofisrael.com/the-remarkable-return-of-the-ibex/" },
        ],
      },
      asks: [
        [
          "Think it through",
          "Job asked why he was suffering. God answers with stars, snow, goats and wild donkeys. Why do you think God answers that way? What does Job seem to receive, even without a reason?",
        ],
        [
          "Pull it together",
          "Job says, “My ears had heard of You, but now my eyes have seen You” (42:5). After the whole book, what would you tell a friend who asks why good people suffer? What would you leave unsaid?",
        ],
      ],
      live: "Spend ten minutes watching something wild: a bird, a squirrel, the sky. God looks after it without your help.",
    },
    "GEN.25": {
      outside: {
        title: "Money before there were coins",
        read: "To bury Sarah, Abraham weighs out four hundred shekels of silver, “according to the standard of the merchants” (23:16). There were no coins yet. Archaeologists have studied 28 pieces of silver from four hoards, found at Gezer, Megiddo, Shiloh and Tell el-Ajjul. They date from around 1600 BC.",
        more: "The pieces aren't pretty. They were cut up roughly, because only the weight mattered. A shekel was a weight, a little under 10 grams, before it was ever a coin. The silver itself came from far off, some of it likely from what is now Turkey. So trade already tied distant places together, and an agreed weight let strangers deal fairly with one another. In Genesis, that is how Abraham comes to own his first piece of the promised land: a grave.",
        by: "The study was led by Tzilla Eshel of the University of Haifa.",
        from: [{ who: "Tom Metcalfe, Live Science, 2023", url: "https://livescience.com/ancient-silver-hoards-israel-gaza" }],
      },
      asks: [
        [
          "Look closely",
          "Ephron offers the field as a gift, and Abraham insists on paying in front of witnesses (23:10–18). Why might that have mattered to him?",
        ],
        [
          "Connect it",
          "God promised Abraham the whole land, and at the end he owns a field with a cave. Read Hebrews 11:8–13. How do you live with a promise that you've seen only a small part of?",
        ],
      ],
      live: "Visit a grave, or look at a photo of someone you miss. Thank God for one thing they gave you.",
    },
    "GEN.28": {
      outside: {
        title: "Stones that stand for something",
        read: "Jacob wakes from his dream, stands his stone on end and pours oil over it. Bill Hamblin and Daniel Peterson explain that such stones were a custom in his world. They were left rough and uncut. One might mark a place where God had met someone, a grave, or a promise between people.",
        more: "They turn up again and again in the Bible. Moses sets up twelve of them, one for each tribe. After crossing the Jordan, the people do much the same at Gilgal. Much later, Hezekiah and Josiah tore down pillars that had been put up for other gods. Hamblin and Peterson point out that a plain stone fit a people who weren't to make images of God. It showed that something had happened there without trying to show what God looks like.",
        by: "Bill Hamblin and Daniel Peterson wrote this for the Deseret News in Utah.",
        from: [
          {
            who: "Bill Hamblin and Daniel Peterson, Deseret News, October 28, 2016",
            url: "https://www.deseret.com/2016/10/28/20599269/hamblin-peterson-patriarchs-and-the-tradition-of-standing-stones",
          },
        ],
      },
      asks: [
        ["Then and now", "How do people mark the places where something important happened to them? Is there a place you would mark?"],
        [
          "Think it through",
          "Jacob has just deceived his father and is running from his brother. What does God say to him in 28:13–15, and what doesn't He say? What do you make of that?",
        ],
      ],
      live: "Put a small stone where you'll see it. Let it stand for one time when God was with you.",
    },
    "GEN.41": {
      outside: {
        title: "When grain was money in the bank",
        read: "Joseph stores up so much grain in Egypt's cities that he stops keeping track. Archaeologists from the University of Chicago uncovered at least seven round silos of mud brick in the middle of an old Egyptian town, Tell Edfu. Each was 18 to 21 feet across. They date from around 1630 to 1520 BC.",
        more: "Egypt had no coins, so grain did the work of money. That made the silos a bank as well as a pantry, and whoever controlled them held real power. Nadine Moeller directed the dig. Gil Stein, who led her institute, called grain “the sinews of power for the pharaoh.” Nobody is saying that these silos were Joseph's. They do help us picture what Pharaoh was handing to a man who had been in prison that very morning.",
        by: "Nadine Moeller was an assistant professor at the University of Chicago's Oriental Institute at the time.",
        from: [
          {
            who: "University of Chicago News, July 1, 2008",
            url: "https://news.uchicago.edu/story/archaeologists-find-silos-and-administration-center-early-egyptian-city",
          },
        ],
      },
      asks: [
        ["Then and now", "What does a country, a town or a family put by today for hard years? What is easy to forget until it's needed?"],
        [
          "Look closely",
          "Joseph has been a favorite son, a slave, a prisoner and now a ruler. In chapters 39 to 41, what changes about him, and what stays the same wherever he is?",
        ],
      ],
      live: "Put something aside for somebody else's hard time: a can of food, a little money, an hour.",
    },
    "GEN.50": {
      outside: {
        title: "A family arrives, painted on a wall",
        read: "In an Egyptian tomb at Beni Hasan, a wall painting shows a group from the lands to the northeast coming into Egypt. Gary Byers dates it to about 1892 BC. There are men, women and children, donkeys, and a man carrying a lyre. The Egyptians wear plain white. The visitors' clothes are many-colored.",
        more: "The writing beside it says there were thirty-seven of them, and it names their leader, Ibsha. Byers says that a family on the move like this is “reminiscent of Jacob's family traveling to Egypt.” He is careful to add that no one thinks these are the Israelites. What the painting shows is that families like Jacob's did make such a journey, with their animals and their music, and that somebody in Egypt found it worth painting.",
        by: "Gary Byers writes for the Associates for Biblical Research, a group that studies archaeology in support of the Bible.",
        from: [
          {
            who: "Gary Byers, Associates for Biblical Research, September 9, 2009",
            url: "https://biblearchaeology.org/research-articles/the-beni-hasan-asiatics-and-the-biblical-patriarchs/",
          },
        ],
      },
      asks: [
        [
          "Weigh it",
          "What can a painting like this tell us about Jacob's family, and what can't it tell us? Why is it worth knowing the difference?",
        ],
        [
          "Pull it together",
          "Genesis starts in a garden and ends with a coffin in Egypt (50:26). Read Joseph's words in 50:24–25 again. What has God promised, what has He already done, and what are people still waiting for?",
        ],
      ],
      live: "Ask how your own family came to live where it does. Write down what you learn.",
    },
    "GEN.18": {
      outside: {
        title: "A marriage contract from Abraham's world",
        read: "A clay tablet about 4,000 years old, found at Kültepe in Turkey, records a marriage. It plans for a sorrow that Sarah would have known. If the couple had no child within two years, the wife was to hire a slave woman to have one for her husband.",
        more: "The contract looked after the couple with care. Four people witnessed it. The husband couldn't simply marry someone else, and whichever of them asked for a divorce had to pay the other in silver. One researcher says that the slave woman would have been freed after the birth of a first son. Nobody knows if it ever came to that. It helps explain why Sarah's idea in Genesis 16 may not have shocked her neighbors.",
        by: "The tablet was studied by a team led by Harran University in Turkey.",
        from: [
          {
            who: "Vittoria Traverso, Atlas Obscura, November 10, 2017",
            url: "https://www.atlasobscura.com/articles/cuneiform-tablet-marriage-contract-infertility-surrogate-mother-assyrian",
          },
        ],
      },
      asks: [
        [
          "Then and now",
          "The contract settles what the husband and wife owe each other. In Genesis 16, who asks Hagar where she has come from and where she is going? Why might that matter?",
        ],
        ["Connect it", "Sarah's plan was an accepted way of doing things. What is widely accepted today that can still leave somebody hurt?"],
      ],
      live: "Learn the name of someone whose work you count on, and use it when you thank them.",
    },
    "GEN.31": {
      outside: {
        title: "What a shepherd owed the owner",
        read: "Jacob and Laban argue about wages and lost animals. Old laws and contracts from Mesopotamia deal with the same things. In the Code of Hammurabi, a herdsman had yearly pay. If he cheated the owner, he had to pay back ten times over. If a lion killed an animal, he could swear before God that he was innocent.",
        more: "In that case, the loss was the owner's. In another contract, a shepherd named Dada agreed to replace any goat or sheep that went missing. So the Bible's first readers would have understood what Jacob was saying in Genesis 31:39: “I did not bring you anything torn by wild beasts; I bore the loss myself.” He is telling Laban that he did more than a shepherd had to do.",
        from: [
          {
            who: "Biblical Archaeology Review, May/June 2009",
            url: "https://library.biblicalarchaeology.org/sidebar/contracts-of-kings-and-shepherds/",
          },
        ],
      },
      asks: [
        [
          "Weigh it",
          "Read Genesis 31:38–42 as if you were settling the quarrel. What is Jacob's strongest point? What might Laban say back, looking at chapter 30?",
        ],
        [
          "Then and now",
          "Fair pay and honest work were argued over 4,000 years ago too. What helps two people trust each other when money is involved?",
        ],
      ],
      live: "Thank someone who does more than their job asks, and say exactly what you noticed.",
    },
    "GEN.36": {
      at: "GEN.35",
      outside: {
        title: "Looking for Esau's people",
        read: "Genesis 36:31 lists “the kings who reigned in the land of Edom before any king reigned over the Israelites.” Were there really kings that early? In 2019, a team from Tel Aviv and San Diego looked for an answer in piles of slag, the waste left over from making copper.",
        more: "They studied hundreds of samples from old mines in Jordan and Israel. Over about 500 years, less copper was left behind in the waste, so the workers were getting better at it. Later, sites far apart all worked the same way. The team sees one organized kingdom there, as early as the time that Genesis describes. Many archaeologists have pictured a loose group of tribes instead, so this is a finding to weigh, not the last word.",
        by: "The study was led by Erez Ben-Yosef of Tel Aviv University and Tom Levy of the University of California, San Diego.",
        from: [
          {
            who: "Tel Aviv University, September 18, 2019",
            url: "https://www.aftau.org/news_item/tau-researchers-discover-evidence-of-biblical-kingdom-of-edom-in-arava-desert/",
          },
        ],
      },
      asks: [
        [
          "Look closely",
          "Genesis follows Jacob's family, and yet it gives a whole chapter to Esau's. Why might it matter that his children and kings are named?",
        ],
        [
          "Connect passages",
          "Read Genesis 25:23, Genesis 33:4 and Deuteronomy 23:7. What do they add up to about how these two families were meant to see each other?",
        ],
      ],
      live: "Look up one name on the side of your family that you know the least about.",
    },
    "GEN.45": {
      outside: {
        title: "Newcomers in the Nile Delta",
        read: "Teeth keep a record of where a person grew up. In 2020, researchers tested the teeth of 75 people buried long ago at Tell el-Dab'a, a city in Egypt's Nile Delta. More than half of them had spent their childhood somewhere else.",
        more: "They hadn't all come from one homeland, and many were women. Most arrived before the Hyksos, rulers with foreign roots, took power there. The team thinks that those rulers rose from families already living in the Delta, and didn't invade. The study doesn't mention Joseph, and it can't tell us about him. It does show that the Egypt of long ago had room for newcomers, and that some of them rose very high.",
        by: "Chris Stantis led the study at Bournemouth University in England.",
        from: [
          {
            who: "Chris Stantis and others, PLOS ONE, July 15, 2020",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7363063",
          },
        ],
      },
      asks: [
        [
          "Look closely",
          "In Genesis 42:23 and 43:32 there is an interpreter in the room, and people eat at separate tables. What do those details tell you about Joseph's life in Egypt?",
        ],
        [
          "Then and now",
          "Joseph has an Egyptian name, a family and a high office, and he still weeps for his brothers. What do people carry with them when they make a life in a new place?",
        ],
      ],
      live: "Ask someone who has moved far from home what they miss the most.",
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
          more: "He didn't sell the medallions. He gave them away at meetings, probably thousands of them. People wore them as bracelets and hairpins, or had them set into the lids of boxes. The Victoria and Albert Museum in London calls them an ancestor of the protest badge. In 1788 Wedgwood sent some to Benjamin Franklin in America.\nThe question worked on people's minds. Olaudah Equiano, who had been enslaved himself, wrote to Wedgwood, and so did William Wilberforce, a Christian in Parliament who fought the trade for years. Britain ended its slave trade in 1807, and slavery in its colonies began to end in 1834.\nThe museum also points out what is uncomfortable about it. The man is kneeling and asking, as though his being a brother were up to somebody else. And Wedgwood himself sold pottery in the West Indies, where slavery was making people rich. He saw something true, and he didn't see all of it.",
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
      outside: {
        title: "A brick to be born on",
        read: "Exodus 1:16 mentions the birthstools that Hebrew mothers used. In 2001, archaeologists at Abydos in Egypt found something close to that: a mud brick, about 3,700 years old, that would have held up a mother as she squatted to give birth. It was the first one ever found.",
        more: "It was painted. One scene shows a mother holding her newborn, with two women helping her. Around them are gods and other figures that were meant to keep the baby safe. Birth was dangerous, and people reached for all the protection they knew. The brick comes from a wealthy house, long before Moses. It helps us picture the room where women like Shiphrah and Puah did their work.",
        by: "Josef Wegner wrote about the find for the Penn Museum's magazine.",
        from: [
          {
            who: "Josef Wegner, Expedition Magazine, July 2006",
            url: "https://www.penn.museum/sites/expedition/the-magical-birth-brick/",
          },
        ],
      },
      asks: [
        [
          "Look closely",
          "Exodus names the two midwives, but it calls the king only “the king of Egypt” or Pharaoh. What might that choice say about who matters in this story?",
        ],
        ["Then and now", "Birth, danger and hope stand close together in Exodus 1 and 2. Where do you see women protecting life in these chapters?"],
      ],
      live: "Thank a nurse, a midwife or anyone who takes care of mothers and babies.",
    },
    "EXO.7": {
      outside: {
        title: "Brickmakers on a tomb wall",
        read: "A painting in the tomb of Rekhmire, a high official in Egypt, shows how bricks were made around 1450 BC. Workers fetch water, mix the mud, press it into molds, leave the bricks to dry and carry them away. Overseers with rods look on.",
        more: "The workers in the painting are slaves from Nubia and from the lands around Syria and Canaan. It isn't a picture of the Israelites, and nobody has found an Egyptian record of them in the Delta, where mud brick and papyrus rarely last. But the Egypt expert Kenneth Kitchen calls the scene “a vivid visual commentary” on the Bible's account. It shows a kind of work, and a kind of fear, that Exodus 5 describes from the inside.",
        from: [
          {
            who: "Tyndale House, Cambridge, December 7, 2021",
            url: "https://tyndale.cam.ac.uk/explore/articles/the-rekhmire-tomb-scenes/",
          },
        ],
      },
      asks: [
        [
          "Compare",
          "The painting was made for an official, and Exodus 5 is told from the workers' side. What does Exodus let you hear that a painting on his wall wouldn't?",
        ],
        ["Weigh it", "The painting fits the story, but it doesn't prove it. How much do you want a find like this to do for you, and why?"],
      ],
      live: "Find out who made one thing you use every day, or where it was made.",
    },
    "EXO.11": {
      at: "EXO.9",
      outside: {
        title: "The well that measured the river",
        read: "In 2016, archaeologists described a stone well with stairs, found in the ruins of Thmuis in the Nile Delta. It was a nilometer, made to measure how high the river had risen. About seven cubits, or 10 feet, meant a good year. Officials used it to decide how much tax to ask for.",
        more: "Too little water could mean hunger. Too much swept houses away. In the time of the pharaohs, the river got it wrong about one year in five. This well is from much later than Moses, but the need behind it was old: everything in Egypt hung on the Nile. That is the river that turns to blood in Exodus 7, and the land around it is struck again and again in the chapters that follow.",
        by: "Jay Silverstein and Robert Littman of the University of Hawaii worked on the dig.",
        from: [
          {
            who: "Nick Romeo, National Geographic, May 18, 2016",
            url: "https://www.nationalgeographic.com/history/article/160517-nilometer-discovered-ancient-egypt-nile-river-archaeology",
          },
        ],
      },
      asks: [
        [
          "Look closely",
          "Go through the plagues in Exodus 7–11 and note what each one touches: water, food, animals, health, light. What did Egypt count on that is shaken?",
        ],
        ["Then and now", "What do we measure and watch today because so much depends on it? What would shake us if it failed?"],
      ],
      live: "Drink a glass of clean water slowly today, and give thanks for it.",
    },
    "EXO.15": {
      outside: {
        title: "A name cut in stone",
        read: "About 1205 BC, Pharaoh Merneptah had his victories carved in stone. Near the bottom he says that he has wiped out a people called Israel. It has long been known as the oldest mention of Israel outside the Bible.",
        more: "It may not be the oldest. Three scholars think that a broken stone in a Berlin museum has the name too, from about 1400 BC. Others aren't convinced, because the spelling is a little different. Neither stone tells about the sea or the escape from Egypt. What the first one does show is that a pharaoh knew Israel by name. He said that they were gone, and people are still singing the song in Exodus 15.",
        from: [
          {
            who: "Biblical Archaeology Society, first published February 26, 2012",
            url: "https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/does-the-merneptah-stele-contain-the-first-mention-of-israel/",
          },
        ],
      },
      asks: [
        [
          "Compare",
          "A pharaoh praises himself for his victory. Whom does the song in Exodus 15:1–18 praise, and what does it leave out about Israel's own part?",
        ],
        ["Look closely", "The song starts with what just happened and then looks ahead (15:13–18). What do the people expect God to do next?"],
      ],
      live: "Write down one thing God has brought you through, so that someone can read it later.",
    },
    "EXO.20": {
      outside: {
        title: "Letters scratched in the Sinai",
        read: "The Sinai is where God gives Israel His words. It is also where some of the oldest alphabet writing has been found. At Serabit el-Khadim, a turquoise mine, someone scratched simple signs on the walls around 4,000 years ago. The picture of an ox became the letter A.",
        more: "The scholar Orly Goldwasser thinks that Canaanite miners who couldn't read Egyptian worked it out for themselves: draw a thing, and use only the first sound of its name. Christopher Rollston doubts that. He thinks it took people who already knew how to write. Either way, a small set of letters is much easier to learn than all of Egypt's picture-writing. Our own ABCs go back to those signs.",
        by: "Lydia Wilson wrote this for Smithsonian Magazine.",
        from: [
          {
            who: "Lydia Wilson, Smithsonian Magazine, January 5, 2021",
            url: "https://www.smithsonianmag.com/history/inventing-alphabet-180976520/",
          },
        ],
      },
      asks: [
        [
          "Connect passages",
          "In Exodus 20 the people hear God's words, and in 24:4 and 24:12 those words are written down. What does writing do that hearing can't? What can be lost?",
        ],
        [
          "Look closely",
          "Before the first commandment, God says who He is and what He has done (20:2). How does that change the way you read the ten that follow?",
        ],
      ],
      live: "Copy out one of the Ten Commandments by hand, and keep it where you'll see it.",
    },
    "EXO.24": {
      outside: {
        title: "The ox that was known to gore",
        read: "What if an ox kills someone? Exodus 21:28–32 has an answer, and so does the Code of Hammurabi, a stone from Babylon that is centuries older than Moses. Both ask the same question: did the owner know that the ox was dangerous?",
        more: "In Hammurabi's law, if the owner had been warned and did nothing, he paid 30 shekels of silver for the death of a free person's son. In Exodus, he could lose his own life. The aim is different too. Hammurabi's stone shows the king as a “king of justice.” In Exodus, the laws are part of a covenant between God and a whole people, and Moses reads them aloud to everyone (24:7).",
        by: "Caleb Howard wrote this for Tyndale House, a Bible research center in Cambridge, England.",
        from: [
          {
            who: "Caleb Howard, Tyndale House, November 22, 2023",
            url: "https://tyndale.cam.ac.uk/explore/articles/hammurabi/",
          },
        ],
      },
      asks: [
        ["Weigh it", "Both laws hold someone responsible for a danger they knew about. Where would that idea matter today?"],
        ["Look closely", "Read Exodus 22:21–27 and 23:4–9. Who is being looked after there, and what reasons does God give?"],
      ],
      live: "Fix one small thing at home that could hurt somebody.",
    },
    "EXO.34": {
      outside: {
        title: "A little silver calf",
        read: "In the summer of 1990, archaeologists digging at Ashkelon, on the coast of Israel, found a small silver calf. It had been kept in a pottery shrine shaped like a tiny building, near the old city wall. It was buried there about 1550 BC, before Moses' time.",
        more: "It belonged to Canaanites, and a calf or a bull was linked with their gods El and Baal. So the calf in Exodus 32 wasn't a strange new idea. It was a shape that people in that part of the world knew. And look at what Aaron says when it is ready: “Tomorrow shall be a feast to the LORD” (32:5). The people may have thought that they were still worshiping the God who had brought them out.",
        by: "Lawrence Stager led the dig at Ashkelon.",
        from: [
          {
            who: "Lawrence E. Stager, Biblical Archaeology Review, March/April 1991",
            url: "https://cojs.org/when-canaanites-and-philistines-ruled-ashkelon/",
          },
        ],
      },
      asks: [
        ["Weigh it", "Read 32:1–8. Were the people replacing God, or trying to make Him easier to see? What in the text makes you think so?"],
        ["Connect passages", "Compare Exodus 32:4 with 1 Kings 12:28. What came back, hundreds of years later, and why do you think it did?"],
      ],
      live: "Notice one thing you reach for when God seems far away. Just notice it, and tell Him.",
    },
    "EXO.40": {
      outside: {
        title: "Purple that lasted 3,000 years",
        read: "The curtains of the tabernacle were made with “blue, purple, and scarlet yarn” (Exodus 26:1). In 2021, researchers announced that they had found scraps of purple cloth from about 1000 BC in the desert at Timna. The color had come from sea snails, and it was still there.",
        more: "The dye comes from a small gland inside the snail. To learn how it was made, Professor Zohar Amar went to Italy, cracked open thousands of them and ran hundreds of tests. He found that light changes the result: in the light the dye turns blue, and without it, purple. It often cost more than gold. The cloth is from the time of David, not Moses, but it shows how much care and cost a purple thread could hold.",
        by: "The team came from Tel Aviv University, Bar-Ilan University and the Israel Antiquities Authority.",
        from: [
          {
            who: "Tel Aviv University, February 1, 2021",
            url: "https://english.tau.ac.il/node/2740",
          },
        ],
      },
      asks: [
        [
          "Look closely",
          "These people had been slaves not long before. Look at what they give in Exodus 35:20–29. What might it have meant to them to bring it?",
        ],
        [
          "Look back",
          "Exodus starts with people forced to build for Pharaoh, and it ends with people building for God. What is different about the work?",
        ],
      ],
      live: "Give something you value, or an hour of a skill you have, to someone who'll be glad of it.",
    },
    "LEV.15": {
      at: "LEV.14",
      outside: {
        title: "Forty days on a ship",
        read: "When a disease could spread, Israel kept the sick person outside the camp. Peter Tyson, who wrote a short history of quarantine for NOVA, says that rules like these go back to the time when the Old Testament was written. During the Black Death, other places came to them the hard way. Venice made ships lie at anchor for forty days, and the word for forty gave us “quarantine.”",
        more: "The port of Ragusa, now Dubrovnik in Croatia, kept travelers from plague towns apart for a month, to be cleaned “by sun and wind.” The rules in Leviticus are about more than health, though. They cover mold in a house and cloth, and they're about who may come near to God's tent. And they don't end with sending someone out. Chapter 14 has a priest walk out to the person, and a whole week of steps to bring them home.",
        from: [
          {
            who: "Peter Tyson, NOVA, PBS, October 12, 2004",
            url: "https://www.pbs.org/wgbh/nova/body/short-history-of-quarantine.html",
          },
        ],
      },
      asks: [
        ["Then and now", "Think of a time when people had to keep apart. What did it protect? What did it cost?"],
        [
          "Look closely",
          "In 14:1–9, who does what to bring the person back? What would each step have meant to someone who had lived alone outside the camp?",
        ],
      ],
      live: "Get in touch with someone who has been away for a while, and tell them that they've been missed.",
    },
    "LEV.25": {
      outside: {
        title: "A list of names, burned",
        read: "Trinity Moravian Church in Winston-Salem, North Carolina, has about 200 members, and they don't agree about politics. Together they raised more than $17,000 in 2026 and wiped out more than $2.2 million of their neighbors' medical debt. Old bills can be bought for pennies on the dollar. The church calls it the Debt Jubilee Project.",
        more: "At a service their pastor, John Jackman, burned a list of 1,631 names of people in the county who no longer owed the money. In Leviticus 25, a horn sounds in the fiftieth year, land goes back to the families who had to sell it, and people who sold themselves go free. We don't know how often Israel really kept it, since the Bible never describes a Jubilee year taking place. The hope in it has lasted all the same.",
        by: "Noam Levey reports on health care costs for KFF Health News.",
        from: [
          {
            who: "Noam Levey, Michigan Public and KFF Health News, June 28, 2026",
            url: "https://www.michiganpublic.org/2026-06-28/these-church-members-disagree-on-politics-together-theyre-wiping-out-medical-debt",
          },
        ],
      },
      asks: [
        ["Then and now", "Who would be the first to cheer if a Jubilee were announced today? Who might not be glad? Why?"],
        [
          "Look closely",
          "Find the reasons God gives in 25:23, 25:38 and 25:42. Whose are the land and the people? How does that change what an owner may do?",
        ],
      ],
      live: "Let one small debt go this week, of money or of a favor, and don't mention it.",
    },
    "NUM.25": {
      at: "NUM.24",
      outside: {
        title: "Balaam's name on a wall",
        read: "On March 17, 1967, workers were digging at Deir Alla in Jordan. One of them, Ali Abdul-Rasul, saw traces of letters on pieces of plaster. Put together, they told of a night vision given to “Balaam son of Beor, a seer of the gods.” That is the name of the prophet in Numbers 22.",
        more: "The writing is from around 800 BC, long after the time that Numbers describes. In it many gods meet, and Balaam learns that a disaster is coming. It's a different story from the one in the Bible. Nathan Steinmeyer says that it doesn't prove that Balaam lived. It does show that people east of the Jordan still told stories about him, on the same side of the river where Israel camps in these chapters.",
        from: [
          {
            who: "Nathan Steinmeyer, Bible History Daily, November 4, 2022",
            url: "https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/balaam-son-of-beor-part-three/",
          },
        ],
      },
      asks: [
        ["Weigh it", "What does a find like this tell us, and what doesn't it tell us? How much does it matter to you either way?"],
        [
          "Connect it",
          "Balaam can only bless Israel, yet in chapter 25 they get into trouble on their own. Read 31:16 too. What did a curse fail to do that something else managed?",
        ],
      ],
      live: "Look up at the sky tonight and read Balaam's words in Numbers 24:17.",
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
          read: "Elihu is right that God can give wisdom to a young person. He is also right to be bothered that the friends condemned Job without an answer. But his anger runs ahead of him. By the end of chapter 34 he is saying that Job talks like a wicked man, and that he should be tested even further. He began by defending the truth, and he ended up hurting a man who was already hurting.\nPaul gives Timothy a better way. Speak, and don't let your age stop you. But let people see how you love, so that they can hear what you say.\nJames puts it in one line. Be “quick to listen, slow to speak, and slow to anger” (James 1:19). That's good advice at any age.",
        },
        live: {
          try: "Ask someone much younger or much older than you what they think about something, and only listen.",
          pray: "Ask God for courage to say what is true, and for love while you're saying it.",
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
        read: "Genesis 19 to 22 has some of the heaviest chapters in the book. Sodom is destroyed. Abraham gives in to an old fear. Hagar and her son nearly die of thirst, and Abraham faces the hardest thing he is ever asked to do. In the middle of all that, a baby is born, and an old woman laughs.\nYou've heard Sarah laugh before. In chapter 18 she laughed quietly behind the tent door, because she didn't believe that it could happen. When God asked about it, she was afraid and said that she hadn't. Now she is holding her son, and she isn't hiding anything. She wants everybody to laugh with her. Even the baby's name, Isaac, means “he laughs.”\nA few verses later there is another kind of laughter. At the feast for Isaac, his half brother makes fun of him, and it tears the family apart. As you go through this study, notice what laughter can do to people, for good and for harm.",
        asks: [
          ["Look closely", "Read Genesis 18:12–15 and then 21:1–7. What has changed in the way that Sarah laughs?"],
          ["Body", "How do you feel in your body after a really good laugh?"],
          ["Compare", "How is the laughter in Jairus' house different from Sarah's?"],
          ["Mind and heart", "How can you tell when joking has started to hurt someone?"],
          ["Your own life", "Who could you share a good laugh with this week?"],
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
          read: "The people in Jairus' house laughed at Jesus because they were sure of what couldn't happen. Sarah's first laugh was a little like that, though hers was quieter and sadder. Ishmael's laughter was at a small child. That kind of laughter shuts somebody out.\nSarah's second laugh is the better one. It comes from thankfulness, and there's room in it for everybody. “Everyone who hears of this will laugh with me,” she says.\nNotice that God didn't take His promise back because of how she laughed the first time. He was patient with her. He turned the laugh that she was ashamed of into one that she could share, and every time she called her son's name, she could remember it.",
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
      outside: {
        title: "Hope, more than happiness",
        read: "Joseph helps a man in prison and asks him to put in a good word. The man forgets, for two whole years. What keeps a person going? Researchers at the University of Missouri ran six studies with more than 2,300 people. Of all the good feelings they looked at, hope had the most to do with finding life meaningful.",
        more: "Happiness, contentment and excitement didn't do the same thing as steadily. The researchers think that hope can be built up, too. Notice good moments, even small ones. Look for growth in yourself and in others. Take care of something or someone. And remember that things can change. Genesis tells us what Joseph did in prison and not how he felt, but he was taking care of people there, and he noticed when they looked sad.",
        by: "Laura King is a professor of psychology at the University of Missouri. Megan Edwards led the research as a doctoral student.",
        from: [
          {
            who: "Eric Stann, University of Missouri, June 18, 2025",
            url: "https://showme.missouri.edu/2025/hope-is-the-key-to-a-meaningful-life-according-to-new-research/",
          },
        ],
      },
      asks: [
        ["Mind", "What is the difference, for you, between hoping and wishing? What has kept your hope alive in a long wait?"],
        [
          "Connect it",
          "Joseph names his sons for what he has been through (41:51–52). Read Romans 5:3–5 beside that. What does each one say that trouble can lead to?",
        ],
      ],
      live: "Do one small, caring thing in the middle of whatever you're waiting for.",
    },
    "GEN.50": {
      outside: {
        title: "A muscle we can build",
        read: "Joseph has every reason to stay angry. A study led from Harvard followed more than 200,000 people in 22 countries. Those who said they tended to forgive were doing a bit better a year later, mostly in how they felt inside. The article calls the link “not strong but not trivial either.”",
        more: "Richard Cowden, who led the study, was looking at forgiveness as a habit, something people do over and over, more than as one big moment. He calls it a “muscle we can build.” In an earlier trial, people worked through a short workbook on forgiveness by themselves, in about three hours. Joseph's forgiving isn't quick either. He weeps many times along the way, and seventeen years after the reunion his brothers still need to hear it again.",
        by: "Richard Cowden is a research scientist with the Human Flourishing Program at Harvard.",
        from: [
          {
            who: "Alvin Powell, Harvard Gazette, April 8, 2026",
            url: "https://news.harvard.edu/gazette/story/2026/04/how-forgiving-can-improve-well-being",
          },
        ],
      },
      asks: [
        [
          "Heart",
          "In 50:20 Joseph calls what they did evil, and in 50:21 he speaks kindly to them. How can both be part of forgiving? What do people sometimes confuse with it?",
        ],
        ["Pull it together", "Look back over Joseph's life, from the robe to these last words. Where do you see joy in it? Where did it come from?"],
      ],
      live: "Pick something small to forgive this week. If a big one comes to mind, you can simply tell God about it.",
    },
    "JHN.4": {
      outside: {
        title: "Thirsty before you know it",
        read: "Jesus is tired from the road, and He asks a woman for a drink. Scientists at the University of Connecticut found that being just slightly short of water, about one and a half percent, can change people's mood, their energy and how clearly they think. By the time you feel thirsty, you may already be there.",
        more: "They tested young, healthy women and men. It made no difference if people had been walking on a treadmill or sitting still. The women's moods dropped more than the men's did. Danone, a company that sells food and drinks, helped to pay for the research, which is worth knowing too. Jesus starts with plain, ordinary thirst, His own, and goes on from there to a thirst the woman may not have had a name for.",
        by: "Lawrence Armstrong, who led the research, was a professor of physiology at the University of Connecticut.",
        from: [
          { who: "Colin Poitras, UConn Today, February 21, 2012", url: "https://today.uconn.edu/2012/02/even-mild-dehydration-can-alter-mood/" },
        ],
      },
      asks: [
        ["Body and soul", "What are the signs that your body is running low? What are the signs that your soul is?"],
        [
          "Look closely",
          "Follow what the woman calls Jesus in 4:9, 4:11, 4:19 and 4:29. What is she finding out? What do you make of the jar she leaves behind?",
        ],
      ],
      live: "Each time you pour a glass of water today, say one short prayer before you drink it.",
    },
    "JHN.12": {
      outside: {
        title: "Why we cry",
        read: "“Jesus wept” (11:35). Lorna Collier asked researchers what tears are for. In one study, people who saw a face with tears for only a moment were more willing to help than when there were no tears. Robert Provine, who studied faces and tears, says that they help people understand each other.",
        more: "It turns out that a good cry doesn't always make us feel better. When young women kept a diary of it, about 3 in 10 felt better after crying, 6 in 10 felt the same, and 1 in 10 felt worse. What helped most was having someone kind there. Crying in front of people who made them feel ashamed made it worse. The neighbors in Bethany saw Jesus' tears and said, “See how He loved him!”",
        by: "Lorna Collier wrote this for the American Psychological Association's magazine.",
        from: [{ who: "Lorna Collier, Monitor on Psychology, February 2014", url: "https://www.apa.org/monitor/2014/02/cry" }],
      },
      asks: [
        ["Heart", "What were you taught about crying? Who is a safe person for your tears?"],
        [
          "Think it through",
          "Jesus has said that He is going to wake Lazarus (11:11), and still He weeps with Mary. What does that tell you about Him? What does it say about grieving when you also have hope?",
        ],
      ],
      live: "Be the kind person nearby. Sit with someone who is sad, and don't try to fix it.",
    },
    "JHN.14": {
      outside: {
        title: "Clean, dry socks",
        read: "Jesus kneels with a towel and washes His friends' feet. Judy Bolton-Fasman went along with her daughter Anna, a medical student, to a church in Ann Arbor, Michigan, where people without homes come for a hot breakfast. Behind a screen, Anna peels off damp socks, checks for sores and trims toenails.",
        more: "Everyone leaves with clean, dry socks and hears that she'll be back. Bolton-Fasman noticed how much people seemed to long just to be touched with kindness, and that her daughter never judged anybody. It makes her think of the rabbi Abraham Joshua Heschel, who wrote about “radical amazement,” of Abraham running out to meet strangers, and of Jesus washing His disciples' feet.",
        from: [
          {
            who: "Judy Bolton-Fasman, WBUR Cognoscenti, December 16, 2025",
            url: "https://www.wbur.org/cognoscenti/2025/12/16/homeless-in-america-feet-washing-judy-bolton-fasman",
          },
        ],
      },
      asks: [
        [
          "Heart",
          "Jesus washes everyone's feet, and He already knows what Judas is going to do (13:11). What does that say to you about serving people who are hard to love?",
        ],
        [
          "Connect it",
          "In 14:1 and 14:27 Jesus tells His friends not to let their hearts be troubled, on the night when He has the most to be troubled about. How do His words and the washing go together?",
        ],
      ],
      live: "Give away a new pair of socks, or do one humble job that nobody will thank you for.",
    },
    "JHN.21": {
      outside: {
        title: "How many meals did you share?",
        read: "Peter has failed, and has gone back to fishing. Jesus makes a fire and says, “Come, have breakfast.” The World Happiness Report for 2025 looked at how often people eat with others. Those who share more meals tend to be happier with their lives, and it matched happiness about as well as income did.",
        more: "In the United States, about 1 in 4 people said that they had eaten every meal alone the day before. That is up by more than half since 2003, and it has changed the most for the young. Micah Kaats, who helped write the report, is careful here. It could be that eating together makes people happier, or that happier people eat together more. It may be some of each. Either way, a meal seems to hold more than food.",
        by: "Micah Kaats was a doctoral student at the Harvard Kennedy School.",
        from: [
          {
            who: "Jacob Sweet, Harvard Gazette, April 10, 2025",
            url: "https://news.harvard.edu/gazette/story/2025/04/is-dining-with-others-a-sign-of-happiness-world-happiness-report/",
          },
        ],
      },
      asks: [
        ["Body and heart", "Which meal in your life do you remember best? Who was there, and what made it matter?"],
        [
          "Look closely",
          "Peter said three times by a charcoal fire that he didn't know Jesus (18:18–27). What do you notice in 21:9–17? Why might Jesus feed him first and ask him the questions afterward?",
        ],
      ],
      live: "Ask somebody to eat with you this week. Breakfast counts.",
    },
    "GEN.45": {
      outside: {
        title: "What makes an apology work",
        read: "Researchers asked 755 people to judge different apologies. Six things can go into one: regret, an explanation, taking responsibility, promising to change, offering to repair the harm, and asking for forgiveness. One mattered most. “Say it is your fault, that you made a mistake,” says Roy Lewicki.",
        more: "Offering to put things right came second. Asking to be forgiven mattered least. “That's the one you can leave out if you have to,” he says. Read Genesis 44 with that in mind. Judah doesn't explain what happened years ago, and he doesn't ask to be let off. He offers to stay as a slave so that his youngest brother can go home. He doesn't know yet that he is talking to Joseph.",
        by: "Roy Lewicki is professor emeritus of management and human resources at Ohio State University.",
        from: [
          {
            who: "Jeff Grabmeier, Ohio State News, April 12, 2016",
            url: "https://news.osu.edu/the-6-elements-of-an-effective-apology-according-to-science/",
          },
        ],
      },
      asks: [
        ["Mind", "Which of the six parts can you find in Genesis 42–45? Which ones are missing, and does Joseph seem to need them?"],
        ["Heart", "Which part of an apology is the hardest for you to say? Which one do you most need to hear?"],
      ],
      live: "If there's something small you've been meaning to make right, take the first step this week.",
    },
    "JHN.2": {
      outside: {
        title: "Joy grows when it's shared",
        read: "For 10 days, almost 300 people, aged 25 to 85, answered short questions about their day, six times a day. When they had told someone about something good, they felt more grateful, and closer to the person they told.",
        more: "It helped even more when the other person was glad with them. People who often shared good news, and were met with enthusiasm, were the most grateful of all. And yet people had shared something good only about a quarter of the times they were asked. “We should be sharing positive events,” says Alexandra Gray, who worked on the study. In John 1, Andrew and Philip each find something wonderful, and the first thing they do is go and tell someone.",
        by: "Jill Suttie is a psychologist who writes for Greater Good, a magazine from the University of California, Berkeley.",
        from: [
          {
            who: "Jill Suttie, Greater Good Magazine, January 23, 2024",
            url: "https://greatergood.berkeley.edu/article/item/why_we_should_share_our_good_news_not_just_our_struggles",
          },
        ],
      },
      asks: [
        ["Heart", "Who is the first person you call with good news? What do they do that makes you want to call them?"],
        [
          "Soul",
          "Follow the good news from person to person in John 1:35–51. What does each one say, and what do they leave for the other to find out?",
        ],
      ],
      live: "Tell someone about one good thing from your day. Then ask for theirs, and be glad with them.",
    },
    "JHN.7": {
      outside: {
        title: "Gathering what is left",
        read: "After everyone had eaten, Jesus said, “Gather the pieces that are left over, so that nothing will be wasted” (John 6:12). In Cornwall, England, volunteers go into the fields after the harvest and gather what the farmers couldn't sell: potatoes, kale, carrots and more. It helps feed about 10,000 people a week.",
        more: "It's called gleaning, and it is very old. In Leviticus 19, God tells farmers to leave the edges of the field for the poor and the foreigner. In 1788, an English court ruled that gleaning was trespassing, and later on machines left less behind to pick up. Now it is coming back. One network in Britain has 3,000 volunteers and has saved more than 500 metric tons of food. In the United States, church volunteers do it too.",
        by: "Natasha Khullar Relph wrote this for Grist, a news site about the environment.",
        from: [
          {
            who: "Natasha Khullar Relph, Grist, January 24, 2025",
            url: "https://grist.org/food-and-agriculture/gleaning-the-ancient-practice-fighting-modern-food-waste/",
          },
        ],
      },
      asks: [
        ["Body", "Jesus had just made more than enough. Why do you think He still wanted the leftovers picked up?"],
        ["Soul", "The next day He talks about a different bread (6:26–35). What are people hungry for that food can't fill?"],
      ],
      live: "Make a meal this week from what you already have, or give some food to a pantry near you.",
    },
    "JHN.10": {
      outside: {
        title: "Do sheep know who you are?",
        read: "Jesus says that sheep know their shepherd's voice. It turns out that they can know a face too. In 2017, scientists at Cambridge taught eight sheep to pick out photos of a few famous people. They chose the right face about 8 times out of 10.",
        more: "Then the scientists slipped in a photo of the person who looked after the sheep every day. Nobody had trained them for that one. The sheep looked, looked again, and picked their keeper over a stranger about 7 times out of 10. They had learned that face just by spending time together, about two hours a day. In John 10:14, Jesus says that the knowing goes both ways: “I know My sheep and My sheep know Me.”",
        by: "Professor Jenny Morton led the study at the University of Cambridge.",
        from: [
          {
            who: "University of Cambridge, November 8, 2017",
            url: "https://www.cam.ac.uk/research/news/sheep-are-able-to-recognise-human-faces-from-photographs",
          },
        ],
      },
      asks: [
        ["Mind", "The sheep learned one face from ordinary days together. What does that suggest about how people come to know God?"],
        [
          "Soul",
          "In chapter 9, the man who was healed knows more about Jesus each time he is asked. Trace what he says in verses 11, 17, 33 and 38. What changes?",
        ],
      ],
      live: "Spend ten quiet minutes with a few verses from John 10. Read them slowly, without hurrying to the end.",
    },
    "JHN.17": {
      outside: {
        title: "What happens when you pray for a friend",
        read: "John 17 is a prayer, and much of it is for other people. Can praying for someone change the one who prays? In one study, people did one of three things every day for four weeks: they prayed for a friend, prayed about anything, or thought good thoughts about a friend.",
        more: "The ones who prayed for their friend were more forgiving at the end than both of the other groups. In another study, people who prayed for their partner were readier to forgive them. The article is careful about what this means. Research can look at the person who prays, but it can't measure God's answer. Still, it says, “prayer may not move a rock, but it often inspires people to move rocks.”",
        by: "Annelise Jolley wrote this for the John Templeton Foundation, drawing on a review by the psychologist Kevin Ladd.",
        from: [
          {
            who: "Annelise Jolley, John Templeton Foundation, April 14, 2026",
            url: "https://www.templeton.org/news/research-the-surprising-power-of-prayer-in-relationships",
          },
        ],
      },
      asks: [
        [
          "Soul",
          "What does Jesus ask for His friends in John 17:11–23, and what does He not ask for? What does that show about what He wants most for them?",
        ],
        ["Heart", "Is there someone who is easier to be upset with than to pray for? What might change in you if you prayed for them all week?"],
      ],
      live: "Choose one friend and pray for them every day this week, by name.",
    },
    "JHN.19": {
      outside: {
        title: "So that no one dies alone",
        read: "In 2001, a nurse in Oregon named Sandra Clarke was called away from a dying man who had no visitors. He died before she could get back. She started a program so that volunteers could sit with people like him. It is called No One Dies Alone, and it has spread around the world.",
        more: "Volunteers don't give medical care. They read aloud, pray, play music or hold a hand. They tell the person their name, even if the person isn't awake. “There's dignity and love, even in death,” says Shawn Kiley, who works at a hospital near Los Angeles that has the program. In John 19, a few people stay near the cross. They can't stop what is happening. John tells us that they were there, and that Jesus saw them.",
        from: [
          {
            who: "Valerie Schremp Hahn, Catholic Health World, July 21, 2025",
            url: "https://www.chausa.org/news-and-publications/publications/catholic-health-world/archives/july-2025/compassionate-presence---no-one-dies-alone-volunteers-sit-with-patients-in-their-final-hours",
          },
        ],
      },
      asks: [
        ["Heart", "When has somebody stayed with you when they couldn't fix anything? What did it mean to you?"],
        [
          "Soul",
          "Joseph of Arimathea and Nicodemus had kept their distance, and now they come for the body (19:38–42). What might have moved them to come forward then?",
        ],
      ],
      live: "Sit with someone who is sick, sad or on their own this week. You don't need the right words.",
    },
    "EXO.4": {
      outside: {
        title: "People who don't go along",
        read: "Why do some people refuse to do wrong when everyone around them gives in? Catherine Sanderson, a psychologist, calls them moral rebels. They tend to trust their own judgment, and they worry less about fitting in.",
        more: "Part of it is learned. Many Germans who rescued Jews during the Holocaust had parents who had shown them courage at home. Caring about others matters too, and that grows when we get to know people whose lives aren't like ours. And it takes practice. The midwives in Exodus 1 don't make a speech. The Bible gives one reason for what they did: they “feared God” (1:17).",
        by: "Catherine Sanderson is a professor of psychology at Amherst College.",
        from: [
          {
            who: "Catherine A. Sanderson, Greater Good Magazine, November 5, 2020",
            url: "https://greatergood.berkeley.edu/article/item/heres_why_some_people_can_stand_up_to_social_pressure",
          },
        ],
      },
      asks: [
        [
          "Mind",
          "Sanderson looks for courage in confidence, upbringing and practice. Exodus 1:17 gives a different reason. How might they fit together?",
        ],
        ["Heart", "Who showed you what courage looks like? Was it loud or quiet?"],
      ],
      live: "Say one kind or honest thing this week that you would usually keep to yourself.",
    },
    "EXO.7": {
      outside: {
        title: "When the load is the problem",
        read: "Pharaoh takes away the straw, asks for just as many bricks, and calls the people lazy. Social psychologist Shanna Tiayon writes about burnout: feeling worn out, bitter and less able to do your work. She says it isn't “an individual problem requiring personal coping mechanisms.”",
        more: "A review of studies in 2020 pointed to other causes: too much work, too little say in how it's done, and poor guidance from the people in charge. Breathing exercises can help you feel better, but they don't take a brick off the pile. In Exodus 6:9, the people can't even listen to good news, because of their “broken spirit and cruel bondage.” God doesn't scold them for it. He keeps going with what He has promised to do.",
        by: "Shanna B. Tiayon is a social psychologist who writes and speaks about well-being at work.",
        from: [
          {
            who: "Shanna B. Tiayon, Greater Good Magazine, April 3, 2024",
            url: "https://greatergood.berkeley.edu/article/item/self_care_cant_fix_employee_burnout",
          },
        ],
      },
      asks: [
        ["Body", "How does your body tell you that the load is too heavy? What do you usually do when it does?"],
        ["Soul", "Read God's promises in Exodus 6:6–8 and count how many times He says “I will.” What does He ask the tired people to do?"],
      ],
      live: "Take one thing off somebody's list this week, or let someone take one off yours.",
    },
    "EXO.11": {
      at: "EXO.9",
      outside: {
        title: "The three words nobody likes to say",
        read: "Is it embarrassing to say “I was wrong”? In a study, people read a made-up argument on Facebook. In one version, the person who was losing admitted it. In others, that person refused to, or just went quiet.",
        more: "Readers liked the one who admitted it more. They also thought that person was more capable, and would sooner talk with them again. The researcher, Adam Fetterman, says the results are early ones, and that it can backfire if it's only done to look good. Pharaoh does say “I have sinned,” twice (9:27 and 10:16). Then the trouble stops, and he goes back to where he was.",
        by: "Jill Suttie is a psychologist who writes for Greater Good, a magazine from the University of California, Berkeley.",
        from: [
          {
            who: "Jill Suttie, Greater Good Magazine, June 27, 2022",
            url: "https://greatergood.berkeley.edu/article/item/the_upside_to_admitting_you_were_wrong_online",
          },
        ],
      },
      asks: [
        [
          "Mind",
          "Follow Pharaoh through chapters 8 to 11. What does he offer each time, and what does he hold back? What does that show you about how a heart gets hard?",
        ],
        ["Heart", "When has admitting you were wrong brought you closer to someone?"],
      ],
      live: "The next time you're wrong about something small, say so out loud, without a “but.”",
    },
    "EXO.15": {
      outside: {
        title: "Why singing breaks the ice",
        read: "On the far side of the sea, the first thing Israel does is sing. At Oxford, researchers followed seven adult classes for seven months. Some sang, some did crafts, and one did creative writing. Every class grew closer, but the singers got there first.",
        more: "In the first month, they already felt much closer to each other. “Singing broke the ice better than the other activities,” said Eiluned Pearce, who led the study. By the end, the others had caught up, mostly by talking to each other. So it isn't the only way to become close, but it is a quick one, and it works with people you hardly know.",
        by: "Eiluned Pearce led the study at the University of Oxford.",
        from: [
          {
            who: "University of Oxford, October 28, 2015",
            url: "https://www.ox.ac.uk/node/91534",
          },
        ],
      },
      asks: [
        ["Body", "What happens in you when you sing with other people, or listen to them sing?"],
        [
          "Soul",
          "These people were terrified in chapter 14, and in chapter 15 they sing. What does singing it together do that simply knowing it wouldn't?",
        ],
      ],
      live: "Sing one song with somebody this week: in the car, at church or over the dishes.",
    },
    "EXO.18": {
      outside: {
        title: "People want to help more than we think",
        read: "Asking for help is hard. We think we'll be a bother. Xuan Zhao, a psychologist at Stanford, ran several experiments and found that we get it wrong. People were more willing to help than the ones asking expected, and they minded it less.",
        more: "Zhao also points out that most help comes only after someone asks. It works better when you ask for something clear: what you need, why it matters and by when. Children as young as seven may already think that asking makes them look less able. In Exodus 17, Moses needs two friends to hold up his arms. In Exodus 18, he learns to share his work.",
        by: "Xuan Zhao is a social psychologist and research scientist at Stanford University.",
        from: [
          {
            who: "Stanford Report, September 8, 2022",
            url: "https://news.stanford.edu/stories/2022/09/asking-help-hard-people-want-help-realize",
          },
        ],
      },
      asks: [
        ["Mind", "Moses hadn't asked for help in chapter 18; Jethro noticed (18:13–18). What keeps a capable person from seeing that they need it?"],
        ["Body", "In these chapters God gives food, water, rest and helpers. Which of them do you have the hardest time accepting?"],
      ],
      live: "Ask one person for one small, clear thing you could use help with.",
    },
    "EXO.20": {
      outside: {
        title: "What happened when pastors stopped resting",
        read: "Do people whose job is to talk about rest get any? Researchers followed United Methodist pastors who went to workshops on keeping a Sabbath. They checked on them after three months, and again after nine.",
        more: "Those who rested more felt a greater sense of accomplishment. Those who let it slip were more anxious, and felt less well in their ministry. The study can't prove that the rest was the cause, because there was no other group to compare them with, and some things didn't change at all. In Exodus 20, God doesn't give rest as a reward for finishing. He gives it to everyone in the house, workers and animals too.",
        by: "R. J. Proeschold-Bell of Duke University is the first of the study's nine authors.",
        from: [
          {
            who: "Journal of Psychology and Theology, June 1, 2022",
            url: "https://scholars.duke.edu/publication/1498265",
          },
        ],
      },
      asks: [
        ["Soul", "Exodus 20:11 and Deuteronomy 5:15 give two different reasons for the Sabbath. What are they, and which one speaks to you more?"],
        ["Body", "What makes it hard for you to stop: the work itself, or what you think will happen if you do?"],
      ],
      live: "Set aside a few hours this week with nothing to finish. Decide beforehand what you'll leave alone.",
    },
    "EXO.34": {
      outside: {
        title: "Forty days without news",
        read: "Kate Sweeny studies what waiting does to people. In one study, her team followed 50 law students who were waiting to hear if they had passed the bar exam. The hardest times were the beginning and the very end.",
        more: "What helps? Getting so caught up in something that you lose track of time, even a game. In another study, of more than 5,000 people in China in 2020, those in a long quarantine who had that did as well as people who weren't shut in at all. In Exodus 32, the people have been waiting for Moses, and they don't know what has happened to him. They get busy too, but with the wrong thing.",
        by: "Kate Sweeny is a professor of psychology at the University of California, Riverside.",
        from: [
          {
            who: "Helen Santoro, Monitor on Psychology, November 1, 2021",
            url: "https://www.apa.org/monitor/2021/11/lab-science-uncertainty",
          },
        ],
      },
      asks: [
        ["Mind", "Look at what the people say in 32:1. What do they know, and what have they filled in for themselves? When do you do that?"],
        ["Soul", "After the worst of it, God says who He is (34:6–7). How does that sound to you, coming right after the golden calf?"],
      ],
      live: "If you're waiting for something, choose one good thing to do with your hands while you wait.",
    },
    "EXO.40": {
      outside: {
        title: "The good of making things",
        read: "Researchers in England looked at a survey of 7,182 people. More than a third of them had done some kind of craft in the past year. Those who had were happier, and felt more strongly that their life was worthwhile.",
        more: "For that last feeling, making things counted as much as having a job did. That held even after the researchers allowed for people's health, age and work. A survey can't prove that crafts were the reason, though. In Exodus 35, God's Spirit fills a craftsman named Bezalel with “skill, ability, and knowledge in all kinds of craftsmanship” (35:31). The work of someone's hands is treated as a gift from God.",
        by: "Helen Keyes, who spoke for the study, heads the School of Psychology and Sports Science at Anglia Ruskin University.",
        from: [
          {
            who: "Anglia Ruskin University, August 16, 2024",
            url: "https://aru.ac.uk/news/arts-and-crafts-boost-mental-wellbeing-new-study",
          },
        ],
      },
      asks: [
        ["Body", "When do you feel most like yourself: making, fixing, cooking, growing or something else? What is it like while you're doing it?"],
        [
          "Soul",
          "God fills Bezalel with His Spirit so that he can make things (35:30–35). What does that do to the line between church work and everyday work?",
        ],
        [
          "Mind",
          "In 36:3–7 people bring so much that Moses has to stop them. What do you think made them so glad to give? When have you had more than enough to share?",
        ],
      ],
      live: "Think of one thing you have more than enough of, and pass some on.",
    },
    "EXO.31": {
      outside: {
        title: "The day after",
        read: "In New Zealand, 658 students kept a diary for thirteen days. Each day they wrote down how they felt, and whether they'd done anything creative. A pattern showed up. On the day after they had been more creative, they had more energy and enthusiasm than usual, and felt more that their lives were going well.",
        more: "It didn't work the other way around. A good mood one day didn't lead to more creating the next. In an earlier survey, people had told the researchers what they liked to do: knitting, trying new recipes, drawing, writing songs. These were ordinary things, done by ordinary people. Bezalel's work was bigger, but it began with hands as well. And after six days of it, God told them to stop and rest (31:12–17).",
        by: "The psychologist Tamlin Conner led the study.",
        from: [{ who: "University of Otago, November 23, 2016", url: "https://www.eurekalert.org/news-releases/823595" }],
      },
      asks: [
        ["Body and soul", "What happens in you when you make, mend, cook or grow something?"],
        [
          "Connect it",
          "In Genesis 1 God's Spirit is there as He makes the world. Here the Spirit fills a man to make a tent. What does that say about work done with your hands?",
        ],
      ],
      live: "Make or mend one small thing, and give it away.",
    },
    "LEV.7": {
      outside: {
        title: "Letting yourself off, or making it right",
        read: "What do you do with guilt? The psychologist Juliana Breines read the research on forgiving yourself and found a surprise. It can bring relief, but if it comes too soon, people may care less about whoever they hurt and do less to fix it. It works best when a person first says, “I did this.”",
        more: "She says guilt and shame aren't alike. Guilt about something we did can move us to change. Shame about who we are tends to make us defend ourselves. And forgiveness lasts better when we've tried to repair the harm. Leviticus had an order for that long ago. In chapter 5, a person says what they did. In chapter 6, someone who has cheated a neighbor gives it all back, and a fifth more, and then goes to the altar.",
        by: "Juliana Breines wrote this while she was doing research at Brandeis University.",
        from: [
          {
            who: "Juliana Breines, Greater Good Magazine, August 23, 2012",
            url: "https://greatergood.berkeley.edu/article/item/the_healthy_way_to_forgive_yourself",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "Read 6:1–7. Something goes back to the neighbor, and something is brought to God. What would be missing if only one of the two were done?",
        ],
        ["Heart", "How can you tell when it's time to stop punishing yourself for something you've tried to make right?"],
      ],
      live: "Give back one thing you owe: an apology, a borrowed book, a call.",
    },
    "NUM.12": {
      outside: {
        title: "The hill looks smaller with a friend",
        read: "Moses tells God that he can't carry all these people by himself. At the University of Virginia, students with heavy backpacks stood at the bottom of a hill and guessed how steep it was. Those who stood there with a friend thought it was less steep than those who were alone. The closer the friendship, the easier the hill looked.",
        more: "One of the researchers, Dennis Proffitt, put it this way: “Social support changes how we perceive the world and how our bodies work.” It was a small test, about a hill and not about a life like Moses' life. But look at how God answers him in chapter 11. He doesn't tell Moses to be stronger, and He doesn't take the people away. He finds him seventy others to help carry the load.",
        from: [
          {
            who: "Virginia Magazine, University of Virginia, Fall 2009",
            url: "https://uvamagazine.org/articles/jack_needs_jill_to_get_up_the_hill",
          },
        ],
      },
      asks: [
        ["Body and soul", "How does your body tell you that you're carrying too much? Who else can tell?"],
        ["Look closely", "Compare what Moses says in 11:11–15 with what he says in 11:29. What has changed? What do you think made the difference?"],
      ],
      live: "Ask one person to help you with one thing. Or offer it before they ask.",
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
      outside: {
        title: "What can grow afterward",
        read: "Paul says that suffering can lead to perseverance, character and hope (5:3–4). In the 1990s, two psychologists, Richard Tedeschi and Lawrence Calhoun, gave a name to something they kept seeing. After a terrible time, many people said that they had also changed for the better. They called it post-traumatic growth.",
        more: "People spoke of being closer to others, being stronger than they'd thought, enjoying life more, or a deeper faith. Tedeschi guesses that it's half to two-thirds of people. So it isn't everybody, and it doesn't mean that the pain is over. The psychologist H'Sien Hayward warns against rushing to talk about growth with somebody who is hurting. Paul says “we” here. He is speaking about his own troubles, too.",
        by: "Lorna Collier wrote this for the magazine of the American Psychological Association.",
        from: [
          {
            who: "Lorna Collier, Monitor on Psychology, November 2016",
            url: "https://www.apa.org/monitor/2016/11/growth-trauma",
          },
        ],
      },
      asks: [
        ["Heart", "What is the difference between finding something good in your own hard time, and being told by someone else to look for it?"],
        ["Look closely", "In 5:5–8, what does Paul's hope rest on? What is different from hoping that things will turn out well?"],
      ],
      live: "Sit with someone who is having a hard time, and don't try to find the bright side for them.",
    },
    "ROM.13": {
      outside: {
        title: "Who gets to hear your good news?",
        read: "“Rejoice with those who rejoice; weep with those who weep” (12:15). We hear a lot about the second half. Researchers asked almost 300 people, six times a day for ten days, about the good things that had happened, whom they'd told, and how it went. When people shared good news, they felt more thankful and closer to the person they'd told.",
        more: "It made a difference how the other person answered. Those who often got a warm, excited answer were the most thankful of all. “It doesn't really matter who the social partner is,” says Alexandra Gray, one of the researchers. A stranger can do it. But people told someone their good news only about a quarter of the time. Paul puts being glad for others right next to not being proud. It may take some humility.",
        by: "Jill Suttie is a psychologist who writes for Greater Good.",
        from: [
          {
            who: "Jill Suttie, Greater Good Magazine, January 23, 2024",
            url: "https://greatergood.berkeley.edu/article/item/why_we_should_share_our_good_news_not_just_our_struggles",
          },
        ],
      },
      asks: [
        ["Heart", "Whom do you call first with good news? What do they do that makes you want to?"],
        ["Connect it", "Read Luke 15:25–32. What keeps the older brother from being glad? Which line in Romans 12 might he need?"],
      ],
      live: "Ask somebody, “What's the best thing that happened to you this week?” Then ask for more.",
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
      outside: {
        title: "They'd rather you asked",
        read: "Why is it so hard to ask for help? Xuan Zhao has studied it. In her experiments, people who needed a hand kept guessing wrong. They thought that others would be less willing than they were. They thought that it would be more of a bother than it was. And they didn't expect the helper to feel good afterward.",
        more: "This was about everyday things, where the other person could easily help and only needed to be asked. Zhao's advice is to be clear about what you need and why. Paul puts two lines close together: “Carry one another's burdens” (6:2), and “each one should carry his own load” (6:5). The first can't happen if nobody ever says that theirs is heavy.",
        by: "Xuan Zhao is a social psychologist at Stanford University.",
        from: [
          {
            who: "M. De Witte, Stanford News, September 8, 2022",
            url: "https://news.stanford.edu/stories/2022/09/asking-help-hard-people-want-help-realize",
          },
        ],
      },
      asks: [
        ["About you", "Which is easier for you, helping or being helped? What do you think is behind that?"],
        ["Connect it", "How might the fruit in 5:22–23 grow in someone who lets another person help?"],
      ],
      live: "Ask for help with one thing this week that you'd normally do alone. Say exactly what would help.",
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
          read: "Jennifer Lerner studies feelings and decisions at Harvard. She describes envy as a mix of feeling smaller than somebody, being angry about it, and resenting them for it. It doesn't pass quickly. It can hang on and take over. And it's often worst with the people closest to us.",
          more: "She says that it feeds on one idea, which is that life is like a pie. If you get a bigger piece, there must be less for me. Sometimes that's true, but usually it isn't. A friend's good news doesn't use up all the good news.\nLerner doesn't say to stop comparing. Nearly everyone does it, and seeing so much of other people's lives online makes it worse. She suggests that we compare ourselves with someone else, with the person we used to be. She has lupus, and there was a time when she was much sicker than she is now. When she looks back at that, she isn't envious of anybody. She is thankful.\nLeah and Rachel didn't have an easy way out. They lived in one household, with one husband between them. But by the time Judah is born, Leah has stopped measuring. For that moment, at least, she isn't looking at Rachel or at Jacob.",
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
        title: "Nobody asked Dinah",
        quote: "a thing that should not be done.",
        read: "Genesis 32 to 36 has some happy scenes. Jacob and Esau meet and weep. The family goes back to Bethel. But chapter 34 is one of the saddest in the book, and people often hurry past it. If it's too close to something in your own life, you can skip this one.\nDinah is Jacob's daughter. She goes out to visit the young women who live nearby, and the prince of that place, Shechem, takes her by force. The Bible is plain about it. It calls it an outrage, “a thing that should not be done.”\nThen everybody starts talking. Shechem wants to marry her. His father talks about land and trade. Jacob keeps silent until his sons get home. Her brothers are full of grief and fury, and they make a cruel plan. In thirty-one verses, nobody speaks to Dinah about what she needs, and we never hear a word from her. As you read, listen for the one who is missing from the conversation.",
        asks: [
          ["Look closely", "Read Genesis 34:1–7 and 30–31. Who speaks, and what is each of them worried about?"],
          ["Change places", "What do you wish that someone had said to Dinah?"],
          ["Think it through", "Why do people sometimes stay silent when someone has been hurt this way?"],
          ["Compare", "What does Jesus do for the woman in the synagogue that nobody does for Dinah?"],
          ["Your own life", "How could you become a person who is safe to tell?"],
          ["Pull it together", "What does it say about God that He kept Dinah's story in the Bible?"],
        ],
        outside: {
          before: 3,
          title: "What helps someone who has been hurt",
          read: "RAINN is a group in the United States that helps people who have been sexually assaulted. Its staff are often asked what to say to a friend. They say that you don't need perfect words. What helps is to listen, and to let the person know that you believe them.",
          more: "They suggest a few plain sentences. “I believe you.” “It's not your fault.” “You are not alone.” “I'm sorry this happened.” Many people who have been hurt are afraid that nobody will believe them, or that they'll be blamed, so those words matter a great deal.\nThen keep on being there. Check in again after a few weeks, and after a few months. Don't tell the person that they should be over it by now. Learn what help there is, so that you can tell them about it. Dinah's brothers were angry for her sake, but what they did wasn't about helping her. Many people died, and she still wasn't asked.\nIf this has happened to you, it wasn't your fault. In the United States you can call RAINN at 1-800-656-4673, and somebody will listen.",
          by: "RAINN stands for the Rape, Abuse & Incest National Network. It runs the National Sexual Assault Hotline.",
          from: [
            {
              who: "RAINN, “Tips for Talking with Survivors,” read in December 2026",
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
          read: "In Genesis 34, everyone talks about Dinah. To Shechem she is somebody to get. To his father she is part of a trade. Her own father thinks about the danger to the family, and her brothers think about the insult. Some of them do care about her. But no one turns around and speaks to her.\nIn Luke 13 there is also a crowd, and a woman, and men who are arguing. The difference is Jesus. He sees her first, and He speaks to her before He speaks to them.\nHe is the one to follow. When someone has been hurt, the first question isn't what it means for the rest of us. It's what they need. Dinah was a daughter of Abraham, too, and she mattered to God, even when nobody thought to ask her.",
        },
        live: {
          try: "Save a helpline number in your phone, so that you'll have it if a friend ever needs it.",
          pray: "Pray for someone whose story has never been heard. If it's yours, God is listening.",
        },
      },
    },
  },
};

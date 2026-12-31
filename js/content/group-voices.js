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
      outside: {
        title: "Where the two rivers meet",
        read: "Genesis 2 names the Tigris (Hiddekel) and the Euphrates among Eden's rivers. In southern Iraq, those two feed what was once the largest wetland in Eurasia. Late in the last century most of it was drained. An engineer named Azzam Alwash set out to help bring the water back.",
        more: "When this article was first printed, in 2004, about 40 percent of the marshes had been flooded again, and tens of thousands of people had returned. It was far from finished. Dams upstream held back much of the water, and what there was could be too salty to drink. Alwash didn't expect to get everything back. He called his project Eden Again. The Bible doesn't tell us where the garden was, only that these rivers were part of its story.",
        by: "Azzam Alwash worked as an engineer in Los Angeles. He and his wife, Suzie, started Eden Again in 2001.",
        from: [{ who: "Pat McDonnell Iwair, AramcoWorld, first printed May 2004", url: "https://aramcoworld.com/articles/2023/reviving-eden" }],
      },
      asks: [
        [
          "Then and now",
          "In Genesis 2:15 the man is put in the garden “to cultivate and keep it.” In 3:23 he is sent out to work the ground. What has changed between those two verses, and what is still the same?",
        ],
        [
          "Connect it",
          "Alwash worked on something he knew he couldn't fully restore. What makes that kind of work worth doing? Where do you see hope for something broken in Genesis 3 and 4?",
        ],
      ],
      live: "Take care of one small piece of ground this week: a pot, a yard, a stretch of sidewalk.",
    },
    "GEN.9": {
      outside: {
        title: "A flood story on a clay tablet",
        read: "Irving Finkel of the British Museum translated a clay tablet from Mesopotamia that is about 4,000 years old. It tells of a great flood too. It gives building instructions for a boat, and it has animals going aboard two by two. That boat, though, is round.",
        more: "Finkel wrote a book about it, “The Ark Before Noah,” and engineers planned to build the boat to see if it would float. People explain the likeness in different ways. Some think that one story borrowed from another. Others think that many peoples remembered the same event. The tablet itself doesn't settle it, but it does show how long, and how widely, people have been telling a story like this.",
        by: "Irving Finkel was an assistant keeper at the British Museum, in charge of items from the Middle East.",
        from: [
          {
            who: "Sam Lane, PBS NewsHour, January 24, 2014",
            url: "https://www.pbs.org/newshour/world/new-evidence-suggests-noahs-ark-may-have-been-round",
          },
        ],
      },
      asks: [
        [
          "Weigh it",
          "Two old flood stories share some details and differ in others. What would you want to know before deciding how they are related?",
        ],
        [
          "Look closely",
          "Read Genesis 6:5–8 and 9:8–17 again. What does Genesis want you to know about why the flood came, and about what God promised afterward?",
        ],
      ],
      live: "Ask someone in your family for a story that has been handed down. Notice which details everybody keeps.",
    },
    "GEN.11": {
      outside: {
        title: "Kings who signed their bricks",
        read: "The builders in Genesis 11 bake bricks and want to make a name for themselves. Kings in that same part of the world really did have their names pressed into bricks. In 2023, researchers studied 32 of them from Mesopotamia, some from the time of Nebuchadnezzar.",
        more: "They weren't after the names alone. Clay holds tiny grains of iron oxide, and when a brick is fired, they keep a record of the earth's magnetic field that day. The king's name tells roughly when that was. So bricks that were meant to make a king remembered now help scientists learn how the earth itself has changed, and help them date other things that were baked in a fire.",
        by: "The study was led by Matthew Howland of Wichita State University, with researchers in London and California.",
        from: [
          {
            who: "University College London, December 19, 2023",
            url: "https://www.ucl.ac.uk/news/2023/dec/mesopotamian-bricks-unveil-strength-earths-ancient-magnetic-field",
          },
        ],
      },
      asks: [
        ["Then and now", "Where do people put their names today so that they'll be remembered? How is that like the tower, and how is it different?"],
        [
          "Connect it",
          "Compare “make a name for ourselves” in Genesis 11:4 with God's words to Abram in 12:2. Who gives the name in each one, and what is it for?",
        ],
      ],
      live: "Do one good thing this week and leave your name off it.",
    },
    "JOB.3": {
      outside: {
        title: "Another man who asked why",
        read: "Job wasn't the only one in the ancient world to ask why good people suffer. A poem from Mesopotamia tells of a wealthy official who falls ill. He prays, and his gods don't answer. His heirs carry off his belongings while he is still alive.",
        more: "In the end he is healed, and he praises the god Marduk. Joshua J. Mark points out what the two works share: a man who hasn't earned his trouble, and who won't curse his god. He also quotes the scholar Samuel Noah Kramer, who thought the older poem “in no way compares” with Job in breadth, but valued it as an early attempt to put human suffering into words.",
        by: "Joshua J. Mark writes for World History Encyclopedia, a free history site.",
        from: [
          {
            who: "Joshua J. Mark, World History Encyclopedia, January 20, 2023",
            url: "https://www.worldhistory.org/article/226/the-ludlul-bel-nimeqi---not-merely-a-babylonian-jo/",
          },
        ],
      },
      asks: [
        [
          "Think it through",
          "We hear what is said in heaven in chapters 1 and 2, and Job never does. How does knowing that change the way you read chapter 3?",
        ],
        [
          "Then and now",
          "People have asked why the innocent suffer for thousands of years. Where do you hear that question today, and what kind of answer are people hoping for?",
        ],
      ],
      live: "Write down one honest question for God. You don't have to answer it yet.",
    },
    "JOB.7": {
      at: "JOB.4",
      outside: {
        title: "A loom that waited 3,500 years",
        read: "Job says that his days are “swifter than a weaver’s shuttle” (7:6). Archaeologists in Spain have now studied a loom from about 3,500 years ago. A fire brought the building down on top of it, and that is what saved it: pine frame, clay weights and all.",
        more: "The weights are lighter than usual for that time and place, about 200 grams each. Researchers think that it may have been used for finer cloth, perhaps of wool. Looms are mostly wood and thread, so they hardly ever last. The textile scholar Karina Grömer called it “really remarkable” to find one just as it was standing. Job's words come from a world where everybody knew how fast that shuttle flew.",
        from: [
          {
            who: "Ryley Graham, Smithsonian Magazine, March 24, 2026",
            url: "https://www.smithsonianmag.com/smart-news/a-bronze-age-loom-sheds-new-light-on-mediterranean-textile-practices-180988426/",
          },
        ],
      },
      asks: [
        [
          "Then and now",
          "Job reaches for things he sees every day: a shuttle, a breath, streams that dry up (6:15). What would you point to today to say how fast life goes, or how it feels when a friend lets you down?",
        ],
        [
          "Think it through",
          "Eliphaz speaks in chapters 4 and 5, and Job answers in 6 and 7. What does Job seem to need from his friend? What does he get?",
        ],
      ],
      live: "Ask a friend who is having a hard time, “Do you want advice, or just company?” Then go by the answer.",
    },
    "JOB.11": {
      at: "JOB.9",
      outside: {
        title: "The seven sisters have a big family",
        read: "Job calls God the Maker of the Pleiades (9:9), a little cluster of stars you can still see without a telescope. In November 2025, astronomers reported that it is about 20 times bigger than anyone had thought. They found thousands of its stars scattered across the whole sky.",
        more: "They worked it out from how fast the stars spin. Young stars turn quickly and older ones slow down, so the spin works like a clock and shows which ones were born together. Andrew Boyle, who led the study, talks about “long-lost siblings.” The report also mentions that these stars appear in the Old Testament. Job looked up at the same cluster and said that God does “great things beyond searching out.”",
        by: "Andrew Boyle is a graduate student at the University of North Carolina at Chapel Hill.",
        from: [
          {
            who: "University of North Carolina, ScienceDaily, November 16, 2025",
            url: "https://www.sciencedaily.com/releases/2025/11/251116105945.htm",
          },
        ],
      },
      asks: [
        ["A way in", "When did you last look up at the stars for a while? What did it do to whatever was on your mind?"],
        [
          "Look closely",
          "Bildad (chapter 8) and Zophar (chapter 11) say many true-sounding things about God. What do they get wrong about Job? How can someone say something true and still hurt a person with it?",
        ],
        [
          "Connect it",
          "In 9:8–10 God is the One who made the stars, and in 10:8–12 the One who shaped Job by hand. Read Psalm 8:3–4 too. How do those two pictures of God fit together for you?",
        ],
        [
          "Pull it together",
          "Job says, “Let me know why” (10:2). What is the difference between questioning God and walking away from Him? Which one do you hear in these chapters?",
        ],
      ],
      live: "On a clear winter night, find the Pleiades near Orion. Tell God one thing that you don't understand.",
    },
  },
  // Heart, Mind and Soul: the whole person, and finding joy in Christ.
  themes: {
    "GEN.9": {
      outside: {
        title: "Fifteen minutes of wonder",
        read: "For eight weeks, 52 older adults took a short walk once a week. Half of them were asked to look for something that filled them with awe. That half felt more compassion, gratitude and other good feelings day to day. The others walked even more often, but their feelings didn't change much.",
        more: "They also took pictures of themselves along the way. As the weeks went by, the people looking for wonder took up less of the picture, left more room for what was around them, and smiled wider. Virginia Sturm, who led the study, called it a very simple thing to do. After the flood, God gives Noah something to look up at too: a bow in the clouds.",
        by: "Virginia Sturm is a professor of neurology and psychiatry at the University of California, San Francisco.",
        from: [
          {
            who: "Nicholas Weiler, UC San Francisco, September 21, 2020",
            url: "https://www.ucsf.edu/news/2020/09/418551/awe-walks-boost-emotional-well-being",
          },
        ],
      },
      asks: [
        ["Body and mind", "When has something outdoors made your worries feel smaller? What was it about that moment?"],
        [
          "Connect it",
          "In Genesis 9:13–16, who is the rainbow meant to remind? What does it say about God that He gives a sign people can see, and not only words?",
        ],
      ],
      live: "Take a 15-minute walk, or sit by a window. Look for one thing that makes you say “wow,” and thank God for it.",
    },
    "GEN.11": {
      outside: {
        title: "Impressive, or good?",
        read: "Elizabeth Svoboda asked what happens when people chase status. She describes a study of college students. How eager they were to learn said far more about what they would earn later than the name of their school did. And when people are asked for their heroes, they tend to name family and people who cared for them.",
        more: "Another study she describes, by Robb Willer at Stanford, watched people in groups decide how much to give. The ones who gave the most ended up being respected the most. So the thing the builders of Babel wanted, to be somebody, may come more easily to people who aren't reaching for it. She ends by asking what a big number of followers really tells us about respect.",
        by: "Elizabeth Svoboda is the author of “What Makes a Hero?”, a book about the science of selflessness.",
        from: [
          {
            who: "Elizabeth Svoboda, Greater Good Magazine, April 3, 2019",
            url: "https://greatergood.berkeley.edu/article/item/What_Happens_When_We_Seek_Status_Instead_of_Goodness",
          },
        ],
      },
      asks: [
        [
          "Mind",
          "Genesis 11:4 gives two reasons for the tower: a name, and not being scattered. What fears could be behind those reasons? Which one do you know best?",
        ],
        ["Heart", "Who are your own heroes? What do they have in common with each other, and with the builders?"],
      ],
      live: "Tell one of your heroes what they did for you. If they're gone, tell somebody about them.",
    },
    "GEN.14": {
      outside: {
        title: "Learning helps, but not right away",
        read: "Abram is seventy-five when he sets out for a place he hasn't seen. Two studies published in 2025 followed older adults through the first years of the pandemic. Those who kept on learning new skills were less likely to say that they felt lonely or depressed.",
        more: "It didn't feel good at once. While they were learning, they weren't always happier than anyone else. A year later, though, they were handling stress better than people who hadn't tried anything new. In one of the studies, people over 58 had taken up drawing, photography or a language before the hard years came. The effort they had already made seemed to help carry them through.",
        by: "The studies come from the University of California, Riverside. Lilian Azer was the lead author, with the psychologist Rachel Wu.",
        from: [
          {
            who: "Jules Bernstein, UC Riverside News, August 6, 2025",
            url: "https://news.ucr.edu/articles/2025/08/06/seniors-mental-health-payoff-staying-curious",
          },
        ],
      },
      asks: [
        ["Mind", "What is something new you did that was hard at first and good for you later? What kept you at it?"],
        [
          "Connect it",
          "In chapter 12 Abram is afraid, and has Sarai say that she is his sister. In chapter 13 he lets Lot choose the land first. What do you think might have changed in him in between?",
        ],
      ],
      live: "Spend ten minutes on something you're not good at yet.",
    },
    "GEN.18": {
      outside: {
        title: "The good a hello can do",
        read: "Abraham runs out to meet three strangers in the heat of the day. The psychologist Gillian Sandstrom studies much smaller meetings. In one study, 60 people buying coffee either kept it quick or stopped to chat with the person at the counter. The ones who chatted left in a better mood and felt more like they belonged.",
        more: "She became curious about this as a student, when a woman selling hot dogs smiled and waved back at her every day. In another study, people counted every talk they had for six days. On the whole, those who had more of them with people they barely knew were happier. Teachers have had students try it too. Introverts and extroverts alike said that they wanted to keep going.",
        from: [{ who: "NPR, May 9, 2026", url: "https://www.npr.org/2026/05/09/g-s1-119761/hello-greeting-strangers-benefit-social-ties" }],
      },
      asks: [
        [
          "Heart",
          "Count the things Abraham and Sarah do for their guests in 18:1–8. Then read Hebrews 13:2. What does it take to welcome someone when you don't know who they are?",
        ],
        [
          "Soul",
          "Sarah laughs to herself at the promise, and God asks, “Is anything too difficult for the LORD?” (18:14). What different kinds of laughter are there? Which one do you hear, and what makes you think so?",
        ],
      ],
      live: "Learn the name of one person you see often but have never really met.",
    },
    "GEN.22": {
      outside: {
        title: "To know that you matter",
        read: "Twice Hagar ends up alone in the desert, and twice God finds her. She is the one who calls Him “the God who sees me” (16:13). The psychologist Gordon Flett studies that need. He describes mattering as “that feeling of being significant to others, that others see you as important.”",
        more: "In a small study of 60 people working from home, the ones who felt invisible were also less satisfied with their work and less well in general. It was only a first look, and the researchers say so. Flett's advice is simple: “We shouldn't assume people know they are important. We need to show them.”",
        by: "Gordon Flett is a professor emeritus of psychology at York University in Canada. He did this study with Tsorng-Yeh Lee, who teaches nursing.",
        from: [
          {
            who: "YFile, York University, June 7, 2026",
            url: "https://www.yorku.ca/yfile/2026/06/07/york-study-feeling-invisible-at-work-has-consequences/",
          },
        ],
      },
      asks: [
        ["Heart", "When did somebody make you feel seen? What exactly did they do?"],
        [
          "Look closely",
          "In 21:14–19, who gives up, who cries, and whom does God hear? The well shows up only after God opens Hagar's eyes. What do you make of that?",
        ],
      ],
      live: "Pick someone whose work usually goes unnoticed. Tell them what you've noticed.",
    },
    "GEN.25": {
      outside: {
        title: "Don't decide on an empty stomach",
        read: "Esau comes in hungry and trades away his birthright for a bowl of stew. Researchers at the University of Dundee tested 50 people twice, once after eating and once without having eaten that day. When they were hungry, they were far more likely to take something small now over something bigger later.",
        more: "Usually, people were willing to wait 35 days if it meant that a reward would double. Hungry, they would wait only 3. And it wasn't just about food. Money and other rewards went the same way. The lead researcher, Benjamin Vincent, said that preferences “shifted dramatically from the long to short term.” He wondered what that could mean for other big choices people make when they haven't eaten.",
        by: "Benjamin Vincent studied how people make decisions, at the University of Dundee in Scotland.",
        from: [
          {
            who: "University of Dundee, September 16, 2019",
            url: "https://www.dundee.ac.uk/stories/dont-make-major-decisions-empty-stomach-research-suggests",
          },
        ],
      },
      asks: [
        ["Body", "What does being hungry, tired or in a hurry do to your choices? How can you tell when it's happening?"],
        [
          "Connect it",
          "Esau trades something lasting for something he wants right now. Read Matthew 4:1–4, where Jesus is hungry too. What does Jesus hold on to, and how?",
        ],
      ],
      live: "Before a big decision this week, eat something, sleep on it, and pray about it. Then choose.",
    },
  },
};

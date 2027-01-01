// A devotional for every part of the four Bible studies ("Beginnings", "The life of Jesus"), shown inside that
// part on the Bible study page. Each one looks at the whole part, not one chapter: two questions to think about,
// a short reading and one to reflect on. js/content/devotionals.js has the rules for writing them.
//
// Answers are kept under a part's name ("land") and a question's words, so never rename a part or reword a
// question. `at` is the chapter its verse is from.
//
// A fuller study adds, each folded to a line:
//   parts: [{ at, verses, title, quote, read, asks }]   three or four passages to open and read, two questions each
//   focus: { heading, at, verses, title, quote, read,   the path's own way of looking ("Inside the scene"), shown
//     asks: [[label, question]], live,                  first: one passage and three or four questions, with one
//     outside: { before, title, read, from } }          outside piece just above the question it is `before`
//   then: { title, read, from }                         what the world was like back then, with its sources
//   today: { title, read, from, ask }                   how it meets later history, art, work or life now
//   live: { try, pray }                                 one thing to do and one to pray about, both optional
//
// Which devotional goes with each part, in the order the parts come in js/core/paths.js.
export const PART_ORDER = {
  chronological: [
    "beginnings",
    "rescue",
    "land",
    "saul-david",
    "solomon",
    "divided",
    "last-kings",
    "exile",
    "return",
    "jesus",
    "church",
    "last-letters",
    "end",
  ],
  audience: [
    "formed",
    "israel-land",
    "worshipers",
    "northern",
    "judah-before",
    "nations",
    "far-from-home",
    "came-home",
    "jewish-believers",
    "gentile",
    "anyone",
    "cities",
    "friends",
    "pressure",
  ],
  themes: [
    "new-creation",
    "freedom",
    "holiness",
    "wilderness",
    "faithful-love",
    "king",
    "wisdom",
    "suffering",
    "justice",
    "turning-back",
    "comfort",
    "spirit",
    "serving",
    "hope",
  ],
  general: ["law", "history", "poetry", "major-prophets", "minor-prophets", "jesus", "church", "pauls-letters", "general-letters", "end"],
};

export const PARTS = {
  beginnings: {
    focus: {
      heading: "Along the way",
      at: "GEN.12",
      verses: "1-9",
      title: "Called to go",
      quote: "Leave your country, your kindred, and your father’s household, and go to the land I will show you.",
      read: "Genesis 12 to 14 is where the story narrows. Until now it has been about the whole world. From here on it follows one family, and it starts with a man named Abram, who is seventy-five years old.\nIn Abram's world, your family and your land were your safety. They fed you, protected you, and buried you. There were no police to call, and there was no bank. God asks Abram to leave all of that, and He doesn't tell him where he is going. He says only that He will show him.\nAbram goes. He walks at the pace of his animals, from Haran down through Canaan, and he stops along the way to build altars. It doesn't all go well. A famine sends him to Egypt, where he is afraid and hides the truth about his wife. Later there is a quarrel over grazing land, and then a war. As you follow him, notice what he carries with him from place to place, and what he has had to leave behind.",
      asks: [
        ["Look closely", "Read Genesis 12:1–9. What does God promise to do for Abram if he goes?"],
        ["Then and now", "What makes a person feel safe today, the way that family and land did in Abram's time?"],
        ["Compare", "Abram and Jacob both leave home. How are their reasons for leaving different?"],
        ["Your own life", "When have you had to start on something before you knew how it would turn out?"],
        [
          "Pull it together",
          "What would it look like to trust God with only the next step?",
          "Abram never got a map. He got a promise, and he was told where to go next.",
        ],
      ],
      outside: {
        before: 2,
        title: "Three miles an hour",
        read: "In January 2013 a writer named Paul Salopek set out from Ethiopia on foot. He planned to walk about 24,000 miles, along the paths that people took when they first spread across the world. He says that at three miles an hour, even time begins to feel different.",
        more: "He has walked through India, Pakistan, Myanmar and part of China, among other places. What stays with him is mostly the people. Farmers in China shared their fruit with him at harvest time. Friends in Pakistan insisted on dressing him for a wedding.\nFor a long time he carried the key to a house on another continent. It reminded him that he had a home. After years on the road, it didn't open anything that he needed any more, and he mailed it back. Abram's world was far from ours, but walking is still walking. It's slow, you depend on the people you meet, and you can carry only so much.",
        by: "Paul Salopek is a journalist who has won two Pulitzer Prizes.",
        from: [
          {
            who: "Paul Salopek, “Walking Lessons,” National Geographic's Out of Eden Walk, January 2022",
            url: "https://outofedenwalk.nationalgeographic.org/2022-01-walking-lessons/",
          },
        ],
      },
      connect: {
        before: 3,
        at: "GEN.28",
        verses: "10-22",
        title: "His grandson on the same road",
        read: "Many years later, Abram's grandson Jacob makes the trip the other way. He is going from Canaan back to Haran, where Abram had come from. He isn't going because God called him. He has cheated his brother, and he is running for his life.\nHe stops for the night and sleeps with a stone under his head. In a dream God speaks to him, and He gives Jacob the same promises that He gave to Abram: the land, a great many children, and a blessing for all the families of the earth. Then God adds something. “I am with you,” He says, “and I will watch over you wherever you go.”",
      },
      side: {
        before: 4,
        title: "One left in faith, and one left in trouble",
        read: "Abram left because God told him to. Jacob left because of what he had done. Abram's is the better way to set out. He heard what God said, and he went.\nBut the promise is the same for both of them, and that tells us something about God. He keeps His word to Jacob even when Jacob hasn't earned it. The letter to the Hebrews says that Abram went “without knowing where he was going” (11:8). What he did know was who had called him. All through this study you'll see people with very little idea of what comes next. The ones who do well are the ones who hold on to the God who goes with them.",
      },
      live: {
        try: "Walk somewhere this week that you'd usually drive. Notice what you see at that speed.",
        pray: "Tell God about a step you haven't taken yet, and what makes it hard to take.",
      },
      was: [
        "Abram is told to leave three things in verse 1. Which would be the hardest for you, and why?",
        "Salopek ends up mailing back a key, and Abram leaves his father's household. What do you think each of them gains by going slowly, and what does each give up?",
        "Jacob leaves home, too, but in trouble (Genesis 28:10–15). Compare what God promises each of them. What is the same, and what do you make of that?",
        "Think of Noah, Abram, Jacob and Joseph. How would you finish the sentence “To walk with God is…”, and which verse would you point to?",
      ],
    },
    at: "GEN.28",
    think: [
      { about: "Beginnings", ask: "What beginning in your own life do you think about most?" },
      { about: "Family", ask: "The families here are far from perfect. Whom do you recognize a little of yourself in?" },
    ],
    title: "God goes along",
    verse: "15",
    quote: "Look, I am with you, and I will watch over you wherever you go",
    read: "The story starts with the whole world and narrows to one family. They wander, argue, wait and make mistakes. God speaks this line to Jacob, who is running from home with a stone for a pillow.",
    reflect: "Where have you been surprised to find that God was with you?",
    parts: [
      {
        at: "GEN.9",
        verses: "8-17",
        title: "A promise in the clouds",
        quote: "I have set My rainbow in the clouds",
        read: "The flood is over, and one family steps out into a quiet world. Before they build anything, God makes a promise. It's to them, to everyone after them, and to every living creature. He puts the sign up where anyone can see it.",
        asks: [
          "What do you think of when you see a rainbow? Does this chapter add anything to it?",
          "What promise has someone kept to you for a long time?",
        ],
      },
      {
        at: "GEN.12",
        verses: "1-9",
        title: "Leaving without a map",
        quote: "Leave your country, your kindred, and your father’s household, and go to the land I will show you.",
        read: "Abram is seventy-five. He's told what to leave, and only that God will show him the rest. The promise is bigger than he is: every family on earth will be blessed through him. So he goes, and he stops to build altars along the way.",
        asks: [
          "When did you take a step before you knew how it would turn out?",
          "“You will be a blessing.” Who has been blessed because of a move, a job or a choice you made?",
        ],
      },
      {
        at: "GEN.28",
        verses: "10-22",
        title: "A stone for a pillow",
        quote: "Surely the LORD is in this place, and I was unaware of it.",
        read: "Jacob has tricked his father and is running from his brother. He isn't looking for God. He's looking for somewhere to sleep. God speaks to him anyway, with promises and not one word of scolding. Jacob answers with a vow that begins with “if.”",
        asks: [
          "What place in your life would you mark with a stone, because something happened there?",
          "Jacob's vow is careful, with some bargaining in it. How do you talk to God when you aren't sure?",
        ],
      },
      {
        at: "GEN.45",
        verses: "1-15",
        title: "I am your brother",
        quote: "Then Joseph said to his brothers, “Please come near me.”",
        read: "Joseph has tested his brothers, and now he can't hold it in any longer. He sends everyone else out of the room before he tells them who he is. They are too frightened to speak. It takes tears, a long explanation and a hug before anyone can talk.",
        asks: [
          "Is there someone you'd like to be able to say “come near me” to? What stands in the way?",
          "Joseph can see now what the hard years were for. Is there a hard year you still can't explain? What do you do with it?",
        ],
      },
    ],
    then: {
      title: "The city Abram's family left",
      read: "Genesis 11 says that Abram's family came from Ur. Many people think that's the Ur in southern Iraq, though some look farther north. Around 2000 BC that Ur was a busy port on the Euphrates, with canals, merchant ships and more than 60,000 people. Traders came from as far away as India. Families lived in mud-brick houses with rooms around a courtyard.\nIf that was their city, they weren't leaving an empty place for a better one. They traded a great city for tents.",
      from: [
        {
          who: "National Geographic, March 2016",
          url: "https://www.nationalgeographic.com/adventure/article/160311-ur-iraq-trade-royal-cemetery-woolley-archaeology",
        },
        {
          who: "Bülent Ortakçı, Bible History Daily, September 2026: which Ur was it?",
          url: "https://www.biblicalarchaeology.org/daily/biblical-sites-places/biblical-archaeology-places/exploring-land-abrahams-birth/",
        },
      ],
    },
    today: {
      title: "Eleven moves",
      read: "The Census Bureau once worked out that a person in the United States can expect to move about eleven or twelve times in a lifetime. For most of us that means boxes, new streets and learning where the light switches are.\nNearly everyone in this part of the story is on the way somewhere, too. Noah gets off a boat. Abram packs a tent. Jacob runs. Joseph is taken. Each of them finds out that God isn't tied to the place they left.",
      from: [{ who: "U.S. Census Bureau", url: "https://www.census.gov/topics/population/migration/guidance/calculating-migration-expectancy.html" }],
      ask: "Which move changed you the most? Where was God in it, as you see it now?",
    },
    live: {
      try: "Draw a line for your life and mark three beginnings on it. Tell someone the story of one of them.",
      pray: "Thank God for one place He has brought you through. Tell Him about the next step you can't see yet.",
    },
  },
  rescue: {
    focus: {
      heading: "Along the way",
      at: "EXO.16",
      verses: "2-21",
      title: "Enough for today",
      quote: "Each one gathered as much as he needed to eat.",
      read: "In Exodus 16 to 18, Israel has been free for about a month. They're in the desert, the food is gone, and Egypt has started to look good to them. “There we sat by pots of meat,” they say. Then they run out of water, and an enemy attacks them.\nGod gives them what they need, but not in the way that they were used to. In Egypt they had built “store cities” for Pharaoh, where a king could keep what he had for years. Out here there's no storehouse at all. The bread comes in the morning, and it's enough for that day. If they try to keep some, it spoils.\nThink how strange that must have been. They couldn't see tomorrow's food. All they had was God's word that it would come.\nThis study compares counting on what we've stored with counting on the One who gives it. As you read, notice what happens to the people who gather a lot, and to the people who gather a little.",
      asks: [
        ["Look closely", "Read Exodus 16:2–21. What does God tell the people to do with the bread, and what happens when some of them don't listen?"],
        ["Then and now", "They could keep manna for a day, and we can keep food for months. How does that change the way we think about tomorrow?"],
        ["Think it through", "How can you tell when saving for later has turned into being afraid?"],
        ["Compare", "What does the writer of Proverbs 30 ask God for, and what reasons does he give?"],
        ["Your own life", "What do you keep extra of, just in case?"],
        ["Pull it together", "What would it look like to plan for tomorrow and still trust God for today?"],
      ],
      outside: {
        before: 2,
        title: "What ends up in the trash",
        read: "Most of us have never seen a morning with no food in the house. In the United States, there's so much that we lose track of it. The Food and Drug Administration says that 30 to 40 percent of our food supply is estimated to go to waste.",
        more: "In one year, 2010, stores and homes in this country lost about 133 billion pounds of food. It was worth about 161 billion dollars. Food takes up more room in our landfills than anything else that we throw away.\nNobody plans it that way. We buy a little extra to be safe, it gets pushed to the back, and then it's too late. It isn't so different from the bread that began to smell in the desert.\nThere are people who can't store anything because they have too little, and that's a different kind of trouble. The country has set a goal of cutting the waste in half by 2030, and one reason is that some of it could have fed them.\nWhen Israel measured what they'd gathered, “he who gathered much had no excess, and he who gathered little had no shortfall.” Everybody had enough.",
        from: [
          {
            who: "U.S. Food and Drug Administration, updated January 2025",
            url: "https://www.fda.gov/food/consumers/food-loss-and-waste",
          },
        ],
      },
      connect: {
        before: 4,
        at: "PRO.30",
        verses: "5-9",
        title: "Not too much, not too little",
        read: "A man named Agur asks God for two things before he dies. The first is that God will keep lies far away from him. The second is about money and food, and it's a surprising prayer.\n“Give me neither poverty nor riches,” he says. “Feed me with the bread that is my portion.”\nHe tells God why. If he has too much, he might say, “Who is the LORD?” and forget that he needs Him. If he has too little, he might steal. So he asks for enough. He knows himself pretty well, and he wants to stay close to God more than he wants to be rich.",
      },
      side: {
        before: 5,
        title: "The storehouse, or the One who gives",
        read: "Pharaoh had cities full of grain, and it didn't make him kind, or safe, or thankful. Some of the Israelites tried to make a little storehouse of their own. By morning it had maggots in it.\nAgur asks for his portion, and he leaves the rest with God. He isn't being careless. He just doesn't want his full cupboard to do God's job.\nHis is the way to follow. God isn't against saving. On the sixth day He told them to gather twice as much, and it kept perfectly well. Joseph once stored up grain for seven years, because God had shown him that a famine was coming. The question is what we lean on. A cupboard can be empty next week. God fed them for forty years.",
      },
      live: {
        try: "Before you shop this week, make a meal from what you already have. Share it if you can.",
        pray: "Ask God for what you need today, and only today. Notice how that feels.",
      },
      was: [
        "“What is it?” they ask. When did help come to you in a form you didn't recognize at first?",
        "They couldn't keep manna overnight, and we can keep food for months. What has storing things made better for us? What might it have made harder?",
        "Jesus teaches us to pray for “our daily bread” (Matthew 6:11), and tells of a man who builds bigger barns (Luke 12:16–21). What do you see when you read all three together?",
        "God says this bread is also a test (verse 4). From what happens next, what would you say was being tested, and how did the people do?",
      ],
    },
    at: "EXO.19",
    think: [
      { about: "Looking back", ask: "What have you been brought out of?" },
      { about: "Everyday life", ask: "The people often remembered Egypt as better than it was. When do you do that with the past?" },
    ],
    title: "Carried",
    verse: "4",
    quote: "You have seen for yourselves what I did to Egypt, and how I carried you on eagles’ wings and brought you to Myself.",
    read: "The people are rescued first, and given the Law after that. Then comes a long walk with sand, complaints, bread from heaven and second chances. God describes it all as being carried.",
    reflect: "When were you carried, and only saw it later?",
    parts: [
      {
        at: "EXO.14",
        verses: "10-31",
        title: "Between the army and the sea",
        quote: "The LORD will fight for you; you need only to be still.",
        read: "The people are trapped, and they say what frightened people say: we told you so. Moses tells them to stand firm. Then God tells them to go forward. The sea opens during a long, windy night, and they walk through it a step at a time.",
        asks: [
          "“Stand firm” and “go forward”: which one do you need to hear right now?",
          "What do you tend to say when you're scared? Who gets the worst of it?",
        ],
      },
      {
        at: "EXO.16",
        verses: "1-18",
        title: "Enough for today",
        quote: "Each one gathered as much as he needed to eat.",
        read: "A few weeks after the sea, they're hungry, and Egypt begins to look good. God hears the grumbling and sends bread. It comes every morning, in an amount for one day. The people don't even know what to call it.",
        asks: ["What are you glad you were given a day at a time?", "What do you remember as better than it really was?"],
      },
      {
        at: "EXO.19",
        verses: "1-6",
        title: "What the rescue was for",
        quote: "you will be My treasured possession out of all the nations",
        read: "Before any commandment is given, God reminds them what He has already done. He carried them. Then He tells them who they can be: a treasure, a kingdom of priests, a holy nation. Weeks ago they were counted by the bricks they made.",
        asks: [
          "What have you been counted by: a paycheck, a grade, a title? How does “treasured” sound beside it?",
          "Rescue came first, then the commands. What difference does that order make to you?",
        ],
      },
      {
        at: "DEU.8",
        verses: "1-10",
        title: "Remember when you're full",
        quote: "Your clothing did not wear out and your feet did not swell during these forty years.",
        read: "Forty years later Moses looks back with their children. He remembers the hunger, and he remembers the shoes that lasted. He is thinking about the good land ahead, too, because it's easy to forget who fed you once you've had a big dinner.",
        asks: ["What small thing lasted longer than it should have when times were hard?", "When life is going well, what helps you to remember?"],
      },
    ],
    then: {
      title: "Bricks on a tomb wall",
      read: "In southern Egypt there is a painted tomb from the 1400s BC. It belonged to a high official named Rekhmire. On one wall men draw water from a pool and make mud bricks. The writing beside them says that they are captives, brought back by the king to work on the temple of Amun.\nThe painting doesn't name Israel, and nobody can say that these men were Israelites. But it shows the kind of work that Exodus describes, in the same country: water, mud, molds and long rows of bricks. Until the rescue, that was every day.",
      from: [
        { who: "The Metropolitan Museum of Art: brickmakers at the pool", url: "https://www.metmuseum.org/art/collection/search/544648" },
        { who: "Egypt Museum: captives at work", url: "https://egypt-museum.com/nubian-and-asiatic-captives-at-work/" },
      ],
    },
    today: {
      title: "The youngest one asks",
      read: "On Passover night Jewish families sit down to a special meal, and a child asks why this night is different from all the others. Why the flat bread, and why the bitter herbs? The questions have changed a little over the centuries. The Talmud's first version had three, and today there are four. The grown-ups answer by telling the story of Exodus, in a way the child can understand.\nIt's an old idea with good sense in it. The story is passed on at a table, with food, because somebody asked.",
      from: [{ who: "My Jewish Learning", url: "https://www.myjewishlearning.com/article/from-three-to-four-questions/" }],
      ask: "What story of being helped or rescued does your family tell? Who should hear it next?",
    },
    live: {
      try: "At a meal this week, ask someone older, “When were you in trouble, and how did you get through?” Then listen.",
      pray: "Name one thing you have been brought out of, and say thank you. Ask for what you need just for today.",
    },
  },
  land: {
    focus: {
      heading: "Along the way",
      at: "JOS.4",
      verses: "1-24",
      title: "Twelve stones by the river",
      quote: "In the future, when your children ask, ‘What do these stones mean to you?’",
      read: "The Jordan is in flood when Israel comes to it. The priests step in first, carrying the ark of the covenant, and God stops the water. The whole nation walks across on dry ground.\nBefore they do anything else, God has them go back for stones. Twelve men each carry one out of the riverbed, and Joshua sets them up at a place called Gilgal. He's thinking about children who aren't born yet. They'll ask what the stones are for, and someone will have to know the answer.\nIn chapter 5, they stop to remember again. The men who were born in the wilderness are circumcised, which was the sign of God's covenant with Abraham. They eat the Passover. The next day they eat grain from the new land, and the day after that, the manna stops. God had fed them with it for forty years.\nThis study compares being sure that we'll never forget with leaving something behind that helps us remember. As you read, notice what the parents are supposed to say.",
      asks: [
        ["Look closely", "Read Joshua 4. What are parents to tell their children about the stones, and why did God do this?"],
        ["Then and now", "What does your town, your church or your family keep so that people will remember something?"],
        ["Think it through", "Why might people who had walked through a river on dry ground still need a reminder?"],
        ["Compare", "What does Jesus give His friends to remember Him by, and how is it like the stones?"],
        ["Your own life", "What has God brought you through that the people after you don't know about?"],
        ["Pull it together", "What could you put where someone would see it and ask?"],
      ],
      outside: {
        before: 3,
        title: "Places shaped like a foot",
        read: "Between 1990 and 2008, a team led by the archaeologist Adam Zertal found five large stone enclosures in the Jordan Valley and the hills beside it. They date from the 1200s and 1100s BC. Every one of them is shaped like a giant human foot. The largest is longer than two football fields.",
        more: "At most of them, very little pottery was found, and no houses, so people probably didn't live there. At least two had a paved path around them, and Zertal thought that crowds walked along it on special days.\nHe believed that Israel built them soon after coming into the land, and that they might be the kind of place that the Bible calls a “gilgal.” Nobody can prove it. Megan Sauter, who wrote about the sites, says that “we cannot say one way or the other.”\nThey aren't Joshua's twelve stones, and nobody knows where those are. But they show that people in this valley, long ago, built with stone so that others would come together there.\nA pile of stones can't talk, though. After a while nobody knows what it was for, unless somebody tells them. That's why Joshua gave the parents the words as well as the stones.",
        from: [
          {
            who: "University of Haifa, April 6, 2009",
            url: "https://www.eurekalert.org/news-releases/845400",
          },
          {
            who: "Megan Sauter, Biblical Archaeology Society, March 16, 2023",
            url: "https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/biblical-altar-mt-ebal-israelite-footprints/",
          },
        ],
      },
      connect: {
        before: 4,
        at: "LUK.22",
        verses: "14-20",
        title: "In remembrance of Me",
        read: "It's Passover again, more than a thousand years later. Jesus is at the table with His apostles. He tells them how much He has wanted to eat this meal with them before He suffers.\nEvery year, this meal has helped Israel to remember how God brought them out of Egypt. Now Jesus takes the bread and breaks it. “This is My body, given for you; do this in remembrance of Me.”\nHe takes the cup, too. It's the new covenant in His blood, He says, “which is poured out for you.”\nBy the next evening He'll be dead. He gives them something that they can hold and taste, and the words that go with it.",
      },
      side: {
        before: 5,
        title: "I won't forget, or help me remember",
        read: "When something big happens, we think that we'll always remember it. But life fills up again, and the story gets thin. By the second chapter of Judges there are people who don't know what the LORD has done.\nGod knows that about us, and He's kind about it. He gave Israel stones and a meal. Jesus gave us bread and a cup. Using what helps us to remember is the way to follow.\nIt's for other people, too. Joshua says that the stones are there so that everyone on earth will know how strong God is, and “so that you may always fear the LORD your God.”\nWhen you take the Lord's Supper, you're doing what He asked that night. You're remembering that He gave Himself for you, and you're telling it to whoever is watching.",
      },
      live: {
        try: "Put out one thing that reminds you of something God did for you. Tell its story to the first person who asks.",
        pray: "Thank God for one time that He brought you through. Ask Him who needs to hear about it.",
      },
      was: [
        "What object, photo or place makes the children in your family ask for a story?",
        "Israel used stones and a story told aloud. We have photos, videos and messages. What do our ways of remembering keep well, and what can they lose?",
        "Read Judges 2:7–12. The stones were still standing, and a generation “did not know the LORD.” What might have gone missing between Joshua 4 and Judges 2?",
        "Joshua gives two reasons for the stones (verse 24). In your own words, what is remembering for in this chapter? What would you add from your own life?",
      ],
    },
    at: "JOS.4",
    think: [
      { about: "At home", ask: "What object in your home has a story behind it? Who knows that story?" },
      { about: "With others", ask: "Ruth stayed with Naomi. Who has stayed with you?" },
    ],
    title: "What do these stones mean?",
    verse: "6",
    quote: "In the future, when your children ask, ‘What do these stones mean to you?’",
    read: "After crossing the Jordan, Israel stacked twelve stones so that their children would ask about them. By the end of Judges, much had been forgotten. Then comes Ruth, who stays when she could have left.",
    reflect: "What would you like the people after you to remember about God?",
  },
  "saul-david": {
    focus: {
      heading: "Along the way",
      at: "2SA.7",
      verses: "1-17",
      title: "Which house?",
      quote: "I took you from the pasture",
      read: "The wars have quieted down, and David has a palace made of cedar. He looks out and notices that the ark is still in a tent. He wants to build God a house. That night the answer comes back turned around: God will build David a house, and He means a family. David wanted to give something, and he's given something instead.",
      asks: [
        [
          "A way in",
          "Nathan says yes right away, and by morning he has to go back and say something different. When has a good plan of yours been turned around?",
        ],
        [
          "Then and now",
          "Kings carved their victories in stone so they'd be remembered. How do people try to make their names last today? How does that compare with what God promises David in verses 8 to 16?",
        ],
        ["Connect it", "Read Luke 1:30–33. Which words from God's promise to David do you hear again there? What has grown larger?"],
        [
          "Pull it together",
          "God reminds David of the pasture before He speaks of the throne. Why might that order matter? What does it tell you about how David came to be king?",
        ],
      ],
      outside: {
        before: 2,
        title: "A name on a broken stone",
        read: "In 1993, diggers at Tel Dan in northern Israel found pieces of a stone put up by an enemy king, dated to the 800s BC. Most scholars read one line as naming the “House of David,” which would make it the earliest mention of his family found outside the Bible. A few scholars have read that line differently.",
        more: "The stone is broken, so parts of the story are missing. In what's left, the king boasts that his god Hadad went ahead of him, and that he killed a king of Israel and a king of the House of David. Most scholars think he was Hazael of Damascus, whom the Bible also names. More than a century after David died, an enemy still called Judah's kings by his name.",
        by: "Avraham Biran led the dig. Joseph Naveh, an expert in ancient writing, was the first to read the line.",
        from: [
          {
            who: "Biblical Archaeology Society staff, Bible History Daily",
            url: "https://www.biblicalarchaeology.org/daily/biblical-artifacts/the-tel-dan-inscription-the-first-historical-evidence-of-the-king-david-bible-story/",
          },
        ],
      },
      live: {
        try: "Write down where you started and one person or moment that helped bring you here. Keep it where you'll see it.",
        pray: "Tell God about something you'd like to do for Him. Then leave some quiet for what He has done for you.",
      },
    },
    at: "PSA.18",
    think: [
      { about: "Music", ask: "If someone made a list of the songs of your life, what would be on it?" },
      { about: "At work", ask: "Saul grew jealous of the person who helped him. How do you handle it when someone else shines?" },
    ],
    title: "Songs from hiding places",
    verse: "2",
    quote: "The LORD is my rock, my fortress, and my deliverer.",
    read: "David is a shepherd, a soldier, a fugitive and a king. He does brave things and terrible things. All along the way he writes songs, and he says to God whatever he is feeling.",
    reflect: "What feeling do you find hardest to bring to God?",
  },
  solomon: {
    focus: {
      heading: "Along the way",
      at: "1KI.8",
      verses: "22-30",
      title: "A house that can't hold Him",
      quote: "But will God indeed dwell upon the earth?",
      read: "The temple is finished after seven years of work. Solomon stands in front of everyone and spreads out his hands. He could have talked about the cedar and the gold. He asks a question instead, and answers it himself: even the highest heaven can't contain God. So he asks for something smaller. Look this way, and listen when we pray.",
      asks: [
        ["A way in", "Is there a building, a room or a spot outdoors where you find it easier to pray? What is it about that place?"],
        [
          "Then and now",
          "The temple in Syria pictured a god with giant feet, stepping inside. Set that beside verse 27. What was familiar about Solomon's temple in its own time, and what was different?",
        ],
        [
          "Connect it",
          "Read 1 Kings 8:41–43 and Acts 17:24–25. Whom does Solomon expect to come and pray? What does Paul say that Solomon had already seen?",
        ],
        ["Pull it together", "If God can't be contained, why build Him a house at all? Use something from Solomon's prayer in your answer."],
      ],
      outside: {
        before: 2,
        title: "Giant footprints",
        read: "At 'Ain Dara in Syria, archaeologists found a temple built around 1300 BC with a plan much like Solomon's: a porch with two columns, a main hall and a raised inner room. Footprints about three feet long are carved into the stone floor, one after another, as if a god had walked in.",
        more: "Monson counted more than 30 things the two temples share. Both stood on a high platform at the top of their city, had rooms along three sides, and were decorated with cherubim, flowers and patterns. No one can dig on the Temple Mount in Jerusalem, so buildings like this one help people picture what 1 Kings describes.",
        by: "The article draws on the work of John Monson, who compared the two buildings closely.",
        from: [
          {
            who: "Biblical Archaeology Society staff, Bible History Daily, June 2025",
            url: "https://www.biblicalarchaeology.org/daily/biblical-sites-places/temple-at-jerusalem/searching-for-the-temple-of-king-solomon/",
          },
        ],
      },
      live: {
        try: "Choose a place to pray this week, even a chair by a window. Go back to it on three different days.",
        pray: "Open your hands, as Solomon did, and ask God to hear one thing that's on your mind.",
      },
    },
    at: "1KI.3",
    think: [
      { about: "Everyday life", ask: "If you could ask for one thing tonight, what would it be?" },
      { about: "With others", ask: "Who is the wisest person you know? What makes them wise?" },
    ],
    title: "Ask for anything",
    verse: "9",
    quote: "Therefore give Your servant an understanding heart to judge Your people and to discern between good and evil.",
    read: "God tells Solomon to ask for whatever he wants, and he asks for wisdom. He builds the temple and is known everywhere for being wise. In later years his heart is turned away. The Bible tells us both.",
    reflect: "Is there a difference between knowing what is wise and doing it? Where do you see that in yourself?",
  },
  divided: {
    focus: {
      heading: "Along the way",
      at: "1KI.12",
      verses: "1-20",
      title: "Three days to answer",
      quote: "Your father put a heavy yoke on us.",
      read: "Solomon built a great deal, and people carried it on their backs. Now he's gone, and they ask his son for a lighter load. Rehoboam takes three days. The older men tell him to serve the people and speak kindly. The friends he grew up with tell him to sound tough. By the end of the chapter, one nation has become two.",
      asks: [
        ["A way in", "When you have a hard decision to make, whom do you ask first? Why that person?"],
        [
          "Then and now",
          "Those bits of pottery show what was sent up to the capital. What do people today hand over to those in charge, and what makes a load feel fair or too heavy?",
        ],
        [
          "Connect it",
          "Compare the older men's advice in verse 7 with what Jesus tells His disciples in Mark 10:42–45. What do they agree on? Where does Jesus go further?",
        ],
        [
          "Pull it together",
          "Rehoboam listened to advice, and it still went wrong. From this chapter, how would you tell good advice from advice you simply like hearing?",
        ],
      ],
      outside: {
        before: 2,
        title: "A pile of old receipts",
        read: "In 1910, archaeologists at Samaria, the northern kingdom's capital, found more than 100 pieces of broken pottery with writing on them. They're delivery notes from the 700s BC, long after Rehoboam: wine and olive oil, the district and family it came from, and the year. In 2020, researchers used computers to study the handwriting and found only two writers.",
        more: "The team taught a computer to compare the shapes of the letters, such as the angle of each stroke. If both writers worked in the capital, says archaeologist Israel Finkelstein, it points to palace officials keeping track of what came in when the kingdom was at its richest. The researchers think that in those days writing belonged mostly to the royal court.",
        by: "The researchers, from Tel Aviv University, came from mathematics, physics and archaeology.",
        from: [
          {
            who: "Amanda Borschel-Dan, The Times of Israel, January 22, 2020",
            url: "https://www.timesofisrael.com/illiterate-israelites-hi-tech-review-of-ancient-sherds-suggests-few-scribes/",
          },
        ],
      },
      live: {
        try: "Ask someone who works with you or lives with you, “What could I do to make this easier?” Then listen to the whole answer.",
        pray: "Ask God for one person who will tell you the truth kindly, and for the patience to hear them.",
      },
    },
    at: "HOS.11",
    think: [
      { about: "Family", ask: "What pulls families or friends apart? What has brought yours back together?" },
      { about: "With others", ask: "Is there someone who can tell you a hard truth and you'll still listen? Why that person?" },
    ],
    title: "Cords of kindness",
    verse: "4",
    quote: "I led them with cords of kindness, with ropes of love; I lifted the yoke from their necks and bent down to feed them.",
    read: "One kingdom becomes two. Prophets come from farms and from cities, and some of what they say is hard to hear. In the middle of the warnings there are words like these, about a parent bending down to feed a child.",
    reflect: "Who has led you with kindness when they could have used force?",
  },
  "last-kings": {
    focus: {
      heading: "Along the way",
      at: "2KI.19",
      verses: "9-20",
      title: "A letter laid open",
      quote: "spread it out before the LORD",
      read: "Assyria has taken every walled town in Judah, and Jerusalem is next. A letter comes: your God won't save you, and no one else's did. Hezekiah reads it, carries it to the temple and lays it out before God. He doesn't pretend the letter is wrong about the other nations. He asks for help.",
      asks: [
        ["A way in", "What news or message have you had to read twice because it frightened you? What did you do with it?"],
        [
          "Then and now",
          "We have both sides of this story. Compare Sennacherib's account with 2 Kings 18:13–16 and 19:35–36. Where do they agree? What does each one leave out?",
        ],
        [
          "Connect it",
          "In 2 Kings 18:28–35 the Assyrian spokesman gives reasons to give up. Which of them would have worked on you? How does Hezekiah's prayer answer them?",
        ],
        [
          "Pull it together",
          "Hezekiah gives a reason for his request in verse 19. What is it? How might a reason like that change the way a person prays when they're afraid?",
        ],
      ],
      outside: {
        before: 2,
        title: "Like a bird in a cage",
        read: "King Sennacherib of Assyria had his own version written down. He says he shut Hezekiah up in Jerusalem “like a bird in a cage,” and he lists the gold and silver Hezekiah sent him. He doesn't say that he took the city.",
        more: "Sennacherib says he took 46 of Hezekiah's walled cities. Both accounts mention 30 talents of gold, but the Bible says 300 talents of silver and the king says 800. Why did the army leave? The Bible says that the angel of the Lord struck the camp. Spar adds that a new revolt in Babylonia may have called the king away, and says that what happened that night “is not clear.”",
        by: "Ira Spar studies the writings of ancient Assyria at The Metropolitan Museum of Art.",
        from: [
          {
            who: "Ira Spar, The Metropolitan Museum of Art, November 24, 2014",
            url: "https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/sennacherib-and-jerusalem",
          },
        ],
      },
      live: {
        try: "Take a worry that's on paper or on your phone: a bill, a letter, a message. Put it on the table in front of you and pray before you answer it.",
        pray: "Tell God what the message says, in plain words. Then tell Him what you're asking for.",
      },
    },
    at: "LAM.3",
    think: [
      { about: "Hard times", ask: "What do people usually say to someone who has lost something? What really helps?" },
      { about: "Everyday life", ask: "What do your mornings look like? What would you like the first few minutes to be?" },
    ],
    title: "New every morning",
    verse: "22-23",
    quote:
      "Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!",
    read: "Jerusalem falls. Lamentations walks through the ruins and does not look away. Right in the middle of the book, among the tears, the writer calls something to mind that gives him hope.",
    reflect: "What do you call to mind when you need hope?",
  },
  exile: {
    focus: {
      heading: "Along the way",
      at: "DAN.1",
      verses: "1-21",
      title: "New names, new city",
      quote: "But Daniel made up his mind that he would not defile himself with the king’s food or wine.",
      read: "Babylon has taken the best young men of Judah and set out to make them its own. They get new names, a new language, new books and food from the king's table. Daniel learns the language and answers to the name. At the food, he stops. Even then he asks politely, and he offers a test. He'll be in that city for the rest of his working life.",
      asks: [
        ["A way in", "What would you miss first if you had to start over in a country you didn't choose?"],
        [
          "Think it through",
          "Daniel accepts some of what Babylon gives him and refuses one thing. What do you notice about where he draws the line, and how he goes about it?",
        ],
        [
          "Connect it",
          "Read Jeremiah 29:4–7, a letter to people taken to Babylon. How do Daniel and the families in the tablets fit with what it tells them to do? What might have been hard about hearing it?",
        ],
        ["Pull it together", "How can someone belong to a place, work for its good, and still not be shaped by it? Where do you face that yourself?"],
      ],
      outside: {
        before: 3,
        title: "The ones who stayed",
        read: "Clay tablets from Babylonia show Judean families living there long after the exile began. A new study led by Tova Ganzel looks at why many stayed when they could have gone home. Some had land and property to pass on to their children. Even so, many still owed the state taxes and labor.",
        more: "The tablets are everyday paperwork: land agreements, taxes, marriages and inheritances. One Judean managed a canal. Life in Babylonia could be steadier than life for those who went back to Judah, though it wasn't fully free. Ganzel also reminds readers that the Bible's books from this time were written to speak about faith, not to record daily life the way the tablets do.",
        by: "Tova Ganzel teaches at Bar-Ilan University in Israel. The study is in the Journal of Hebrew Scriptures.",
        from: [
          {
            who: "Nisha Zahid, Greek Reporter, November 20, 2026",
            url: "https://greekreporter.com/2026/11/20/new-study-ancient-judeans-persian-rule/",
          },
        ],
      },
      live: {
        try: "Do one good thing for the place where you live, even if it has never quite felt like home.",
        pray: "Pray for your town by name. Then ask God to show you the one thing you shouldn't give up.",
      },
    },
    at: "ISA.43",
    think: [
      { about: "Everyday life", ask: "Where have you felt far from home, even if you hadn't moved?" },
      { about: "At work or school", ask: "Daniel served a foreign king well and kept his faith. What makes that hard to do?" },
    ],
    title: "Through",
    verse: "2",
    quote: "When you pass through the waters, I will be with you",
    read: "Everything familiar is gone: home, temple and king. Yet Ezekiel sees God's glory by a river in Babylon, and Daniel goes on praying. The promise here isn't a way around the water. It's company in it.",
    reflect: "What are you going through that you'd rather go around?",
  },
  return: {
    focus: {
      heading: "Along the way",
      at: "EZR.3",
      verses: "8-13",
      title: "One sound, two feelings",
      quote: "The people could not distinguish the shouts of joy from the sound of weeping",
      read: "The first temple has been gone for about fifty years. Now a small group has come home, and the foundation of a new one is down. The trumpets play. Younger people, who never saw the old temple, shout for joy. Many of the oldest people, who did, weep out loud. Nobody tells either group to stop.",
      asks: [
        ["A way in", "Have you ever gone back to a place that had changed? What did you feel first?"],
        [
          "Think it through",
          "Ezra tells us that the old people wept, but not why. What reasons can you think of? Which ones fit best with verses 11 to 13?",
        ],
        [
          "Connect it",
          "The carpenters in Paris had the old measurements to follow, and could make the roof the same again. Read Haggai 2:3–9. What does God say to people whose new building will never look like the old one?",
        ],
        [
          "Pull it together",
          "When something precious is lost, when is it right to rebuild it as it was, and when is it time for something new? How would you decide?",
        ],
      ],
      outside: {
        before: 3,
        title: "A roof made twice",
        read: "Fire destroyed most of the oak roof frame of Notre-Dame in Paris in 2019. More than 60 carpenters made it again, with about 1,300 oaks and hand axes, following measurements taken before the fire. Desmonts, from the family firm that shared the work, remembered everyone gathered around something “bigger than all of us.”",
        more: "The builders looked for oaks as close as they could find to those used in the 1200s, and had axes made for the job. Computers helped them plan, but they shaped the wood by hand, which Loïc said put “the hand and the person at the heart of the work.” When the frame was up, they set a bouquet of flowers on top, as carpenters have long done.",
        by: "Two French carpentry firms shared the work. One is run by a father and son, Rémy and Loïc Desmonts.",
        from: [
          {
            who: "Hannah McGivern, The Art Newspaper, December 2, 2024",
            url: "https://theartnewspaper.com/2024/12/02/green-wood-axes-and-oaks-how-ancient-skills-helped-to-raise-notre-dames-new-roof",
          },
        ],
      },
      live: {
        try: "Ask someone older what they miss, and someone younger what they're excited about. Just listen.",
        pray: "Bring God something you've lost and something you're glad about, both in the same prayer.",
      },
    },
    at: "EZR.3",
    think: [
      { about: "Everyday life", ask: "When have you felt glad and sad at the very same moment?" },
      { about: "With others", ask: "What have you had to rebuild: a home, a habit, a friendship? Who helped?" },
    ],
    title: "Weeping and shouting",
    verse: "12",
    quote:
      "But many of the older priests, Levites, and family heads who had seen the first temple wept loudly when they saw the foundation of this temple. Still, many others shouted joyfully.",
    read: "The exiles come home to a great deal of rubble. When the new foundation is laid, some people cry and some cheer. The next verse says that nobody could tell the two sounds apart.",
    reflect: "What small beginning in your life deserves a cheer?",
  },
  jesus: {
    focus: {
      heading: "Look closely",
      at: "LUK.19",
      verses: "1-10",
      title: "What love did next",
      quote: "if I have cheated anyone, I will repay it fourfold",
      read: "Jesus once said that everything hangs on two commandments: love God, and love your neighbor. Luke doesn't use those words here. He shows us a rich man running, climbing, hurrying down, and then standing up to speak. Follow what Zacchaeus does with his feet, his house and his money, and see where the two commandments turn up.",
      asks: [
        ["What does it say?", "List everything Zacchaeus does, from verse 3 to verse 8. Where does the turning point come, as you read it?"],
        [
          "What does it mean?",
          "Which of his actions show love for God, and which show love for his neighbors? Are there any you can't put in only one list?",
        ],
        [
          "Connect it",
          "Compare Zacchaeus with the rich ruler in Luke 18:18–27, one chapter earlier. Both are wealthy, and both want something from Jesus. What does each one do next? What do you think made the difference?",
        ],
        [
          "Pull it together",
          "Think of two people who served God from another place in life: a king, a servant, a prisoner. What pattern do all three share? Where do you see it in your own life, or not yet?",
        ],
      ],
      outside: {
        before: 2,
        title: "More than he owed",
        read: "Writer Robin Gallaher Branch says that tax collectors were accused of cheating and widely seen as traitors. The Law asked a person who had cheated to pay it back with something added. Zacchaeus, she writes, promises to do more than that.",
        more: "Branch looks at the crowd too. The people wouldn't let Zacchaeus through, and they grumbled when Jesus went to his house. She notices the word “must” in what Jesus tells him: “I must stay at your house today.” She also wonders whether Zacchaeus hoped to win back his place among his neighbors. Luke doesn't tell us what they thought afterward.",
        by: "Robin Gallaher Branch teaches at Christian Brothers University in Memphis and has a doctorate in Hebrew studies.",
        from: [
          {
            who: "Robin Gallaher Branch, Bible History Daily, December 9, 2022",
            url: "https://www.biblicalarchaeology.org/daily/people-cultures-in-the-bible/people-in-the-bible/making-amends/",
          },
        ],
      },
      live: {
        try: "Is there something small you could put right: a debt, a promise, an apology? Do a little more than you owe.",
        pray: "Ask God to show you one way to love Him this week by loving someone near you.",
      },
    },
    at: "LUK.19",
    think: [
      { about: "Everyday life", ask: "Which person who met Jesus would you most like to have been standing next to?" },
      { about: "With others", ask: "Jesus notices people. Who around you might be hoping someone will notice them?" },
    ],
    title: "Looking for people",
    verse: "10",
    quote: "For the Son of Man came to seek and to save the lost.",
    read: "Four writers tell of the same Jesus. He stops for people others walk past: a blind man by the road, a woman at a well, a tax collector up in a tree. This line is about that tax collector, Zacchaeus.",
    reflect: "If Jesus asked you, “What do you want Me to do for you?”, what would you say?",
    parts: [
      {
        at: "MAT.4",
        verses: "18-25",
        title: "In the middle of a workday",
        quote: "And at once they left their nets and followed Him.",
        read: "Jesus finds His first followers at work. Two are fishing, and two are mending nets with their father. He doesn't ask for their references. He says to come, and tells them that what they know how to do will be useful.",
        asks: [
          "What skill from your work or home could be useful to God in a way you haven't thought of?",
          "What would be hardest for you to put down?",
        ],
      },
      {
        at: "MRK.10",
        verses: "46-52",
        title: "He stopped",
        quote: "“What do you want Me to do for you?” Jesus asked.",
        read: "A blind man shouts from the side of the road, and people tell him to be quiet. He shouts louder. Jesus stops, with the whole crowd around Him, and asks a question. The answer looks obvious. He lets Bartimaeus say it for himself.",
        asks: [
          "When have you been told to be quiet about something that mattered? What did you do?",
          "Whom do you help without asking what they want? What might they tell you?",
        ],
      },
      {
        at: "LUK.19",
        verses: "1-10",
        title: "Dinner at Zacchaeus's house",
        quote: "Zacchaeus, hurry down, for I must stay at your house today.",
        read: "Nobody likes Zacchaeus, and some of them have good reasons. Jesus calls him by name and invites Himself over before Zacchaeus has promised to change anything. By the end of the visit he is giving money away.",
        asks: [
          "What do you think happened inside Zacchaeus between the tree and the table?",
          "Who would your friends be surprised to see at your table?",
        ],
      },
      {
        at: "JHN.20",
        verses: "24-31",
        title: "Eight days of waiting",
        quote: "Peace be with you.",
        read: "Thomas wasn't there, and he won't pretend. For eight days he stays with friends who are sure while he is not. Then Jesus comes, and offers him just what he had asked for. John says he wrote all this down for people who weren't there either.",
        asks: [
          "What would you like to ask to see for yourself?",
          "The others kept a place for Thomas. Where can you say “I'm not sure” and still belong?",
        ],
      },
    ],
    then: {
      title: "A boat in the mud",
      read: "In 1986 a drought lowered the Sea of Galilee, and two fishermen, the brothers Moshe and Yuval Lufan, saw the shape of a boat in the mud. It turned out to be about two thousand years old, from around the time of Jesus. It's roughly 27 feet long, with room for four rowers and a mast for a sail.\nIt was built from ten kinds of wood, perhaps because it was patched so many times. Nobody can say whose it was. But it's the kind of boat that Peter, Andrew, James and John would have known.",
      from: [{ who: "Wikipedia: Sea of Galilee Boat", url: "https://en.wikipedia.org/wiki/Sea_of_Galilee_Boat" }],
    },
    today: {
      title: "The lady at the hot dog stand",
      read: "When Gillian Sandstrom went back to school in Toronto, she felt out of place. Every day she passed a woman who sold hot dogs. She never bought one, but the two of them smiled and waved. “I felt better after seeing her,” she said, “and worse if she wasn't there.”\nShe became a psychologist and studied it. In Vancouver, coffee shop customers who chatted with the person serving them felt happier, and more as if they belonged, than those who kept it quick.\nJesus kept stopping for people on His way to somewhere else.",
      from: [
        {
          who: "NPR, August 23, 2023",
          url: "https://www.npr.org/sections/goatsandsoda/2023/08/23/1193148718/why-a-strangers-hello-can-do-more-than-just-brighten-your-day",
        },
      ],
      ask: "Who do you pass every day and hardly know? What could you say tomorrow?",
    },
    live: {
      try: "Once a day this week, stop for someone. Learn a name, or ask a question and wait for the answer.",
      pray: "Imagine Jesus asking you, “What do you want Me to do for you?” Tell Him.",
    },
  },
  church: {
    at: "ACT.4",
    think: [
      { about: "Everyday life", ask: "What good news did you last want to tell someone right away?" },
      {
        about: "With others",
        ask: "People who would never have eaten together became one family. Who is different from you that you've come to love?",
      },
    ],
    title: "They couldn't keep it in",
    verse: "20",
    quote: "For we cannot stop speaking about what we have seen and heard.",
    read: "A frightened group in Jerusalem becomes a family spread across an empire. It happens in houses and marketplaces, on ships and in jail. They argue sometimes, and they write letters to work things out.",
    reflect: "What have you seen or heard yourself that you'd want to pass on?",
  },
  "last-letters": {
    at: "2TI.4",
    think: [
      { about: "Letters", ask: "Do you have a letter or a message you've kept for years? What does it say?" },
      { about: "Everyday life", ask: "What part of your race are you in: starting, the long middle, or near the end of something?" },
    ],
    title: "Near the finish",
    verse: "7",
    quote: "I have fought the good fight, I have finished the race, I have kept the faith.",
    read: "Many of these letters come from people who are in prison or growing old. They write about joy, warn about trouble and ask for ordinary things. Paul wants his cloak and his books, and he hopes that Timothy can come before winter.",
    reflect: "What would you like to be able to say when you look back?",
  },
  end: {
    at: "REV.22",
    think: [
      { about: "Everyday life", ask: "Which picture in this book stays with you the longest?" },
      { about: "Music", ask: "People in Revelation keep breaking into song. When do you sing?" },
    ],
    title: "Come",
    verse: "20",
    quote: "Amen. Come, Lord Jesus!",
    read: "Revelation is full of beasts, bowls and trumpets, and careful readers understand them in different ways. It was sent to real churches facing hard days. It ends with a river, a tree of life and an invitation to come.",
    reflect: "How would today look different if you kept the end of the story in mind?",
  },
  law: {
    focus: {
      heading: "Look closely",
      at: "GEN.18",
      verses: "1-8",
      title: "He ran to meet them",
      quote: "When he saw them, he ran from the entrance of his tent to meet them and bowed low to the ground.",
      read: "Genesis 15 to 18 covers many years of Abraham's life. God shows him the stars and promises him a family that is just as hard to count. God makes a covenant with him, and gives him and Sarah new names. In between, he and Sarah try to get a child their own way, and people are hurt.\nThen comes an ordinary afternoon. Abraham is ninety-nine years old, and he is sitting at the door of his tent in the hottest part of the day. He looks up and sees three men. The chapter has already told us that this is the LORD coming to visit him. It doesn't tell us how much of that Abraham understands when he first sees them.\nWhat he does next is worth reading slowly. Count the verbs. He runs, he bows, he hurries, and he has other people hurrying, too. He offers his guests “a bit of bread,” and then he serves them a feast. As you read, ask what loving God and loving your neighbor look like in one afternoon.",
      asks: [
        ["Look closely", "Read Genesis 18:1–8. What does Abraham do for his guests that he didn't have to do?"],
        ["What it means", "What do his actions say about how he sees these three men?"],
        ["Think it through", "What does being in a hurry do to the way you see other people?"],
        ["Compare", "What do Abraham and the Samaritan both do when they see someone on the road?"],
        ["Your own life", "Who is close by this week that you could stop for?"],
        [
          "Pull it together",
          "How can serving a person be a way of loving God?",
          "Jesus put the two commandments side by side, and in this chapter they happen at the same table.",
        ],
      ],
      outside: {
        before: 3,
        title: "Late for a talk on kindness",
        read: "In a study from 1973, two psychologists, John Darley and Daniel Batson, tested students at a seminary, a school for ministers. Many of them were getting ready to give a talk on the Good Samaritan. They were sent, one at a time, to another building. On the way, each student passed a man slumped over, coughing and groaning. He was part of the study.",
        more: "The researchers had told some students that they were early, and others that they were already late. Of those who had time to spare, about six in ten stopped to help the man. Of those who were late, only one in ten did.\nSome of them were on their way to teach that very story. What made the difference wasn't how religious they were. It was how rushed they were. That doesn't mean that the students didn't care. It means that a hurry can shrink what we see, until the person in front of us is only in the way. Abraham hurried, too. But he was hurrying toward people, not past them.",
        by: "John Darley and Daniel Batson were social psychologists. Their study is still taught today.",
        from: [
          {
            who: "SPARQ, Stanford University, on the 1973 study",
            url: "https://sparq.stanford.edu/solutions/take-time-be-good-samaritan",
          },
          {
            who: "Glenn Geher, Psychology Today, March 2017",
            url: "https://www.psychologytoday.com/us/blog/darwins-subterranean-world/201703/my-favorite-psychology-study",
          },
        ],
      },
      connect: {
        before: 4,
        at: "LUK.10",
        verses: "25-37",
        title: "The one who stopped",
        read: "A man who knows the Law asks Jesus how to have eternal life. Together they come to the two great commandments: love God with everything you have, and love your neighbor as yourself. Then the man asks, “And who is my neighbor?”\nJesus answers with a story. A traveler has been robbed, beaten, and left half dead. A priest sees him and passes by on the other side, and so does a Levite. Then a Samaritan comes. Jews and Samaritans didn't get along. But he goes to the man, bandages him, takes him to an inn, and pays for his care. “Go and do likewise,” Jesus says.",
      },
      side: {
        before: 5,
        title: "Passing by, or going to",
        read: "In Jesus' story, all three travelers see the same man. Two of them keep going. Jesus doesn't tell us why, and maybe they had reasons that sounded good to them. The Samaritan goes over to him.\nThat is the better response, and it's the one that Abraham shows as well. Neither of them waits to be asked. Neither one finds out first if the person deserves it. Each gives more than anyone would have expected, and each uses his own time, his own food or his own money to do it.\nThis is what the great commandments look like when they get up and walk. Love sees a person, and then it moves toward them.",
      },
      live: {
        try: "Leave ten minutes early for something this week. Use the time for whoever you meet.",
        pray: "Ask God to slow you down enough to see the person He has put in front of you.",
      },
      was: [
        "Make two short lists: what Abraham does, and what Sarah does. What do you notice when you put them side by side?",
        "Abraham laughed at this promise, too (Genesis 17:17). Which of these two writers do you think fits his laugh, and which fits Sarah's? What in the text supports you?",
        "“Is anything too difficult for the LORD?” Which story in these five books would you use to answer? Is there one that makes the question harder?",
        "The baby will be named Isaac, which means “he laughs.” With that in mind, how would you describe the way God treats Sarah here?",
      ],
    },
    at: "DEU.6",
    think: [
      { about: "At home", ask: "Where do the best talks happen in your family: the car, the kitchen, bedtime?" },
      { about: "Everyday life", ask: "Which story in these books did you hear first? Who told you?" },
    ],
    title: "On the road and at the table",
    verse: "6-7",
    quote: "These words I am commanding you today are to be upon your hearts. And you shall teach them diligently to your children",
    read: "Five books hold creation, a family, a rescue, laws and a long walk. Near the end, Moses tells parents to talk about it all at home, on the road, at bedtime and in the morning. Ordinary times.",
    reflect: "What do you hope is written on your own heart?",
    parts: [
      {
        at: "EXO.20",
        verses: "1-17",
        title: "Ten words for free people",
        quote: "I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.",
        read: "The commandments open with a rescue. These ten lines are for people who have just been set free and need to know how to stay that way. Some are about God, and some are about neighbors. One gives everyone a day off, even the animals.",
        asks: [
          "Which of the ten do you think about least? What happens if you stay on that one for a minute?",
          "What does your day of rest look like now? What would you like it to look like?",
        ],
      },
      {
        at: "LEV.25",
        verses: "8-17",
        title: "A fresh start on the calendar",
        quote: "consecrate the fiftieth year and proclaim liberty in the land for all its inhabitants",
        read: "Life goes wrong for people. Crops fail, debts grow, and land is sold. So the Law puts a new beginning on the calendar. Every fiftieth year a horn sounds, and families go home to their own land. The Bible doesn't tell us how often it was really done.",
        asks: [
          "If a horn sounded tomorrow and you could start fresh in one thing, what would it be?",
          "Is there anyone you could give a fresh start to?",
        ],
      },
      {
        at: "DEU.6",
        verses: "4-9",
        title: "All your heart",
        quote: "Hear, O Israel: The LORD our God, the LORD is One.",
        read: "Jewish people have prayed these words morning and evening for many centuries. Jesus called the next line the greatest commandment. It asks for heart, soul and strength, and then for something small: talk about it at home and on the road.",
        asks: [
          "What do you love with all your heart? How can someone tell?",
          "What is written on the walls, the fridge or the phone screens in your home? What does it say about you?",
        ],
      },
      {
        at: "DEU.30",
        verses: "11-20",
        title: "Near enough to do",
        quote: "But the word is very near you; it is in your mouth and in your heart, so that you may obey it.",
        read: "Moses is an old man, and this is close to the last thing he says. You don't have to climb to heaven for this, or cross the sea. It's near you. Then he sets out two roads and pleads with them, like a parent at the door, to choose life.",
        asks: [
          "What good thing do you already know to do, without needing any more information?",
          "What does “choose life” mean on an ordinary weekday?",
        ],
      },
    ],
    then: {
      title: "Laws on a black stone",
      read: "Israel wasn't the first people to write down laws. In the Louvre, in Paris, stands a black stone more than seven feet tall, carved in Babylon around 1750 BC. It holds 282 judgments of King Hammurabi about family, property, trade and work. At the top he stands in front of the sun god, who hands him the signs of power.\nSome of them, such as an eye for an eye, will sound familiar to readers of Exodus. The setting is different. On that stone, a king is shown receiving power. In Exodus, God speaks to a whole people He has just brought out of slavery.",
      from: [
        { who: "The Louvre", url: "https://www.louvre.fr/en/the-code-of-hammurabi" },
        { who: "History.com", url: "https://www.history.com/articles/hammurabi" },
      ],
    },
    today: {
      title: "A line from Leviticus on a bell",
      read: "In 1751 the Pennsylvania Assembly ordered a bell for its State House. The words chosen for it came from Leviticus 25: “Proclaim Liberty Throughout All the Land Unto All the Inhabitants thereof.” For many years it was simply the State House bell.\nMillions of people in that land were still enslaved. Those working to end slavery read the words on the bell and took hold of them. In 1835 one of their papers, the Anti-Slavery Record, called it the Liberty Bell, and in time everyone did.",
      from: [{ who: "National Park Service", url: "https://www.nps.gov/inde/learn/historyculture/stories-libertybell.htm" }],
      ask: "“All the inhabitants.” Who might be left out of good things where you live? What would it take to include them?",
    },
    live: {
      try: "Choose one evening this week to put work and phones away. Notice what fills the space.",
      pray: "Pray Deuteronomy 6:5 slowly, one phrase at a time: heart, soul, strength. Stop at the one that catches.",
    },
  },
  history: {
    focus: {
      heading: "Look closely",
      at: "1SA.17",
      verses: "32-50",
      title: "Five smooth stones",
      quote: "I cannot walk in these",
      read: "Many of us have known this story since we were small, so it's easy to skip the details. Read it slowly this time. Watch what each person looks at. Saul sees a boy. Goliath sees a stick. David talks about lions and bears, takes off the king's armor, and stops at a brook on the way.",
      asks: [
        ["What does it say?", "What does David say he is counting on? List his reasons from verses 34 to 37 and 45 to 47. Which one does he repeat?"],
        ["What does it mean?", "Gladwell says David had the better weapon. Which details in the chapter support him? Which ones does he leave out?"],
        [
          "Connect it",
          "David trusts God and also picks his stones with care. Nehemiah's builders pray and post a guard (Nehemiah 4:9). How do trust and preparation fit together in these stories?",
        ],
        [
          "Pull it together",
          "If you told this story to a child in three sentences, what would the last one be? What in the text made you choose it?",
        ],
      ],
      outside: {
        before: 2,
        title: "Was David the underdog?",
        read: "The writer Malcolm Gladwell thinks we have the story backward. A sling in trained hands, he says, was a devastating weapon and not a child's toy, and Goliath's great size was also his weakness. Once David decided to use his sling, he wasn't the underdog any more.",
        more: "What makes someone look strong, Gladwell says, can also be what holds them back. If we count only size and resources, we expect the big one to win every time. He thinks we love stories about underdogs because they give hope to everyone who isn't on top. And he says that trying something when the odds look bad is really a way of acting on faith.",
        by: "Malcolm Gladwell is a writer. This interview is about his book David and Goliath.",
        from: [
          {
            who: "Malcolm Gladwell, interviewed on the TED Blog, September 2013",
            url: "https://www.ted.com/blog/david-goliath-and-the-underdog-a-qa-with-malcolm-gladwell/",
          },
        ],
      },
      live: {
        try: "Name one thing you're already good at that could help with a problem you're facing. Use it this week.",
        pray: "Tell God what looks too big. Then remember one “lion or bear” He has already helped you with.",
      },
    },
    at: "1CH.16",
    think: [
      { about: "Family", ask: "What is one hard chapter in your family's history, and one good one?" },
      { about: "At work", ask: "These books have good leaders and poor ones. What makes someone worth following?" },
    ],
    title: "Good years and bad",
    verse: "34",
    quote: "Give thanks to the LORD, for He is good; His loving devotion endures forever.",
    read: "Twelve books and hundreds of years: judges, kings, a kingdom split, a city lost and a city rebuilt. This line of thanks is sung in good times, and sung again when the people come home and start over (Ezra 3:11).",
    reflect: "What are you thankful for that lasted through a hard time?",
  },
  poetry: {
    focus: {
      heading: "Look closely",
      at: "JOB.2",
      verses: "7-13",
      title: "Seven days without a word",
      quote: "no one spoke a word to him",
      read: "Job has lost nearly everything, and now his health is gone too. Three friends leave home, meet up and travel to him. They hardly know him when they see him. They cry, tear their robes and sit down on the ground. They stay a whole week without talking. In the chapters that follow, they'll say a great deal.",
      asks: [
        ["What does it say?", "List everything the friends do in verses 11 to 13. Which one would have meant the most to you?"],
        [
          "What does it mean?",
          "The study found that hearing from someone means more than the sender expects. What might keep people away from a friend in pain? What got these three to go?",
        ],
        [
          "Connect it",
          "Read Job 4:1–8, where Eliphaz finally speaks, and Job 42:7. What changes between the silence and the speech? What does God say about it?",
        ],
        [
          "Pull it together",
          "From these passages, what would you tell someone who asked, “What should I say to a friend who's suffering?” Which verse would you point to?",
        ],
      ],
      outside: {
        before: 2,
        title: "It means more than you think",
        read: "Peggy Liu of the University of Pittsburgh and her colleagues ran experiments with more than 5,900 people. Those who reached out to someone kept underestimating how much it was appreciated. The more of a surprise it was, the more it meant.",
        more: "The messages were small: a short note, sometimes with a little gift, to a friend the person hadn't been in touch with for a while. Liu knows what it's like to hesitate. The thing to remember then, Liu says, is how glad we would be if that friend wrote first, and that the friend may be holding back for the same reason.",
        by: "Peggy Liu, of the University of Pittsburgh, led the research with three other scholars.",
        from: [
          {
            who: "American Psychological Association, July 11, 2022",
            url: "https://www.apa.org/news/press/releases/2022/07/friends-enjoy-being-reached",
          },
        ],
      },
      live: {
        try: "Reach out to one person who's having a hard time. You don't need the right words.",
        pray: "Sit quietly with God for two minutes before you say anything. Then pray for one person who is hurting.",
      },
    },
    at: "PSA.62",
    think: [
      { about: "Everyday life", ask: "Which of these five sounds most like how you've felt lately?" },
      { about: "Music and poems", ask: "What song, poem or saying has put your own feelings into words?" },
    ],
    title: "Pour it out",
    verse: "8",
    quote: "Trust in Him at all times, O people; pour out your hearts before Him.",
    read: "These books have more feeling than story. Job asks why. The Psalms sing and weep. Proverbs gives advice, Ecclesiastes wonders, and the Song of Songs is in love. All of it is in the Bible.",
    reflect: "What would you pour out today if you had nobody to impress?",
  },
  "major-prophets": {
    focus: {
      heading: "Look closely",
      at: "JER.29",
      verses: "1-14",
      title: "A letter to people far from home",
      quote: "Build houses and settle down.",
      read: "One line of this chapter is on mugs, cards and graduation gifts. It comes from a letter. The people opening it had been marched to Babylon, and other prophets were telling them they'd be home soon. Jeremiah tells them to plant gardens, raise families and pray for the city. The good promise is real, and it's seventy years long.",
      asks: [
        ["What does it say?", "Make a list of what God tells the exiles to do in verses 5 to 7. Which one would have been the hardest to hear?"],
        ["What does it mean?", "Read verse 11 alone, and then read it after verse 10. What changes for you? What stays the same?"],
        [
          "Connect it",
          "In Jeremiah 28:1–4, Hananiah promises everyone home in two years. Compare his message with this letter. Why might people have liked his better? What does Jeremiah's give them that his doesn't?",
        ],
        [
          "Pull it together",
          "Some of the people who heard this letter read would not live to see the return. What was in it for them? Use a verse to explain your answer.",
        ],
      ],
      outside: {
        before: 2,
        title: "The verse everyone looks up",
        read: "In 2018, Jeremiah 29:11 was the most-read verse on the website Bible Gateway. Christianity Today reported that it or John 3:16 had topped that list every year. The magazine also noted that many people think the verse is often misunderstood.",
        more: "Another Bible app, YouVersion, counted what people shared and saved that year. Its top verse was Isaiah 41:10, where God tells His people not to fear because He is with them. Joshua 1:9 came first in Brazil, Mexico, Colombia and Argentina, and 1 Peter 5:7 in India, Egypt and Iraq. Many of the verses people reach for speak to someone who is afraid or worried.",
        by: "Christianity Today is a Christian magazine. The numbers come from the Bible websites themselves.",
        from: [
          {
            who: "Christianity Today, December 10, 2018",
            url: "https://www.christianitytoday.com/2018/12/most-popular-bible-verse-2018-youversion-app-bible-gateway",
          },
        ],
      },
      live: {
        try: "Do one small thing for the place where you live now, even if you don't plan to stay.",
        pray: "Pray for your town by name (verse 7). Then tell God about something you've been waiting for.",
      },
    },
    at: "JER.31",
    think: [
      { about: "Everyday life", ask: "When has someone warned you because they cared about you?" },
      { about: "With others", ask: "Jeremiah wept for people who wouldn't listen. Whom do you hurt for?" },
    ],
    title: "Written on the heart",
    verse: "33",
    quote: "I will put My law in their minds and inscribe it on their hearts. And I will be their God, and they will be My people.",
    read: "These are long books for long, hard years. The prophets warn, weep and act things out with clay jars and yokes. Then, sometimes on the very next page, they speak of comfort and of something new.",
    reflect: "What is the difference between a rule you follow and one that has become part of you?",
  },
  "minor-prophets": {
    at: "MIC.6",
    think: [
      { about: "Everyday life", ask: "Justice, mercy, humility: which comes most easily to you? Which is a stretch?" },
      { about: "In the world", ask: "Where do you see someone acting justly right now?" },
    ],
    title: "Three short things",
    verse: "8",
    quote: "And what does the LORD require of you but to act justly, to love mercy, and to walk humbly with your God?",
    read: "Twelve small books hold a runaway, a farmer, a broken marriage, locusts, and a man who argues with God from a watchtower. Micah asks what God wants, and he answers in a single line.",
    reflect: "What would walking humbly look like in the middle of your week?",
  },
  "pauls-letters": {
    at: "ROM.15",
    think: [
      { about: "Letters", ask: "If Paul wrote to your church, family or friends, what might he thank God for? What might he bring up?" },
      { about: "With others", ask: "When were you accepted before you had earned it?" },
    ],
    title: "Dear friends",
    verse: "7",
    quote: "Accept one another, then, just as Christ accepted you, in order to bring glory to God.",
    read: "Paul's letters went to real people with real problems: quarrels, worries, money, food, what to do about each other. He writes about the deepest things there are, and then he sends greetings by name.",
    reflect: "Whose name would be on your list of greetings?",
  },
  "general-letters": {
    at: "HEB.10",
    think: [
      { about: "Sports", ask: "Has a coach, teacher or friend ever got more out of you than you thought you had? How?" },
      { about: "Everyday life", ask: "What good thing have you started that is hard to keep up?" },
    ],
    title: "Cheering each other on",
    verse: "24",
    quote: "And let us consider how to spur one another on to love and good deeds.",
    read: "Several writers send letters to tired and scattered believers. Hold on, they say. Do what you've heard. Love each other, not only in words. They write as if none of us could do this alone.",
    reflect: "Whom could you cheer on this week, and how?",
  },
  "new-creation": {
    focus: {
      heading: "The whole person",
      at: "GEN.3",
      verses: "7-13",
      title: "Coming out of hiding",
      quote: "I was afraid because I was naked; so I hid myself.",
      read: "The first four chapters of Genesis cover the beginning of the world and its first family. God makes everything and calls it very good. He gives Adam and Eve a garden to care for, and there is one tree that they are told not to eat from.\nIn chapter 3 they eat from it. They know right away that something is wrong, and you can see it in the whole person. It shows in their minds, because they are afraid. It shows in their bodies, because they cover themselves and hide among the trees. It shows in their souls, because they are hiding from God. When He asks what happened, Adam points to Eve, and Eve points to the serpent.\nMost of us know what that is like. This study is about two words for what we feel after we've done wrong: guilt and shame. People often use them as if they mean the same thing, but they can lead us in opposite directions. You'll read about two moments in the Bible, one that looks like shame and one that looks like guilt. Watch what each one leads people to do.",
      asks: [
        ["Look closely", "Read Genesis 3:7–13 again. What do Adam and Eve do after they eat the fruit?"],
        [
          "Think it through",
          "Do you hear guilt or shame in Adam's words, and why?",
          "Now go back to the garden with those two words in mind. Adam tells God, “I was afraid because I was naked; so I hid myself” (3:10).",
        ],
        ["Compare", "Adam hid from God, and Peter jumped into the water to get to Jesus. What did Peter do that Adam and Eve didn't?"],
        ["Your own life", "When you know that you've done something wrong, are you more likely to hide or to go and make it right?"],
        [
          "Pull it together",
          "How could you turn a thought like “I'm a bad person” into one that helps you heal and grow?",
          "Shame and guilt can sound alike when they're inside your own head.",
        ],
        [
          "Take a step",
          "What is one thing you could stop hiding and begin to make right?",
          "You can keep this one between you and God if you'd rather not write it down.",
        ],
      ],
      outside: {
        before: 2,
        title: "Guilt and shame are not the same",
        read: "June Tangney is a psychologist who has spent years studying what people feel after they've done something wrong. She says that there are two different feelings, and that we often mix them up. Guilt is about what we did. It says, “I did a bad thing.” Shame is about who we are. It says, “I'm a bad person.”",
        more: "Guilt tends to move us toward the person we hurt. We want to admit it, say that we're sorry, and make it right. We're also more likely to feel what they are feeling.\nShame tends to turn us in on ourselves. It hurts so much to think “I'm a horrible person” that people often don't own what they did. They get defensive, deny it, or blame someone else, and some get angry at whoever made them feel that way. So shame, which feels so much heavier, is less likely to change us. Tangney also links it with more anxiety and depression.\nShe gives an everyday example. You were thoughtless, and you hurt a friend's feelings. That doesn't have to mean that you're a terrible friend. “You can be a good person, but do a bad thing,” she says.\nHer advice is to notice when “I did a bad thing” has turned into “I'm a bad person,” and to ask a better question: “Now what can I do about it?” For some people, learning the difference comes as a relief. And some guilt isn't ours to carry. If you couldn't have known or stopped it, she says, ask yourself that, too.",
        by: "June Tangney is a psychology professor at George Mason University.",
        from: [
          {
            who: "June Tangney on Speaking of Psychology, American Psychological Association, September 2023",
            url: "https://www.apa.org/news/podcasts/speaking-of-psychology/guilt-shame",
          },
        ],
      },
      connect: {
        before: 3,
        at: "JHN.21",
        verses: "1-17",
        title: "Peter on the beach",
        read: "Peter was one of Jesus' closest friends. On the night that Jesus was arrested, Peter said three times that he didn't even know Him. Then he remembered that Jesus had told him this would happen, and “he went outside and wept bitterly” (Luke 22:62).\nJohn 21 takes place after Jesus has risen from the dead. Peter is out fishing with some of the others. When he hears that the man on the shore is Jesus, he doesn't wait for the boat. He jumps into the water. Jesus has breakfast ready for them. Then He asks Peter three times whether he loves Him, and each time He gives him work to do.",
      },
      live: {
        try: "Think of one small thing you've been avoiding telling someone. Say it this week, in one plain sentence.",
        pray: "Imagine God asking you, “Where are you?” Answer Him as honestly as you can. Then hold on to this: “If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness” (1 John 1:9).",
      },
      side: {
        before: 4,
        title: "Hiding, or coming back",
        read: "Put the two moments next to the two words. In the garden, Adam and Eve's response looks like shame. Before this they were “not ashamed” (2:25), but now they cover themselves, hide from God and blame someone else. It's one moment, and not their whole story. In the next chapter, Eve gives the LORD credit for her son.\nPeter's response looks like guilt. He wept over what he had done. He may have been ashamed, too, but he saw Jesus and went straight to Him, and he was given work to do again.\nPeter's is the better response. Guilt says, “I did something wrong,” and it can move us to go back and make it right. Shame says, “I am what I did,” and it keeps us hiding from the One who can help. Even then, God came looking for Adam and Eve and called, “Where are you?”",
      },
      was: [
        "What do Adam and Eve do, one step after another, once their eyes are opened? Which of those steps do you know from your own life?",
        "Which of the two, guilt or shame, do you hear in Adam's answer, if either? Which words make you think so?",
        "Read John 21:7–17. Peter jumps into the water to get to Jesus, and Adam hides. What might explain the difference?",
        "Put the two scenes side by side. What would you say a person needs, in body, mind and soul, to come out of hiding?",
      ],
    },
    at: "JHN.1",
    think: [
      { about: "Nature", ask: "What place outdoors makes you stop and look?" },
      { about: "Everyday life", ask: "Where do you see something new growing from something that looked finished?" },
    ],
    title: "Light at both ends",
    verse: "5",
    quote: "The Light shines in the darkness, and the darkness has not overcome it.",
    read: "Genesis and John open with the same words: “In the beginning.” In one, God speaks and there is light. In the other, the Light comes into the world and walks among people.",
    reflect: "Where could you use some light right now?",
    parts: [
      {
        at: "GEN.2",
        verses: "4-15",
        title: "A garden and a gardener",
        quote: "And the LORD God planted a garden in Eden, in the east, where He placed the man He had formed.",
        read: "Genesis 1 shows the whole sky. Genesis 2 comes down to the soil. God shapes, breathes and plants. The trees are good to eat from, and beautiful as well. And the first job anyone is given is to take care of a garden.",
        asks: [
          "What do you take care of that gives you joy?",
          "The trees are “pleasing to the eye.” What does it say to you that beauty was there from the start?",
        ],
      },
      {
        at: "JHN.1",
        verses: "1-14",
        title: "The Word moves in",
        quote: "The Word became flesh and made His dwelling among us.",
        read: "John starts where Genesis starts, before there was anything. The one who made it all then comes into it, as someone who can be seen and heard and turned away. John says that some did turn Him away, and some received Him.",
        asks: [
          "Why do you think John begins his story of Jesus so far back?",
          "“Full of grace and truth.” Which of those two comes more easily to you? Who shows you both?",
        ],
      },
      {
        at: "JHN.20",
        verses: "11-18",
        title: "In another garden",
        quote: "Jesus said to her, “Mary.”",
        read: "It's early on the first day of the week, in a garden. Mary Magdalene is crying too hard to see who is in front of her, and she takes Him for the gardener. She knows Him when He says her name. Then she's sent to tell the others.",
        asks: [
          "When has sadness kept you from seeing something good that was right there?",
          "The Bible begins in a garden, and this new day does, too. What do you make of that?",
        ],
      },
    ],
    then: {
      title: "A scrap the size of a playing card",
      read: "In 1935 a scholar named Colin Roberts was sorting papyrus in a library in Manchester, England. One small piece, bought in Egypt in 1920, held a few broken lines of Greek from John 18. Early estimates put it between AD 100 and 150. Newer work suggests it may be closer to 200. It's still widely thought to be the oldest piece of the New Testament ever found.\nIt has writing on both sides, so it came from a book with pages and not a scroll. Someone in Egypt was turning the pages of John.",
      from: [
        {
          who: "The John Rylands Library, University of Manchester",
          url: "https://www.library.manchester.ac.uk/rylands/visit/visitor-information/explore/st-john-fragment",
        },
      ],
    },
    today: {
      title: "One lupine",
      read: "On May 18, 1980, Mount St. Helens erupted. Fifty-seven people died, and miles of forest became gray ash. Two years later the ecologist Charlie Crisafulli saw one small purple flower in bloom out on the bare plain, a prairie lupine, with seedlings around it. Lupines can live in poor ground and make it richer for what comes next. Within four years he counted 16,000 of them in one study plot. Within ten years, more than 27 kinds of plants were growing there.\nIt didn't go back to what it was before. It became something new.",
      from: [{ who: "Smithsonian Magazine", url: "https://www.smithsonianmag.com/history/rising-from-the-ashes-77047181/" }],
      ask: "Where have you seen life come back slowly? What was the first small sign?",
    },
    live: {
      try: "Plant something, water something, or walk slowly past some trees. Notice one thing you've never noticed before.",
      pray: "Tell God about something that looks finished to you. Ask Him what He sees there.",
    },
  },
  freedom: {
    focus: {
      heading: "The whole person",
      at: "ROM.8",
      verses: "1-17",
      title: "No condemnation",
      quote: "Therefore, there is now no condemnation for those who are in Christ Jesus.",
      read: "If grace is free, why not go on sinning? Paul asks that question himself in Romans 6, and he answers it. “Certainly not!” We were “buried with Him through baptism into death,” he says, so that we can live a new life. Sin isn't our master any more.\nThen, in chapter 7, he tells the truth about how hard that is. “For I do not do the good I want to do.” Readers have long discussed which time of life he means. But most of us know the feeling. He calls for help, and he knows who answers. “Who will rescue me from this body of death? Thanks be to God, through Jesus Christ our Lord!”\nChapter 8 tells us more. It doesn't begin with a plan, or with a scolding. It begins with “no condemnation.” And it ends by saying that nothing in all creation can separate us from the love of God in Christ.\nThis study compares two things that we may do after we fail. We can beat ourselves up, or we can come back to God and get up again. As you read, notice what the Spirit does in chapter 8.",
      asks: [
        ["Look closely", "Read Romans 8:1–17. What does Paul say the Spirit does for those who belong to Christ?"],
        ["Mind", "What do you usually say to yourself after you've failed at something again?"],
        ["Think it through", "Why does Paul talk about “no condemnation” before he talks about putting sin to death?"],
        ["Compare", "In Zechariah 3, who speaks against Joshua, and who speaks up for him?"],
        ["Your own life", "Where are you still punishing yourself for something that you've already brought to God?"],
        ["Pull it together", "How would you explain the difference between being sorry and being condemned?"],
      ],
      outside: {
        before: 3,
        title: "The students who let it go",
        read: "Researchers followed 134 first-year university students through two rounds of exams. Many of them had put off studying for the first one. Afterward some were hard on themselves about it, and some forgave themselves. Who would do better the next time?",
        more: "You might think that it would be the ones who were hard on themselves. It wasn't. Students who had forgiven themselves felt less bad between the exams, and they put off less studying for the second one. That was clearest for the ones who had put off the most.\nWhy would that be? Feeling awful about a thing can make us want to stay away from it. When the bad feeling lifts, it's easier to go back and open the book.\nOne of the researchers, Timothy Pychyl, adds a warning. Some people may forgive themselves just so that they can forget about it and do it again.\nPutting off homework isn't the same as sin, and forgiving ourselves isn't the same as being forgiven by God. But the two have something in common. Beating ourselves up may not help us change. Paul starts with “no condemnation,” and then he talks about living a new life.",
        from: [
          {
            who: "Christian Jarrett, British Psychological Society Research Digest, May 4, 2010",
            url: "https://bps.org.uk/research-digest/cure-procrastination-forgive-yourself",
          },
          {
            who: "Timothy A. Pychyl, Psychology Today, March 14, 2009",
            url: "https://www.psychologytoday.com/us/blog/dont-delay/200903/self-forgiveness-reduces-procrastination",
          },
        ],
      },
      connect: {
        before: 4,
        at: "ZEC.3",
        verses: "1-5",
        title: "Clean clothes",
        read: "The prophet Zechariah sees Joshua, the high priest, standing before the angel of the LORD. His clothes are filthy. Satan stands beside him to accuse him.\nNobody says that the clothes are clean. They aren't. But before Joshua can say a word, the LORD speaks up. “The LORD rebukes you, Satan!” Then the filthy clothes come off. “See, I have removed your iniquity, and I will clothe you with splendid robes.”\nJoshua doesn't wash the clothes himself, and he doesn't argue his case. Someone else does it for him. In Romans 8:34 Paul says that Christ Jesus is at the right hand of God, and that “He is interceding for us.”",
      },
      side: {
        before: 5,
        title: "Beaten down, or lifted up",
        read: "There's a voice that says, “Look at you. You'll never change.” It sounds as if it's taking sin seriously. But it only leaves us standing there in dirty clothes.\nGod takes sin more seriously than that. He sent His Son to deal with it. So He can say “no condemnation” and mean it, and in the same chapter we read, “If you live according to the flesh, you will die.” By the Spirit we're to put sin to death.\nThat's the way to follow. Tell God the truth about what you did. If you've hurt someone, make it right as well as you can. Then get up.\nGod's children don't have to stay on the floor to show Him that they're sorry. Paul says that the Spirit we've been given doesn't make us slaves to fear again. He teaches us to say, “Abba! Father!”",
      },
      live: {
        try: "The next time you fail, say Romans 8:1 out loud before you say anything else to yourself. Then say it to someone else who's hard on themselves.",
        pray: "Bring God the thing you keep going back to. Thank Him that Jesus is speaking up for you, and ask His Spirit to help you today.",
      },
      was: [
        "Where do you know this from your own week: wanting one thing and doing another?",
        "Wood talks about habits, and Paul talks about sin living in him. Where do the two descriptions overlap, and what does each one see that the other leaves out?",
        "Read Galatians 5:13–23. What does Paul say freedom is for? How does that fit with the struggle in Romans 7?",
        "Paul asks “Who will rescue me?” and not “How can I try harder?” Read on to Romans 8:2. What would you say is a person's part in becoming free, and what is God's?",
      ],
    },
    at: "GAL.5",
    think: [
      { about: "Everyday life", ask: "When do you feel most free?" },
      { about: "History", ask: "Enslaved people in America sang about Moses and Pharaoh. Why do you think this story gave them words?" },
    ],
    title: "Free for something",
    verse: "13",
    quote:
      "For you, brothers, were called to freedom; but do not use your freedom as an opportunity for the flesh. Rather, serve one another in love.",
    read: "In Exodus, slaves walk out of Egypt. In Galatians and Romans, Paul uses the same words, slavery and freedom, for what happens inside a person. He asks what freedom is for.",
    reflect: "Is there a habit, a fear or an old story about yourself that you'd like to be free of?",
  },
  holiness: {
    focus: {
      heading: "The whole person",
      at: "HEB.10",
      verses: "19-25",
      title: "Come near, and come together",
      quote:
        "Let us not neglect meeting together, as some have made a habit, but let us encourage one another, and all the more as you see the Day approaching.",
      read: "In these chapters the writer walks us through the old tent of worship. There was a curtain, and only the high priest could go behind it, once a year, with the blood of animals. It had to be done every year, because it was never finished.\nThen Christ came. He gave Himself, “once for all.” God has made the new covenant that He'd promised. He writes His laws on our hearts, and He says that He'll remember our sins no more.\nSo the writer says, come in. The way is open. Draw near to God, and hold on to hope. In the same breath he says to keep meeting together, because some of them had stopped.\nAfter that comes a hard warning. Someone who knows the truth, and goes on sinning on purpose, and turns away from Christ, has no other sacrifice to go to, “only a fearful expectation of judgment.” Christians read this warning in the same different ways as the one in chapter 6. Then he reminds them how brave they had been, and tells them not to give up now.\nThis study compares drifting off alone with coming close, to God and to His people. As you read, listen for the words “let us.”",
      asks: [
        ["Look closely", "Read Hebrews 10:19–25. What has Jesus done, and what does the writer say “let us” do?"],
        ["Heart", "What makes you want to stay away from people when life is hard?"],
        ["Think it through", "Why would the writer put coming near to God and meeting together side by side?"],
        ["Compare", "What does Thomas miss in John 20, and what happens when he's with the others again?"],
        ["Your own life", "Who helps you to keep believing, and how do they do it?"],
        ["Pull it together", "Whom could you “spur on,” and what would encourage that person most?"],
      ],
      outside: {
        before: 3,
        title: "One in six",
        read: "In June 2025 the World Health Organization gave a report about loneliness. It found that about one person in six, all over the world, is affected by it. It isn't only an older person's trouble. Teenagers said that they felt it the most.",
        more: "The report describes loneliness as a painful feeling. It comes when there's a gap between the friendships that we have and the ones that we want. So a person can feel it in a crowd.\nIt also found that being close to other people goes along with better health, in body and in mind. Being lonely for a long time goes along with worse.\nThe things that it suggests are small. Put the phone away when you're talking with someone. Say hello to a neighbor. Join something. Call a friend who needs it.\nThe writer of Hebrews didn't have that report. But he knew some tired people who had stopped coming, and he knew that it was dangerous for them. He gives a deeper reason than health. We need each other so that we'll keep loving, and doing good, and holding on to Jesus. A small thing, such as saving somebody a seat, can help a person to keep the faith.",
        from: [
          {
            who: "World Health Organization, June 30, 2025",
            url: "https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death",
          },
          {
            who: "On the warnings in Hebrews: Four Views on the Warning Passages in Hebrews, edited by Herbert Bateman (2007), a review from Dallas Theological Seminary",
            url: "https://voice.dts.edu/review/herbert-w-bateman-iv-four-views-on-the-warning-passages-in-hebrews/",
          },
        ],
      },
      connect: {
        before: 4,
        at: "JHN.20",
        verses: "19-29",
        title: "Thomas wasn't there",
        read: "It's the evening of the day that Jesus rose. His friends are together, with the doors locked. He comes and stands among them. “Peace be with you!”\nThomas isn't there. John doesn't tell us why. The others say that they've seen the Lord. “I will never believe,” he says, unless he sees the marks of the nails and touches them.\nThey don't send him away. Eight days later they're in the house again, and this time “Thomas was with them.” Jesus comes, and He knows what Thomas had said. “Put your finger here and look at My hands.”\nThomas answers, “My Lord and my God!”",
      },
      side: {
        before: 5,
        title: "Off by myself, or with the others",
        read: "It's natural to pull away when we're hurt, or tired, or full of doubt. Thomas had his doubts out loud, in the middle of his friends, and that's where Jesus met him.\nComing close is the way to follow. We come to God first, because Jesus has opened the way. And we come to His people, even when we don't have much to bring that day.\nSometimes it isn't simple. You may be sick, or far away, or taking care of someone. You may have been hurt by people in a church. God knows that, and He can be found where you are. But don't let it end there. Look for a few who are safe, and let them know you.\nAnd if you're the one with the full table, look around. Somebody is missing. A call may be all that it takes.",
      },
      live: {
        try: "Think of someone who used to be there and isn't now. Call them, only to say that you miss them.",
        pray: "Thank Jesus that the way to God is open. Come near, and bring somebody else's name with you.",
      },
      was: [
        "Who has encouraged you lately just by being there?",
        "The health report and Hebrews both say people need each other. What reasons does each one give? What does Hebrews say that a health report can't?",
        "Compare Leviticus 16:2 with Hebrews 10:19–22. What has changed about coming near to God, and what does the writer say made the difference?",
        "Three times the writer says “let us.” How do drawing near, holding on and encouraging each other depend on one another? Which one would you find hardest to do alone?",
      ],
    },
    at: "HEB.4",
    think: [
      { about: "Everyday life", ask: "How do you get ready for something that really matters?" },
      { about: "Places", ask: "Where do you feel closest to God?" },
    ],
    title: "Coming near",
    verse: "16",
    quote: "Let us then approach the throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need.",
    read: "Leviticus is full of care about how to come near to God: sacrifices, washing, one day a year behind the curtain. Hebrews looks back at all of it, and invites people to come with confidence.",
    reflect: "What makes it easy, or hard, for you to come near?",
  },
  wilderness: {
    focus: {
      heading: "The whole person",
      at: "DEU.8",
      verses: "2-18",
      title: "Hungry, and then full",
      quote: "man does not live on bread alone",
      read: "Moses talks about bodies here: hunger, bread, thirst, clothes, feet that didn't swell. He talks about hearts too, and what forty years on the road showed people about their own. Then he looks ahead to good land and full tables. He worries less about the hungry years than about the comfortable ones, when it's easy to forget who helped.",
      asks: [
        ["A way in", "What simple thing did your body enjoy today: a meal, a chair, warm water, a good stretch?"],
        [
          "Think it through",
          "The study and Moses both link remembering with how we live. What does Moses want people to remember, and whom does he want them to thank? How is that different from counting good things?",
        ],
        [
          "Connect it",
          "Read Matthew 4:1–4. Jesus is hungry in a wilderness and quotes this chapter. What does knowing Deuteronomy 8 add to His answer?",
        ],
        [
          "Pull it together",
          "Which does this chapter treat as the harder test, having too little or having plenty? Find the verses that led you there. Does your own life agree?",
        ],
      ],
      outside: {
        before: 2,
        title: "Writing it down",
        read: "Psychologist Robert Emmons asked some students to keep a diary of things they were grateful for, while others wrote down hassles or ordinary events. The grateful group reported fewer physical complaints, exercised more, and were more likely to offer someone support.",
        more: "Emmons also worked with people living with diseases of the nerves and muscles. Those who practiced gratitude had more good feelings day to day and were more satisfied with their lives, and their husbands, wives or partners noticed it too. Emmons thinks happiness has more to do with how people see their lives than with what happens to them.",
        by: "Robert Emmons is a psychologist at the University of California, Davis, who has studied happiness for many years.",
        from: [
          { who: "University of California, Davis, March 4, 2003", url: "https://www.ucdavis.edu/news/people-are-happier-when-they-feel-grateful" },
        ],
      },
      live: {
        try: "After one meal today, stay at the table for a minute and name what you're thankful for (verse 10).",
        pray: "Thank God for one thing from a hard stretch of your life that you can only see now, looking back. If you can't see one yet, tell Him that.",
      },
    },
    at: "DEU.8",
    think: [
      { about: "Everyday life", ask: "What long wait have you been through, or are you in now?" },
      { about: "Food", ask: "Manna came one day at a time. What do you need to receive a day at a time?" },
    ],
    title: "Forty years of walking",
    verse: "2",
    quote: "Remember that these forty years the LORD your God led you all the way in the wilderness",
    read: "The way from Egypt to the promised land wasn't long on a map, but it took forty years. There was bread each morning, only enough for the day. James writes to people under trial too, and he talks about patience.",
    reflect: "What have you learned in a slow season that you couldn't have learned in a fast one?",
  },
  "faithful-love": {
    focus: {
      heading: "The whole person",
      at: "RUT.1",
      verses: "6-22",
      title: "The road to Bethlehem",
      quote: "wherever you go, I will go",
      read: "Three women are standing on a road, and all of them have lost husbands. Naomi has lost her sons as well. She tells the younger two to go home, and she means it kindly. Orpah kisses her and goes. Ruth stays. When they reach Bethlehem, Naomi tells everyone she has come back empty, and Ruth is standing right there.",
      asks: [
        ["A way in", "Who has gone somewhere hard with you: a hospital, a funeral, a new town? What did having them there do for you?"],
        [
          "Think it through",
          "The Harvard study says close relationships are good for us. Ruth isn't promised anything good. What do you think moves her to stay? Which of her words make you think so?",
        ],
        ["Connect it", "Read 1 John 4:19–21. John says where love begins and where it has to show up. Where do you see either of those in Ruth 1?"],
        [
          "Pull it together",
          "Naomi says she came back empty (verse 21). What does grief let her see, and what might it be hiding from her? What would you say to her, or would you say nothing?",
        ],
      ],
      outside: {
        before: 2,
        title: "Eighty years of paying attention",
        read: "In 1938, researchers at Harvard began following 268 students through their whole lives. One of the clearest things they found is that close relationships, more than money or fame, keep people happy. How satisfied the men were in their relationships at 50 said more about their later health than their cholesterol did.",
        more: "The study grew to include 456 people from Boston's poorer neighborhoods, and later wives and children. It didn't find that good couples never argue. Some bickered often, but if they felt they could count on each other when things got hard, the arguments didn't take a toll on their memories. Being able to depend on someone seemed to matter most.",
        by: "Liz Mineo writes for Harvard's own newspaper. The study's director, Robert Waldinger, is a psychiatrist.",
        from: [
          {
            who: "Liz Mineo, The Harvard Gazette, April 11, 2017",
            url: "https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/",
          },
        ],
      },
      live: {
        try: "Go along with someone this week: to an appointment, an errand, or just for a walk.",
        pray: "Thank God for a person who stayed. If you're feeling empty, tell Him so. Naomi did.",
      },
    },
    at: "1JN.4",
    think: [
      { about: "Family", ask: "Who taught you what love looks like?" },
      { about: "Movies and books", ask: "What love story, of any kind, do you think gets it right?" },
    ],
    title: "Who loved first",
    verse: "19",
    quote: "We love because He first loved us.",
    read: "Ruth won't leave Naomi. Hosea goes after a wife who left him. The Song of Songs is simply glad to be in love. John says that all of our love starts somewhere before us.",
    reflect: "Where is love asking something of you right now?",
  },
  king: {
    focus: {
      heading: "The whole person",
      at: "1SA.16",
      verses: "1-13",
      title: "Seven sons, and one more",
      quote: "the LORD sees the heart",
      read: "Samuel has been grieving over Saul, the tall king who didn't last. Now he's sent to Bethlehem to find another. The oldest son walks in, and Samuel is sure at once. The LORD says no to him, and to six more after him. Then Samuel asks if there's anybody else, and somebody remembers the youngest, who is out with the sheep.",
      asks: [
        ["A way in", "What do people usually get wrong about you when they first meet you?"],
        [
          "Think it through",
          "Samuel is a prophet, and he still judges by looks. What does the Princeton research help you understand about that? What does God say in verse 7 that research can't measure?",
        ],
        [
          "Connect it",
          "The writer also tells us that David was good-looking (verse 12). Read Isaiah 53:2–3. What do you make of these passages side by side? What might they say about how much looks matter to God?",
        ],
        [
          "Pull it together",
          "Nobody thought to call David in. Why might his own family have left him out? What would it take, in a home or a church, to notice the person who isn't in the room?",
        ],
      ],
      outside: {
        before: 2,
        title: "A tenth of a second",
        read: "At Princeton, Janine Willis and Alex Todorov showed people photos of strangers. In about a tenth of a second, people had decided how trustworthy a face was. More time mostly made them surer of what they already thought. Todorov says that the link between a face and a person's character may be “tenuous at best.”",
        more: "About 200 people took part. Some saw a face for a tenth of a second, some for half a second, and some for a full second, and the quick answers closely matched the ones people gave with no time limit. Todorov didn't think we're stuck with them. As people get to know each other, he said, they form a rounder picture, and it helps to know how fast we judge.",
        by: "Alex Todorov is a psychologist who was teaching at Princeton. Janine Willis was a student there.",
        from: [
          {
            who: "Chad Boutin, Princeton University, August 22, 2006",
            url: "https://www.princeton.edu/news/2006/08/22/snap-judgments-decide-faces-character-psychologist-finds",
          },
        ],
      },
      live: {
        try: "Talk for five minutes with someone you've only ever nodded to. See what you didn't know.",
        pray: "Ask God to show you one person the way He sees them. Then ask how He sees you.",
      },
    },
    at: "1SA.16",
    think: [
      { about: "Everyday life", ask: "When have you been wrong about someone at first sight?" },
      { about: "At work or school", ask: "What makes you trust the person in charge?" },
    ],
    title: "What God looks at",
    verse: "7",
    quote: "For man sees the outward appearance, but the LORD sees the heart.",
    read: "Israel wants a king like the other nations have. Saul looks the part. David is out with the sheep, and nobody thinks to call him in. Matthew then tells of a King who rides in on a donkey.",
    reflect: "What do you hope God sees when He looks at your heart?",
  },
  wisdom: {
    focus: {
      heading: "The whole person",
      at: "PRO.15",
      verses: "1-18",
      title: "A gentle answer",
      quote: "A gentle answer turns away wrath, but a harsh word stirs up anger.",
      read: "These sayings go back and forth between the mouth, the heart, the face and the dinner table. A soothing tongue is like a tree. A joyful heart shows up on a person's face. A plate of vegetables with love beats a feast with hatred. The writer keeps noticing how what's inside us gets out, and what it does to the people nearby.",
      asks: [
        ["A way in", "Which one of these sayings would you put on your kitchen wall? Who in your family would laugh?"],
        [
          "Think it through",
          "The researchers looked at what calms the person who is angry. Which verses here are about that, and which are about what our words do to someone else?",
        ],
        [
          "Connect it",
          "Read James 1:19–20. James puts listening, speaking and anger in a certain order. How does Proverbs 15 help explain why the order matters?",
        ],
        [
          "Pull it together",
          "Is a gentle answer always a quiet one? Think of a time when something hard needed to be said. How would you put verses 1 and 10 together?",
        ],
      ],
      outside: {
        before: 2,
        title: "Does letting it out help?",
        read: "Researchers at Ohio State looked at 154 studies of anger, with more than 10,000 people. Venting didn't bring anger down, and jogging tended to raise it. Things that slow the body did help, such as deep breathing, relaxing the muscles, or taking a time-out.",
        more: "Many people believe that anger has to be let out. Bushman says there's “not a shred of scientific evidence” for that, and that the good feeling venting gives can even feed aggression. Exercise isn't all alike, though: ball games and gym classes seemed to calm people, perhaps because they're play. Most of what worked is free, and can be done nearly anywhere.",
        by: "Brad Bushman teaches communication at Ohio State. Sophie Kjærvik led the review as a student there.",
        from: [
          { who: "Ohio State News, March 18, 2024", url: "https://news.osu.edu/breathe-dont-vent-turning-down-the-heat-is-key-to-managing-anger/" },
        ],
      },
      live: {
        try: "The next time you feel your temper rising, take three slow breaths before you answer.",
        pray: "Tell God about a conversation you'd like to have over again. Ask Him for the words, and for the tone.",
      },
    },
    at: "PRO.4",
    think: [
      { about: "Everyday life", ask: "What saying from your family do you still live by?" },
      { about: "Online", ask: "What do you let in each day through a screen? What does it do to you?" },
    ],
    title: "Guard your heart",
    verse: "23",
    quote: "Guard your heart with all diligence, for from it flow springs of life.",
    read: "Wisdom in these books is about ordinary things: talk, money, work, friends and tempers. Ecclesiastes asks what it all adds up to. Colossians and Philippians speak of peace and of being content.",
    reflect: "What is one small, wise thing you could do today?",
  },
  suffering: {
    focus: {
      heading: "The whole person",
      at: "JOB.2",
      verses: "11-13",
      title: "Seven days on the ground",
      quote: "no one spoke a word to him because they saw how intense his suffering was",
      read: "Job has lost his children, his work and his health. Three friends hear about it, leave home and meet up so they can go to him together. From far off, they hardly know him. They weep, they tear their robes, and they sit down on the ground beside him. For a week, nobody says a word. The talking comes later, and it goes badly.",
      asks: [
        ["A way in", "When you were hurting, what did somebody do that you still remember?"],
        [
          "Think it through",
          "Make a list of everything the friends do in these three verses. Which of those things would the writers of the article recommend? What did the friends understand here without being taught?",
        ],
        [
          "Connect it",
          "Read Job 16:1–6. These are the same friends, and now Job calls them “miserable comforters.” What do you think went wrong between chapter 2 and chapter 16?",
        ],
        [
          "Pull it together",
          "Read 2 Corinthians 1:3–5. Paul says that comfort is something we receive and pass on. What have you received that could help someone else? How would you know when to speak, and when to sit?",
        ],
      ],
      outside: {
        before: 2,
        title: "More grounding than words",
        read: "Two teachers at the University of Nevada, Reno, were asked what to say when someone has died. They suggest naming the person, offering to listen, and coming back when you said you would. Rides, groceries and errands count too. “Concrete help,” they write, “is often more grounding than words.”",
        more: "They'd rather hear “I'm sad” than “I'm sorry,” as in, “I heard that your dad died, and it made me sad.” You might ask whether the person would like to share a favorite memory. If you say you'll check in again, they suggest naming the day, and then doing it. And they take one weight off the visitor: “Your goal is not to fix anything.”",
        by: "Emilio Parga founded The Solace Tree, a grief support group. Jenna Dewar teaches family studies.",
        from: [
          {
            who: "Jenna Dewar and Emilio Parga, Nevada Today, November 20, 2025",
            url: "https://www.unr.edu/nevada-today/news/2025/atp-what-should-you-say-when-someone-has-died",
          },
        ],
      },
      live: {
        try: "Think of someone who is having a hard time. Offer one definite thing, on a definite day.",
        pray: "Sit quietly with God for a few minutes. You don't have to find any words.",
      },
    },
    at: "2CO.4",
    think: [
      { about: "With others", ask: "When you were hurting, who helped just by being there?" },
      { about: "Prayer", ask: "Habakkuk prays, “How long, O LORD?” What is your “how long”?" },
    ],
    title: "Pressed, not crushed",
    verse: "8",
    quote: "We are hard pressed on all sides, but not crushed; perplexed, but not in despair",
    read: "Job, Lamentations, Habakkuk and many psalms ask God hard questions, and the questions stay in the Bible. Job's friends do their best work in the first week, when they sit beside him and don't say a word.",
    reflect: "What has kept you going when you had no answers?",
  },
  justice: {
    focus: {
      heading: "The whole person",
      at: "LUK.10",
      verses: "25-37",
      title: "On the same road",
      quote: "But a Samaritan on a journey came upon him, and when he saw him, he had compassion.",
      read: "A man who knows the law well asks who his neighbor is. Jesus answers with a road, a robbery and three travelers. All three see the wounded man. Two cross to the other side. The third is a Samaritan, from a people the man asking would not have expected to be the hero. He stops, and it costs him oil, wine, time and money.",
      asks: [
        ["A way in", "When did a stranger last help you? What did it cost them?"],
        [
          "Think it through",
          "Jesus doesn't say why the priest and the Levite passed by. What does the seminary experiment make you wonder about them? What does it make you wonder about yourself?",
        ],
        [
          "Connect it",
          "Read Leviticus 19:33–34 and Micah 6:8. What do these add to the answer the man gave Jesus in verse 27? Where do you see them happening on this road?",
        ],
        [
          "Pull it together",
          "The man asks, “Who is my neighbor?” Jesus asks who was a neighbor. What changes when the question is turned around? Who comes to mind when you ask it that way?",
        ],
      ],
      outside: {
        before: 2,
        title: "Late for a talk on helping",
        read: "In a study published in 1973, theology students were on their way to a talk about helping others. Each one passed a person slumped over in pain. Of those who had been told they had time to spare, 63 percent stopped to help. Of those who had been told they were late, 10 percent did.",
        more: "The writer doesn't stop at that study. In newer research, people who had to answer quickly were often more generous and cooperative than people with time to think it over. Perhaps, the article suggests, kindness can become a habit, something we learn to reach for first. Hurry may shut out the person in front of us, and practice may help us see them.",
        by: "Emiliana Simon-Thomas is the science director of the Greater Good Science Center at UC Berkeley.",
        from: [
          {
            who: "Emiliana R. Simon-Thomas, Greater Good Magazine, November 13, 2019",
            url: "https://greatergood.berkeley.edu/article/item/do_we_have_an_instinctive_urge_to_be_kind",
          },
        ],
      },
      live: {
        try: "Leave ten minutes early one day this week. Use them for whoever needs them.",
        pray: "Ask God whom you've been walking past. Ask Him for the time, and for the heart, to stop.",
      },
    },
    at: "AMO.5",
    think: [
      { about: "In the world", ask: "Dr. Martin Luther King Jr. used this verse in his 1963 speech in Washington. Why do you think he chose it?" },
      { about: "Everyday life", ask: "Is it harder for you to be fair or to be merciful? When?" },
    ],
    title: "Like a river",
    verse: "24",
    quote: "But let justice roll on like a river, and righteousness like an ever-flowing stream.",
    read: "Amos, a man who tended sheep and fig trees, speaks up about how the poor are treated. Jonah has to face God's mercy on his enemies. Luke tells of a Samaritan who stops, and a father who runs.",
    reflect: "Whom might God be asking you to see differently?",
  },
  "turning-back": {
    at: "JOL.2",
    think: [
      { about: "Everyday life", ask: "When did you last change your mind about something important?" },
      { about: "Driving", ask: "When you miss a turn, how long do you go before you turn around? Is life like that for you?" },
    ],
    title: "The way back",
    verse: "13",
    quote: "So rend your hearts and not your garments, and return to the LORD your God. For He is gracious and compassionate",
    read: "King after king goes his own way, and the prophets keep calling. Some people do listen. When Josiah hears the lost book of the Law read aloud, he tears his robes, and then he sets things right.",
    reflect: "Is there something you'd like to turn back to?",
  },
  comfort: {
    at: "ISA.40",
    think: [
      { about: "Everyday life", ask: "What comforts you: a food, a place, a person, a song?" },
      { about: "With others", ask: "In Nehemiah, people repaired the part of the wall near their own house. What is your part?" },
    ],
    title: "Said twice",
    verse: "1",
    quote: "“Comfort, comfort My people,” says your God.",
    read: "The city has fallen and the people are far away. Then comes the word comfort, said twice, as you might say it to a child. Dry bones stand up. Walls rise again, one family to a section.",
    reflect: "Who needs comfort from you, and how do they like to receive it?",
  },
  spirit: {
    at: "1CO.12",
    think: [
      { about: "Health", ask: "When one small part of you hurts, what happens to the rest of your day?" },
      { about: "With others", ask: "What do you do well that helps other people?" },
    ],
    title: "One body",
    verse: "26",
    quote: "If one part suffers, every part suffers with it; if one part is honored, every part rejoices with it.",
    read: "The Spirit comes, and people who had little in common begin to belong to each other. Paul pictures a body: eyes, hands, feet and the parts that nobody sees. Each one is needed.",
    reflect: "Who does quiet work that you could thank?",
  },
  serving: {
    at: "1PE.4",
    think: [
      { about: "At work", ask: "Who was the best leader you ever worked with? What did they do on an ordinary day?" },
      { about: "With others", ask: "Who is younger than you, in years or in faith, that you could encourage?" },
    ],
    title: "What you've been given",
    verse: "10",
    quote: "As good stewards of the manifold grace of God, each of you should use whatever gift he has received to serve one another.",
    read: "Paul writes to younger leaders and to a friend named Philemon. He talks about character more than talent, and he tells Timothy to take care of his stomach. The verse is from Peter, who says much the same.",
    reflect: "What have you been given that could be of use to someone else?",
  },
  hope: {
    at: "1TH.4",
    think: [
      { about: "Everyday life", ask: "What do you look forward to? How does it change the days before it comes?" },
      { about: "Family", ask: "Whom do you hope to see again?" },
    ],
    title: "Encourage one another",
    verse: "18",
    quote: "Therefore encourage one another with these words.",
    read: "Daniel sees thrones and angels. The Thessalonians worry about loved ones who have died. Faithful readers picture the order of things to come in different ways. Paul gives his reason for writing about it: so that they can encourage each other.",
    reflect: "What words have encouraged you when you were grieving?",
  },
  formed: {
    focus: {
      heading: "Inside the scene",
      at: "GEN.3",
      verses: "1-13",
      title: "Under the tree",
      quote: "Did God really say, ‘You must not eat from any tree in the garden?’",
      read: "The first four chapters of Genesis tell about the first family. In this study we read each story through the eyes of the people in it, so that we can learn to see others the way God sees them.\nChapter 3 is a good place to begin, because everyone in it sees the same moment differently. A serpent talks with Eve about the one tree that God told them not to eat from. Eve looks at the fruit, and it looks good to her. Adam is there with her, and the Bible doesn't mention him saying anything. They both eat. When God asks what happened, Adam says that Eve gave it to him, and Eve says that the serpent deceived her.\nThe Bible tells us what they did and said. It doesn't tell us everything that they felt. Eve may have been curious, or she may have thought that she was missing something. Adam may have been confused, or he may have known better and kept quiet. As you read, notice which parts the story tells you, and which parts you are guessing.",
      asks: [
        ["Look closely", "Imagine that you're standing near the tree. What do you notice about Adam in 3:6?"],
        ["Change places", "How might Eve have felt when she heard Adam's answer in 3:12?"],
        [
          "Think it through",
          "Why do you think God asks them, instead of telling them what they did?",
          "When God comes into the garden, He asks four questions before He says anything about what will happen next (3:9–13).",
        ],
        [
          "Compare",
          "What do these two moments tell you about how God sees people who have done wrong?",
          "In Genesis 3:21, God makes clothes for Adam and Eve before they leave the garden. In Luke 15:22, the father calls for the best robe.",
        ],
        ["Your own life", "Whose side of a story have you been guessing at, when you could ask?"],
      ],
      outside: {
        before: 3,
        title: "It works better to ask",
        read: "How well can we guess what someone else is thinking? Nicholas Epley tested this with 104 couples, most of them married. One partner had to predict how the other would answer twenty questions about everyday things, such as money. Some of them were told to put themselves in their partner's place first. It didn't help. They did slightly worse than the couples who just guessed.",
        more: "Another group was allowed to ask. One partner asked the questions out loud, listened, and then made the predictions. Their mistakes were cut nearly in half. All of the groups were about equally sure of themselves, so the ones who had guessed wrong had no idea.\nEpley learned the same thing at home. He once gave his wife a day of working with the animals at an aquarium, because he knew that she loved dolphins. But she had a two-month-old baby and was worn out, and she gave the gift back. He had pictured what she loved and missed how she was. His advice is short: “If you want to know, ask rather than guess.”",
        by: "Nicholas Epley is a psychologist at the University of Chicago who studies how well we understand each other.",
        from: [
          {
            who: "Nicholas Epley, from his book Mindwise, in Behavioral Scientist, April 2014",
            url: "https://behavioralscientist.org/be-mindwise-perspective-taking-vs-perspective-getting/",
          },
        ],
      },
      connect: {
        before: 4,
        at: "LUK.15",
        verses: "11-24",
        title: "A father who ran",
        read: "Jesus told a story about a son who took his share of his father's money, left home, and wasted all of it. When he had nothing left, he started back with a speech ready. He was going to say that he was no longer worthy to be called a son, and ask to be one of the hired servants.\nHis father saw him while he was still a long way off. He ran to his son and hugged him. The son began his speech, but he never got to the part about being a servant. His father was already calling for the best robe.",
      },
      live: {
        try: "Before you decide what someone meant this week, ask them. Listen to the whole answer.",
        pray: "Ask God to help you see one person the way they are, and not the way you've guessed.",
      },
      side: {
        before: 5,
        title: "Seen, and still loved",
        read: "Adam, Eve and the son in the story all have something to be sorry for, and the people around them see only part of it. Adam points at Eve. The older brother, later in the same chapter, won't go in to the party.\nGod sees all of it. He doesn't pretend that it didn't happen. Adam and Eve do have to leave the garden. But He clothes them first, and the father in the story runs to his son before the son can finish his speech.\nSo here is what this study will keep coming back to. We tend to guess, and then we judge by what we guessed. God asks, He knows the whole story, and He still moves toward the person.",
      },
      was: [
        "If you could whisper one sentence before anyone takes a bite, who would hear it, and what would it be?",
        "Compare what God said in Genesis 2:16–17 with how the serpent and then Eve repeat it. What changes each time? Why might it matter?",
        "Tell verses 12 and 13 twice, once as Adam and once as Eve. What can you know from the text, what are you guessing, and what would you want to ask each of them?",
        "Read on to verse 21. What does God do that nobody asked Him to do? What does the scene show you about Him, and which verse is your evidence?",
      ],
    },
    at: "LEV.19",
    think: [
      { about: "The first readers", ask: "If you had just come out of slavery, which part would you want to hear again?" },
      { about: "Everyday life", ask: "When were you the new one? What did someone do that helped?" },
    ],
    title: "You were strangers too",
    verse: "34",
    quote: "You must treat the foreigner living among you as native-born and love him as yourself, for you were foreigners in the land of Egypt.",
    read: "Picture hearing these books as people who had been slaves. They are learning who made them, who their grandparents were and how to live as neighbors. God often gives the same reason: remember what it was like for you.",
    reflect: "What from your own past makes you kinder to others?",
    parts: [
      {
        at: "GEN.15",
        verses: "1-6",
        title: "Count the stars",
        quote: "Now look to the heavens and count the stars, if you are able.",
        read: "Try hearing this as someone just out of Egypt, standing in a crowd too big to count. It started with one old man who had no children and said so to God. God took him outside and told him to look up.",
        asks: [
          "Abram tells God plainly what he doesn't have. What would you say, if you were that plain?",
          "What do you have today that someone before you could only hope for?",
        ],
      },
      {
        at: "LEV.19",
        verses: "9-18",
        title: "How to be a neighbor",
        quote: "You must not curse the deaf or place a stumbling block before the blind",
        read: "“Love your neighbor as yourself” comes at the end of a very practical list. Leave some grapes. Pay people on time. Don't make fun of someone who can't hear you. Don't carry a grudge. Love here is made of ordinary things.",
        asks: [
          "Which line on this list would change your workplace, your school or your street the most?",
          "What would “leaving the edges of the field” look like with your money or your time?",
        ],
      },
      {
        at: "NUM.6",
        verses: "22-27",
        title: "A blessing to say out loud",
        quote: "may the LORD cause His face to shine upon you and be gracious to you",
        read: "God gives the priests the exact words to say over the people. Slaves are used to orders and insults. These people will hear something else, again and again: be blessed, be kept, be given peace.",
        asks: [
          "What words were said over you as a child that you still carry? Were they a blessing?",
          "Whose face lights up when they see you? What does that do for you?",
        ],
      },
      {
        at: "DEU.10",
        verses: "12-22",
        title: "What does God ask?",
        quote: "He executes justice for the fatherless and widow, and He loves the foreigner, giving him food and clothing.",
        read: "Moses gathers up five books in one question: what does the LORD ask of you? The answer is to fear Him, walk with Him, love Him and serve Him. Then he describes God, and the first people he mentions are the ones with nobody to speak for them.",
        asks: [
          "How would you answer “What does God ask of you?” in your own words?",
          "Who near you has nobody to speak for them? What is one thing you could do?",
        ],
      },
    ],
    then: {
      title: "The oldest words",
      read: "In 1979 a team led by Gabriel Barkay was digging in a burial cave just outside the old walls of Jerusalem. They found two tiny rolls of silver, worn as amulets around 600 BC. The larger one took about three years to unroll. Scratched into the silver was the blessing from Numbers 6: “May the LORD bless you and keep you.”\nThey are the oldest copies of any words from the Bible that have been found, centuries older than the Dead Sea Scrolls. Someone had wanted this blessing close enough to wear.",
      from: [
        { who: "Biblical Papyrus Viewer: Ketef Hinnom", url: "https://biblicalpapyrusviewer.sourceforge.io/kh/about.html" },
        {
          who: "The Israel Museum, on Google Arts & Culture",
          url: "https://artsandculture.google.com/asset/priestly-benediction-on-amulets-unknown/WgGs7fls-QiYdw",
        },
      ],
    },
    today: {
      title: "Hands on a child's head",
      read: "Those words are still in use. On Friday evenings, as the Sabbath begins, many Jewish parents lay their hands on each child's head and say the blessing from Numbers 6. Some whisper something extra, such as praise for something the child did that week. It usually ends with a hug or a kiss. When the children are grown and live far away, some parents call and bless them over the phone.\nMany churches end their services with the same lines.",
      from: [{ who: "My Jewish Learning", url: "https://www.myjewishlearning.com/article/blessing-the-children/" }],
      ask: "Who would you like to bless out loud? What would you want them to hear?",
    },
    live: {
      try: "Read Numbers 6:24–26 aloud to someone this week, or send it to them with a line of your own.",
      pray: "Say the same three lines for a person you find hard to love, using their name.",
    },
  },
  "israel-land": {
    focus: {
      heading: "Inside the scene",
      at: "1SA.1",
      verses: "9-18",
      title: "The woman at the doorpost",
      quote: "I have poured out my soul before the LORD.",
      read: "You're near the door of the LORD's house at Shiloh. The meal is over. A woman is praying with her lips moving and no sound coming out, and she's crying. The old priest is watching her mouth. He may be tired, or he may have seen too much drinking at feasts. He speaks before he asks.",
      asks: [
        ["A way in", "You can see both of them from where you stand. What would you have thought was going on, before anyone spoke?"],
        [
          "Think it through",
          "Eli changes his mind. What does Hannah say or do that makes that possible, and what does Eli do well once he has heard her?",
        ],
        [
          "Change places",
          "Her husband has an explanation for her tears, too (verse 8). What do Elkanah, Eli and the LORD each notice about Hannah in this chapter?",
        ],
        [
          "Pull it together",
          "Hannah leaves with her face “no longer downcast,” and nothing has happened yet. What do you think changed? Which words in the text lead you there?",
        ],
      ],
      outside: {
        before: 2,
        title: "Eleven seconds",
        read: "Researchers listened to 112 recorded doctor visits. When a doctor cut in while patients were explaining what brought them, it was typically after about 11 seconds. Left alone, people who told their story rarely needed more than two minutes.",
        more: "Only about a third of the doctors began with an open question, such as “What brings you here today?” The researcher doesn't blame them for not caring. Short visits, tiredness, computer records and little training in how to listen can all get in the way. Still, a person who is cut off may leave feeling unheard, and part of the story may never be told.",
        by: "Dr. Naykky Singh Ospina is a physician who teaches at the University of Florida.",
        from: [{ who: "Susan Noakes, CBC News, on research by Dr. Naykky Singh Ospina", url: "https://www.cbc.ca/1.4755498" }],
      },
      live: {
        try: "Let one person finish their whole story this week before you say anything.",
        pray: "Pour out one thing to God, the way Hannah did. It doesn't need to be tidy, or out loud.",
      },
    },
    at: "2KI.17",
    think: [
      { about: "The first readers", ask: "Why might people who had lost their home want an honest history?" },
      { about: "Family", ask: "What does your family say about its mistakes? What gets left out?" },
    ],
    title: "Told again",
    verse: "13",
    quote: "Turn from your wicked ways and keep My commandments and statutes",
    read: "These books tell a people their own story, including the parts most nations would leave out: broken promises, bad kings and a lost land. They seem to be asking, “How did we get here?”",
    reflect: "What would an honest telling of your last year include?",
  },
  worshipers: {
    focus: {
      heading: "Inside the scene",
      at: "PSA.73",
      verses: "1-28",
      title: "The singer who almost slipped",
      quote: "my feet had almost stumbled",
      read: "Asaph has songs to lead, and something is bothering him. He keeps looking at people who are proud, comfortable and doing very well. He has tried to live right, and his mornings are hard. He wonders if it was for nothing. He also thinks of God's children, who would hear him if he said it. Then he goes into the sanctuary.",
      asks: [
        ["A way in", "What do you think Asaph's face looked like as he walked in? What might someone beside him have noticed, or missed?"],
        ["Think it through", "Asaph describes other people's lives in verses 4 to 12. How much of that could he really see? What was he guessing?"],
        [
          "Change places",
          "Imagine being one of the children in verse 15, and hearing this song years later. What would it give you that a song without the doubts couldn't?",
        ],
        [
          "Pull it together",
          "Nothing says Asaph's troubles ended. Compare verses 13 and 14 with verses 23 to 26. What changed, and what do you think changed it?",
        ],
      ],
      outside: {
        before: 2,
        title: "What we don't see",
        read: "Psychologist Alexander Jordan and his colleagues asked students how often their classmates had bad experiences. The students guessed too low, by an average of 17 percent. They also thought others were having a little more fun than they really were.",
        more: "Why don't we see it? People told the researchers that their bad moments mostly came when they were alone, and that they often tried to hide them. Even close friends and partners guessed too low. Students who thought others had few troubles also tended to feel lonelier, though the study couldn't say which came first. Sad stories may help, the researchers suggest, because they show what people usually keep hidden.",
        by: "Christian Jarrett wrote this report on work by Alexander Jordan and other psychologists.",
        from: [
          {
            who: "Christian Jarrett, British Psychological Society Research Digest, January 2011",
            url: "https://bps.org.uk/research-digest/other-people-may-experience-more-misery-you-realise",
          },
        ],
      },
      live: {
        try: "When you catch yourself comparing this week, ask that person how they're really doing.",
        pray: "Tell God honestly whose life you've been looking at. Then read verse 23 slowly, as your own words.",
      },
    },
    at: "PSA.42",
    think: [
      {
        about: "The first readers",
        ask: "Most people heard these words sung or spoken, and didn't own a copy. How would that change the way you know them?",
      },
      { about: "Everyday life", ask: "What do you say to yourself on a bad day? Would you say it to a friend?" },
    ],
    title: "Talking to yourself",
    verse: "5",
    quote: "Why are you downcast, O my soul? Why the unease within me? Put your hope in God",
    read: "People sang these psalms on the road, in the temple and at home. They learned the proverbs by heart. In this one, the singer stops and talks to his own soul.",
    reflect: "Which psalm or proverb would you like to know by heart?",
  },
  northern: {
    focus: {
      heading: "Inside the scene",
      at: "AMO.7",
      verses: "10-15",
      title: "Go home, Amos",
      quote: "I was a herdsman and a tender of sycamore-fig trees.",
      read: "You're at Bethel, where the king worships. A man from the south has been saying that the nation will fall. The priest in charge has already sent a report to the king. Now he tells the stranger to go home and earn his bread there. Amos answers that this isn't how he earns his bread. He was looking after animals when God sent him.",
      asks: [
        [
          "A way in",
          "You're standing in the crowd and you live here. Which of these two men would you have been more likely to believe that day, and why?",
        ],
        [
          "Think it through",
          "Look at what Amaziah tells the king and what he tells Amos. What seems to matter most to him? What might he have been afraid of losing?",
        ],
        [
          "Change places",
          "Now stand where Amos is. He has no title and no one backing him. What does he say to explain why he came? What does he leave out?",
        ],
        [
          "Pull it together",
          "Read Amos 5:21–24. What was Amos asking people to hear? Why do you think it was easier to send him away than to answer him?",
        ],
      ],
      outside: {
        before: 2,
        title: "Why people keep quiet",
        read: "Amy Edmondson of Harvard and James Detert studied why people at large companies hold back what they know. They describe the fear of offending those above us as both natural and widespread. People depend on their place at work, and they tend to overestimate the risk of speaking.",
        more: "The people they talked with weren't careless about their work. Some were hurt and frustrated by their own silence. The researchers think leaders can make it easier: be easy to approach, stop by and listen, act on what they hear or explain why they can't, and thank the person who speaks up instead of punishing them.",
        by: "Amy Edmondson teaches at Harvard Business School. James Detert was teaching at Penn State.",
        from: [
          {
            who: "Interview by Sarah Jane Gilbert, Harvard Business School Working Knowledge, March 2006",
            url: "https://www.library.hbs.edu/working-knowledge/do-i-dare-say-something",
          },
        ],
      },
      live: {
        try: "The next time someone brings you a complaint, ask one question before you defend yourself.",
        pray: "Ask God if there's something true you've been avoiding, or something kind and true you need to say.",
      },
    },
    at: "HOS.6",
    think: [
      { about: "The first readers", ask: "How might it feel to hear this when business was good?" },
      { about: "Everyday life", ask: "What do you do out of habit that used to mean more to you?" },
    ],
    title: "More than a show",
    verse: "6",
    quote: "For I desire mercy, not sacrifice, and the knowledge of God rather than burnt offerings.",
    read: "Times were good for some people in the north, and worship was busy. Amos and Hosea told them that something was missing. The poor were being pushed aside, and God was being forgotten.",
    reflect: "How can you tell when your faith is reaching the way you treat people?",
  },
  "judah-before": {
    at: "ISA.1",
    think: [
      { about: "The first readers", ask: "If you lived in the city, would you have believed them? Why, or why not?" },
      { about: "Everyday life", ask: "Isaiah says “learn.” What good thing did you have to learn, because it didn't come naturally?" },
    ],
    title: "Learn to do right",
    verse: "17",
    quote: "Learn to do right; seek justice and correct the oppressor. Defend the fatherless and plead the case of the widow.",
    read: "Jerusalem had the temple, and many people felt safe there. The prophets named the people others weren't looking after: the orphan, the widow, the poor. They warned, and they also promised.",
    reflect: "Who is easy to forget where you live? What could you do?",
  },
  nations: {
    at: "NAM.1",
    think: [
      { about: "The first readers", ask: "How might people who had been hurt by Nineveh feel about each of these books?" },
      { about: "Everyday life", ask: "Have you ever stood by when you could have helped? What do you wish you'd done?" },
    ],
    title: "For the neighbors too",
    verse: "7",
    quote: "The LORD is good, a stronghold in the day of distress; He cares for those who trust in Him.",
    read: "Jonah and Nahum are both about Nineveh, a city Israel feared. In one it is spared, and in the other it falls. Obadiah speaks about Edom, a brother nation that stood by and watched.",
    reflect: "How do you pray about people who have done harm?",
  },
  "far-from-home": {
    at: "DAN.3",
    think: [
      { about: "The first readers", ask: "What would this story mean to someone who had to live by another people's rules?" },
      { about: "At work or school", ask: "When is it hard to be the only one who does something differently?" },
    ],
    title: "But even if He does not",
    verse: "18",
    quote: "But even if He does not, let it be known to you, O king, that we will not serve your gods or worship the golden statue you have set up.",
    read: "These books were a gift to people living in someone else's country. How do you stay yourself there? Three young men tell a king that God is able to save them, and then they say, “even if He does not.”",
    reflect: "What would you hold on to, even if things didn't turn out the way you hoped?",
  },
  "came-home": {
    at: "HAG.2",
    think: [
      { about: "The first readers", ask: "What would make you give up on the building? What would get you going again?" },
      { about: "Everyday life", ask: "What have you left half finished that still matters to you?" },
    ],
    title: "Work, for I am with you",
    verse: "4",
    quote: "be strong, all you people of the land, declares the LORD. Work! For I am with you, declares the LORD of Hosts.",
    read: "They came home with great hopes, and found hard ground and unfriendly neighbors. The work stopped for years. These books helped them to start again, and to remember that the old story was still theirs.",
    reflect: "What would help you pick it up again?",
  },
  "jewish-believers": {
    at: "MAT.13",
    think: [
      { about: "The first readers", ask: "Matthew starts with a long family tree. Why might his readers have loved it?" },
      { about: "Family", ask: "What old thing in your home or family do you see in a new way now?" },
    ],
    title: "Old treasures and new",
    verse: "52",
    quote: "like a homeowner who brings out of his storeroom new treasures as well as old.",
    read: "These writers can say “Abraham” or “the temple” and their readers know the whole story. They set what Jesus said and did beside the Scriptures their readers had known since childhood.",
    reflect: "What did you learn about God as a child? How has it grown since?",
  },
  gentile: {
    at: "ACT.10",
    think: [
      { about: "The first readers", ask: "If you knew nothing about Israel, which story about Jesus would you want to hear first?" },
      { about: "With others", ask: "Whose house have you been in that was very different from yours? What did you learn?" },
    ],
    title: "God doesn't show favoritism",
    verse: "34-35",
    quote: "I now truly understand that God does not show favoritism, but welcomes those from every nation who fear Him and do what is right.",
    read: "Mark stops to explain Jewish customs. Luke notices outsiders, women, the poor and foreigners. In Acts, Peter walks into a Roman officer's house, somewhere he'd never expected to go, and learns something.",
    reflect: "Is there someone you've kept at a distance whom you could get to know?",
  },
  anyone: {
    focus: {
      heading: "Inside the scene",
      at: "JHN.19",
      verses: "25-30",
      title: "The ones who stayed",
      quote: "Near the cross of Jesus stood His mother",
      read: "Most of His friends have run. Peter has said three times that he doesn't know Him. Here, close enough to be spoken to, stand His mother, a few other women and one disciple. John doesn't tell us what Mary said, or if she said anything. He tells us that she stood there, and that Jesus, in the middle of His own suffering, looked at her and made sure she had a home.",
      asks: [
        [
          "A way in",
          "Look slowly around the scene: the soldiers, the women, the disciple, Mary. Whose face do you keep coming back to? Why that one?",
        ],
        [
          "Change places",
          "Stand beside Mary, and remember what she was told when He was a baby (Luke 2:34–35). What might it have taken to stay? What would you want to ask her, instead of guessing?",
        ],
        [
          "Who isn't there?",
          "John doesn't mention His brothers here. Read John 7:5 and Acts 1:14. What do we know about them, what don't we know, and what changed? How does that affect the way you see people who don't show up?",
        ],
        [
          "Pull it together",
          "Jesus sees what someone else needs while He is suffering Himself. Who near you may be carrying something you haven't noticed, even if they seem fine? What in this scene helps you see them?",
        ],
      ],
      outside: {
        before: 2,
        title: "Imagine, and then ask",
        read: "Tal Eyal, Mary Steffel and Nicholas Epley tested how well we read other people. Imagining ourselves in someone's place made people less wrapped up in their own view, but it didn't make their guesses more accurate. Asking the person did.",
        more: "In some of the experiments, people guessed feelings from a photo of someone's eyes, or tried to spot a fake smile. In others, pairs guessed what their partner liked, and knowing each other for years didn't help. What did help was a conversation. Epley says that understanding people is less about being a good guesser and more about “becoming a better journalist,” someone who asks and then listens.",
        by: "Jill Suttie has a doctorate in psychology and writes about research for Greater Good Magazine.",
        from: [
          {
            who: "Jill Suttie, Greater Good Magazine, UC Berkeley, May 22, 2018",
            url: "https://greatergood.berkeley.edu/article/item/how_putting_yourself_in_someone_elses_shoes_may_backfire",
          },
        ],
      },
      live: {
        try: "Pick someone who always seems to have it together. Ask how they really are, and give them time to answer.",
        pray: "Pray for someone who is standing beside another person's pain today. If that's you, tell God what it's like.",
      },
    },
    at: "JHN.20",
    think: [
      { about: "The first readers", ask: "Which of these people would you have wanted to talk to afterward? What would you ask?" },
      { about: "Everyday life", ask: "Thomas said out loud what he needed. What helps you believe something?" },
    ],
    title: "Why John wrote it down",
    verse: "31",
    quote:
      "But these are written so that you may believe that Jesus is the Christ, the Son of God, and that by believing you may have life in His name.",
    read: "John tells us his reason near the end. He has filled the book with long talks: a teacher at night, a woman at a well, a man born blind, and Thomas, who wants to see for himself.",
    reflect: "What does the word “life” mean to you in this verse?",
  },
  cities: {
    at: "COL.3",
    think: [
      { about: "The first readers", ask: "What would it be like to hear a letter about your group's quarrel read out in front of everyone?" },
      { about: "Everyday life", ask: "What small complaint could you let go of?" },
    ],
    title: "A church in a house",
    verse: "13",
    quote: "Bear with one another and forgive any complaint you may have against someone else.",
    read: "These churches met in homes in busy Roman cities. Rich and poor, slave and free, Jew and Greek shared one table. It wasn't always easy. The letters were read out loud to everyone together.",
    reflect: "Who has put up with you, patiently?",
  },
  friends: {
    at: "2TI.1",
    think: [
      { about: "The first readers", ask: "How would you feel if someone you looked up to wrote this to you?" },
      { about: "Family", ask: "Whose faith came before yours?" },
    ],
    title: "A grandmother's faith",
    verse: "5",
    quote:
      "I am reminded of your sincere faith, which first dwelt in your grandmother Lois and your mother Eunice, and I am convinced is in you as well.",
    read: "These letters are personal. Paul remembers Timothy's tears, and he names his grandmother. He asks Philemon for a favor. John hopes to come soon and talk face to face.",
    reflect: "Who could use a few personal lines from you?",
  },
  pressure: {
    at: "1PE.5",
    think: [
      { about: "The first readers", ask: "If you were being treated badly for your faith, which line would you copy out and keep?" },
      { about: "Health", ask: "Where do you feel worry in your body? What helps?" },
    ],
    title: "Hand it over",
    verse: "7",
    quote: "Cast all your anxiety on Him, because He cares for you.",
    read: "Some of these readers had been insulted, shut out or worse. The letters don't pretend it was easy. They speak of hope, of staying awake, and of loving each other from the heart.",
    reflect: "What would you hand over today if you could?",
  },
};

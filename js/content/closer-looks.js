// Short devotionals on just one passage, such as the Beatitudes. A chapter may have several, and someone may do one
// a day or all of them. They open under the chapter the passage is in. The group's own devotional still comes after
// its last chapter, and is finished without these. Each is written like every other study to follow (see
// js/content/group-voices.js), with the "name" of its passage and an "id" its finished mark is kept under, which
// never changes. tests/unit/groups.test.js checks each chapter against CLOSER_LOOKS in js/content/reading-groups.js.
export const CLOSER = {
  themes: {
    "MAT.5": [
      {
        id: "beatitudes",
        name: "The Beatitudes",
        heading: "The whole person",
        at: "MAT.5",
        verses: "1-12",
        title: "Happy, or blessed",
        quote: "Blessed are those who mourn, for they will be comforted.",
        read: "These twelve verses begin the longest sermon that Matthew gives us. Jesus sees the crowds, goes up on a mountain, and sits down. His disciples come to Him, and He teaches them. The first word that He says is “Blessed.” He says it nine times.\nLook at whom He says it about. They're poor in spirit, and they're mourning. They're meek, and hungry for what is right. They show mercy, they make peace, and some of them are being insulted because of Him. If we made a list of people who seem to have a good life, most of them wouldn't be on it.\nJesus gives a reason each time, and it's always something that God does or gives. They will be comforted. They will be shown mercy. They will see God.\nThis study compares keeping watch over how happy we feel with being blessed by God. As you read, notice what each person has now, and what each one is promised.",
        asks: [
          ["Look closely", "Read Matthew 5:1–12. Which people does Jesus call blessed, and what does He promise to each of them?"],
          ["Mind and body", "When do you find yourself checking whether you're as happy as you should be?"],
          ["Think it through", "How could someone be mourning and be blessed at the same time?"],
          ["Compare", "What does each man in Luke 18 say to God about himself?"],
          ["Your own life", "Which of these blessings do you most need to hear today, and why?"],
          ["Pull it together", "How would you explain the word “blessed” to a friend who thinks that it only means happy?"],
        ],
        outside: {
          before: 3,
          title: "Checking the thermometer",
          read: "Most of us want to be happy, and there's nothing wrong with that. Felicia Zerwas and other psychologists wanted to know why it sometimes backfires. In three studies, they asked more than 1,800 people how they thought about their own happiness, and how their lives were going.",
          more: "Wanting to be happy didn't seem to hurt anybody. What went along with trouble was worrying about it, and judging whether they were happy enough. People who did that were less satisfied with their lives, on the whole, and they had more signs of depression.\nPart of the reason seems to be what happens at good moments. If you keep asking whether this is as good as it ought to be, you can end up disappointed by something good. Think of someone at their own birthday party who can't stop wondering whether it's fun enough.\nThe researchers suggest letting our feelings come, the good ones and the hard ones, without grading them.\nA study like this can show that two things go together. It can't tell us that one always causes the other. And if you've been feeling low for a long time, that isn't a mistake that you're making. Please talk to a doctor, or to someone you trust.",
          from: [
            {
              who: "American Psychological Association, August 1, 2024",
              url: "https://www.apa.org/news/press/releases/2024/08/judging-your-happiness",
            },
          ],
        },
        connect: {
          before: 4,
          at: "LUK.18",
          verses: "9-14",
          title: "Two men at prayer",
          read: "Jesus tells a story about two men who go to the temple to pray. One is a Pharisee, a man who keeps the rules carefully. He thanks God that he isn't like other people, and he lists the good things that he does.\nThe other is a tax collector. He stands at a distance and won't even look up. All he says is, “God, have mercy on me, a sinner!”\nJesus says that this second man, “rather than the Pharisee, went home justified.” That means that he was right with God.",
        },
        side: {
          before: 5,
          title: "Keeping score, or coming empty",
          read: "The Pharisee is measuring. He looks at himself, and then at the man behind him, and he's pleased with the score. We can do that with our goodness, and we can do it with our happiness, too.\nThe tax collector has nothing to measure. He looks like the first person on Jesus' list, the one who is “poor in spirit.” He brings God his need, and he goes home with more than he came with.\nHis is the way to follow. Being blessed doesn't depend on how we feel today. It depends on the One who makes the promise. So you don't have to pretend that you're fine, and you don't have to hurry through your tears. Jesus knew about people who mourn, and He called them blessed.",
        },
        live: {
          try: "Pick one of the Beatitudes and write it where you'll see it in the morning. When you notice that you're grading your day, read it instead.",
          pray: "Tell God how you really are today. Then ask Him for what you need, in as few words as the tax collector used.",
        },
      },
    ],
  },
};

// Prayers for Easter, Thanksgiving and Christmas, offered with the matching look.
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { applyAppearance } from "./appearance.js";
import { dailyOn } from "./home.js";

const SEASON_PRAYERS = {
  easter: {
    title: "An Easter prayer",
    list: [
      [
        "Risen Lord, the stone is rolled away and the grave is empty. Let that hope roll away my fears today. Amen.",
        "Matthew 28:6",
      ],
      [
        "Jesus, You carried the cross for me. Help me walk today in the new life You won. Amen.",
        "Romans 6:4",
      ],
      ["Lord, like the women at the tomb, let me run to tell others that You are alive. Amen.", "Luke 24:9"],
      [
        "Father, thank You that because He lives, we will live also. Fill our home with that joy. Amen.",
        "John 14:19",
      ],
      [
        "Lamb of God, You took away the sin of the world. Wash me clean and make my heart new. Amen.",
        "John 1:29",
      ],
      [
        "Lord, when I doubt like Thomas, show me Your hands and help me say, my Lord and my God. Amen.",
        "John 20:28",
      ],
      [
        "Good Shepherd, You laid down Your life and took it up again. Keep my family safe in Your hands. Amen.",
        "John 10:11",
      ],
    ],
  },
  fall: {
    title: "A prayer of thanks",
    list: [
      [
        "Lord of the harvest, thank You for every good gift on our table and every face around it. Amen.",
        "James 1:17",
      ],
      [
        "Father, as the leaves fall, teach me to let go of worry and trust Your faithful care. Amen.",
        "Matthew 6:26",
      ],
      [
        "Give thanks to the Lord, for He is good. Help me count my blessings one by one today. Amen.",
        "Psalm 107:1",
      ],
      [
        "Lord, You crown the year with Your goodness. Make my heart as full as the fields. Amen.",
        "Psalm 65:11",
      ],
      [
        "Thank You, God, for my family, near and far. Bind us together in Your love this season. Amen.",
        "Colossians 3:14",
      ],
      [
        "In everything give thanks. Lord, even on hard days, help me find a reason to praise You. Amen.",
        "1 Thessalonians 5:18",
      ],
      [
        "Father, the seasons change but You never do. Thank You for Your steady love. Amen.",
        "Lamentations 3:22-23",
      ],
    ],
  },
  christmas: {
    title: "A Christmas prayer",
    list: [
      [
        "Jesus, You came as a baby in a manger. Make room in my heart for You this Christmas. Amen.",
        "Luke 2:7",
      ],
      [
        "Father, like the wise men, let me follow Your light and bring You my best gifts. Amen.",
        "Matthew 2:10-11",
      ],
      [
        "Prince of Peace, quiet the busy days of this season and fill our home with Your peace. Amen.",
        "Isaiah 9:6",
      ],
      [
        "Lord, the shepherds heard good news of great joy. Let that joy be heard in our family too. Amen.",
        "Luke 2:10",
      ],
      ["Immanuel, God with us, thank You that I am never alone. Amen.", "Matthew 1:23"],
      ["Light of the world, shine through me to someone who needs kindness today. Amen.", "John 8:12"],
      [
        "Father, thank You for the greatest gift of all, Your Son. Help me give love as freely. Amen.",
        "John 3:16",
      ],
    ],
  },
};

// Today's prayer for the season, or nothing when the look isn't a seasonal one.
export function seasonPrayerHtml() {
  const s = SEASON_PRAYERS[store.get("style")];
  if (!s || !dailyOn("prayer")) return "";
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const [text, ref] = s.list[day % s.list.length];
  return `<div class="season-prayer"><h2>${esc(s.title)}</h2><p>${esc(text)}</p><small>${esc(ref)}</small></div>`;
}

// Easter Sunday (Western), by the anonymous Gregorian method.
export function easterOf(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31),
    day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}

// The season coming up, if they aren't already in its look and he hasn't asked this year.
function seasonFor(now = new Date()) {
  const y = now.getFullYear(),
    day = 864e5;
  const easter = easterOf(y);
  const thanks = new Date(y, 10, 1);
  thanks.setDate(1 + ((11 - thanks.getDay()) % 7) + 21); // fourth Thursday of November
  if (now >= new Date(y, 11, 1) && now < new Date(y, 11, 27))
    return {
      key: `christmas-${y}`,
      look: "christmas",
      looks: ["christmas", "nativity"],
      icon: "🎄",
      ask: "It's almost Christmas! 🎄 Want me to make your Bible look Christmasy?",
    };
  if (now >= new Date(easter - 14 * day) && now < new Date(+easter + 2 * day))
    return {
      key: `easter-${y}`,
      look: "easter",
      looks: ["easter"],
      icon: "🌷",
      ask: "Easter is coming! 🌷 Want your Bible to look like spring and Easter?",
    };
  if (now >= new Date(y, 10, 1) && now < new Date(+thanks + day))
    return {
      key: `fall-${y}`,
      look: "fall",
      looks: ["fall"],
      icon: "🍂",
      ask: "It's Thanksgiving time! 🍂 Want your Bible to look like fall?",
    };
  return null;
}

// The look to offer for this season, or null when they already have one or were asked before.
export function seasonOffer() {
  const s = seasonFor();
  if (
    !s ||
    store.kidsVisit() ||
    s.looks.includes(store.get("style")) ||
    store.get("style") === "seasons" ||
    (store.get("seasonAsked") || {})[s.key]
  )
    return null;
  return s;
}

// Changes the look, and shows it right away.
export function setStyle(v) {
  store.set("style", v);
  applyAppearance();
}

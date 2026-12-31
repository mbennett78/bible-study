// Jesus reaches out and puts His hand on someone who is sick, hurt or small (Mark 1:41, 6:5, 7:33, 8:23, 10:16;
// Luke 4:40, 13:13). For the compact pages: [who, x, size, { options }].
const JESUS = 122;
const Y = 188; // a place of their own, so that nothing moves them apart (inGroups in camera.js)

// x: where Jesus stands; who: the person in front of Him, `by` away. becomes: how that person looks once they are
// well. left: Jesus stands on the right and reaches to the left.
export function touches(x, who, size, { by = 56, becomes, left = false, ...more } = {}) {
  const side = left ? -1 : 1;
  const kneels = /kneel|leper/.test(who); // these are drawn looking to the left, everyone else to the right
  const person = { y: Y, flip: kneels === left, ...more };
  const place = [x + side * by, size];
  const people = becomes
    ? [
        [who, ...place, { ...person, at: { "0-38": [0, 0, 1], "46-100": [0, 0, 0] } }],
        [becomes, ...place, { ...person, at: { "0-38": [0, 0, 0], "46-100": [0, 0, 1] } }],
      ]
    : [[who, ...place, person]];
  return [...people, ["jesus_heals", x, JESUS, { y: Y, flip: left }]];
}

// Jesus with all twelve apostles (Mark 3:13-19, Luke 6:12-16): five stand behind, seven beside Him.
const LEFT = { flip: true };
const BEHIND = [["man_blue", 60], ["simeon", 108], ["benjamin", 250, LEFT], ["elisha", 296, LEFT], ["judas_iscariot", 338, LEFT]];
const BESIDE = [
  ["peter_open", 30],
  ["andrew", 78],
  ["james_son_of_zebedee", 122],
  ["john_apostle", 234, LEFT],
  ["philip_apostle", 276, LEFT],
  ["matthew", 312, LEFT],
  ["thomas", 344, LEFT],
];

export const jesusAndTheTwelve = [
  ...BEHIND.map(([who, x, side]) => [who, x, 88, { ...side, y: 158 }]),
  ...BESIDE.map(([who, x, side]) => [who, x, 98, { ...side, y: 192 }]),
  ["jesus", 178, 122, { y: 190, talks: true }],
];

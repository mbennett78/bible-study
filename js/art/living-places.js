// Small signs of life in the painted places (img/kids/place_<name>), wherever a story uses them: light
// that glows softly, a lamp or a fire, a cloud's shadow passing, a tear on a sad face. Everything sits
// at its spot in the 360 x 200 scene. js/art/picture-book.js draws them on top of the painting.
import { EYES } from "./blinking-eyes.js";
import { cloudShadow, flush, shine, tear } from "./scenery.js";

const holy = (x, y, r, color, strength) => [shine(x, y, r, color, strength), "shine"];
const ember = (x, y, r) => [shine(x, y, r, "#ffb04a", 0.5), "ember"];
const tears = (...spots) => [spots.map(([x, y, s]) => tear(x, y, s)).join("")];
const passing = (y, dark) => () => [[cloudShadow(y, dark), "clouds"]];

// Part of the painting stirs: a cloth that hangs, or leaves in the wind, from the point (px, py).
const cloth = (x, y, w, h) => ["", "hang", [x, y, w, h]];
const leaves = (x, y, w, h, px = x + w / 2, py = y + h) => ["", "wave", [x, y, w, h], [px, py]];
// Small stars, or light on the water, brighter and softer in turn.
const stars = (...spots) => {
  const [xs, ys] = [0, 1].map((k) => spots.map((spot) => spot[k]));
  const [x, y] = [Math.min(...xs) - 3, Math.min(...ys) - 3];
  return [spots.map(([sx, sy, r = 0.8]) => `<circle cx="${sx}" cy="${sy}" r="${r}" fill="#fff8dc"/>`).join(""), "shine", [x, y, Math.max(...xs) + 3 - x, Math.max(...ys) + 3 - y]];
};
const glints = (color, ...spots) => {
  const [xs, ys] = [0, 1].map((k) => spots.map((spot) => spot[k]));
  const [x, y] = [Math.min(...xs) - 1, Math.min(...ys) - 2];
  return [spots.map(([sx, sy, w = 9]) => `<path d="M${sx} ${sy} q ${w / 2} -1.6 ${w} 0 q ${-w / 2} 1.2 ${-w} 0 Z" fill="${color}"/>`).join(""), "shine", [x, y, Math.max(...xs) + 14 - x, Math.max(...ys) + 2 - y]];
};
const lake = (top, bottom) => () => {
  const some = (from) => Array.from({ length: 11 }, (_, i) => [70 + ((i * 97 + from) % 250), top + ((i * 31 + from) % (bottom - top)), 7 + (i % 3) * 2]);
  return [glints("#ffffffb0", ...some(0)), glints("#ffffff90", ...some(53))];
};
// A small clay lamp with its flame.
const lamp = (x, y) => [
  [`<path d="M${x - 7} ${y - 5} h13 l4 -1.500 l-2 3.500 c -2 3, -12 4, -15 -2 Z" fill="#b5703f" stroke="#5b3a1e" stroke-width="1"/>`, "", [x - 10, y - 10, 24, 13]],
  [`<path d="M${x + 9} ${y - 6} c -3 -3, -1 -6, 0.500 -9 c 1.500 3, 3 6, -0.500 9 Z" fill="#ffc24d"/><path d="M${x + 9} ${y - 6} c -1.500 -1.500, -.5 -3, 0.200 -4.500 c 0.700 1.500, 1.500 3, -0.200 4.500 Z" fill="#fff3c0"/>`, "flicker", [x + 4, y - 17, 10, 12]],
  [shine(x + 9, y - 10, 34, "#ffb04a", 0.5), "ember", [x - 26, y - 45, 70, 70]],
];

// Closed eyes over the open ones of one face, for a blink.
const lids = (face) => {
  const seen = face.split(" ");
  const eyes = [seen.slice(0, 4), seen.slice(4, 8)].map((eye) => eye.map(Number));
  const [x, y] = [Math.min(...eyes.map(([ex, , w]) => ex - w / 2)) - 2, Math.min(...eyes.map(([, ey, , h]) => ey - h / 2)) - 2];
  const [right, low] = [Math.max(...eyes.map(([ex, , w]) => ex + w / 2)) + 2, Math.max(...eyes.map(([, ey, , h]) => ey + h / 2)) + 2];
  const lid = ([ex, ey, w, h], color) => {
    const [rx, ry] = [w / 2 + 0.9, h / 2 + 0.9];
    return `<ellipse cx="${ex}" cy="${ey}" rx="${rx}" ry="${ry}" fill="#${color}"/><path d="M${ex - rx * 0.9} ${ey + ry * 0.1} Q ${ex} ${ey + ry * 1.05} ${ex + rx * 0.9} ${ey + ry * 0.1}" fill="none" stroke="#3a2014" stroke-width="${Math.max(0.6, h * 0.13)}" stroke-linecap="round"/>`;
  };
  return [lid(eyes[0], seen[8]) + lid(eyes[1], seen[9]), "lids", [x, y, right - x, low - y]];
};
export const signsOfLife = (place) => [...(LIVING_PLACES[place]?.() || []), ...(EYES[place] || []).map(lids)];

// The two olive trees in the hills by day, at dusk and at night, and the tree and bush by the desert road.
const twoOlives = () => [leaves(2, 0, 124, 72, 62, 74), leaves(270, 20, 84, 54, 318, 78)];
const desertTrees = () => [leaves(-2, 40, 70, 44, 34, 82), leaves(310, 66, 54, 34, 336, 98)];
const byTheTomb = () => [leaves(-14, -14, 104, 82, 30, 82), leaves(266, -16, 112, 60, 368, 8)];

const LIVING_PLACES = {
  // Rooms, streets and roads that many stories use
  home_room: () => [cloth(152, 34, 44, 52)],
  home_room_2: () => [cloth(164, 34, 44, 52)],
  home_night: () => [cloth(152, 34, 44, 52), stars([72, 62], [85, 52, 0.7], [97, 70, 1], [78, 80, 0.7], [112, 78, 0.9]), ...lamp(293, 66)],
  stone_hall: () => [cloth(222, 14, 96, 128)],
  ancient_city_street: () => [leaves(66, 4, 76, 56, 102, 50)],
  flat_roof_home: () => [leaves(250, 2, 102, 78, 302, 84)],
  hills_night: () => [...twoOlives(), stars([128, 8], [176, 30, 0.7], [206, 12, 1], [242, 34, 0.7], [255, 6, 0.8], [330, 9, 0.9], [22, 6, 0.8]), stars([150, 34, 0.7], [190, 6, 0.8], [232, 22, 0.9], [345, 24, 0.7], [118, 24, 0.8])],
  desert_night: () => [...desertTrees(), stars([12, 14], [34, 30, 0.7], [92, 8, 1], [140, 22, 0.8], [186, 10, 0.9], [230, 32, 0.7], [334, 12, 0.9]), stars([100, 44, 0.7], [118, 14, 0.8], [164, 38, 0.8], [210, 14, 1], [252, 8, 0.7], [348, 30, 0.8])],
  temple_courtyard: passing(160, 0.1),
  ancient_fortress_gate: () => [leaves(-14, -26, 118, 78, 20, 60)],
  palace_throne: () => [leaves(80, 20, 50, 38, 104, 54), leaves(219, 20, 50, 38, 243, 54)],
  desert_palm_road: () => [leaves(208, -8, 104, 68, 262, 60)],
  palace_night: () => [leaves(286, 54, 54, 34, 314, 88)],
  palace_windows: () => [leaves(286, 54, 54, 34, 314, 88)],
  persian_palace_room: () => [leaves(172, 64, 34, 24, 189, 86), leaves(253, 64, 34, 24, 270, 86)],
  village_road: () => [leaves(20, 58, 96, 44, 60, 60), leaves(196, -20, 130, 70, 300, 20)],
  orchard_road: () => [leaves(-24, -26, 160, 90, 40, 74), leaves(270, -22, 90, 74, 325, 66)],
  rocky_spring_oasis: () => [leaves(102, -8, 88, 58, 146, 48), leaves(152, 26, 64, 38, 184, 62), glints("#ffffffc0", [66, 72, 4], [70, 84, 4], [74, 94, 4], [90, 116, 12], [150, 119, 10], [220, 112, 12], [262, 108, 9], [300, 106, 10])],
  hills_road: () => [leaves(-24, -26, 142, 88, 40, 62), leaves(284, -4, 90, 62, 334, 60)],
  river_road: () => [leaves(-24, -26, 142, 88, 40, 62), leaves(268, -14, 104, 72, 328, 58), glints("#ffffffb0", [180, 78, 7], [206, 84], [238, 92], [266, 100], [300, 106], [330, 112, 8])],
  creation_meadow: () => [leaves(-24, -26, 142, 88, 40, 62), leaves(266, -20, 104, 74, 330, 56), glints("#ffffffb0", [168, 82, 7], [186, 88, 8], [204, 74, 6], [212, 90, 7])],
  stream_ford: () => [leaves(-24, -26, 142, 88, 40, 62), leaves(284, -16, 90, 72, 344, 56), glints("#ffffffb0", [150, 88], [182, 96], [216, 102], [250, 108], [286, 114], [322, 120])],
  river_bank: () => [leaves(-4, 6, 82, 56, 40, 60), leaves(248, -22, 120, 82, 318, 62), glints("#ffffffc0", [96, 96], [150, 88, 11], [176, 104], [206, 92], [120, 122], [186, 124, 11], [226, 116]), glints("#ffffff90", [72, 104], [134, 76, 8], [214, 72, 8], [164, 134, 11], [240, 128])],
  desert_hills: () => [leaves(-20, -18, 112, 76, 30, 62), leaves(264, 38, 102, 44, 324, 80)],
  dark_valley: () => [stars([128, 10], [150, 22, 0.7], [186, 8, 0.9], [214, 26, 0.7], [240, 12, 0.8])],
  wheat_field_gold: () => [leaves(-16, 24, 74, 84, 14, 104), leaves(-22, 88, 100, 84, 12, 168), leaves(296, 88, 88, 74, 348, 158)],
  barley_field: () => [...twoOlives()],
  mountain_in_flood: () => [glints("#ffffffb0", [96, 84], [150, 92, 11], [214, 80], [262, 90, 11], [300, 100], [184, 112, 12], [240, 124, 12], [120, 108]), glints("#ffffff90", [80, 96], [170, 80], [230, 104, 12], [290, 118, 12], [206, 130, 11], [140, 120, 10])],
  lake_night: () => [glints("#dfe6ff80", [40, 30], [96, 52, 11], [150, 24], [210, 60, 11], [260, 36], [300, 74, 10], [60, 84, 10], [180, 88, 11]), glints("#dfe6ff60", [70, 40, 10], [128, 70, 10], [186, 44], [240, 80, 11], [320, 50], [20, 62], [220, 22])],
  mountain_after_flood: () => [glints("#ffffffc0", [92, 162, 12], [120, 166, 9], [186, 154, 7], [304, 140, 10], [322, 176, 14], [340, 180, 8])],
  // Lamps and torches, brighter and softer in turn
  ancient_temple_interior: () => [ember(43, 72, 40), ember(319, 72, 40), ember(97, 82, 26), ember(266, 82, 26)],
  temple_night: () => [ember(180, 92, 34)],
  prison_cell: () => [ember(44, 36, 46), stars([262, 42, 0.8], [318, 26, 0.7], [326, 56, 0.8], [346, 12, 0.7], [286, 20, 0.7])],
  john_baptist_in_prison: () => [ember(45, 34, 44)],
  judas_betrayal: () => [ember(293, 68, 26), ember(329, 71, 24)],
  joseph_interprets_prison_dreams: () => [holy(300, 20, 70, "#fff3c4", 0.35)],
  mary_with_believers_praying: () => [ember(241, 174, 44), ember(82, 34, 20)],
  esau_sells_birthright: () => [ember(172, 172, 46)],
  darkness: () => [ember(155, 128, 44)],
  passover_mourning: () => [ember(264, 92, 26)],
  heaven: () => [holy(180, 58, 84, "#fff6cf", 0.6)],
  // Leaves in the finished paintings, away from everyone in them
  gethsemane_jesus_praying: () => [leaves(120, -26, 124, 66, 100, 2), leaves(310, 22, 66, 58, 350, 78)],
  gethsemane_disciples_sleeping: () => [leaves(150, -30, 150, 64, 150, -4)],
  quiet_landscape: () => [leaves(218, -4, 142, 74, 300, 74)],
  abraham_promised_land: () => [leaves(54, -28, 116, 56, 60, 0)],
  mustard_seed_and_tree: () => [leaves(-20, -26, 158, 66, -10, 6)],
  mary_joseph_journey_bethlehem: () => [leaves(-18, -26, 80, 56, -6, 10)],
  spies_giant_grapes: () => [leaves(28, -30, 120, 44, 40, -8)],
  jesus_temptation_wilderness: () => [leaves(-10, -26, 150, 62, 6, 6)],
  hezekiah_prays_letter: () => [leaves(-24, -22, 122, 62, -10, 14)],
  creation_day6_animals_people: () => [glints("#ffffffd0", [326, 46, 5], [332, 58, 5], [328, 68, 5], [312, 86, 9], [338, 92, 9])],
  garden_eden_four_rivers: () => [glints("#ffffffc0", [168, 90, 6], [150, 100, 10], [130, 116, 8], [214, 114, 9], [236, 122, 9], [86, 128, 10], [60, 142, 10], [262, 134, 10], [292, 146, 10], [300, 72, 8]), glints("#ffffffa0", [176, 96, 6], [110, 122, 10], [226, 104, 8], [48, 130, 9], [276, 122, 9], [312, 134, 10], [54, 56, 8], [310, 62, 8])],
  desert_bend: () => [leaves(28, 28, 78, 44, 62, 74), leaves(270, 36, 84, 42, 318, 78)],
  tomb_open_without_stone: byTheTomb,
  tomb_closed: byTheTomb,
  lake_dawn: lake(50, 108),
  nile_bank: lake(50, 108),
  nile_shore: lake(16, 92),
  // Light from God, or around angels
  transfiguration: () => [holy(178, 50, 122, "#fffbe8", 0.55)],
  ascension: () => [holy(178, 48, 100, "#fffbe8", 0.6)],
  isaiah_temple_seraphs: () => [holy(224, 72, 100, "#fff3b8", 0.6)],
  jesus_baptism: () => [holy(172, 14, 78, "#fffbe0", 0.65)],
  stephen_looks_to_heaven: () => [holy(180, 14, 95, "#fffbe8", 0.6)],
  shepherds_hear_angel: () => [holy(252, 46, 80), holy(142, 20, 60), ember(34, 170, 34)],
  mary_angel_annunciation: () => [holy(302, 60, 90, "#fff3c4", 0.42)],
  peter_angel_freed_prison: () => [holy(212, 62, 95, "#fff3c4", 0.42)],
  road_to_damascus: () => [holy(310, 16, 170, "#fffbe8", 0.6)],
  solomon_temple_cloud: () => [holy(230, 70, 110, "#fffdf2", 0.55)],
  tabernacle_cloud: () => [holy(234, 26, 100, "#ffffff", 0.5)],
  revelation_lamb_scroll: () => [holy(276, 48, 85)],
  new_heaven_new_earth: () => [holy(258, 78, 100, "#fff8d0", 0.6)],
  creation_day1_light: () => [holy(30, 56, 170, "#fffbe0", 0.6)],
  hand_on_wall: () => [holy(150, 50, 80, "#ffe58a", 0.5)],
  writing_on_wall: () => [holy(238, 26, 66, "#ffe58a", 0.5)],
  elisha_servant_chariots_fire: () => [holy(284, 50, 74, "#ffd76a", 0.5), holy(168, 62, 44, "#ffd76a", 0.45), ember(118, 40, 30)],
  jonah_prays_in_fish: () => [holy(232, 6, 120, "#d6fff2", 0.4)],
  // Sun, moon, lamps and fires
  creation_day4_lights: () => [holy(47, 49, 66)],
  risen_jesus_tomb_sunrise: () => [holy(55, 72, 84)],
  empty_tomb_sunrise: () => [holy(78, 62, 80, "#fff1c0", 0.45)],
  garden_at_night: () => [holy(259, 17, 46, "#eaf0ff", 0.55)],
  moses_burning_bush_spotted: () => [ember(242, 70, 56)],
  moses_kneels_by_bush: () => [ember(268, 100, 50)],
  furnace_fourth_figure: () => [ember(262, 160, 56), holy(310, 96, 54, "#fff3c4", 0.45)],
  peter_first_denial: () => [ember(180, 150, 46)],
  peter_second_denial: () => [ember(212, 158, 58)],
  peter_third_denial: () => [ember(180, 146, 42)],
  mary_holds_baby_jesus: () => [holy(306, 31, 22, "#fffbe8", 0.6), ember(84, 57, 40)],
  jesus_birth_manger: () => [holy(56, 30, 24, "#fffbe8", 0.6), ember(282, 32, 46)],
  passover_doorway: () => [ember(311, 80, 34)],
  paul_writing_epistle_prison: () => [ember(268, 106, 38)],
  abraham_stars_descendants: () => [ember(44, 122, 34)],
  // Tears, on faces already painted crying
  jacob_grieves_over_robe: () => [tears([93, 77, 1.5], [125, 76, 1.5])],
  esau_discovers_blessing: () => [tears([262, 74, 1.7])],
  joseph_reveals_himself: () => [tears([149, 62, 1.6])],
  joseph_reunites_with_jacob: () => [tears([156, 62, 1.4])],
  angels_at_tomb: () => [tears([107.5, 102, 1.4])],
  mary_magdalene_risen_jesus: () => [tears([134, 98, 1.5])],
  jesus_raises_widows_son: () => [tears([256, 85, 1.4])],
  hagar_ishmael_well: () => [tears([97.5, 88, 1.5])],
  judas_remorse: () => [tears([112, 98, 1.5])],
  peter_weeps: () => [tears([229, 80, 1.4])],
  crucifixion_witnesses: () => [tears([123, 114, 1.3])],
  cain_abel_offerings: () => [[flush(62, 88, 11) + flush(92, 84, 8)]],
  // A cloud's shadow passing over open land
  green_pasture: () => [...passing(142)(), ...twoOlives()],
  hill_country_olive_fig_trees: () => [...passing(140)(), leaves(-18, -24, 156, 96, 30, 62), leaves(262, -24, 110, 82, 346, 62)],
  wilderness_desert_road: () => [...passing(146)(), ...desertTrees()],
  desert_road_dawn: () => [...passing(146, 0.13)(), ...desertTrees()],
  desert_dusk: () => [...passing(146, 0.13)(), ...desertTrees()],
  hills_dusk: () => [...passing(144, 0.13)(), ...twoOlives()],
  sea_of_galilee: () => [...passing(156)(), leaves(-22, -22, 128, 82, 10, 60), leaves(296, -18, 90, 70, 366, 18), glints("#ffffffb0", [60, 80], [96, 92, 8], [128, 78, 7], [150, 100], [184, 86, 8], [206, 104, 7], [226, 78])],
};

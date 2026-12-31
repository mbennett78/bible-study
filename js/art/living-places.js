// Small signs of life in the painted places (img/kids/place_<name>), wherever a story uses them: light
// that glows softly, a lamp or a fire, a cloud's shadow passing, a tear on a sad face. Everything sits
// at its spot in the 360 x 200 scene. js/art/picture-book.js draws them on top of the painting.
import { cloudShadow, flush, shine, tear } from "./scenery.js";

const holy = (x, y, r, color, strength) => [shine(x, y, r, color, strength), "shine"];
const ember = (x, y, r) => [shine(x, y, r, "#ffb04a", 0.5), "ember"];
const tears = (...spots) => [spots.map(([x, y, s]) => tear(x, y, s)).join("")];
const passing = (y, dark) => () => [[cloudShadow(y, dark), "clouds"]];

export const LIVING_PLACES = {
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
  green_pasture: passing(142),
  hill_country_olive_fig_trees: passing(140),
  wilderness_desert_road: passing(146),
  desert_road_dawn: passing(146, 0.13),
  desert_dusk: passing(146, 0.13),
  hills_dusk: passing(144, 0.13),
  sea_of_galilee: passing(156),
};

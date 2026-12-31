// Moses throws down the stone tablets, and they break at the foot of the mountain (Exodus 32:19). He
// holds them, shaking with anger; they fall and turn, hit the ground, and break: pieces fly, dust goes
// up and the ground shakes. The camp, the tablets and the broken stones are cut from one painting, so
// they are in the right place without being moved.
import { backdrop, paint, together } from "./picture-book.js";
import { MOMENT, fromTo, puff, shaking, timeline } from "./real-motion.js";

// When each thing happens, in seconds.
export const BREAK_SECONDS = 11;
const [LIFT, GO, HIT] = [2.6, 3.1, 3.75];
const breaking = timeline(BREAK_SECONDS);
const hidden = [0, 0, 0];
// The inside of the painting's frame.
const FRAME = [[85.4, 6.8], [274.6, 6.8], [274.6, 193], [85.4, 193]];

// A tablet: from his hands ([x, y] from where it was painted, and its turn) to the ground.
function tablet(place, middle, [handX, handY, handTurn], [downX, downY, downTurn]) {
  const look = (t) => {
    if (t <= GO) {
      const angry = t > 0.8 ? 0.5 * Math.sin(t * 40) : 0;
      const up = t > LIFT ? -9 * Math.sin((Math.PI / 2) * ((t - LIFT) / (GO - LIFT))) : 0;
      return [handX + angry, handY + up, 1, 0.92, handTurn + up * 0.5];
    }
    const s = (t - GO) / (HIT - GO);
    const top = handY - 9;
    return [handX + (downX - handX) * s, top - 8 * s + (downY - top + 8) * s * s, 1, 0.92 + 0.08 * s, handTurn - 4.5 + (downTurn - handTurn + 4.5) * s];
  };
  return backdrop(place, {
    pace: "linear",
    around: middle,
    held: hidden,
    at: { ...breaking([...fromTo(0, GO, 90), ...fromTo(GO, HIT, 16)], look), ...breaking([HIT + MOMENT, BREAK_SECONDS], () => hidden) },
  });
}

// A chip of stone that flies off, bounces once and lies still.
function chip(size, [x, y], [toX, toY], high, turns) {
  const long = 0.75;
  const flying = (t) => {
    const s = Math.min(1, (t - HIT) / long);
    const bounce = Math.min(1, Math.max(0, (t - HIT - long) / 0.3));
    return [x + (toX - x) * (s + 0.12 * bounce), y + (toY - y) * s - high * 4 * s * (1 - s) - high * 0.6 * bounce * (1 - bounce), 1, size, turns * (s + 0.1 * bounce)];
  };
  return paint(`<path d="M-5 2.6 L-3.6 -2.8 L1.4 -4 L5 -.6 L3.8 3 Z" fill="#a98a6c" stroke="#5b3a1e" stroke-width="1.1" stroke-linejoin="round"/><path d="M-3.6 -2.8 L1.4 -4 L2 -1.4 L-2.6 -.4 Z" fill="#cbae8e"/>`, {
    pace: "linear",
    around: [0, 0],
    held: flying(BREAK_SECONDS),
    at: { ...breaking([0, HIT], () => [x, y, 0]), ...breaking([HIT + MOMENT, ...fromTo(HIT + 0.05, HIT + long + 0.3, 22), BREAK_SECONDS], flying) },
  });
}

const dustAt = (...where) => puff(BREAK_SECONDS, ...where, HIT - 0.06);

const shaken = () =>
  together(
    [
      backdrop("calf_camp"),
      together(
        [
          backdrop("tablets_broken", { held: [0, 0, 1], at: breaking([0, HIT, HIT + MOMENT, BREAK_SECONDS], (t) => (t <= HIT ? hidden : [0, 0, 1])) }),
          tablet("tablet_right", [215, 147], [-35, -40, 12], [16, 14, 34]),
          tablet("tablet_left", [176, 157.5], [-34, -44, 18], [11, 4, 36]),
          chip(1, [184, 172], [138, 184], 30, -420),
          chip(0.7, [196, 170], [156, 190], 44, -600),
          chip(0.8, [222, 170], [262, 178], 36, 500),
          chip(0.6, [210, 166], [250, 152], 40, 380),
          chip(0.55, [190, 166], [150, 160], 34, -300),
          dustAt([[168, 178, 13], [150, 184, 10], [184, 182, 12]], [170, 182], [-26, -5], 1.5),
          dustAt([[236, 178, 13], [256, 184, 10], [220, 182, 12]], [236, 182], [22, -5], 1.5),
          dustAt([[186, 170, 10], [208, 164, 12], [226, 170, 10], [200, 180, 9]], [206, 178], [0, -8], 1.3),
        ],
        { within: FRAME },
      ),
    ],
    shaking(BREAK_SECONDS, HIT, 2.4),
  );

// "He throws the tablets down, and they break." The painting fills the page: first his face and his hands, then
// down with the stones to the ground.
const CLOSE = 1.93;
const closeTo = (top) => [0, (100 - top) * CLOSE - 100, 1, CLOSE];
const ease = (t) => t * t * (3 - 2 * t);
export const tabletsBreak = () => [
  together([shaken()], {
    around: [180, 100],
    held: closeTo(89),
    at: breaking([0, GO, ...fromTo(GO, HIT + 0.25, 10), BREAK_SECONDS], (t) => closeTo(22 + 67 * ease(Math.min(1, Math.max(0, (t - GO) / (HIT + 0.25 - GO)))))),
  }),
];

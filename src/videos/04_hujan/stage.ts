// STAGE (story): episode C "Arza dan Hujan Deras".
// Set geography (from engine/kits/grocery/store.tsx - the REAL set, not the naskah's
// invented layout): shop interior x -4..4, z -14..4. Front wall z ~4.1 with the door
// in the MIDDLE (x 0, two leaves swung inward) and windows at x +/-2.4. Counter on
// the LEFT (-2.4, 0.45, 1.6). Shelves along x +/-1.3 (z -11.85..-2.25) and back wall.
// Sidewalk z 5.5-8.5, street/parking z ~9.5. Table near the LEFT window at (-1.8, 0, 3.0).
// Kids sit on the +z side of the table (z 3.5) facing -z in beat 6 (faces to camera),
// turn to face the window (+z, view 'back') in beat 7 (backs to camera, per naskah).
// Beat 8 starts with the kids already standing (the rise from the chairs happens
// between cuts - the rig's sit flag is binary and toggling it mid-shot pops the hip
// 0.5m -> ~0.9m in one frame).
// Talk flags follow the silencedetect speech windows (ground truth): only the
// dialogue lines are spoken on-screen (Arza beat 2/3, Goldman beat 5/6, Amira beat 9);
// the rest is Rehan narrating.
import {SHOT_START} from './timeline';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {seq} from '../../engine/chars/rig';
import {shotAt} from '../../engine/core/clock';

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type XZ = [number, number];
const lerpXZ = (a: XZ, b: XZ, t: number): XZ => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** position along a path: a -> b between lf0..lf1 (smoothstep), clamped outside */
const moveTo = (lf: number, a: XZ, b: XZ, lf0: number, lf1: number): XZ => {
  if (lf <= lf0) return a;
  if (lf >= lf1) return b;
  return lerpXZ(a, b, sm((lf - lf0) / (lf1 - lf0)));
};
/** two-segment path a -> b -> c (lf0..lf1, then lf1..lf2) */
const moveTo2 = (lf: number, a: XZ, b: XZ, c: XZ, lf0: number, lf1: number, lf2: number): XZ =>
  lf <= lf1 ? moveTo(lf, a, b, lf0, lf1) : moveTo(lf, b, c, lf1, lf2);
const talkIn = (lf: number, a: number, b: number) => lf >= a && lf < b;

/** red ball (r 0.09) - shared with set.tsx. Beat 1: passed Arza->Dira->Amira->Arza.
 *  Beat 2: at Arza's feet. Beat 3: rolls a little toward the sidewalk when abandoned.
 *  Beats 4-9: stays at (-0.6, 8.6). Beat 10: picked up by Arza at lf 60 (set.tsx
 *  attaches it to his handR from then on). */
export function ballPos(f: number): [number, number, number] {
  const keys: [number, number, number][] = [
    [0, -0.9, 7.5], [45, -0.9, 7.5], [60, 0.9, 7.5], [105, 0.9, 7.5],
    [120, 0, 7.0], [150, 0, 7.0], [180, -0.9, 7.5],
    [330, -0.9, 7.5], [390, -0.6, 8.6], [1656, -0.6, 8.6],
  ];
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1][0] <= f) i++;
  const [f0, x0, z0] = keys[i];
  if (i + 1 >= keys.length) return [x0, 0.09, z0];
  const [f1, x1, z1] = keys[i + 1];
  const t = sm((f - f0) / (f1 - f0));
  return [lerp(x0, x1, t), 0.09, lerp(z0, z1, t)];
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const bp = ballPos(f);
  const ballGaze: [number, number, number] = [bp[0], 0.5, bp[2]];
  switch (st.name) {
    case 'bola': {
      // playing ball in the street, sunny. Ball passes Arza->Dira->Amira->Arza.
      P.push(
        {p: [-0.9, 0, 7.5], who: 'arza', gaze: ballGaze, ...seq(lf, [[0, 'bounce', 'happy'], [90, 'idle', 'happy']])},
        {p: [0.9, 0, 7.5], who: 'dira', gaze: ballGaze, ...seq(lf, [[0, 'idle', 'happy'], [45, 'bounce', 'happy'], [105, 'idle', 'happy']])},
        {p: [0.5, 0, 7.0], who: 'amira', gaze: ballGaze, ...seq(lf, [[0, 'idle', 'happy'], [120, 'bounce', 'happy']])},
      );
      break;
    }
    case 'gelap': {
      // sky darkens; the kids notice one by one and look up (Arza first).
      const sky: [number, number, number] = [0, 4, 6];
      P.push(
        {p: [-0.9, 0, 7.5], who: 'arza', gaze: sky, talk: talkIn(lf, 1, 66), ...seq(lf, [[0, 'think', 'worried']])},
        {p: [0.9, 0, 7.5], who: 'dira', gaze: sky, ...seq(lf, [[0, 'idle', 'neutral'], [15, 'think', 'worried']])},
        {p: [0.5, 0, 7.0], who: 'amira', gaze: sky, ...seq(lf, [[0, 'idle', 'neutral'], [30, 'think', 'worried']])},
      );
      break;
    }
    case 'hujan': {
      // heavy rain - run to the shop door (pace 2.2), arrive panting.
      // STAGGERED starts so the lanes never cross (PP gate): Dira runs first
      // (lf 0-130), Amira follows (lf 10-150), Arza hesitates a beat then runs
      // (lf 20-150). They bunch on the LEFT half of the doorway so the beat-4
      // camera can dolly through the RIGHT half of the open door.
      const a = moveTo(lf, [-0.9, 7.5], [-1.0, 5.4], 20, 150);
      const d = moveTo(lf, [0.9, 7.5], [0.8, 5.6], 0, 130);
      const m = moveTo(lf, [0.5, 7.0], [0.0, 5.5], 0, 150);
      P.push(
        {p: [a[0], 0, a[1]], who: 'arza', pace: 2.2, talk: talkIn(lf, 1, 51), ...seq(lf, [[0, 'idle', 'worried'], [20, 'walk', 'worried'], [150, 'tired', 'tired']])},
        {p: [d[0], 0, d[1]], who: 'dira', pace: 2.2, ...seq(lf, [[0, 'walk', 'worried'], [130, 'tired', 'tired']])},
        {p: [m[0], 0, m[1]], who: 'amira', pace: 2.2, ...seq(lf, [[0, 'walk', 'worried'], [150, 'tired', 'tired']])},
      );
      break;
    }
    case 'toko': {
      // through the middle door (x 0, leaves swung inward) into the shop, wet + panting.
      // Kids stay on the LEFT half of the doorway; the camera dollies through the
      // RIGHT half (see takes.ts - the dolly runs early, 17-18.5s, while the kids
      // are still approaching the door, so the camera never meets them in it).
      const a = moveTo(lf, [-1.0, 5.4], [-0.9, 3.0], 0, 90);
      const d = moveTo(lf, [0.8, 5.6], [0.5, 3.3], 0, 90);
      const m = moveTo(lf, [0.0, 5.5], [-0.4, 3.2], 0, 90);
      const enter = [[0, 'walk', 'worried'], [90, 'tired', 'tired']] as [number, 'walk' | 'tired', 'worried' | 'tired'][];
      P.push(
        {p: [a[0], 0, a[1]], who: 'arza', pace: 1.6, gaze: [-2.4, 1.2, 1.6], ...seq(lf, enter)},
        {p: [d[0], 0, d[1]], who: 'dira', pace: 1.6, gaze: [-2.4, 1.2, 1.6], ...seq(lf, enter)},
        {p: [m[0], 0, m[1]], who: 'amira', pace: 1.6, gaze: [-2.4, 1.2, 1.6], ...seq(lf, enter)},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [0, 1, 4], ...seq(lf, [[0, 'lookSide', 'surprised'], [60, 'idle', 'surprised']])},
      );
      break;
    }
    case 'masuk': {
      // Goldman is ALREADY beside the kids at (-0.2, 2.8) when the beat starts (he stepped
      // over during the cut from beat 4). No walk across the frame: walking left->right in
      // front of the kids covered Arza's face for 18 frames (OCCL passing). He just
      // presents the 3 towels. Kids gaze at him.
      const g: [number, number] = [-0.2, 2.8];
      P.push(
        {p: [-0.9, 0, 3.2], who: 'arza', gaze: [-0.2, 1.2, 2.8], ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [0.5, 0, 3.3], who: 'dira', gaze: [-0.2, 1.2, 2.8], ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-0.4, 0, 3.2], who: 'amira', gaze: [-0.2, 1.2, 2.8], ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [g[0], 0, g[1]], who: 'goldman', pace: 1.2, talk: talkIn(lf, 0, 41), gaze: [0, 0.8, 3.2], ...seq(lf, [[0, 'walk', 'happy'], [90, 'present', 'happy']])},
      );
      break;
    }
    case 'cokelat': {
      // seated at the table near the left window, facing -z (faces to camera).
      // Goldman is ALREADY at the table's side (he came over during the cut) so he
      // never walks between the camera and the kids (FGBLOCK). He serves the cups.
      // Table at z 2.7, kids at z 3.4: 0.7 m clear of the table's PT radius (0.578).
      P.push(
        {p: [-1.8, 0, 3.4], who: 'arza', sit: true, view: 'front', gaze: [-0.5, 1.2, 2.0], ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-2.35, 0, 3.4], who: 'dira', sit: true, view: 'front', gaze: [-0.5, 1.2, 2.0], ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-1.25, 0, 3.4], who: 'amira', sit: true, view: 'front', gaze: [-0.5, 1.2, 2.0], ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-0.5, 0, 2.0], who: 'goldman', talk: talkIn(lf, 1, 82), gaze: [-1.8, 0.8, 3.4], ...seq(lf, [[0, 'present', 'happy'], [120, 'idle', 'happy']])},
      );
      break;
    }
    case 'jendela': {
      // quiet beat: backs to camera, watching the rain through the left window.
      const win: [number, number, number] = [-1.8, 1.5, 4.0];
      P.push(
        {p: [-1.8, 0, 3.4], who: 'arza', sit: true, view: 'back', gaze: win, ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-2.35, 0, 3.4], who: 'dira', sit: true, view: 'back', gaze: win, ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-1.25, 0, 3.4], who: 'amira', sit: true, view: 'back', gaze: win, ...seq(lf, [[0, 'idle', 'happy']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [-1.8, 0.8, 3.4], ...seq(lf, [[0, 'idle', 'neutral']])},
      );
      break;
    }
    case 'reda': {
      // rain stops, sun returns. Kids already standing (rose between cuts), look at
      // the window, then walk to the door. NO PASSING: destinations keep their
      // left-to-right order (Dira leftmost, Arza middle, Amira rightmost) so nobody
      // ever crosses anyone (PP gate). They stand 0.7 m from the table centre
      // (z 3.4 vs table z 2.7) so the PT checker stays clear.
      const a = moveTo(lf, [-1.8, 3.4], [0.0, 3.4], 75, 150);
      const d = moveTo(lf, [-2.35, 3.4], [-0.9, 3.4], 75, 150);
      const m = moveTo(lf, [-1.25, 3.4], [0.9, 3.5], 75, 150);
      const win: [number, number, number] = [-1.8, 1.5, 4.0];
      P.push(
        {p: [a[0], 0, a[1]], who: 'arza', pace: 1.4, gaze: win, ...seq(lf, [[0, 'idle', 'happy'], [75, 'walk', 'happy']])},
        {p: [d[0], 0, d[1]], who: 'dira', pace: 1.4, gaze: win, ...seq(lf, [[0, 'idle', 'happy'], [75, 'walk', 'happy']])},
        {p: [m[0], 0, m[1]], who: 'amira', pace: 1.4, gaze: win, ...seq(lf, [[0, 'idle', 'happy'], [75, 'walk', 'happy']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: win, ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'pelangi': {
      // out to the sidewalk, pointing up at the rainbow. Goldman in the doorway.
      // Kids start at z 5.0 (0.7 m clear of Goldman at z 4.3 - PP gate).
      const a = moveTo(lf, [0.0, 5.0], [0.0, 6.2], 0, 45);
      const d = moveTo(lf, [-0.9, 5.0], [-0.9, 6.2], 0, 45);
      const m = moveTo(lf, [0.9, 5.0], [0.9, 6.3], 0, 45);
      const sky: [number, number, number] = [0, 12, -10];
      const point = [[0, 'walk', 'happy'], [45, 'point', 'surprised']] as [number, 'walk' | 'point', 'happy' | 'surprised'][];
      P.push(
        {p: [a[0], 0, a[1]], who: 'arza', pace: 1.4, gaze: sky, pointUp: lf >= 45, ...seq(lf, point)},
        {p: [d[0], 0, d[1]], who: 'dira', pace: 1.4, gaze: sky, pointUp: lf >= 45, ...seq(lf, point)},
        {p: [m[0], 0, m[1]], who: 'amira', pace: 1.4, gaze: sky, pointUp: lf >= 45, talk: talkIn(lf, 1, 60), ...seq(lf, point)},
        {p: [0, 0, 4.3], who: 'goldman', gaze: sky, ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'teman': {
      // wave goodbye (lf 0-30), then Arza picks up the ball (lf 30-60) and they
      // walk home to the left - a SHORT walk (to x -3.5, not -6) so the EWS camera
      // stays in front of the far buildings and Goldman stays in frame.
      const a = moveTo(lf, [0.0, 6.2], [-0.6, 8.6], 30, 60);
      const a2 = moveTo(lf, [-0.6, 8.6], [-2.8, 7.5], 60, 126);
      const ax = lf < 60 ? a[0] : a2[0], az = lf < 60 ? a[1] : a2[1];
      const d = moveTo(lf, [-0.9, 6.2], [-1.6, 7.5], 30, 126);
      const m = moveTo(lf, [0.9, 6.3], [-1.0, 7.5], 30, 126);
      const home = [[0, 'wave', 'happy'], [30, 'walk', 'happy']] as [number, 'wave' | 'walk', 'happy'][];
      P.push(
        {p: [ax, 0, az], who: 'arza', pace: 1.2, gaze: [0, 1, 4.3], ...seq(lf, home)},
        {p: [d[0], 0, d[1]], who: 'dira', pace: 1.2, gaze: [0, 1, 4.3], ...seq(lf, home)},
        {p: [m[0], 0, m[1]], who: 'amira', pace: 1.2, gaze: [0, 1, 4.3], ...seq(lf, home)},
        {p: [0, 0, 4.3], who: 'goldman', gaze: [-3, 0.8, 7], ...seq(lf, [[0, 'wave', 'happy']])},
      );
      break;
    }
  }
  return {
    people: P, carts: [], extra: [], cars: [], meters: [],
    things: {table: {p: [-1.8, 0, 2.7]}},
    clock: 9 + f / 30 / 120, nStoryCars: 0,
  };
}

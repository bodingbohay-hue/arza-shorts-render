// STAGE (story): episode A "Arza dan Es Krim Bertiga".
// Set geography (REAL set, engine/kits/grocery/store.tsx): door in the MIDDLE
// (x 0, leaves swung inward), windows x +/-2.4, counter LEFT (-2.4, 1.6),
// GROCERY sign centred x -2.3. Sidewalk z 5.5-8.5, street z ~9.5.
// Episode A props (set.tsx): price board "ES KRIM - 500" at (-1.55, 5.15) left of
// the door; ice-cream freezer inside right at (2.3, 2.0) with 3 flavour tubs
// (vanilla x1.5, strawberry x2.3, chocolate x3.1 - in front of each kid).
// Kid row order is CONSISTENT on screen: Dira left, Arza centre, Amira right.
// Exterior (camera az0): Dira x-1.3, Arza x-0.4, Amira x0.5, z6.6.
// Interior (camera az180 flips x on screen): Dira x3.1, Arza x2.3, Amira x1.5, z3.0,
// facing Goldman behind the freezer at (2.3, 1.1).
// Talk flags follow the quoted lines, anchored to silencedetect speech windows.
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

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  switch (st.name) {
    case 'kurang': {
      // Arza ALONE on the sidewalk in front of the shop, both hands held out at chest
      // height, 1000 coin in the right palm (push pose = hands front-centre), then shoulders drop (slump).
      // Goldman is NOT staged here: set.tsx puts only a faint silhouette behind
      // the left display-window glass.
      const gaze: [number, number, number] = lf < 75 ? [-2.45, 0.8, 5.15] : [-1.5, 0.55, 7.0];
      P.push(
        {p: [-1.55, 0, 6.6], who: 'arza', gaze, ...seq(lf, [[0, 'palm', 'sad']])},
      );
      break;
    }
    case 'datang': {
      // Dira enters from the LEFT, Amira from the RIGHT, so the screen order is
      // Dira-Arza-Amira from the very first frame (both-from-left put Amira far
      // left / Dira centre / Arza right at f195 - rejected still).
      const d = moveTo(lf, [-3.45, 6.6], [-2.2, 6.6], 0, 60);
      const m = moveTo(lf, [0.45, 6.6], [-0.9, 6.6], 0, 60);
      P.push(
        {p: [-1.55, 0, 6.6], who: 'arza', gaze: [-2.45, 1, 6.6], ...seq(lf, [[0, 'palm', 'sad'], [40, 'palm', 'happy']])},
        {p: [d[0], 0, d[1]], who: 'dira', pace: 1.9, talk: talkIn(lf, 67, 100), gaze: [-1.55, 1, 6.6], ...seq(lf, [[0, 'walk', 'happy'], [65, 'idle', 'happy']])},
        {p: [m[0], 0, m[1]], who: 'amira', pace: 1.9, gaze: [-1.55, 1, 6.6], ...seq(lf, [[0, 'walk', 'happy'], [65, 'idle', 'happy']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [0, 1, 4], ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'ngaku': {
      // Arza holds out his palm with the coin, ashamed; friends listen seriously.
      P.push(
        {p: [-1.55, 0, 6.6], who: 'arza', talk: talkIn(lf, 1, 23), gaze: [-1.5, 0.7, 7.0], ...seq(lf, [[0, 'palm', 'sad']])},
        {p: [-2.2, 0, 6.6], who: 'dira', gaze: [-1.55, 0.8, 6.6], ...seq(lf, [[0, 'idle', 'listen']])},
        {p: [-0.9, 0, 6.6], who: 'amira', gaze: [-1.55, 0.8, 6.6], ...seq(lf, [[0, 'idle', 'listen']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [0, 1, 4], ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'koin': {
      // Dira pulls out her 500 coin and raises it high (sparkling, set.tsx);
      // Amira cheers, Arza amazed.
      P.push(
        {p: [-1.55, 0, 6.6], who: 'arza', gaze: [-1.95, 1.25, 6.6], ...seq(lf, [[0, 'palm', 'happy']])},
        {p: [-2.2, 0, 6.6], who: 'dira', talk: talkIn(lf, 44, 97), gaze: [-1.55, 1, 6.6], ...seq(lf, [[0, 'raise', 'happy']])},
        {p: [-0.9, 0, 6.6], who: 'amira', gaze: [-1.95, 1.25, 6.6], ...seq(lf, [[0, 'idle', 'happy'], [45, 'cheer', 'happy'], [95, 'idle', 'happy']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [0, 1, 4], ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'bertiga': {
      // Amira cheers with both hands up, Arza small jump, Dira laughs (coin at chest).
      P.push(
        {p: [-1.55, 0, 6.6], who: 'arza', gaze: [-0.9, 1, 6.6], ...seq(lf, [[0, 'idle', 'happy'], [15, 'bounce', 'happy'], [90, 'idle', 'happy']])},
        {p: [-2.2, 0, 6.6], who: 'dira', gaze: [-1.55, 1, 6.6], ...seq(lf, [[0, 'palm', 'happy']])},
        {p: [-0.9, 0, 6.6], who: 'amira', talk: talkIn(lf, 39, 92), gaze: [-1.55, 1, 6.6], ...seq(lf, [[0, 'cheer', 'happy']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [0, 1, 4], ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'goldman': {
      // Into the shop through the middle door to the ice-cream freezer.
      // Goldman stands IN the doorway (left lane, x-0.85 z3.6) waving - fully
      // readable from outside - then steps to the freezer side. Kids use the
      // right lane staggered so nobody stacks in the doorway (f855 rejected:
      // kids piled up, Goldman invisible behind the freezer).
      const a = moveTo2(lf, [-1.55, 6.6], [0.35, 4.9], [0, 2.5], 0, 25, 60);
      const d = moveTo2(lf, [-2.2, 6.6], [0.75, 5.0], [0.72, 2.5], 12, 42, 85);
      const m = moveTo2(lf, [-0.9, 6.6], [0.0, 5.2], [-0.72, 2.5], 52, 88, 130);
      const g = moveTo(lf, [-0.85, 3.6], [-1.15, 1.95], 65, 120);
      P.push(
        {p: [a[0], 0, a[1]], who: 'arza', view: 'front', pace: 1.6, gaze: [-0.85, 1.25, 3.6], ...seq(lf, [[0, 'idle', 'happy'], [10, 'walk', 'happy'], [60, 'idle', 'happy']])},
        {p: [d[0], 0, d[1]], who: 'dira', view: 'front', pace: 1.6, gaze: [-0.85, 1.25, 3.6], ...seq(lf, [[0, 'idle', 'happy'], [12, 'walk', 'happy'], [85, 'idle', 'happy']])},
        {p: [m[0], 0, m[1]], who: 'amira', view: 'front', pace: 1.6, gaze: [-0.85, 1.25, 3.6], ...seq(lf, [[0, 'idle', 'happy'], [52, 'walk', 'happy'], [130, 'idle', 'happy']])},
        {p: [g[0], 0, g[1]], who: 'goldman', talk: talkIn(lf, 46, 74), gaze: [0.2, 0.9, 5.2], ...seq(lf, [[0, 'wave', 'happy'], [65, 'walk', 'happy'], [120, 'idle', 'happy']])},
      );
      break;
    }
    case 'rasa': {
      // Choosing flavours in narration order (Arza strawberry, Dira chocolate,
      // Amira vanilla), Goldman scoops then steps aside so Arza is not blocked.
      P.push(
        {p: [0, 0, 2.5], who: 'arza', gaze: [0, 0.8, 1.7], ...seq(lf, [[0, 'idle', 'happy'], [54, 'point', 'happy'], [104, 'idle', 'happy'], [150, 'eat', 'happy']])},
        {p: [0.72, 0, 2.5], who: 'dira', gaze: [0.58, 0.8, 1.7], ...seq(lf, [[0, 'idle', 'happy'], [88, 'point', 'happy'], [138, 'idle', 'happy'], [150, 'eat', 'happy']])},
        {p: [-0.72, 0, 2.5], who: 'amira', gaze: [-0.58, 0.8, 1.7], ...seq(lf, [[0, 'idle', 'happy'], [118, 'point', 'happy'], [150, 'eat', 'happy']])},
        {p: [-1.15, 0, 1.95], who: 'goldman', gaze: [0, 0.9, 2.5], ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
    case 'makan': {
      // Seated in a row on the curb edge eating (cones half by beat end, set.tsx);
      // Goldman smiles from the doorway, then walks back inside.
      const g = moveTo(lf, [-1.5, 2.0], [-2.4, 1.6], 0, 42);
      P.push(
        {p: [-1.55, 0, 8.3], who: 'arza', sit: true, view: 'front', gaze: [-1.55, 0.75, 8.7], ...seq(lf, [[0, 'eat', 'happy']])},
        {p: [-2.2, 0, 8.3], who: 'dira', sit: true, view: 'front', gaze: [-2.2, 0.75, 8.7], ...seq(lf, [[0, 'eat', 'happy']])},
        {p: [-0.9, 0, 8.3], who: 'amira', sit: true, view: 'front', gaze: [-0.9, 0.75, 8.7], ...seq(lf, [[0, 'eat', 'happy']])},
        {p: [g[0], 0, g[1]], who: 'goldman', pace: 1.2, gaze: [-1.55, 0.8, 8.3], ...seq(lf, [[0, 'walk', 'happy'], [42, 'idle', 'happy']])},
      );
      break;
    }
    case 'tos': {
      // Standing row, three right hands meet in the middle (point), freeze smile
      // to camera. Hands empty - cones finished, coins paid.
      const gaze: [number, number, number] | 'cam' = lf < 60 ? [-1.55, 1.1, 7.2] : 'cam';
      P.push(
        {p: [-1.55, 0, 7.2], who: 'arza', gaze, ...seq(lf, [[0, 'idle', 'happy'], [10, 'tosArza', 'happy'], [78, 'idle', 'happy']])},
        {p: [-2.10, 0, 7.2], who: 'dira', gaze, ...seq(lf, [[0, 'idle', 'happy'], [10, 'tosDira', 'happy'], [78, 'idle', 'happy']])},
        {p: [-1.00, 0, 7.2], who: 'amira', gaze, ...seq(lf, [[0, 'idle', 'happy'], [10, 'tosAmira', 'happy'], [78, 'idle', 'happy']])},
        {p: [-2.4, 0, 1.6], who: 'goldman', gaze: [0, 1, 4], ...seq(lf, [[0, 'idle', 'happy']])},
      );
      break;
    }
  }
  return {
    people: P, carts: [], extra: [], cars: [], meters: [],
    things: {},
    clock: 10 + f / 30 / 120, nStoryCars: 0,
  };
}

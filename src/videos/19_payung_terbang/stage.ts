// STAGE: "Payungnya Terbang, Arza Kehujanan!" (15 dtk, 6 beat x 2,5 dtk,
// audiens umum, naskah final 2026-12-14). Set halte/trotoar hujan deras
// sore (adaptasi set 17 Bus tanpa bus/pemilik/Dira/jeruk/kantong): bangku
// halte timur x2,6, papan HALTE timur x1,6 (payung nyangkut di sana),
// genangan besar x-1,25 untuk lompatan kejar. Cast Arza kuning+topi biru,
// Amira ungu sanggul, anak kucing oranye prop di bawah papan halte.
// Kontinuitas posisi akhir beat = awal beat berikut (tanpa teleport):
// hook barat -> kejar timur lompat genangan -> nyangkut di papan ->
// twist kucing di bawah payung -> payoff payung jadi tenda bertiga -> cta
// melambai di tempat yang sama.
import {SHOT_START} from './timeline';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {seq} from '../../engine/chars/rig';
import {shotAt} from '../../engine/core/clock';

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type XZ = [number, number];
export type V3 = [number, number, number];

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpXZ = (a: XZ, b: XZ, t: number): XZ => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const moveTo = (lf: number, a: XZ, b: XZ, lf0: number, lf1: number): XZ => {
  if (lf <= lf0) return a;
  if (lf >= lf1) return b;
  return lerpXZ(a, b, sm((lf - lf0) / (lf1 - lf0)));
};
const mix3 = (a: V3, b: V3, t: number, arc = 0): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * arc, lerp(a[2], b[2], t)];
/** lompatan: tinggi y parabola di jendela frame [lf0,lf1] */
const hop = (lf: number, lf0: number, lf1: number, h: number): number =>
  lf <= lf0 || lf >= lf1 ? 0 : Math.sin(((lf - lf0) / (lf1 - lf0)) * Math.PI) * h;

export const BENCH: XZ = [2.6, 7.7];
export const SIGN: XZ = [1.6, 7.9];
export const PUDDLE: XZ = [-1.25, 7.3];
export const CAT_HOME: V3 = [2.95, 0, 8.02];

function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-2.25, 7.0], [-2.16, 7.02], 8, 30);
    case 'kejar': return moveTo(lf, [-2.16, 7.02], [-0.15, 7.05], 2, 70);
    case 'nyangkut': return moveTo(lf, [-0.15, 7.05], [0.5, 7.1], 0, 52);
    case 'twist': return moveTo(lf, [0.5, 7.1], [0.62, 7.25], 6, 44);
    case 'payoff': return moveTo(lf, [0.62, 7.25], [0.85, 7.72], 4, 40);
    case 'cta': return [0.85, 7.72];
    default: return [-2.25, 7.0];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [-1.78, 7.65];
    case 'kejar': return moveTo(lf, [-1.78, 7.65], [-0.95, 7.65], 6, 72);
    case 'nyangkut': return moveTo(lf, [-0.95, 7.65], [-0.1, 7.7], 0, 56);
    case 'twist': return moveTo(lf, [-0.1, 7.7], [0.3, 7.75], 8, 46);
    case 'payoff': return lf < 24 ? moveTo(lf, [0.3, 7.75], [1.28, 7.8], 2, 24) : moveTo(lf, [1.28, 7.8], [1.15, 6.92], 24, 50);
    case 'cta': return [1.15, 6.92];
    default: return [-1.78, 7.65];
  }
}

export type PropState = {
  payung: V3; payungRot: V3;
  cat: V3; catShake: number; catWalk: number;
  splash: number; // 0..1 cipratan genangan (lompatan kejar)
  wet: number;    // 0..1 tetesan hujan di badan Arza (hook-kejar)
};

/** payung merah besar: origin = tengah kanopi. rotZ ~2,5 = terbalik
 *  (kanopi jadi mangkuk ke atas, tiang menyamping ke atas). */
function payungState(shot: string, lf: number, f: number): {pos: V3; rot: V3} {
  switch (shot) {
    case 'hook': {
      // lf0 masih di tangan Arza, angin merenggut: terbalik + terbang barat-atas
      const t = sm((lf - 6) / 62);
      const pos = mix3([-1.96, 1.32, 7.05], [-0.85, 2.12, 7.45], t, 0.16);
      const rot: V3 = [0.15 * t, t * 2.2, lerp(-0.35, -2.5, sm((lf - 4) / 26)) + Math.sin(f / 4.5) * 0.12 * t];
      return {pos, rot};
    }
    case 'kejar': {
      const t = sm(lf / 72);
      const pos = mix3([-0.85, 2.12, 7.45], [0.95, 2.38, 7.75], t, 0.14);
      const rot: V3 = [0.15 + Math.sin(f / 5) * 0.1, 2.2 + t * 2.6, -2.5 + Math.sin(f / 4.2) * 0.16];
      return {pos, rot};
    }
    case 'nyangkut': {
      // meluncur ke papan HALTE, gagang nyangkut di tepi atas papan,
      // kanopi berbalik tegak miring + goyang mereda
      const t = sm(lf / 34);
      const pos = mix3([0.95, 2.52, 7.7], [1.6, 2.66, 7.8], t, 0.1);
      const wob = Math.sin(Math.max(0, lf - 30) / 3.4) * 0.14 * Math.exp(-Math.max(0, lf - 30) / 26);
      const rot: V3 = [lerp(0.15, 0.06, t), lerp(4.8, 6.28, t), lerp(-2.5, -0.52, t) + wob];
      return {pos, rot};
    }
    case 'twist': {
      const wob = Math.sin(f / 7) * 0.035; // goyang kecil kena hujan/angin
      return {pos: [1.6, 2.62, 7.8], rot: [0.06, 6.28, -0.52 + wob]};
    }
    case 'payoff': {
      // diturunkan pelan jadi tenda di atas bertiga
      const t = sm((lf - 6) / 40);
      const pos = mix3([1.6, 2.62, 7.8], [0.78, 1.78, 7.65], t, 0.06);
      const rot: V3 = [lerp(0.06, 0.04, t), 6.28, lerp(-0.52, -0.1, t) + Math.sin(f / 9) * 0.02 * t];
      return {pos, rot};
    }
    default: { // cta: tenda tetap, goyang lembut
      return {pos: [0.78, 1.78 + Math.sin(f / 11) * 0.012, 7.65], rot: [0.04, 6.28, -0.1 + Math.sin(f / 9) * 0.025]};
    }
  }
}

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const p = payungState(shot, lf, f);
  // kucing di bawah papan halte sejak awal (jauh dari hook), gemetar
  // sampai payoff lalu tenang di bawah tenda
  const cat: V3 = shot === 'twist' ? mix3(CAT_HOME, [1.58, 0, 7.35], sm((lf - 4) / 36))
    : shot === 'payoff' ? mix3([1.58, 0, 7.35], [1.0, 0, 7.32], sm((lf - 8) / 36))
    : shot === 'cta' ? [1.0, 0, 7.32] : CAT_HOME;
  const catShake = shot === 'cta' ? 0 : shot === 'payoff' ? 1 - sm(lf / 50) : 1;
  // cipratan: pendaratan lompatan Arza lf50 + Amira lf62 beat kejar
  let splash = 0;
  if (shot === 'kejar') {
    splash = Math.max(
      Math.exp(-Math.pow(lf - 52, 2) / 60),
      Math.exp(-Math.pow(lf - 64, 2) / 60) * 0.85,
      hop(lf, 26, 50, 1) * 0.35);
  }
  const wet = shot === 'hook' ? sm(lf / 30) : shot === 'kejar' || shot === 'nyangkut' ? 1
    : shot === 'twist' ? 0.55 : 0.25;
  const catWalk = shot === 'twist' ? (lf > 4 && lf < 40 ? 1 : 0) : shot === 'payoff' ? (lf > 8 && lf < 44 ? 1 : 0) : 0;
  return {payung: p.pos, payungRot: p.rot, cat, catShake, catWalk, splash, wet};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const A = arzaPos(st.name, lf), M = amiraPos(st.name, lf);
  const ps = propState(f);
  const payungGaze: V3 = ps.payung;
  const catGaze: V3 = [ps.cat[0], 0.32, ps.cat[2]];
  switch (st.name) {
    case 'hook':
      P.push({who: 'arza', p: [A[0], 0, A[1]], gaze: payungGaze, pointUp: true,
        ...seq(lf, [[0, 'raise', 'surprised'], [34, 'raise', 'worried']])});
      P.push({who: 'amira', p: [M[0], 0, M[1]], gaze: payungGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [30, 'point', 'surprised']])});
      break;
    case 'kejar':
      P.push({who: 'arza', p: [A[0], hop(lf, 28, 50, 0.34), A[1]], pace: 2.6, view: 'side', dir: 1, gaze: payungGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [28, 'bounce', 'surprised'], [50, 'walk', 'worried']])});
      P.push({who: 'amira', p: [M[0], hop(lf, 42, 62, 0.3), M[1]], pace: 2.5, view: 'side', dir: 1, gaze: payungGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [42, 'bounce', 'surprised'], [62, 'walk', 'worried']])});
      break;
    case 'nyangkut':
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 2.0, view: 'front', gaze: payungGaze, pointUp: true,
        ...seq(lf, [[0, 'walk', 'worried'], [50, 'raise', 'surprised']])});
      P.push({who: 'amira', p: [M[0], 0, M[1]], pace: 2.0, view: 'front', gaze: payungGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [54, 'guard', 'surprised']])});
      break;
    case 'twist':
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 1.4, view: 'front', gaze: catGaze,
        ...seq(lf, [[0, 'raise', 'surprised'], [16, 'walk', 'surprised'], [44, 'bend', 'happy']])});
      P.push({who: 'amira', p: [M[0], 0, M[1]], pace: 1.4, view: 'front', gaze: catGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [14, 'point', 'surprised'], [48, 'palm', 'happy']])});
      break;
    case 'payoff':
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 1.2, view: 'front', gaze: catGaze,
        ...seq(lf, [[0, 'bend', 'happy'], [30, 'raise', 'happy']])});
      P.push({who: 'amira', p: [M[0], 0, M[1]], pace: 1.2, view: 'front', gaze: catGaze,
        ...seq(lf, [[0, 'palm', 'happy'], [36, 'present', 'happy']])});
      break;
    case 'cta':
      P.push({who: 'arza', p: [A[0], 0, A[1]], gaze: 'cam',
        ...seq(lf, [[0, 'raise', 'happy'], [14, 'wave', 'happy']])});
      P.push({who: 'amira', p: [M[0], 0, M[1]], gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [26, 'wave', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.4 + f / 30 / 240, nStoryCars: 0};
}

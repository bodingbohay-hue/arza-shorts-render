// STAGE: "Kantong Tertinggal, Busnya Sudah Datang" (46 dtk, 9 beat,
// audiens umum). Naskah stok 2026-12-09 bagian 2 verbatim. Set halte sisi
// jalan golden + gerimis: bangku/atap halte x~3,1 z7,55, bus teal/krem
// besar di lane curb z10,55 (depan -x, pintu terbuka x-2,95 sisi trotoar),
// backdrop DINER/BOOKS sisi jauh. Kamera diagonal az~115 menyelaraskan
// kantong -> pintu bus -> DINER dalam satu sumbu pandang.
// Pemain: Arza kuning+topi biru, Dira hijau+cloche hijau, Amira ungu
// sanggul, pemilik kantong tamu 'woman' gaun merah bata dominan (beda dari
// kuning/hijau/ungu; Goldman tidak tampil). Kontinuitas posisi akhir beat
// = awal beat berikut, kecuali CTA = loop cut kembali ke komposisi halte
// (bangku kosong + jeruk di tangan, berlawanan hook) sesuai naskah.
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

export const BENCH: XZ = [3.25, 7.55];
export const BAG_BENCH: V3 = [2.75, 0.48, 7.55];
export const DOOR_X = -1.45;
export const BUS_C: XZ = [1.6, 10.55];

function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [2.15, 7.02];
    case 'naik': return moveTo(lf, [2.15, 7.02], [2.38, 7.18], 10, 70);
    case 'angkat':
      if (lf < 50) return moveTo(lf, [2.38, 7.18], [2.6, 7.12], 0, 40);
      if (lf < 120) return moveTo(lf, [2.6, 7.12], [1.55, 7.18], 55, 120);
      return moveTo(lf, [1.55, 7.18], [0.9, 7.45], 120, 178);
    case 'bantu': return moveTo(lf, [0.9, 7.45], [-1.15, 7.5], 0, 178);
    case 'panggil': return moveTo(lf, [-1.15, 7.5], [-1.05, 8.32], 0, 155);
    case 'kembali': return moveTo(lf, [-1.05, 8.32], [-0.92, 8.28], 60, 110);
    case 'jeruk': return [-0.92, 8.28];
    case 'berangkat': return moveTo(lf, [-0.92, 8.28], [-1.12, 7.95], 5, 45);
    case 'cta': return [2.35, 7.02];
    default: return [2.15, 7.02];
  }
}
function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [1.75, 7.6];
    case 'naik': return lf < 45 ? moveTo(lf, [1.75, 7.6], [1.9, 6.8], 20, 45) : lf < 85 ? moveTo(lf, [1.9, 6.8], [4.6, 6.85], 45, 85) : lf < 110 ? moveTo(lf, [4.6, 6.85], [4.6, 8.55], 85, 110) : moveTo(lf, [4.6, 8.55], [3.6, 8.55], 110, 140);
    case 'angkat': return moveTo(lf, [3.6, 8.55], [1.12, 8.02], 40, 178);
    case 'bantu':
      if (lf < 45) return moveTo(lf, [1.12, 8.02], [0.72, 8.04], 0, 45);
      return moveTo(lf, [0.72, 8.04], [-1.15, 8.06], 45, 178);
    case 'panggil': return moveTo(lf, [-1.15, 8.06], [-0.82, 8.92], 0, 155);
    case 'kembali': return moveTo(lf, [-0.82, 8.92], [-0.55, 8.78], 60, 110);
    case 'jeruk': return [-0.55, 8.78];
    case 'berangkat': return moveTo(lf, [-0.55, 8.78], [-0.5, 8.35], 5, 45);
    case 'cta': return [3.8, 7.02];
    default: return [4.02, 8.02];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [1.25, 7.25];
    case 'naik': return moveTo(lf, [1.25, 7.25], [1.62, 7.02], 30, 100);
    case 'angkat': return lf < 100 ? moveTo(lf, [1.62, 7.02], [1.7, 6.55], 60, 100) : moveTo(lf, [1.7, 6.55], [2.2, 6.6], 100, 178);
    case 'bantu': return moveTo(lf, [2.2, 6.65], [-1.45, 7.08], 0, 178);
    case 'panggil': return moveTo(lf, [-1.45, 7.08], [-1.4, 7.3], 0, 82);
    case 'kembali': return moveTo(lf, [-1.4, 7.3], [-1.22, 7.58], 60, 120);
    case 'jeruk': return [-1.22, 7.58];
    case 'berangkat': return moveTo(lf, [-1.22, 7.58], [-1.45, 7.15], 5, 45);
    case 'cta': return [1.5, 6.95];
    default: return [1.05, 6.6];
  }
}
/** pemilik kantong: [x, y, z]; y naik saat di pintu bus (inCar). */
function ownerPos(shot: string, lf: number, busX: number): V3 {
  switch (shot) {
    case 'hook': { const p = moveTo(lf, [2.0, 7.95], [0.9, 8.3], 0, 88); return [p[0], 0, p[1]]; }
    case 'naik': {
      if (lf < 105) { const p = moveTo(lf, [0.9, 8.3], [-1.22, 8.95], 0, 105); return [p[0], 0, p[1]]; }
      const t = sm((lf - 105) / 35);
      return [lerp(-2.72, DOOR_X, t), 0.32 * t, lerp(8.95, 9.55, t)];
    }
    case 'angkat': case 'bantu': return [DOOR_X, 0.32, 9.55];
    case 'panggil': return [DOOR_X, 0.32, 9.55];
    case 'kembali': {
      if (lf < 15) return [DOOR_X, 0.32, 9.55];
      if (lf < 57) { const t = sm((lf - 15) / 42); return [DOOR_X, 0.32 * (1 - t), lerp(9.55, 8.95, t)]; }
      const p = moveTo(lf, [DOOR_X, 8.95], [-1.82, 8.82], 57, 88);
      return [p[0], 0, p[1]];
    }
    case 'jeruk': return [-1.82, 0, 8.82];
    case 'berangkat': {
      if (lf < 32) { const t = sm(lf / 32); return [lerp(-1.82, DOOR_X, t), 0.32 * t, lerp(8.82, 9.55, t)]; }
      // di dalam bus, melambai dari pintu/jendela, ikut bus berangkat
      return [DOOR_X + 0.25 + busX, 0.32, 9.65];
    }
    default: return [DOOR_X - 14, 0.32, 9.95];
  }
}

export type PropState = {
  bag: V3; bagRot: V3;
  jeruk: [V3, V3, V3];
  busX: number; doorOpen: number; lights: number;
};

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  // ---- bus: diam sampai berangkat, pintu menutup, lalu akselerasi -x ----
  let busX = 0, doorOpen = 1, lights = 0;
  if (shot === 'panggil') lights = sm((lf - 55) / 12);
  else if (shot === 'kembali' || shot === 'jeruk') lights = 1;
  else if (shot === 'berangkat') {
    lights = 1;
    doorOpen = 1 - sm((lf - 34) / 26);
    if (lf > 62) { const u = cl((lf - 62) / 88); busX = -8.5 * u * u; }
  } else if (shot === 'cta') { busX = -16; doorOpen = 0; lights = 1; }

  const A = arzaPos(shot, lf), D = diraPos(shot, lf), M = amiraPos(shot, lf);
  const O = ownerPos(shot, lf, busX);
  // ---- kantong belanjaan penuh ----
  let bag: V3 = BAG_BENCH, bagRot: V3 = [0, 0.15, 0];
  const carryMid: V3 = [Math.min(A[0], D[0]) - 0.15, 0.29 + Math.abs(Math.sin(f / 5.2)) * 0.03, (A[1] + D[1]) / 2 - 0.35];
  switch (shot) {
    case 'hook': case 'naik': break;
    case 'angkat': {
      if (lf < 45) break;
      if (lf < 72) { bag = mix3(BAG_BENCH, [A[0] - 0.38, 0.34, A[1] + 0.05], sm((lf - 45) / 27), 0.05); }
      else bag = [A[0] - 0.40, 0.26 + Math.abs(Math.sin(f / 6)) * 0.03, A[1] + 0.12];
      bagRot = [0.06, 0.15, Math.sin(f / 6) * 0.07];
      break;
    }
    case 'bantu':
      bag = lf < 35 ? mix3([0.52, 0.34, 7.5], carryMid, sm(lf / 35)) : carryMid;
      bagRot = [0.04, 0.1, Math.sin(f / 5.2) * 0.06];
      break;
    case 'panggil':
      bag = carryMid; bagRot = [0.04, 0.1, Math.sin(f / 5.2) * 0.06];
      break;
    case 'kembali': {
      const from: V3 = [-1.22, 0.36, 8.62], to: V3 = [-1.82, 0.46, 8.48];
      bag = lf < 88 ? from : mix3(from, to, sm((lf - 88) / 38), 0.04);
      bagRot = [0, 0.1, lerp(0.05, 0, sm((lf - 88) / 38))];
      break;
    }
    case 'jeruk':
      bag = [-1.82, 0.4, 8.48]; bagRot = [0, 0.1, 0];
      break;
    case 'berangkat':
      bag = [O[0], O[1] + 0.44, O[2] - 0.34]; bagRot = [0, 0.1, 0];
      break;
    default:
      bag = [DOOR_X - 16, 0.76, 9.6];
  }
  // ---- tiga jeruk: di mulut kantong, lalu diberikan satu-satu ----
  const inBag: V3 = [bag[0] - 0.08, bag[1] + 0.46, bag[2]];
  const holdA: V3 = [A[0] + 0.18, 0.46, A[1] - 0.05];
  const holdD: V3 = [D[0] + 0.18, 0.46, D[1] - 0.05];
  const holdM: V3 = [M[0] + 0.18, 0.40, M[1] - 0.05];
  let jeruk: [V3, V3, V3] = [inBag, [inBag[0] + 0.16, inBag[1], inBag[2] + 0.05], [inBag[0] + 0.05, inBag[1] + 0.02, inBag[2] - 0.14]];
  if (shot === 'jeruk') {
    const give = (lf0: number, to: V3, from: V3): V3 => lf < lf0 ? from : mix3(from, to, sm((lf - lf0) / 26), 0.12);
    jeruk = [give(42, holdA, jeruk[0]), give(78, holdD, jeruk[1]), give(114, holdM, jeruk[2])];
  } else if (shot === 'berangkat' || shot === 'cta') {
    jeruk = [holdA, holdD, holdM];
  }
  return {bag, bagRot, jeruk, busX, doorOpen, lights};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf), M = amiraPos(st.name, lf);
  const ps = propState(f);
  const O = ownerPos(st.name, lf, ps.busX);
  const bagGaze: V3 = [ps.bag[0], ps.bag[1] + 0.35, ps.bag[2]];
  const doorGaze: V3 = [DOOR_X, 1.5, 9.6];
  const ownerGaze: V3 = [O[0], O[1] + 1.35, O[2]];
  switch (st.name) {
    case 'hook':
      put('arza', A, {pointUp: true, gaze: bagGaze,
        ...seq(lf, [[0, 'raise', 'surprised']])});
      put('dira', D, {gaze: bagGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [20, 'stepFreeze', 'surprised']])});
      put('amira', M, {gaze: doorGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [26, 'guard', 'surprised']])});
      P.push({who: 'woman', p: O, pace: 1.5, gaze: doorGaze,
        ...seq(lf, [[0, 'walk', 'listen']])});
      break;
    case 'naik':
      put('arza', A, {pace: 1.3, gaze: lf < 70 ? bagGaze : ownerGaze,
        ...seq(lf, [[0, 'raise', 'surprised'], [18, 'walk', 'worried'], [78, 'point', 'worried']])});
      put('dira', D, {pace: 1.3, gaze: ownerGaze,
        ...seq(lf, [[0, 'stepFreeze', 'surprised'], [20, 'walk', 'worried'], [82, 'guard', 'worried']])});
      put('amira', M, {pace: 1.3, gaze: ownerGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [24, 'walk', 'worried'], [86, 'palm', 'worried']])});
      P.push({who: 'woman', p: O, pace: 1.6, inCar: lf >= 108, view: lf >= 125 ? 'front' : 'auto',
        gaze: lf < 110 ? doorGaze : bagGaze,
        ...seq(lf, [[0, 'walk', 'listen'], [112, 'present', 'surprised'], [132, 'raise', 'surprised']])});
      break;
    case 'angkat':
      put('arza', A, {pace: lf < 55 ? 1.2 : 2.0, sweat: lf >= 55, view: 'side', dir: -1, gaze: bagGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [30, 'bend', 'worried'], [58, 'carryWalk', 'worried']])});
      put('dira', D, {pace: 1.9, view: 'side', dir: -1, gaze: bagGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [38, 'walk', 'worried']])});
      put('amira', M, {pace: 1.8, view: 'side', dir: -1, gaze: bagGaze,
        ...seq(lf, [[0, 'palm', 'worried'], [48, 'walk', 'worried']])});
      P.push({who: 'woman', p: O, inCar: true, view: 'front', gaze: bagGaze,
        ...seq(lf, [[0, 'raise', 'surprised'], [40, 'present', 'worried']])});
      break;
    case 'bantu':
      put('arza', A, {pace: 2.1, view: 'side', dir: -1, gaze: doorGaze,
        ...seq(lf, [[0, 'carryWalk', 'worried']])});
      put('dira', D, {pace: 2.1, view: 'side', dir: -1, gaze: lf < 50 ? bagGaze : doorGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [42, 'carryWalk', 'worried']])});
      put('amira', M, {pace: 1.9, view: 'side', dir: -1, gaze: doorGaze,
        ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'woman', p: O, inCar: true, view: 'front', gaze: bagGaze,
        ...seq(lf, [[0, 'present', 'worried'], [90, 'guard', 'worried']])});
      break;
    case 'panggil':
      put('arza', A, {pace: 2.0, view: 'side', dir: -1, gaze: doorGaze,
        ...seq(lf, [[0, 'carryWalk', 'worried'], [158, 'carry', 'worried']])});
      put('dira', D, {pace: 2.0, view: 'side', dir: -1, gaze: doorGaze,
        ...seq(lf, [[0, 'carryWalk', 'worried'], [162, 'carry', 'worried']])});
      put('amira', M, {pace: 1.6, talk: lf >= 78 && lf < 175, gaze: doorGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [74, 'wave', 'surprised']])});
      P.push({who: 'woman', p: O, inCar: true, view: 'front', gaze: [M[0], 0.85, M[1]],
        ...seq(lf, [[0, 'guard', 'worried'], [58, 'raise', 'surprised'], [120, 'present', 'worried']])});
      break;
    case 'kembali':
      put('arza', A, {pace: 1.2, gaze: ownerGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [92, 'present', 'happy'], [132, 'idle', 'happy']])});
      put('dira', D, {pace: 1.2, gaze: ownerGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [96, 'present', 'happy'], [136, 'idle', 'happy']])});
      put('amira', M, {pace: 1.5, gaze: ownerGaze,
        ...seq(lf, [[0, 'wave', 'happy'], [62, 'walk', 'happy'], [122, 'idle', 'happy']])});
      P.push({who: 'woman', p: O, pace: 1.2, inCar: lf < 60, view: 'front', gaze: bagGaze,
        ...seq(lf, [[0, 'present', 'worried'], [20, 'walk', 'worried'], [62, 'present', 'surprised'], [100, 'carry', 'happy']])});
      break;
    case 'jeruk':
      put('arza', A, {gaze: ownerGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [40, 'present', 'happy'], [72, 'palm', 'happy']])});
      put('dira', D, {gaze: ownerGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [76, 'present', 'happy'], [108, 'palm', 'happy']])});
      put('amira', M, {gaze: ownerGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [112, 'present', 'happy'], [144, 'palm', 'happy']])});
      P.push({who: 'woman', p: O, view: 'front', talk: lf >= 8 && lf < 168, gaze: lf < 70 ? [A[0], 0.85, A[1]] : lf < 112 ? [D[0], 0.85, D[1]] : [M[0], 0.85, M[1]],
        ...seq(lf, [[0, 'carry', 'happy'], [36, 'present', 'happy'], [74, 'present', 'happy'], [110, 'present', 'happy'], [148, 'carry', 'happy']])});
      break;
    case 'berangkat':
      put('arza', A, {pace: 1.3, gaze: ownerGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [34, 'wave', 'happy'], [118, 'idle', 'happy']])});
      put('dira', D, {pace: 1.3, gaze: ownerGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [44, 'wave', 'happy'], [124, 'idle', 'happy']])});
      put('amira', M, {pace: 1.3, gaze: ownerGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [54, 'wave', 'happy'], [130, 'idle', 'happy']])});
      P.push({who: 'woman', p: O, pace: 1.2, inCar: true, view: 'front', gaze: [A[0], 0.85, A[1]],
        ...seq(lf, [[0, 'carry', 'happy'], [36, 'wave', 'happy']])});
      break;
    case 'cta':
      put('arza', A, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [16, 'wave', 'happy'], [76, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [34, 'wave', 'happy'], [82, 'idle', 'happy']])});
      put('amira', M, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [52, 'wave', 'happy'], [86, 'idle', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.6 + f / 30 / 240, nStoryCars: 0};
}

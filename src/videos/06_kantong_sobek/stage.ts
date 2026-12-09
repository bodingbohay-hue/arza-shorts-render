// STAGE: Cerita 1 "Arza dan Kantong Belanjaan yang Sobek" (55 dtk: 10 beat cerita + beat CTA 52-55).
// Peta set asli kit: fasad z=4.12, pintu tengah x=0 (daun terbuka ke dalam),
// jendela besar kiri x=-2.4, sign GROCERY x=-2.3 y=3.7, trotoar z 4.2-8.3,
// curb/garis parkir z=8.3+. Peta relatif naskah dijaga: pot bunga di kiri pintu
// (-1.35, 4.8), kotak kardus di samping pot sisi jendela (-2.1, 4.9),
// titik kumpul kiri-tengah trotoar (-0.85, 6.6), J3 berhenti di tepi trotoar
// dekat garis parkir (1.9, 7.85). Tepat 3 jeruk sepanjang cerita.
// propState() = sumber tunggal posisi jeruk/kotak/kantong untuk set.tsx.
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
const moveTo2 = (lf: number, a: XZ, b: XZ, c: XZ, lf0: number, lf1: number, lf2: number): XZ =>
  lf <= lf1 ? moveTo(lf, a, b, lf0, lf1) : moveTo(lf, b, c, lf1, lf2);

export const POT: XZ = [-1.35, 4.8];
export const BOX0: XZ = [-2.1, 4.9];
export const J1: XZ = [-2.2, 6.55];
export const J2: XZ = [-1.3, 6.45];
export const J3: XZ = [1.15, 7.7];
const KUMPUL: XZ = [-0.85, 6.6]; // Amira + kotak di titik kumpul

// ---------- posisi karakter per beat (dipakai stage + propState) ----------
function goldmanPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'sobek': return moveTo(lf, [0.55, 4.5], [0.55, 5.2], 0, 35);
    case 'hitung': return moveTo(lf, [0.55, 5.2], [0.35, 5.7], 60, 150);
    case 'terima': return moveTo(lf, [0.35, 5.7], [-0.85, 5.5], 0, 70);
    case 'angkat': return moveTo2(lf, [-0.85, 5.5], [0.2, 4.85], [1.4, 4.85], 0, 45, 75);
    case 'selamat': return [1.35, 4.95];
    case 'moral': case 'cta': return [0.78, 5.05];
    default: return [0.55, 5.2];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'sobek': return moveTo(lf, [0.05, 6.45], [0.15, 6.85], 20, 45);
    case 'kejar': return moveTo(lf, [0.15, 6.85], [-0.35, 6.35], 30, 130);
    case 'kotak': return moveTo2(lf, [-0.35, 6.35], [-2.1, 5.6], KUMPUL, 0, 70, 175);
    case 'ambil': return moveTo(lf, KUMPUL, [-0.85, 6.6], 0, 30);
    case 'angkat': { const b = boxCentre(shot, lf); return lf < 40 ? moveTo(lf, KUMPUL, [b[0], b[2] + 0.62], 20, 40) : [b[0], b[2] + 0.62]; }
    case 'selamat': return [0.28, 5.1];
    case 'moral': case 'cta': return [0.05, 5.1];
    default: return KUMPUL;
  }
}
function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'sobek': return moveTo(lf, [-0.75, 6.45], [-0.8, 6.85], 20, 45);
    case 'kejar': return moveTo(lf, [-0.8, 6.85], [0.55, 7.35], 0, 130);
    case 'kotak': return moveTo(lf, [0.55, 7.35], [0.78, 7.5], 0, 120);
    case 'injak': case 'ambil': return [0.82, 7.45];
    case 'hitung': return moveTo(lf, [0.82, 7.45], [0.05, 7.25], 0, 75);
    case 'angkat': { const b = boxCentre(shot, lf); return lf < 35 ? moveTo2(lf, [0.28, 7.0], [-0.85, 7.35], [KUMPUL[0] - 0.52, KUMPUL[1] + 0.28], 0, 18, 35) : [b[0] - 0.58, b[2] - 0.35]; }
    case 'selamat': return [-0.32, 5.1];
    case 'moral': case 'cta': return [-0.58, 5.1];
    default: return [0.28, 7.0]; // terima: Arza di kanan kotak, torso utuh
  }
}
function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'sobek': return moveTo(lf, [-1.55, 6.45], [-1.7, 6.85], 20, 45);
    case 'kejar': return moveTo(lf, [-1.7, 6.85], [-1.6, 6.9], 0, 40);
    case 'hitung': return moveTo2(lf, [-1.6, 6.9], [-1.62, 6.72], [-1.62, 6.72], 80, 110, 180);
    case 'angkat': { const b = boxCentre(shot, lf); return lf < 35 ? moveTo(lf, [-1.6, 6.9], [KUMPUL[0] + 0.52, KUMPUL[1] + 0.28], 0, 35) : [b[0] + 0.58, b[2] - 0.35]; }
    case 'selamat': return [-0.95, 5.1];
    case 'moral': case 'cta': return [-1.18, 5.1];
    default: return [-1.6, 6.9]; // kotak/injak/ambil/terima (terima: -1.6 tetap kiri kotak)
  }
}
/** pusat kotak kardus (y = pusat geometri kotak, tinggi kotak 0.38) */
export function boxCentre(shot: string, lf: number): V3 {
  switch (shot) {
    case 'sobek': case 'kejar': return [BOX0[0], 0.19, BOX0[1]];
    case 'kotak': {
      if (lf < 85) return [BOX0[0], 0.19, BOX0[1]];
      const a = amiraPos(shot, lf);
      const held: V3 = [a[0] + 0.5, 0.29, a[1] + 0.2];
      const t = sm((lf - 85) / 25);
      return [lerp(BOX0[0], held[0], t), lerp(0.19, held[1], t), lerp(BOX0[1], held[2], t)];
    }
    case 'angkat': {
      const p = moveTo(lf, KUMPUL, [0.45, 4.95], 35, 145);
      const lift = sm((lf - 20) / 20);
      return [p[0], lerp(0.29, 0.34, lift), p[1] + 0.32];
    }
    case 'selamat': return [1.05, 0.15, 5.35];
    case 'moral': case 'cta': return [1.18, 0.15, 5.45];
    default: { const a = amiraPos(shot, lf); return [a[0] + 0.5, 0.29, a[1] + 0.2]; }
  }
}

const ORANGE_R = 0.115;
const inBox = (shot: string, lf: number, slot: number): V3 => {
  const b = boxCentre(shot, lf);
  const off: V3[] = [[-0.15, 0.2, -0.04], [0.01, 0.23, 0.08], [0.16, 0.2, -0.03]];
  const o = off[slot];
  return [b[0] + o[0], b[1] + o[1], b[2] + o[2]];
};
const onFloor = (p: XZ): V3 => [p[0], ORANGE_R, p[1]];
/** jeruk menggelinding dari dasar kantong ke titik akhir (dengan pantulan kecil) */
const roll = (lf: number, to: XZ, lf0: number, lf1: number): V3 => {
  const from: V3 = [0.55, 0.72, 5.55];
  if (lf <= lf0) return from;
  const t = cl((lf - lf0) / (lf1 - lf0)), e = 1 - Math.pow(1 - t, 2.2);
  const bounce = Math.abs(Math.sin(t * Math.PI * 3)) * 0.1 * (1 - t);
  return [lerp(from[0], to[0], e), lerp(from[1], ORANGE_R, Math.min(1, t * 2.5)) + bounce, lerp(from[2], to[1], e)];
};
const inHands = (p: XZ, y = 0.52): V3 => [p[0], y, p[1] + 0.34];

export type PropState = {oranges: V3[]; box: V3; bag: V3; bagFolded: boolean; bagOnFloor: boolean};
export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const g = goldmanPos(shot, lf);
  const folded = ['terima', 'angkat', 'selamat', 'moral', 'cta'].includes(shot);
  const bagOnFloor = shot === 'selamat' || shot === 'moral' || shot === 'cta';
  const bag: V3 = bagOnFloor
    ? [(shot === 'moral' || shot === 'cta') ? 1.18 : 1.05, 0.05, ((shot === 'moral' || shot === 'cta') ? 5.45 : 5.35) - 0.48]
    : folded ? [g[0] - 0.42, 0.66, g[1] + 0.2] : [g[0] - 0.44, 0.6, g[1] + 0.22];
  let oranges: V3[];
  switch (shot) {
    case 'sobek':
      oranges = [roll(lf, J1, 25, 80), roll(lf, J2, 35, 95), roll(lf, J3, 45, 125)];
      break;
    case 'kejar': case 'kotak': case 'injak':
      oranges = [onFloor(J1), onFloor(J2), onFloor(J3)];
      break;
    case 'ambil': {
      const a = arzaPos(shot, lf);
      const t = sm((lf - 35) / 25);
      const held = inHands(a);
      oranges = [onFloor(J1), onFloor(J2),
        [lerp(J3[0], held[0], t), lerp(ORANGE_R, held[1], t), lerp(J3[1], held[2], t)]];
      break;
    }
    case 'hitung': {
      const a = arzaPos(shot, lf), d = diraPos(shot, lf);
      // J3: tangan Arza -> kotak (lf 75-95); J1: lantai -> tangan Dira (95-110) -> kotak (110-130);
      // J2: lantai -> tangan Dira (140-155) -> kotak (155-175). Urutan masuk: J3, J1, J2.
      const j3 = lf < 75 ? inHands(a) : lf < 95
        ? (() => { const t = sm((lf - 75) / 20), h = inHands(a), b = inBox(shot, lf, 2);
            return [lerp(h[0], b[0], t), lerp(h[1], b[1], t) + Math.sin(t * Math.PI) * 0.12, lerp(h[2], b[2], t)] as V3; })()
        : inBox(shot, lf, 2);
      const j1 = lf < 95 ? onFloor(J1) : lf < 110
        ? (() => { const t = sm((lf - 95) / 15), h = inHands(d);
            return [lerp(J1[0], h[0], t), lerp(ORANGE_R, h[1], t), lerp(J1[1], h[2], t)] as V3; })()
        : lf < 130
        ? (() => { const t = sm((lf - 110) / 20), h = inHands(d), b = inBox(shot, lf, 0);
            return [lerp(h[0], b[0], t), lerp(h[1], b[1], t) + Math.sin(t * Math.PI) * 0.12, lerp(h[2], b[2], t)] as V3; })()
        : inBox(shot, lf, 0);
      const j2 = lf < 140 ? onFloor(J2) : lf < 155
        ? (() => { const t = sm((lf - 140) / 15), h = inHands(d);
            return [lerp(J2[0], h[0], t), lerp(ORANGE_R, h[1], t), lerp(J2[1], h[2], t)] as V3; })()
        : lf < 175
        ? (() => { const t = sm((lf - 155) / 20), h = inHands(d), b = inBox(shot, lf, 1);
            return [lerp(h[0], b[0], t), lerp(h[1], b[1], t) + Math.sin(t * Math.PI) * 0.12, lerp(h[2], b[2], t)] as V3; })()
        : inBox(shot, lf, 1);
      oranges = [j1, j2, j3];
      break;
    }
    default:
      oranges = [inBox(shot, lf, 0), inBox(shot, lf, 1), inBox(shot, lf, 2)];
  }
  return {oranges, box: boxCentre(shot, lf), bag, bagFolded: folded, bagOnFloor};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf), M = amiraPos(st.name, lf), G = goldmanPos(st.name, lf);
  switch (st.name) {
    case 'sobek':
      put('arza', A, {gaze: [0.55, 0.8, 5.5], ...seq(lf, [[0, 'idle', 'happy'], [25, 'shrug', 'surprised'], [80, 'idle', 'worried']])});
      put('dira', D, {gaze: [0.55, 0.8, 5.5], ...seq(lf, [[0, 'idle', 'happy'], [25, 'guard', 'surprised']])});
      put('amira', M, {gaze: [0.55, 0.8, 5.5], ...seq(lf, [[0, 'idle', 'happy'], [25, 'idle', 'worried']])});
      put('goldman', G, {gaze: [-0.8, 0.7, 6.8], ...seq(lf, [[0, 'carryWalk', 'happy'], [35, 'carry', 'surprised']])});
      break;
    case 'kejar':
      put('arza', A, {pace: 2.3, gaze: [J3[0], 0.15, J3[1]], ...seq(lf, [[0, 'walk', 'happy']])});
      put('dira', D, {gaze: [-1.6, 0.15, 6.3], ...seq(lf, [[0, 'guard', 'listen']])});
      put('amira', M, {pace: 1.7, gaze: [BOX0[0], 0.3, BOX0[1]], ...seq(lf, [[0, 'idle', 'worried'], [30, 'walk', 'listen']])});
      put('goldman', G, {gaze: [0.6, 0.6, 7.2], ...seq(lf, [[0, 'carry', 'worried']])});
      break;
    case 'kotak':
      put('arza', A, {pace: 1.2, gaze: lf < 90 ? [J3[0], 0.15, J3[1]] : [-1.6, 0.6, 6.2], ...seq(lf, [[0, 'walk', 'listen'], [120, 'idle', 'happy']])});
      put('dira', D, {gaze: [-1.6, 0.15, 6.3], ...seq(lf, [[0, 'guard', 'listen'], [120, 'guard', 'happy']])});
      put('amira', M, {view: 'front', pace: 1.8, gaze: lf < 85 ? [BOX0[0], 0.3, BOX0[1]] : [-0.85, 0.5, 7.0],
        ...seq(lf, [[0, 'walk', 'listen'], [70, 'bend', 'listen'], [100, 'carryWalk', 'happy'], [175, 'carry', 'happy']])});
      put('goldman', G, {gaze: [-1.4, 0.6, 6.0], ...seq(lf, [[0, 'carry', 'worried'], [100, 'carry', 'happy']])});
      break;
    case 'injak':
      put('arza', A, {gaze: [J3[0], 0.12, J3[1]], ...seq(lf, [[0, 'stepFreeze', 'surprised'], [95, 'idle', 'happy']])});
      put('dira', D, {gaze: [0.95, 0.5, 7.55], ...seq(lf, [[0, 'raise', 'worried'], [85, 'guard', 'happy']])});
      put('amira', M, {gaze: [0.95, 0.5, 7.55], ...seq(lf, [[0, 'carry', 'worried'], [95, 'carry', 'happy']])});
      put('goldman', G, {gaze: [0.95, 0.5, 7.55], ...seq(lf, [[0, 'carry', 'worried'], [95, 'carry', 'happy']])});
      break;
    case 'ambil':
      put('arza', A, {gaze: [J3[0], 0.15, J3[1]], ...seq(lf, [[0, 'bend', 'listen'], [55, 'carry', 'proud']])});
      put('dira', D, {gaze: [-1.6, 0.15, 6.3], ...seq(lf, [[0, 'guard', 'listen'], [60, 'point', 'listen'], [115, 'guard', 'happy']])});
      put('amira', M, {gaze: [0.82, 0.6, 7.45], ...seq(lf, [[0, 'carry', 'happy']])});
      put('goldman', G, {gaze: [0.82, 0.6, 7.45], ...seq(lf, [[0, 'carry', 'happy']])});
      break;
    case 'hitung':
      put('arza', A, {pace: 1.9, gaze: [-0.85, 0.55, 7.0], ...seq(lf, [[0, 'carryWalk', 'happy'], [75, 'bend', 'happy'], [100, 'idle', 'proud']])});
      put('dira', D, {gaze: [-0.85, 0.55, 7.0], ...seq(lf, [[0, 'guard', 'happy'], [85, 'bend', 'listen'], [110, 'carry', 'happy'], [132, 'bend', 'listen'], [155, 'carry', 'happy']])});
      put('amira', M, {view: 'front', talk: lf >= 55 && lf < 175, gaze: [-0.85, 0.5, 7.1], ...seq(lf, [[0, 'carry', 'happy']])});
      put('goldman', G, {pace: 1.2, gaze: [-0.85, 0.6, 6.8], ...seq(lf, [[0, 'carry', 'happy'], [60, 'carryWalk', 'happy'], [150, 'carry', 'happy']])});
      break;
    case 'terima':
      put('arza', A, {gaze: [-0.85, 1.1, 5.5], ...seq(lf, [[0, 'idle', 'happy'], [70, 'idle', 'proud']])});
      put('dira', D, {gaze: [-0.85, 1.1, 5.5], ...seq(lf, [[0, 'idle', 'happy'], [70, 'idle', 'proud']])});
      put('amira', M, {view: 'front', gaze: [-0.85, 1.1, 5.5], ...seq(lf, [[0, 'carry', 'happy'], [70, 'carry', 'proud']])});
      put('goldman', G, {pace: 1.5, talk: lf >= 75 && lf < 140, gaze: [-0.85, 0.65, 6.7],
        ...seq(lf, [[0, 'walk', 'happy'], [70, 'present', 'happy']])});
      break;
    case 'angkat':
      put('arza', A, {view: 'front', pace: 1.4, gaze: [0.45, 0.8, 5.2], ...seq(lf, [[0, 'walk', 'happy'], [35, 'carryWalk', 'happy'], [145, 'carry', 'happy']])});
      put('dira', D, {view: 'front', pace: 1.4, gaze: [0.45, 0.8, 5.2], ...seq(lf, [[0, 'walk', 'happy'], [35, 'carryWalk', 'happy'], [145, 'carry', 'happy']])});
      put('amira', M, {view: 'front', pace: 1.4, gaze: [0.45, 0.8, 5.2], ...seq(lf, [[0, 'carry', 'happy'], [35, 'carryWalk', 'happy'], [145, 'carry', 'happy']])});
      put('goldman', G, {pace: 1.6, gaze: [-0.4, 0.65, 6.2], ...seq(lf, [[0, 'walk', 'happy'], [75, 'present', 'happy']])});
      break;
    case 'selamat':
      put('arza', A, {gaze: lf < 60 ? [1.2, 0.35, 5.15] : 'cam', ...seq(lf, [[0, 'idle', 'happy']])});
      put('dira', D, {gaze: lf < 60 ? [1.2, 0.35, 5.15] : 'cam', ...seq(lf, [[0, 'idle', 'happy']])});
      put('amira', M, {gaze: lf < 60 ? [1.2, 0.35, 5.15] : 'cam', ...seq(lf, [[0, 'idle', 'happy']])});
      put('goldman', G, {gaze: [0, 0.65, 5.1], ...seq(lf, [[0, 'present', 'happy'], [60, 'idle', 'proud']])});
      break;
    case 'moral':
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [105, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [105, 'idle', 'happy']])});
      put('amira', M, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [105, 'idle', 'happy']])});
      put('goldman', G, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [105, 'idle', 'happy']])});
      break;
    case 'cta':
      // CTA 3 dtk setelah moral: barisan sama melambai ke kamera, kotak jeruk tetap di lantai.
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [70, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [70, 'idle', 'happy']])});
      put('amira', M, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [70, 'idle', 'happy']])});
      put('goldman', G, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [70, 'idle', 'happy']])});
      break;
  }
  return {
    people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 10 + f / 30 / 120, nStoryCars: 0,
  };
}

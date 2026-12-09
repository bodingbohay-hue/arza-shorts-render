// STAGE: "Papan yang Miring" (58 dtk: 10 beat cerita 55 dtk + CTA 55-58).
// Peta set kit: fasad z=4.12, pintu x=0, jendela besar kiri, sign GROCERY
// x=-2.3 y=3.7, trotoar z 4.2-8.3. Papan kapur berkaki KIRI pintu di
// BOARD=(-1.15, 5.30); rak kecil kapur+kain di samping pintu kanan (0.85, 4.55).
// Keadaan papan: tegak rapi (sebelum senggolan lf<54 beat1) -> miring+tercoret
// (beat1-5) -> tegak tercoret (beat6) -> bersih (beat7) -> ROTI SEGAR rapi
// per huruf (beat8) -> rapi (beat9-11). propState() = sumber tunggal papan/
// kapur/kain untuk set.tsx. Goldman TIDAK tampil beat1-3 (di dalam toko).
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

export const BOARD: XZ = [-1.15, 5.30];
const TILT = -0.15; // miring ke kanan (rad, rotasi z grup papan)
const SHELF: V3 = [0.85, 0.98, 4.55];       // rak kecil samping pintu
const LEDGE_C: V3 = [-0.82, 0.55, 5.48];    // tepi bawah papan: kapur
const LEDGE_K: V3 = [-1.42, 0.55, 5.48];    // tepi bawah papan: kain terlipat

// ---------- posisi karakter per beat ----------
function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'bruk': return lf < 54 ? moveTo(lf, [-3.5, 6.0], [-0.52, 5.72], 0, 54)
                                : moveTo(lf, [-0.52, 5.72], [-0.38, 5.95], 54, 80);
    case 'malu': case 'bilang': case 'maaf': case 'jujur': return [-0.38, 5.95];
    case 'lurus': return moveTo(lf, [-0.38, 5.95], [-0.05, 6.2], 0, 50);
    case 'hapus': return moveTo(lf, [-0.05, 6.2], [-1.78, 5.95], 0, 35);
    case 'tulis': return [-1.78, 5.95];
    case 'tegak': return moveTo(lf, [-1.78, 5.95], [-0.3, 6.2], 0, 60);
    case 'moral': case 'cta': return [0.05, 6.15];
    default: return [-0.38, 5.95];
  }
}
function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'bruk': return moveTo(lf, [-2.9, 6.35], [-2.35, 6.15], 0, 54);
    case 'malu': return moveTo(lf, [-2.35, 6.15], [-1.95, 5.75], 0, 45);
    case 'bilang': return moveTo(lf, [-1.95, 5.75], [-1.0, 6.15], 0, 40);
    case 'maaf': case 'jujur': return moveTo(lf, [-1.0, 6.15], [-1.95, 5.75], 0, 35);
    case 'lurus': return moveTo(lf, [-1.95, 5.75], [-0.58, 6.05], 20, 70);
    case 'hapus': return moveTo(lf, [-0.58, 6.05], [-2.45, 6.45], 0, 35);
    case 'tulis': return moveTo(lf, [-2.45, 6.45], [-0.62, 6.3], 0, 40);
    case 'tegak': return moveTo(lf, [-0.62, 6.3], [-1.95, 6.2], 0, 60);
    case 'moral': case 'cta': return [-0.58, 6.05];
    default: return [-1.95, 5.75];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'bruk': return moveTo(lf, [-3.35, 6.7], [-2.85, 6.5], 0, 54);
    case 'malu': case 'bilang': case 'maaf': case 'jujur':
      return moveTo(lf, [-2.85, 6.5], [-1.5, 6.35], 0, 50);
    case 'lurus': return moveTo(lf, [-1.5, 6.35], [-1.82, 5.9], 0, 50);
    case 'hapus': return moveTo(lf, [-1.82, 5.9], [-0.22, 5.8], 0, 35);
    case 'tulis': return [-0.22, 5.8];
    case 'tegak': return moveTo(lf, [-0.22, 5.8], [-1.3, 6.4], 0, 60);
    case 'moral': case 'cta': return [0.68, 6.05];
    default: return [-1.5, 6.35];
  }
}
function goldmanPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'maaf': return moveTo(lf, [0.1, 4.7], [0.38, 5.55], 0, 60);
    case 'jujur': return lf < 105 ? [0.38, 5.55] : moveTo(lf, [0.38, 5.55], [0.8, 5.05], 105, 145);
    case 'lurus': return moveTo(lf, [0.8, 5.05], [0.78, 5.45], 0, 60);
    case 'hapus': case 'tulis': return [0.78, 5.45];
    case 'tegak': return moveTo(lf, [0.78, 5.45], [0.72, 5.6], 0, 60);
    case 'moral': case 'cta': return [1.3, 5.7];
    default: return [0.38, 5.55];
  }
}

// ---------- keadaan papan + kapur + kain ----------
export type BoardText = 'neat' | 'smeared' | 'clean' | 'partial';
export type PropState = {tilt: number; text: BoardText; letters: number; chalk: V3; cloth: V3};
const mix3 = (a: V3, b: V3, t: number): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * 0.08, lerp(a[2], b[2], t)];

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  let tilt = 0, text: BoardText = 'neat', letters = 9;
  let chalk: V3 = [SHELF[0] - 0.12, SHELF[1], SHELF[2] + 0.05];
  let cloth: V3 = [SHELF[0] + 0.13, SHELF[1], SHELF[2] + 0.05];
  const g = goldmanPos(shot, lf), a = arzaPos(shot, lf);
  switch (shot) {
    case 'bruk':
      tilt = TILT * sm((lf - 54) / 16);
      text = lf < 60 ? 'neat' : 'smeared'; letters = 9;
      break;
    case 'malu': case 'bilang': case 'maaf':
      tilt = TILT; text = 'smeared'; break;
    case 'jujur': {
      tilt = TILT; text = 'smeared';
      // akhir beat: Goldman ambil kapur+kain dari rak
      const t = sm((lf - 125) / 20);
      chalk = mix3(chalk, [g[0] - 0.3, 0.95, g[1] + 0.25], t);
      cloth = mix3(cloth, [g[0] + 0.05, 0.9, g[1] + 0.3], t);
      break;
    }
    case 'lurus': {
      tilt = TILT * (1 - sm((lf - 70) / 60)); text = 'smeared';
      // kapur -> tepi bawah papan; kain -> tangan Arza
      chalk = mix3([g[0] - 0.3, 0.95, g[1] + 0.25], LEDGE_C, sm(lf / 45));
      cloth = mix3([g[0] + 0.05, 0.9, g[1] + 0.3], [a[0], 0.47, a[1] + 0.32], sm((lf - 10) / 45));
      break;
    }
    case 'hapus': {
      tilt = 0;
      text = lf < 95 ? 'smeared' : 'clean'; letters = 0;
      chalk = LEDGE_C;
      // kain di tangan Arza mengusap permukaan papan (kiri papan, tidak menutup wajah)
      cloth = lf < 35 ? [a[0], 0.47, a[1] + 0.32]
        : lf < 110 ? [-1.62 + Math.sin(lf / 9) * 0.08, 0.8 + Math.cos(lf / 13) * 0.12, 5.42]
        : mix3([-1.62, 0.8, 5.42], LEDGE_K, sm((lf - 110) / 30));
      break;
    }
    case 'tulis': {
      tilt = 0; cloth = LEDGE_K;
      // ambil kapur 0,4 dtk (12f), 9 huruf x 0,4 dtk (12f), tahan 1 dtk
      letters = lf < 12 ? 0 : Math.min(9, Math.floor((lf - 12) / 12) + 1);
      text = letters >= 9 ? 'neat' : 'partial';
      const lx = -1.42 + (letters % 5) * 0.13, ly = letters <= 4 ? 1.22 : 0.88;
      chalk = lf < 12 ? mix3(LEDGE_C, [-1.42, 1.22, 5.42], sm(lf / 12)) : [lx, ly, 5.42];
      break;
    }
    case 'tegak': {
      tilt = 0; text = 'neat'; cloth = LEDGE_K;
      chalk = mix3([-0.9, 0.88, 5.42], LEDGE_C, sm(lf / 30));
      break;
    }
    default: // moral, cta
      tilt = 0; text = 'neat'; chalk = LEDGE_C; cloth = LEDGE_K;
  }
  return {tilt, text, letters, chalk, cloth};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf),
        M = amiraPos(st.name, lf), G = goldmanPos(st.name, lf);
  const boardGaze: V3 = [BOARD[0], 0.95, BOARD[1]];
  switch (st.name) {
    case 'bruk':
      put('arza', A, {pace: 3.2, gaze: lf < 54 ? [0.4, 0.8, 5.8] : boardGaze,
        ...seq(lf, [[0, 'walk', 'happy'], [54, 'push', 'surprised'], [85, 'guard', 'worried']])});
      put('dira', D, {pace: 1.8, gaze: boardGaze, ...seq(lf, [[0, 'walk', 'happy'], [54, 'idle', 'surprised']])});
      put('amira', M, {pace: 1.8, gaze: boardGaze, ...seq(lf, [[0, 'walk', 'happy'], [54, 'idle', 'worried']])});
      break; // Goldman di dalam toko, belum tampil
    case 'malu':
      put('arza', A, {gaze: boardGaze, ...seq(lf, [[0, 'slump', 'sad']])});
      put('dira', D, {gaze: boardGaze, ...seq(lf, [[0, 'walk', 'worried'], [45, 'push', 'worried']])});
      put('amira', M, {gaze: boardGaze, ...seq(lf, [[0, 'walk', 'worried'], [50, 'bend', 'worried']])});
      break;
    case 'bilang':
      put('arza', A, {gaze: lf < 60 ? [D[0], 0.8, D[1]] : [0, 1.1, 4.6],
        ...seq(lf, [[0, 'slump', 'sad'], [70, 'idle', 'worried']])});
      put('dira', D, {talk: lf >= 35 && lf < 135, gaze: [A[0], 0.8, A[1]],
        ...seq(lf, [[0, 'walk', 'listen'], [40, 'point', 'listen']])});
      put('amira', M, {gaze: [A[0], 0.8, A[1]], ...seq(lf, [[0, 'bend', 'worried'], [45, 'idle', 'happy']])});
      break;
    case 'maaf':
      put('arza', A, {talk: lf >= 70 && lf < 165, gaze: [G[0], 1.15, G[1]],
        ...seq(lf, [[0, 'idle', 'worried'], [45, 'present', 'worried']])});
      put('dira', D, {gaze: [G[0], 1.15, G[1]], ...seq(lf, [[0, 'walk', 'listen'], [35, 'push', 'listen']])});
      put('amira', M, {gaze: [G[0], 1.15, G[1]], ...seq(lf, [[0, 'bend', 'listen']])});
      put('goldman', G, {pace: 1.4, gaze: [A[0], 0.75, A[1]],
        ...seq(lf, [[0, 'walk', 'listen'], [60, 'idle', 'listen']])});
      break;
    case 'jujur':
      put('arza', A, {gaze: [G[0], 1.15, G[1]],
        ...seq(lf, [[0, 'present', 'worried'], [40, 'idle', 'proud']])});
      put('dira', D, {gaze: [G[0], 1.15, G[1]], ...seq(lf, [[0, 'push', 'happy']])});
      put('amira', M, {gaze: [G[0], 1.15, G[1]], ...seq(lf, [[0, 'bend', 'happy'], [40, 'idle', 'happy']])});
      put('goldman', G, {talk: lf >= 30 && lf < 105, gaze: [A[0], 0.75, A[1]],
        ...seq(lf, [[0, 'present', 'happy'], [105, 'walk', 'happy'], [145, 'bend', 'happy']])});
      break;
    case 'lurus':
      put('arza', A, {gaze: boardGaze, ...seq(lf, [[0, 'idle', 'happy'], [30, 'carry', 'listen']])});
      put('dira', D, {gaze: [BOARD[0], 0.35, BOARD[1]],
        ...seq(lf, [[0, 'push', 'listen'], [70, 'bend', 'listen'], [140, 'idle', 'happy']])});
      put('amira', M, {gaze: boardGaze, ...seq(lf, [[0, 'walk', 'listen'], [50, 'push', 'listen']])});
      put('goldman', G, {gaze: boardGaze, ...seq(lf, [[0, 'present', 'happy'], [60, 'idle', 'happy']])});
      break;
    case 'hapus':
      put('arza', A, {gaze: boardGaze, ...seq(lf, [[0, 'carryWalk', 'listen'], [35, 'push', 'listen'], [115, 'idle', 'proud']])});
      put('dira', D, {gaze: boardGaze, ...seq(lf, [[0, 'walk', 'happy'], [35, 'guard', 'happy']])});
      put('amira', M, {gaze: boardGaze, ...seq(lf, [[0, 'walk', 'listen'], [35, 'push', 'happy']])});
      put('goldman', G, {gaze: boardGaze, ...seq(lf, [[0, 'idle', 'happy']])});
      break;
    case 'tulis':
      put('arza', A, {gaze: boardGaze, ...seq(lf, [[0, 'bend', 'listen'], [12, 'point', 'listen'], [125, 'idle', 'proud']])});
      put('dira', D, {gaze: boardGaze, ...seq(lf, [[0, 'walk', 'happy'], [40, 'guard', 'happy']])});
      put('amira', M, {gaze: boardGaze, ...seq(lf, [[0, 'push', 'happy'], [60, 'idle', 'happy']])});
      put('goldman', G, {gaze: boardGaze, ...seq(lf, [[0, 'idle', 'happy']])});
      break;
    case 'tegak':
      put('arza', A, {gaze: lf < 70 ? boardGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'proud'], [60, 'cheer', 'proud']])});
      put('dira', D, {gaze: lf < 70 ? boardGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [60, 'cheer', 'happy']])});
      put('amira', M, {gaze: lf < 70 ? boardGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [60, 'cheer', 'happy']])});
      put('goldman', G, {gaze: boardGaze, ...seq(lf, [[0, 'present', 'proud']])});
      break;
    case 'moral':
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'proud']])});
      put('dira', D, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])});
      put('amira', M, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])});
      put('goldman', G, {gaze: 'cam', ...seq(lf, [[0, 'wave', 'happy'], [120, 'idle', 'happy']])});
      break;
    case 'cta':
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

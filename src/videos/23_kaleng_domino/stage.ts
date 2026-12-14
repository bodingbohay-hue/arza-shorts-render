// STAGE: "Satu Kaleng Jatuh, Semua Ikut Roboh!" (36 dtk, 8 beat,
// audiens umum). Dalam toko pagi: dinding rak kaleng utara papan
// TOKO PAGI, counter panjang tengah (menara kaleng barat, barisan
// 13 kaleng domino, kaleng raksasa display timur). Cast Arza
// (kuning) + Goldman (biru tua, BUKAN penolong: dia yang menyenggol
// kaleng pertama) — resolver berdua menyusun piramida.
// Mekanik reaksi berantai domino: robohan merambat barat->timur
// tanpa berhenti 0-24 dtk, twist kaleng terakhir bersandar raksasa.
// Kontinuitas posisi akhir beat = awal beat berikut (tanpa teleport).
// FACE-DIRECTION GATE (user 2026-12-13): gerak/menatap view 'side'
// dir = arah hadap ke robohan/piramida, gaze = muka robohan/kaleng
// terakhir/piramida; muka ke kamera HANYA berhenti payoff/CTA.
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

export const COUNTER_Y = 0.95;
export const CAN_Y = 1.11;                 // pusat kaleng berdiri di counter
export const ROW_Z = 5.75;
export const ROW_X0 = -1.95, ROW_DX = 0.335, ROW_N = 13;
export const TOWER_X = -2.32;
export const GIANT_X = 2.48;
export const rowX = (i: number) => ROW_X0 + i * ROW_DX;
/** detik mulai roboh tiap kaleng barisan (i9 ditangkap, i12 bersandar) */
const TOPPLE_T = [4.8, 5.5, 6.2, 6.9, 8.6, 9.5, 10.4, 11.3, 12.2, 14.6, 15.9, 16.9, 19.6];

function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-1.08, 6.55], [-1.02, 6.55], 20, 110);
    case 'senggol': return moveTo(lf, [-1.02, 6.55], [-0.72, 6.52], 6, 112);
    case 'lorong': return moveTo(lf, [-0.72, 6.52], [1.12, 6.5], 4, 168); // lari sejajar robohan
    case 'tangkap': return lf < 62 ? moveTo(lf, [1.12, 6.5], [1.42, 6.48], 0, 58)
      : moveTo(lf, [1.42, 6.48], [1.5, 6.5], 62, 140);
    case 'twist': return moveTo(lf, [1.5, 6.5], [1.3, 6.52], 0, 60);
    case 'susun': return lf < 78 ? moveTo(lf, [1.3, 6.52], [0.88, 6.52], 0, 72)
      : moveTo(lf, [0.88, 6.52], [0.72, 6.52], 78, 132);
    case 'payoff': return moveTo(lf, [0.72, 6.52], [0.95, 6.56], 0, 40);
    case 'cta': return [0.95, 6.56];
    default: return [-1.08, 6.55];
  }
}
function goldPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-1.72, 6.55], [-2.0, 6.5], 10, 100); // mundur ke arah counter
    case 'senggol': return lf < 34 ? moveTo(lf, [-2.0, 6.5], [-2.28, 6.42], 0, 30) // menyenggol
      : moveTo(lf, [-2.28, 6.42], [-1.85, 6.52], 40, 116);
    case 'lorong': return moveTo(lf, [-1.85, 6.52], [-0.62, 6.55], 6, 170);
    case 'tangkap': return moveTo(lf, [-0.62, 6.55], [0.18, 6.55], 0, 140);
    case 'twist': return moveTo(lf, [0.18, 6.55], [0.92, 6.55], 0, 84);
    case 'susun': return lf < 78 ? moveTo(lf, [0.92, 6.55], [-0.88, 6.55], 0, 72)
      : moveTo(lf, [-0.88, 6.55], [-0.72, 6.55], 78, 132);
    case 'payoff': return moveTo(lf, [-0.72, 6.55], [-0.95, 6.56], 0, 40);
    case 'cta': return [-0.95, 6.56];
    default: return [-1.72, 6.55];
  }
}
/** lompatan tangkap Arza: parabola y maks 0,26 lf16-58 beat tangkap */
const hopY = (shot: string, lf: number): number =>
  shot === 'tangkap' && lf >= 16 && lf <= 58 ? Math.sin((lf - 16) / 42 * Math.PI) * 0.26 : 0;

export type CanState = {pos: V3; rotZ: number; scale: number};
export type PropState = {
  cans: CanState[];          // 13 kaleng barisan domino
  tower: CanState[];         // 4 kaleng menara barat (atas meluncur hook)
  rollers: CanState[];       // 3 kaleng bergelinding di lantai lorong
  giant: CanState;           // kaleng raksasa display -> puncak piramida
  leanWobble: number;        // goyangan kaleng terakhir beat twist
};

/** slot piramida tengah counter: 5-4-3-1 = 13 kaleng */
function pyramidSlot(i: number): V3 {
  const rows = [5, 4, 3, 1];
  let k = i;
  for (let r = 0; r < rows.length; r++) {
    if (k < rows[r]) return [(k - (rows[r] - 1) / 2) * 0.34, CAN_Y + r * 0.325, ROW_Z];
    k -= rows[r];
  }
  return [0, CAN_Y, ROW_Z];
}

export function propState(f: number): PropState {
  const t = f / 30;
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const arza = arzaPos(shot, lf);
  // --- 13 kaleng barisan: berdiri -> roboh berantai -> piramida ---
  const cans: CanState[] = [];
  for (let i = 0; i < ROW_N; i++) {
    const x = rowX(i);
    let pos: V3 = [x, CAN_Y, ROW_Z], rotZ = 0;
    if (i === 9) {
      // ditangkap Arza di udara beat tangkap, dipegang sampai susun
      const fly = sm((t - TOPPLE_T[i]) / 0.75);
      const held: V3 = [arza[0] + 0.27, 0.76 + hopY(shot, lf), 6.32];
      pos = mix3([x, CAN_Y, ROW_Z], held, fly, 0.3);
      rotZ = -0.5 * fly;
      if (t >= 24) { // ikut piramida saat susun
        const s = sm((t - 24.3 - i * 0.2) / 1.5);
        pos = mix3(pos, pyramidSlot(i), s, 0.35);
        rotZ = rotZ * (1 - s);
      }
    } else if (i === 12) {
      // kaleng terakhir: miring bersandar kaleng raksasa, tidak jatuh
      const lean = sm((t - TOPPLE_T[i]) / 1.4);
      const wob = t > 21 && t < 24 ? Math.sin((t - 21) * 9) * 0.05 * (1 - (t - 21) / 3) : 0;
      pos = [x + 0.13 * lean, CAN_Y - 0.045 * lean, ROW_Z];
      rotZ = -0.62 * lean + wob;
      if (t >= 24) {
        const s = sm((t - 24.3 - i * 0.2) / 1.5);
        pos = mix3(pos, pyramidSlot(i), s, 0.35);
        rotZ = rotZ * (1 - s);
      }
    } else {
      const fall = sm((t - TOPPLE_T[i]) / 0.55);
      pos = [x + 0.1 * fall, CAN_Y - 0.05 * fall, ROW_Z];
      rotZ = -1.38 * fall;
      if (t >= 24) {
        const s = sm((t - 24.3 - i * 0.2) / 1.5);
        pos = mix3(pos, pyramidSlot(i), s, 0.35);
        rotZ = rotZ * (1 - s);
      }
    }
    cans.push({pos, rotZ, scale: 1});
  }
  // --- menara barat 4 kaleng: atas meluncur jatuh hook, sisa miring ---
  const tower: CanState[] = [];
  for (let i = 0; i < 4; i++) {
    const y = CAN_Y + i * 0.325;
    if (i === 3) {
      const slide = sm((t - 0.25) / 1.35);
      let pos = mix3([TOWER_X, y, ROW_Z], [-1.72, CAN_Y - 0.05, ROW_Z + 0.18], slide, 0.12);
      let rotZ = -1.35 * slide;
      if (t >= 24) { // menara ikut dibongkar: kaleng atas jadi alas piramida samping
        const s = sm((t - 26.6) / 1.4);
        pos = mix3(pos, [-0.85, CAN_Y, ROW_Z], s, 0.3);
        rotZ = rotZ * (1 - s);
      }
      tower.push({pos, rotZ, scale: 1});
    } else {
      const lean = sm((t - 0.4) / 2.2) * (0.05 + i * 0.035);
      let pos: V3 = [TOWER_X + lean * 0.4, y, ROW_Z];
      let rotZ = -lean;
      if (t >= 24) {
        const s = sm((t - 26.2 - i * 0.25) / 1.4);
        pos = mix3(pos, [0.85, CAN_Y + i * 0.325, ROW_Z], s, 0.3);
        rotZ = rotZ * (1 - s);
      }
      tower.push({pos, rotZ, scale: 1});
    }
  }
  // --- 3 kaleng bergelinding di lantai lorong (jatuh dari counter) ---
  const rollers: CanState[] = [];
  for (let i = 0; i < 3; i++) {
    const t0 = 9.2 + i * 1.5;
    const drop = sm((t - t0) / 0.6);
    const roll = sm((t - t0 - 0.5) / 3.2);
    let pos: V3 = [lerp(-0.9 + i * 0.7, 0.4 + i * 0.75, roll),
      lerp(CAN_Y - 0.05, 0.115, drop), lerp(ROW_Z + 0.3, 6.62, drop)];
    let scale = 1;
    if (t >= 24) { // digelindingkan balik ke bawah counter saat susun
      const s = sm((t - 24.5 - i * 0.4) / 1.6);
      pos = mix3(pos, [pos[0] - 0.5 * s, 0.115, 6.62 - 0.55 * s], s, 0);
      scale = 1 - s;
    }
    rollers.push({pos, rotZ: Math.PI / 2, scale});
  }
  // --- kaleng raksasa: display timur -> puncak piramida payoff ---
  const gMove = sm((t - 28.4) / 1.7);
  const giant: CanState = {
    pos: mix3([GIANT_X, COUNTER_Y + 0.45, ROW_Z], [0, CAN_Y + 3 * 0.325 + 0.16 + 0.45, ROW_Z], gMove, 0.4),
    rotZ: Math.sin(gMove * Math.PI) * -0.18,
    scale: 1,
  };
  const leanWobble = shot === 'twist' && lf >= 60 && lf <= 140
    ? Math.sin((lf - 60) / 4.5) * (1 - (lf - 60) / 80) : 0;
  return {cans, tower, rollers, giant, leanWobble};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const P: PersonP[] = [];
  const A = arzaPos(st.name, lf), G = goldPos(st.name, lf);
  const y = hopY(st.name, lf);
  // muka robohan: titik robohan bergerak barat->timur
  const frontX = Math.min(2.1, Math.max(-1.95, -1.95 + Math.max(0, t - 4.6) * 0.31));
  const frontGaze: V3 = [frontX, 1.15, ROW_Z];
  const lastGaze: V3 = [rowX(12) + 0.15, 1.2, ROW_Z];
  const pyrGaze: V3 = [0, 1.45, ROW_Z];
  switch (st.name) {
    case 'hook':
      // menara miring frame 1: Arza menatap ke atas kaget, Goldman mundur
      P.push({who: 'arza', p: [A[0], 0, A[1]], view: 'side', dir: -1, gaze: [TOWER_X, 2.05, ROW_Z],
        ...seq(lf, [[0, 'guard', 'surprised'], [40, 'point', 'surprised']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.6, view: 'side', dir: -1, gaze: [TOWER_X, 1.9, ROW_Z],
        ...seq(lf, [[0, 'walk', 'worried'], [70, 'guard', 'surprised']])});
      break;
    case 'senggol':
      // Goldman menyenggol counter lalu menoleh ke robohan; Arza menunjuk
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 2.2, view: 'side', dir: 1, gaze: frontGaze,
        ...seq(lf, [[0, 'walk', 'surprised'], [36, 'point', 'surprised'], [78, 'walk', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.0, view: 'side', dir: lf < 36 ? -1 : 1, gaze: frontGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [32, 'guard', 'surprised'], [58, 'point', 'surprised'], [92, 'walk', 'worried']])});
      break;
    case 'lorong':
      // Arza berlari sejajar robohan muka ngadep robohan; Goldman menyusul
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 3.4, view: 'side', dir: 1, gaze: frontGaze,
        ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.6, view: 'side', dir: 1, gaze: frontGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [120, 'point', 'surprised'], [150, 'walk', 'worried']])});
      break;
    case 'tangkap':
      // Arza melompat menangkap satu kaleng, robohan lewat di belakang
      P.push({who: 'arza', p: [A[0], y, A[1]], pace: 3.0, view: 'side', dir: 1,
        gaze: lf < 62 ? [rowX(9), 1.35, ROW_Z] as V3 : frontGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [18, 'carry', 'surprised'], [66, 'carry', 'happy'], [112, 'point', 'surprised']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.4, view: 'side', dir: 1, gaze: frontGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [70, 'guard', 'surprised'], [116, 'walk', 'worried']])});
      break;
    case 'twist':
      // kaleng terakhir bersandar raksasa: berdua menahan napas menatap
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 1.8, view: 'side', dir: 1, gaze: lastGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [52, 'guard', 'surprised'], [118, 'present', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.0, view: 'side', dir: 1, gaze: lastGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [64, 'guard', 'surprised'], [124, 'present', 'happy']])});
      break;
    case 'susun':
      // menyusun piramida cepat: Goldman menyeberang ke barat lalu
      // menghadap piramida, Arza dari timur menghadap piramida
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 2.4, view: 'side', dir: -1, gaze: pyrGaze,
        ...seq(lf, [[0, 'carry', 'happy'], [44, 'bend', 'happy'], [84, 'carry', 'happy'], [122, 'present', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.6, view: 'side', dir: lf < 72 ? -1 : 1, gaze: pyrGaze,
        ...seq(lf, [[0, 'walk', 'happy'], [76, 'bend', 'happy'], [104, 'carry', 'happy'], [130, 'present', 'happy']])});
      break;
    case 'payoff':
      // piramida utuh + raksasa di puncak: berhenti tersenyum
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 1.9, view: lf < 44 ? 'side' : 'front', dir: -1,
        gaze: lf < 44 ? pyrGaze : 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [48, 'cheer', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.9, view: lf < 44 ? 'side' : 'front', dir: 1,
        gaze: lf < 44 ? pyrGaze : 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [56, 'cheer', 'happy']])});
      break;
    case 'cta':
      // melambai frontal berhenti, piramida di samping
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 1.9, view: 'front', dir: -1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [20, 'wave', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.9, view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [34, 'wave', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 8.2 + f / 30 / 240, nStoryCars: 0};
}

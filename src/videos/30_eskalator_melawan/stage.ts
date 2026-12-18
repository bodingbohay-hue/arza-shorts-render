// STAGE: "Eskalatornya Melawan, Lari-lari Nggak Sampai!"
// (38 dtk, 8 beat, audiens umum). Dalam mall: eskalator DEPAN
// (z6,35, panel teal, chevron merah) berjalan TURUN melawan
// Arza yang berlari naik tetap di titik sama, makin kencang
// tetap di sini, diraih Amira dari lantai atas tidak pernah
// bertemu, berhenti malah terbawa turun ke lantai bawah,
// Goldman (resolver) menunjuk papan panah lalu eskalator
// BELAKANG (z5,05, panel hijau, chevron hijau) yang naik,
// Arza berdiri santai terbawa naik sendiri sampai lantai
// atas, payoff menunjuk eskalator salah sambil tertawa,
// Goldman jempol. Dira tidak tampil (variasi pemain).
// FACE-DIRECTION GATE (user 2026-12-13): beat bergerak
// muka+badan profil ngadep arah lari/target (Arza dir+1 ke
// atas eskalator, Amira/Goldman dir-1 ke Arza/papan),
// frontal HANYA CTA melambai berhenti. Sub-gerak tiap 2-3
// dtk: anak tangga + chevron bergerak terus dua arah, topi/
// keringat lari, tangan meraih, terbawa turun, papan berdenyut
// saat twist, naik santai, kilau payoff.
import {SHOT_START} from './timeline';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {seq} from '../../engine/chars/rig';
import {shotAt} from '../../engine/core/clock';

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export type V3 = [number, number, number];

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: V3, b: V3, t: number, arc = 0): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * arc, lerp(a[2], b[2], t)];

/** geometri eskalator: bawah x-1,7 y0,12 -> atas x1,5 y2,20 */
export const ESC_X0 = -1.7, ESC_X1 = 1.5, ESC_Y0 = 0.12, ESC_Y1 = 2.2;
export const Z_SALAH = 6.35;   // eskalator depan, berjalan turun
export const Z_BENAR = 5.05;   // eskalator belakang, berjalan naik
export const UPPER_Y = 2.2;
export const slopeY = (x: number): number =>
  ESC_Y0 + (x - ESC_X0) * (ESC_Y1 - ESC_Y0) / (ESC_X1 - ESC_X0);
export const SIGN: V3 = [-1.82, 1.25, 7.30];  // papan panah sejak hook
const RUN_X = 0.25;           // titik lari Arza yang tidak pindah

type CharState = {p: V3; dir: 1 | -1};
function arzaState(t: number): CharState {
  if (t < 4) { // hook: lari naik, tetap di titik sama (surge kecil)
    const x = RUN_X + 0.07 * Math.sin(t * 2.6);
    return {p: [x, slopeY(x), Z_SALAH], dir: 1};
  }
  if (t < 10) { // makin kencang, surge lebih besar, tetap di sini
    const x = RUN_X + 0.11 * Math.sin(t * 3.4);
    return {p: [x, slopeY(x), Z_SALAH], dir: 1};
  }
  if (t < 16) { // diraih Amira, jarak tidak berubah
    const x = RUN_X + 0.08 * Math.sin(t * 2.9);
    return {p: [x, slopeY(x), Z_SALAH], dir: 1};
  }
  if (t < 16.6) return {p: [RUN_X, slopeY(RUN_X), Z_SALAH], dir: 1}; // berhenti
  if (t < 20.6) { // terbawa turun pelan ke lantai bawah
    const k = sm((t - 16.6) / 4.0);
    const x = lerp(RUN_X, -1.45, k);
    return {p: [x, slopeY(x), Z_SALAH], dir: 1};
  }
  if (t < 21.4) { // melangkah turun ke lantai bawah
    const k = sm((t - 20.6) / 0.8);
    return {p: mix3([-1.45, slopeY(-1.45), Z_SALAH], [-1.98, 0, Z_SALAH], k, 0.06), dir: 1};
  }
  if (t < 24.6) return {p: [-1.98, 0, Z_SALAH], dir: 1}; // menatap papan/eskalator
  if (t < 27) { // pindah ke eskalator sebelah (belakang)
    const k = sm((t - 24.6) / 2.4);
    return {p: mix3([-1.98, 0, Z_SALAH], [-1.35, slopeY(-1.35) + 0.45, Z_BENAR], k, 0.05), dir: 1};
  }
  if (t < 31.4) { // berdiri santai terbawa naik sendiri
    const k = sm((t - 27) / 4.4);
    const x = lerp(-1.35, 1.32, k);
    return {p: [x, slopeY(x) + 0.45, Z_BENAR], dir: 1};
  }
  if (t < 32.2) { // melangkah ke lantai atas, gabung grup
    const k = sm((t - 31.4) / 0.8);
    return {p: mix3([1.32, slopeY(1.32) + 0.45, Z_BENAR], [1.95, UPPER_Y, 6.40], k, 0.05), dir: 1};
  }
  if (t < 35) return {p: [1.95, UPPER_Y, 6.40], dir: -1}; // payoff tunjuk eskalator salah
  return {p: [lerp(1.95, 1.90, sm((t - 35) / 0.6)), UPPER_Y, 6.40], dir: 1}; // cta
}
function amiraState(t: number): CharState {
  if (t < 10) return {p: [2.02, UPPER_Y, Z_SALAH], dir: -1};
  if (t < 16) return {p: [lerp(2.02, 1.90, sm((t - 10) / 1.2)), UPPER_Y, Z_SALAH], dir: -1}; // ulurkan tangan
  if (t < 27) return {p: [lerp(1.90, 2.10, sm((t - 16) / 1.5)), UPPER_Y, Z_SALAH], dir: -1};
  if (t < 32) return {p: [2.10, UPPER_Y, lerp(Z_SALAH, 6.05, sm((t - 27) / 2))], dir: -1}; // sambut
  if (t < 35) return {p: [2.52, UPPER_Y, 6.25], dir: -1};
  return {p: [lerp(2.52, 2.48, sm((t - 35) / 0.6)), UPPER_Y, 6.25], dir: 1};
}
function goldmanState(t: number): CharState {
  if (t < 22) return {p: [2.62, UPPER_Y, 5.55], dir: -1};
  if (t < 27) return {p: [lerp(2.62, 2.55, sm((t - 22) / 1.2)), UPPER_Y, 5.55], dir: -1}; // tunjuk papan->sebelah
  if (t < 35) return {p: [lerp(2.55, 3.08, sm((t - 27) / 2.5)), UPPER_Y, 6.05], dir: -1};
  return {p: [lerp(3.08, 3.05, sm((t - 35) / 0.6)), UPPER_Y, 6.05], dir: 1};
}

export type PropState = {
  stepSalah: number;   // fase anak tangga eskalator salah (turun)
  stepBenar: number;   // fase anak tangga eskalator benar (naik)
  runK: number;        // 0..1 intensitas lari Arza (garis gerak)
  signPulse: number;   // denyut papan saat twist
  sparkleK: number;    // kilau payoff
};
export function propState(f: number): PropState {
  const t = f / 30;
  const runK = t < 4 ? 0.7 : t < 10 ? 1 : t < 16 ? 0.8 : 0;
  return {
    stepSalah: -t * 0.052,          // anak tangga bergerak TURUN
    stepBenar: t * 0.052,           // anak tangga bergerak NAIK
    runK,
    signPulse: t >= 22 && t < 27 ? 0.5 + 0.5 * Math.sin((t - 22) * 6) : 0,
    sparkleK: t >= 32.2 && t < 34.4 ? Math.sin(cl((t - 32.2) / 2.2) * Math.PI) : 0,
  };
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const az = arzaState(t), am = amiraState(t), go = goldmanState(t);
  const ARZA_UP: V3 = [az.p[0], az.p[1] + 0.75, az.p[2]];
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: az.p, view: 'side', dir: az.dir, gaze: [2.0, UPPER_Y + 0.7, Z_SALAH], pace: 2.6, ...extra} as PersonP);
  const amira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'amira', p: am.p, view: 'side', dir: am.dir, gaze: ARZA_UP, pace: 2.0, ...extra} as PersonP);
  const goldman = (extra: Partial<PersonP>): PersonP =>
    ({who: 'goldman', p: go.p, view: 'side', dir: go.dir, gaze: ARZA_UP, pace: 1.8, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // frame 1: Arza lari naik di eskalator diagonal besar tetap
      // di titik sama, anak tangga+chevron merah bergerak turun,
      // papan panah terlihat kiri bawah, Amira+Goldman di atas
      P.push(arza({pace: 2.7, sweat: true, ...seq(lf, [[0, 'walk', 'surprised'], [55, 'walk', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [60, 'point', 'worried']])}));
      P.push(goldman({...seq(lf, [[0, 'guard', 'worried'], [66, 'point', 'surprised']])}));
      break;
    case 'kencang':
      // lari lebih kencang, keringat, posisi tetap, papan panah
      // turun jelas di samping eskalator
      P.push(arza({pace: 3.6, sweat: true, ...seq(lf, [[0, 'walk', 'worried'], [80, 'walk', 'surprised'], [140, 'walk', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'point', 'worried'], [90, 'guard', 'surprised']])}));
      P.push(goldman({...seq(lf, [[0, 'guard', 'worried'], [95, 'think', 'worried']])}));
      break;
    case 'dibantu':
      // Amira ulurkan tangan dari atas, Arza meraih sambil lari,
      // tangan tidak pernah bertemu (jarak tidak berubah)
      P.push(arza({pace: 2.4, sweat: true, gaze: [am.p[0], UPPER_Y + 0.75, Z_SALAH],
        ...seq(lf, [[0, 'walk', 'worried'], [45, 'point', 'surprised'], [120, 'walk', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'point', 'worried'], [70, 'point', 'surprised'], [135, 'guard', 'worried']])}));
      P.push(goldman({...seq(lf, [[0, 'think', 'worried'], [90, 'guard', 'surprised']])}));
      break;
    case 'mundur':
      // berhenti lari, terbawa turun pelan sampai lantai bawah,
      // menatap eskalator dari bawah
      P.push(arza({gaze: lf < 120 ? [0.6, slopeY(0.6) + 0.5, Z_SALAH] : SIGN,
        ...seq(lf, [[0, 'tired', 'worried'], [55, 'guard', 'surprised'], [130, 'point', 'surprised']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [85, 'point', 'worried']])}));
      P.push(goldman({gaze: lf < 100 ? ARZA_UP : SIGN,
        ...seq(lf, [[0, 'guard', 'worried'], [105, 'eureka', 'happy']])}));
      break;
    case 'twist':
      // Goldman tunjuk papan panah, lalu eskalator sebelah yang
      // naik; Arza menatap lalu pindah ke eskalator benar
      P.push(arza({gaze: lf < 70 ? SIGN : [0.4, slopeY(0.4) + 0.4, Z_BENAR],
        ...seq(lf, [[0, 'point', 'surprised'], [70, 'guard', 'surprised'], [105, 'walk', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [80, 'point', 'happy']])}));
      P.push(goldman({gaze: lf < 70 ? SIGN : [0.4, slopeY(0.4) + 0.4, Z_BENAR],
        ...seq(lf, [[0, 'point', 'happy'], [70, 'point', 'happy'], [125, 'present', 'happy']])}));
      break;
    case 'santai':
      // berdiri santai tanpa lari, terbawa naik sendiri sampai
      // lantai atas, Amira menyambut
      P.push(arza({gaze: [2.10, UPPER_Y + 0.75, 6.05],
        ...seq(lf, [[0, 'proud', 'happy'], [70, 'present', 'happy'], [125, 'walk', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'cheer', 'happy'], [80, 'present', 'happy']])}));
      P.push(goldman({...seq(lf, [[0, 'present', 'happy'], [85, 'proud', 'happy']])}));
      break;
    case 'payoff':
      // bertiga di lantai atas, Arza tunjuk eskalator salah
      // sambil tertawa, Goldman jempol
      P.push(arza({gaze: [-0.4, slopeY(-0.4) + 0.4, Z_SALAH],
        ...seq(lf, [[0, 'point', 'happy'], [45, 'bounce', 'happy']])}));
      P.push(amira({gaze: [az.p[0], UPPER_Y + 0.75, az.p[2]],
        ...seq(lf, [[0, 'cheer', 'happy'], [50, 'present', 'happy']])}));
      P.push(goldman({gaze: [az.p[0], UPPER_Y + 0.8, az.p[2]],
        ...seq(lf, [[0, 'wink', 'happy'], [55, 'proud', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti) di lantai atas,
      // eskalator bergerak di belakang, loop ke hook
      P.push(arza({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [16, 'wave', 'happy']])}));
      P.push(amira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [22, 'wave', 'happy']])}));
      P.push(goldman({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [28, 'wave', 'happy']])}));
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 11.0 + f / 30 / 240, nStoryCars: 0};
}

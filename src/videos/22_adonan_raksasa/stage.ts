// STAGE: "Adonannya Mengembang Jadi Raksasa!" (36 dtk, 8 beat, audiens
// umum). Set depan BAKERY sore: fasad utara z~4,3 papan BAKERY,
// awning garis, jendela display roti, pintu timur, meja adonan tengah
// (mangkuk + label ragi), oven display trotoar timur, kursi barat +
// keranjang roti timur (terdorong adonan). Cast Dira (hijau, barat)
// + Amira (ungu, timur) SAJA, TANPA Goldman — resolver berdua.
// Mekanik benda membesar di tempat: blob adonan skala membesar.
// Kontinuitas posisi akhir beat = awal beat berikut (tanpa teleport).
// FACE-DIRECTION GATE (user 2026-12-13): gerak/menatap view 'side'
// dir = arah hadap ke adonan/loyang, gaze = adonan/potongan/label/
// loyang; muka ke kamera HANYA berhenti payoff/CTA. Tanpa walk front.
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

export const DOUGH: V3 = [0, 1.28, 5.75];       // pusat blob adonan di mangkuk
export const BOWL: V3 = [0, 1.02, 5.75];        // mangkuk di meja
export const LABEL: V3 = [-0.88, 0.8, 6.28];     // label ragi dobel sisi selatan mangkuk
export const PIECE: V3 = [0.98, 1.04, 6.2];    // potongan kecil di talenan timur

function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-1.05, 6.5], [-1.32, 6.62], 18, 105); // mundur kaget
    case 'tumbuh': return moveTo(lf, [-1.32, 6.62], [-1.22, 6.52], 10, 60);
    case 'dorong': return moveTo(lf, [-1.22, 6.52], [-1.98, 6.78], 8, 52); // melompat mundur
    case 'potong': return moveTo(lf, [-1.98, 6.78], [-1.28, 6.55], 0, 62);
    case 'twist': return moveTo(lf, [-1.28, 6.55], [-0.92, 6.5], 0, 48);
    case 'bagi': return lf < 75 ? moveTo(lf, [-0.92, 6.5], [-1.3, 6.52], 6, 55)
      : moveTo(lf, [-1.3, 6.52], [-0.88, 6.5], 75, 128);
    case 'payoff': return moveTo(lf, [-0.88, 6.5], [-0.8, 6.56], 0, 36);
    case 'cta': return moveTo(lf, [-0.8, 6.56], [-0.76, 6.56], 0, 30);
    default: return [-1.05, 6.5];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [1.12, 6.55], [1.22, 6.6], 30, 105);
    case 'tumbuh': return moveTo(lf, [1.22, 6.6], [0.98, 6.46], 0, 52); // menahan mangkuk
    case 'dorong': return moveTo(lf, [0.98, 6.46], [1.98, 6.78], 8, 52); // melompat mundur
    case 'potong': return moveTo(lf, [1.98, 6.78], [1.18, 6.5], 0, 62);
    case 'twist': return [1.18, 6.5];
    case 'bagi': return lf < 75 ? moveTo(lf, [1.18, 6.5], [1.05, 6.5], 6, 55)
      : moveTo(lf, [1.05, 6.5], [0.9, 6.5], 75, 128);
    case 'payoff': return moveTo(lf, [0.9, 6.5], [0.84, 6.56], 0, 36);
    case 'cta': return moveTo(lf, [0.84, 6.56], [0.8, 6.56], 0, 30);
    default: return [1.12, 6.55];
  }
}
/** lompatan mundur beat dorong: parabola y maks 0,2 lf10-50 */
const hopY = (shot: string, lf: number): number =>
  shot === 'dorong' && lf >= 10 && lf <= 50 ? Math.sin((lf - 10) / 40 * Math.PI) * 0.2 : 0;

export type PropState = {
  dough: V3; doughScale: V3; wobble: number; spill: number;
  spoon: V3; spoonRot: V3;
  chairX: number; chairTilt: number; basketX: number;
  pieceScale: number; knife: V3; knifeOn: number;
  labelPulse: number; press: number;
  trayIn: number; trayFill: number; baked: number; holdBread: number;
};

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  // --- blob adonan membesar di tempat (skala sphere r=1) ---
  let ds: V3, dy = 1.26, spill = 0, wobble = 0.012;
  if (shot === 'hook') { const t = sm(lf / 115); ds = [lerp(0.37, 0.5, t), lerp(0.34, 0.44, t), lerp(0.34, 0.42, t)]; dy = lerp(1.24, 1.3, t); }
  else if (shot === 'tumbuh') { const t = sm(lf / 115); ds = [lerp(0.5, 0.64, t), lerp(0.44, 0.46, t), lerp(0.42, 0.52, t)]; dy = lerp(1.3, 1.24, t); spill = t; }
  else if (shot === 'dorong') { const t = sm((lf - 5) / 95); ds = [lerp(0.64, 0.97, t), lerp(0.46, 0.56, t), lerp(0.52, 0.58, t)]; dy = lerp(1.24, 1.2, t); spill = 1; wobble = 0.02; }
  else if (shot === 'potong') { ds = [0.97, 0.56, 0.58]; dy = 1.2; spill = 1; wobble = 0.016; }
  else if (shot === 'twist') {
    const p = sm((lf - 72) / 42); // ditekan pelan: gepeng, berhenti naik
    ds = [lerp(0.97, 1.02, p), lerp(0.56, 0.43, p), lerp(0.58, 0.6, p)];
    dy = lerp(1.2, 1.13, p); spill = 1; wobble = 0.016 * (1 - p);
  } else if (shot === 'bagi') {
    const t = sm((lf - 10) / 102); // dibagi-bagi: menyusut jadi loyang
    ds = [lerp(1.02, 0.3, t), lerp(0.43, 0.2, t), lerp(0.6, 0.3, t)];
    dy = lerp(1.13, 1.06, t); spill = 1 - t; wobble = 0.006 * (1 - t);
  } else { ds = [0.001, 0.001, 0.001]; dy = 1.02; wobble = 0; } // payoff/cta: habis dibagi
  const wob = 1 + Math.sin(f / 6.5) * wobble;
  const doughScale: V3 = [ds[0] * wob, ds[1] / wob, ds[2] * wob];
  // --- sendok kayu: di meja, terdorong jatuh beat tumbuh ---
  let spoon: V3, spoonRot: V3;
  if (shot === 'hook') { spoon = [0.74, 0.99, 6.04]; spoonRot = [0, 0.5, 1.35]; }
  else if (shot === 'tumbuh') {
    const t = sm((lf - 52) / 34);
    spoon = mix3([0.74, 0.99, 6.04], [1.18, 0.07, 6.62], t, 0.16);
    spoonRot = [t * 2.6, 0.5 + t * 0.8, 1.35 + t * 1.2];
  } else { spoon = [1.18, 0.07, 6.62]; spoonRot = [2.6, 1.3, 1.2]; }
  // --- kursi barat + keranjang roti timur terdorong beat dorong ---
  const pushT = shot === 'dorong' ? sm((lf - 32) / 52)
    : ['potong', 'twist', 'bagi', 'payoff', 'cta'].includes(shot) ? 1 : 0;
  const chairX = lerp(-1.66, -2.22, pushT), basketX = lerp(1.66, 2.24, pushT);
  const chairTilt = Math.sin(pushT * Math.PI) * 0.22;
  // --- potongan kecil ikut mengembang jadi roti mini ---
  const pieceScale = shot === 'potong' ? lerp(0.09, 0.21, sm((lf - 58) / 70))
    : ['twist', 'bagi'].includes(shot) ? 0.21 : 0.001;
  // --- pisau potong di tangan Amira beat potong (menggergaji) ---
  const knifeOn = shot === 'potong' ? sm(lf / 18) * (1 - sm((lf - 128) / 18)) : 0;
  const saw = shot === 'potong' ? Math.sin(lf / 4.2) * 0.07 : 0;
  const knife: V3 = [1.0 + saw, 1.24, 6.24];
  // --- label ragi dobel berdenyut saat ditunjuk (twist awal) ---
  const labelPulse = shot === 'twist' && lf >= 44 && lf <= 96 ? 1 + Math.sin(lf / 5) * 0.16 : 1;
  const press = shot === 'twist' ? sm((lf - 72) / 42) : shot === 'bagi' || shot === 'payoff' || shot === 'cta' ? 1 : 0;
  // --- loyang berjajar masuk + terisi beat bagi, matang payoff ---
  const trayIn = shot === 'bagi' ? sm(lf / 26)
    : shot === 'payoff' || shot === 'cta' ? 1 : 0;
  const trayFill = shot === 'bagi' ? sm((lf - 16) / 122)
    : shot === 'payoff' || shot === 'cta' ? 1 : 0;
  const baked = shot === 'payoff' ? sm((lf - 6) / 62) : shot === 'cta' ? 1 : 0;
  const holdBread = shot === 'payoff' ? sm((lf - 30) / 30) : shot === 'cta' ? 1 : 0;
  return {dough: [0, dy, 5.75], doughScale, wobble, spill, spoon, spoonRot,
    chairX, chairTilt, basketX, pieceScale, knife, knifeOn, labelPulse,
    press, trayIn, trayFill, baked, holdBread};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const D = diraPos(st.name, lf), A = amiraPos(st.name, lf);
  const y = hopY(st.name, lf);
  const doughGaze: V3 = [0, 1.3, 5.75];
  switch (st.name) {
    case 'hook':
      // Dira mundur kaget menatap adonan; Amira kaget menunjuk adonan
      P.push({who: 'dira', p: [D[0], 0, D[1]], view: 'side', dir: 1, gaze: doughGaze,
        ...seq(lf, [[0, 'guard', 'surprised']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], view: 'side', dir: -1, gaze: doughGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [34, 'point', 'surprised']])});
      break;
    case 'tumbuh':
      // Amira maju menahan mangkuk; Dira menunjuk sendok jatuh/adonan
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.9, view: 'side', dir: 1, gaze: lf < 58 ? doughGaze : [1.1, 0.35, 6.55] as V3,
        ...seq(lf, [[0, 'guard', 'surprised'], [26, 'point', 'worried']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.1, view: 'side', dir: -1, gaze: doughGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [52, 'push', 'worried']])});
      break;
    case 'dorong':
      // berdua melompat mundur, muka+badan tetap ke adonan raksasa
      P.push({who: 'dira', p: [D[0], y, D[1]], view: 'side', dir: 1, gaze: doughGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [56, 'point', 'surprised']])});
      P.push({who: 'amira', p: [A[0], y, A[1]], view: 'side', dir: -1, gaze: doughGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [62, 'guard', 'worried']])});
      break;
    case 'potong':
      // Amira kembali memotong; keduanya menatap potongan mengembang
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.1, view: 'side', dir: 1, gaze: lf < 66 ? doughGaze : PIECE,
        ...seq(lf, [[0, 'walk', 'worried'], [66, 'point', 'surprised']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.1, view: 'side', dir: -1, gaze: lf < 66 ? doughGaze : PIECE,
        ...seq(lf, [[0, 'walk', 'worried'], [62, 'bend', 'worried'], [104, 'guard', 'surprised']])});
      break;
    case 'twist':
      // Dira menunjuk label ragi dobel, lalu menekan adonan pelan
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.0, view: 'side', dir: 1,
        gaze: lf < 72 ? LABEL : [0, 1.45, 5.8] as V3,
        ...seq(lf, [[0, 'walk', 'worried'], [48, 'point', 'surprised'], [74, 'palm', 'worried'], [124, 'present', 'happy']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], view: 'side', dir: -1, gaze: lf < 72 ? LABEL : doughGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [80, 'guard', 'worried'], [126, 'present', 'happy']])});
      break;
    case 'bagi':
      // menyusun roti kecil cepat menghadap loyang masing-masing
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.3, view: 'side', dir: 1, gaze: [-0.55, 1.0, 6.02],
        ...seq(lf, [[0, 'bend', 'happy'], [52, 'carry', 'happy'], [82, 'bend', 'happy'], [118, 'present', 'happy']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.3, view: 'side', dir: -1, gaze: [0.55, 1.0, 6.02],
        ...seq(lf, [[0, 'bend', 'happy'], [46, 'carry', 'happy'], [88, 'bend', 'happy'], [122, 'present', 'happy']])});
      break;
    case 'payoff':
      // berhenti tersenyum, masing-masing memegang roti mini keemasan
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.9, view: lf < 34 ? 'side' : 'front', dir: 1,
        gaze: lf < 34 ? [0, 1.0, 6.02] as V3 : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [36, 'present', 'happy']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 1.9, view: lf < 34 ? 'side' : 'front', dir: -1,
        gaze: lf < 34 ? [0, 1.0, 6.02] as V3 : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [36, 'present', 'happy']])});
      break;
    case 'cta':
      // melambai frontal berhenti, loyang roti di samping meja
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.9, view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [22, 'wave', 'happy']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 1.9, view: 'front', dir: -1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [34, 'wave', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 16.7 + f / 30 / 240, nStoryCars: 0};
}

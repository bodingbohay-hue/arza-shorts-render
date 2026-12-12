// STAGE: "Kucing di Rak Roti" (44 dtk, 9 beat, audiens umum).
// Naskah lama verbatim (paket-kucing-besok-2026-12-12), dipadatkan 47->44
// tanpa memotong beat. Set fasad BAKERY golden sore, rak roti RACK sama
// posisi Label (-6.20,5.15) tapi waktu/prop/aksi beda (anti-template).
// Pemain: Arza kuning+topi biru, Dira hijau+cloche hijau, Goldman tertinggi
// fedora cokelat+setelan biru+dasi merah+celemek krem (baru keluar pintu
// beat periksa). Kucing oranye prop beranimasi (propState): duduk di rak,
// mundur, melompat parabola ke kotak beralas kain, tenang di kotak.
// Bungkus tersentuh dipisah Goldman ke wadah terpisah (tidak dijual lagi),
// celah samping rak ditutup papan. Kontinuitas: posisi akhir beat = awal
// beat berikut (Δ=0), tidak ada teleport/sprint.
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

export const RACK: XZ = [-6.20, 5.15];
export const BOX_FINAL: V3 = [-5.95, 0, 5.92];
export const BIN: V3 = [-7.45, 0, 6.08];
const CAT_RACK: V3 = [-5.82, 1.09, 5.10];
const CAT_BACK: V3 = [-6.42, 1.09, 5.02];
const CAT_BOX: V3 = [-5.95, 0.30, 5.92];

function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [-5.52, 6.02];
    case 'raih': return moveTo(lf, [-5.52, 6.02], [-5.58, 5.78], 10, 70);
    case 'tahan': return moveTo(lf, [-5.58, 5.78], [-5.52, 5.98], 0, 35);
    case 'kotak':
      if (lf < 60) return moveTo(lf, [-5.52, 5.98], [-4.98, 6.42], 5, 55);
      if (lf < 130) return moveTo(lf, [-4.98, 6.42], [-5.78, 6.42], 65, 125);
      return moveTo(lf, [-5.78, 6.42], [-5.60, 6.35], 132, 152);
    case 'lompat': return moveTo(lf, [-5.60, 6.35], [-5.30, 6.55], 0, 45);
    case 'periksa': return moveTo(lf, [-5.30, 6.55], [-5.35, 6.45], 60, 110);
    case 'celah': return [-5.35, 6.45];
    case 'payoff': return moveTo(lf, [-5.35, 6.45], [-5.38, 6.38], 0, 40);
    case 'cta': return [-5.38, 6.38];
    default: return [-5.42, 6.02];
  }
}
function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [-6.80, 6.08];
    case 'raih': return moveTo(lf, [-6.80, 6.08], [-6.70, 5.95], 40, 100);
    case 'tahan': return moveTo(lf, [-6.70, 5.95], [-6.30, 5.64], 0, 40);
    case 'kotak': return [-6.30, 5.64];
    case 'lompat': return moveTo(lf, [-6.30, 5.64], [-6.55, 6.55], 0, 45);
    case 'periksa': return moveTo(lf, [-6.55, 6.55], [-6.35, 6.45], 60, 110);
    case 'celah': return [-6.35, 6.45];
    case 'payoff': return moveTo(lf, [-6.35, 6.45], [-6.42, 6.34], 0, 40);
    case 'cta': return [-6.42, 6.34];
    default: return [-6.80, 6.08];
  }
}
function goldmanPos(shot: string, lf: number): XZ {
  switch (shot) {
    // pintu BAKERY x=-7.35 (unit -9.6..-4.1, door offset -0.5), fasad z=4.12
    case 'periksa':
      // keluar pintu lalu mengelilingi ujung kiri rak (tidak menembus rak)
      if (lf < 42) return moveTo(lf, [-7.35, 4.55], [-7.52, 5.10], 0, 40);
      if (lf < 68) return moveTo(lf, [-7.52, 5.10], [-7.48, 5.60], 42, 65);
      if (lf < 108) return moveTo(lf, [-7.48, 5.60], [-6.72, 5.70], 68, 92);
      if (lf < 145) return moveTo(lf, [-6.72, 5.70], [-6.95, 6.00], 108, 140);
      return moveTo(lf, [-6.95, 6.00], [-6.95, 5.92], 145, 162);
    case 'celah':
      if (lf < 35) return moveTo(lf, [-6.95, 5.92], [-6.85, 5.72], 0, 30);
      if (lf < 110) return [-6.85, 5.72];
      // menyamping kanan sesudah papan terpasang: papan penutup celah
      // di x=-6,98 terbaca, tidak tertutup badan Goldman.
      return moveTo(lf, [-6.85, 5.72], [-6.48, 6.08], 110, 150);
    case 'payoff': return moveTo(lf, [-6.48, 6.08], [-6.78, 6.12], 0, 45);
    case 'cta': return [-6.78, 6.12];
    default: return [-7.35, 4.55];
  }
}

export type PropState = {
  cat: V3; catRot: V3; catScale: V3;
  parcel: V3; parcelRot: V3;
  box: V3; board: V3; boardRot: V3;
};

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  // ---- kucing ----
  let cat: V3 = CAT_RACK, catRot: V3 = [0, 0.18, 0], catScale: V3 = [1, 1, 1];
  const breathe = 1 + Math.sin(f / 9) * 0.015;
  switch (shot) {
    case 'hook':
      cat = [CAT_RACK[0], CAT_RACK[1] + Math.sin(f / 7) * 0.006, CAT_RACK[2]];
      catScale = [1, breathe, 1];
      break;
    case 'raih': {
      const t = sm((lf - 35) / 75);
      cat = mix3(CAT_RACK, CAT_BACK, t, 0.02);
      catRot = [0, 0.18 - 0.35 * t, 0];
      catScale = [1 + 0.06 * t, (1 - 0.10 * t) * breathe, 1];
      break;
    }
    case 'tahan': case 'kotak':
      cat = CAT_BACK; catRot = [0, -0.17, 0]; catScale = [1.06, 0.90 * breathe, 1];
      break;
    case 'lompat': {
      if (lf < 68) { // menatap kotak, crouch bersiap
        const t = sm((lf - 45) / 23);
        cat = CAT_BACK; catRot = [0.12 * t, -0.17 + 0.25 * t, 0];
        catScale = [1.06 + 0.08 * t, (0.90 - 0.14 * t) * breathe, 1];
      } else if (lf < 104) { // parabola turun ke kotak, berhenti saat mendarat
        const t = cl((lf - 68) / 36);
        cat = mix3(CAT_BACK, CAT_BOX, t, 0.38);
        catRot = [Math.sin(t * Math.PI) * 0.38, 0.08, Math.sin(t * Math.PI) * -0.10];
        const st = Math.sin(t * Math.PI);
        catScale = [1 - 0.10 * st, 1 + 0.16 * st, 1];
      } else { // mendarat di kain: squash lalu duduk tenang
        const t = sm((lf - 104) / 16);
        cat = [CAT_BOX[0], CAT_BOX[1] - Math.sin(cl((lf - 104) / 16) * Math.PI) * 0.035, CAT_BOX[2]];
        catRot = [0, 0.08, 0];
        catScale = [lerp(1.14, 1, t), lerp(0.78, 1, t) * breathe, 1];
      }
      break;
    }
    default: // periksa..cta: tenang di kotak
      cat = [CAT_BOX[0], CAT_BOX[1] + Math.sin(f / 8) * 0.005, CAT_BOX[2]];
      catRot = [0, 0.08 + Math.sin(f / 26) * 0.08, 0];
      catScale = [1, breathe, 1];
  }
  // ---- bungkus roti miring -> dipisah ke wadah ----
  let parcel: V3 = [-6.14, 1.17, 5.34], parcelRot: V3 = [0, 0.1, 0.28];
  switch (shot) {
    case 'hook': break;
    case 'raih': {
      const t = sm((lf - 40) / 80);
      parcel = mix3([-6.14, 1.17, 5.34], [-6.16, 1.15, 5.40], t);
      parcelRot = [0, 0.1, lerp(0.28, 0.52, t)];
      break;
    }
    case 'tahan': {
      const t = sm((lf - 40) / 30);
      parcel = [-6.16, 1.15, 5.40]; parcelRot = [0, 0.1, lerp(0.52, 0.34, t)];
      break;
    }
    case 'kotak': case 'lompat':
      parcel = [-6.16, 1.15, 5.40]; parcelRot = [0, 0.1, 0.34];
      break;
    case 'periksa': {
      if (lf < 98) { parcel = [-6.16, 1.15, 5.40]; parcelRot = [0, 0.1, 0.34]; }
      else if (lf < 108) {
        const t = sm((lf - 98) / 10);
        parcel = mix3([-6.16, 1.15, 5.40], [-6.50, 1.00, 5.78], t, 0.05);
        parcelRot = [0, 0.1, lerp(0.34, 0.08, t)];
      } else if (lf < 140) {
        const t = sm((lf - 108) / 32);
        parcel = mix3([-6.50, 1.00, 5.78], [-7.28, 0.85, 6.04], t, 0.04);
        parcelRot = [0, 0.1, 0.08];
      } else {
        const t = sm((lf - 140) / 13);
        parcel = mix3([-7.28, 0.85, 6.04], [-7.45, 0.55, 6.08], t);
        parcelRot = [0, 0.1, lerp(0.08, 0.18, t)];
      }
      break;
    }
    default:
      parcel = [-7.45, 0.55, 6.08]; parcelRot = [0, 0.1, 0.18];
  }
  // ---- kotak kosong beralas kain ----
  let box: V3 = [-4.80, 0, 6.62];
  if (shot === 'kotak') {
    if (lf < 55) box = [-4.80, 0, 6.62];
    else if (lf < 70) box = mix3([-4.80, 0, 6.62], [-4.98, 0.40, 6.30], sm((lf - 55) / 15), 0.03);
    else if (lf < 125) box = mix3([-4.98, 0.40, 6.30], [-5.95, 0.40, 5.98], sm((lf - 65) / 60), 0.02);
    else box = mix3([-5.95, 0.40, 5.98], BOX_FINAL, sm((lf - 125) / 15));
  } else if (shot !== 'hook' && shot !== 'raih' && shot !== 'tahan') {
    box = BOX_FINAL;
  }
  // ---- papan penutup celah samping rak ----
  let board: V3 = [-7.15, 0.44, 5.35], boardRot: V3 = [0, 0.5, 0.16];
  if (shot === 'celah') {
    if (lf < 30) { board = [-7.15, 0.44, 5.35]; boardRot = [0, 0.5, 0.16]; }
    else if (lf < 95) {
      const t = sm((lf - 30) / 65);
      board = mix3([-7.15, 0.44, 5.35], [-6.98, 0.72, 5.46], t, 0.05);
      boardRot = [0, lerp(0.5, 0.30, t), lerp(0.16, 0, t)];
    } else {
      board = [-6.98, 0.72, 5.46]; boardRot = [0, 0.30, 0];
      if (lf < 110) board = [board[0] + Math.sin((lf - 95) / 15 * Math.PI) * 0.02, board[1], board[2]];
    }
  } else if (shot === 'payoff' || shot === 'cta') {
    board = [-6.98, 0.72, 5.46]; boardRot = [0, 0.30, 0];
  }
  return {cat, catRot, catScale, parcel, parcelRot, box, board, boardRot};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf), G = goldmanPos(st.name, lf);
  const ps = propState(f);
  const catGaze: V3 = [ps.cat[0], ps.cat[1] + 0.32, ps.cat[2]];
  const parcelGaze: V3 = [ps.parcel[0], ps.parcel[1], ps.parcel[2]];
  switch (st.name) {
    case 'hook':
      put('arza', A, {pointUp: true, gaze: catGaze,
        ...seq(lf, [[0, 'raise', 'surprised']])});
      put('dira', D, {gaze: catGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [18, 'stepFreeze', 'surprised']])});
      break;
    case 'raih':
      put('arza', A, {pace: 1.2, gaze: catGaze,
        ...seq(lf, [[0, 'raise', 'surprised'], [12, 'walk', 'worried'], [55, 'pull', 'worried']])});
      put('dira', D, {pace: 1.3, gaze: parcelGaze,
        ...seq(lf, [[0, 'stepFreeze', 'surprised'], [40, 'walk', 'worried'], [105, 'guard', 'worried']])});
      break;
    case 'tahan':
      put('dira', D, {pace: 1.5, talk: lf >= 62 && lf < 140, gaze: lf < 55 ? parcelGaze : [A[0], 0.8, A[1]],
        ...seq(lf, [[0, 'walk', 'worried'], [38, 'present', 'worried'], [58, 'palm', 'worried'], [92, 'present', 'listen']])});
      put('arza', A, {pace: 1.2, gaze: lf < 58 ? catGaze : [D[0], 0.8, D[1]],
        ...seq(lf, [[0, 'pull', 'worried'], [8, 'stepFreeze', 'surprised'], [45, 'palm', 'listen'], [95, 'idle', 'listen']])});
      break;
    case 'kotak':
      // view front saat bend/present: velocity langkah terakhir bikin view auto 'side'
      // dan rambut cokelat menutup wajah; front + gaze kucing = wajah terbaca 3/4.
      put('arza', A, {pace: 1.6, view: lf >= 125 ? 'front' : 'auto', gaze: lf < 55 ? [-4.80, 0.3, 6.62] : lf < 130 ? [ps.box[0], 0.3, ps.box[2]] : catGaze,
        ...seq(lf, [[0, 'walk', 'listen'], [52, 'bend', 'listen'], [68, 'carryWalk', 'listen'],
                    [125, 'bend', 'listen'], [142, 'present', 'happy']])});
      put('dira', D, {gaze: lf < 90 ? parcelGaze : catGaze,
        ...seq(lf, [[0, 'present', 'worried'], [95, 'present', 'listen']])});
      break;
    case 'lompat':
      put('arza', A, {pace: 1.3, gaze: catGaze,
        ...seq(lf, [[0, 'present', 'happy'], [4, 'walk', 'listen'], [48, 'guard', 'worried'],
                    [104, 'stepFreeze', 'surprised'], [118, 'cheer', 'happy']])});
      put('dira', D, {pace: 1.3, gaze: catGaze,
        ...seq(lf, [[0, 'present', 'listen'], [4, 'walk', 'listen'], [48, 'guard', 'worried'],
                    [104, 'stepFreeze', 'surprised'], [122, 'cheer', 'happy']])});
      break;
    case 'periksa':
      put('goldman', G, {pace: 1.5, talk: lf >= 68 && lf < 145, gaze: lf < 98 ? parcelGaze : lf < 140 ? [BIN[0], 0.5, BIN[2]] : catGaze,
        ...seq(lf, [[0, 'walk', 'listen'], [92, 'think', 'listen'], [100, 'pull', 'listen'],
                    [110, 'carryWalk', 'listen'], [142, 'bend', 'listen'], [154, 'present', 'proud']])});
      put('arza', A, {pace: 1.3, gaze: lf < 60 ? catGaze : parcelGaze,
        ...seq(lf, [[0, 'cheer', 'happy'], [20, 'idle', 'happy'], [60, 'walk', 'listen'], [115, 'idle', 'listen']])});
      put('dira', D, {pace: 1.3, gaze: lf < 60 ? catGaze : parcelGaze,
        ...seq(lf, [[0, 'cheer', 'happy'], [24, 'idle', 'happy'], [60, 'walk', 'listen'], [115, 'idle', 'listen']])});
      break;
    case 'celah':
      put('goldman', G, {pace: 1.4, gaze: [ps.board[0], 0.8, ps.board[2]],
        ...seq(lf, [[0, 'walk', 'listen'], [28, 'pull', 'listen'], [45, 'push', 'listen'],
                    [100, 'present', 'proud'], [112, 'walk', 'happy'], [152, 'idle', 'happy']])});
      put('arza', A, {gaze: lf < 100 ? [ps.board[0], 0.8, ps.board[2]] : catGaze,
        ...seq(lf, [[0, 'idle', 'listen'], [100, 'idle', 'happy']])});
      put('dira', D, {gaze: lf < 100 ? [ps.board[0], 0.8, ps.board[2]] : catGaze,
        ...seq(lf, [[0, 'idle', 'listen'], [104, 'idle', 'happy']])});
      break;
    case 'payoff':
      put('goldman', G, {pace: 1.3, gaze: lf < 70 ? catGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [48, 'present', 'proud'], [110, 'idle', 'happy']])});
      put('arza', A, {pace: 1.3, gaze: lf < 70 ? catGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [45, 'cheer', 'happy'], [115, 'idle', 'happy']])});
      put('dira', D, {pace: 1.3, gaze: lf < 70 ? catGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [52, 'cheer', 'happy'], [120, 'idle', 'happy']])});
      break;
    case 'cta':
      put('goldman', G, {gaze: 'cam',
        ...seq(lf, [[0, 'present', 'proud'], [14, 'wave', 'happy'], [78, 'idle', 'happy']])});
      put('arza', A, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [28, 'wave', 'happy'], [84, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [44, 'wave', 'happy'], [88, 'idle', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.6 + f / 30 / 240, nStoryCars: 0};
}

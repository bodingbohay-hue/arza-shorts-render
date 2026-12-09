// STAGE: "Label Harga Nempel di Punggung Dira" (42 dtk, 9 beat, audiens umum).
// Revisi anti-template 2026-12-10: komedi kejar-kejaran, Goldman TIDAK tampil.
// Set fasad BAKERY x -9.6..-4.1 (sign tengah x=-6.85), rak roti RACK=(-6.50,5.15) klaster digeser kanan menjauhi tiang lampu x=-6.75.
// Pemain: Arza kuning, Dira hijau, pembeli tamu 'woman' gaun merah bata
// polkadot + cloche teal + keranjang belanja (basket rig). Dominan beda semua.
// Label "12" besar menempel di sisi punggung kiri Dira (rig selalu menghadap
// kamera, jadi label digeser ke tepi torso: terbaca penuh, siluet kepala/
// topi/lengan/kaki Dira tetap utuh). Beat putar: label mengorbit badan Dira.
// Kontinuitas: posisi akhir beat = awal beat berikut; perpindahan pose
// walk/carryWalk; reaksi stagger; label mendarat lf36 (~1,2 dtk, kata
// "nempel"), terlepas utuh beat lepas, ditekan rata beat pasang.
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

export const RACK: XZ = [-6.20, 5.15];
export const LABEL10_SLOT: V3 = [-6.63, 0.94, 5.48];
export const LABEL12_SLOT: V3 = [-5.77, 0.94, 5.48];

function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nempel': return moveTo(lf, [-6.24, 5.85], [-5.72, 5.90], 0, 85);
    case 'tunjuk': return moveTo(lf, [-5.72, 5.90], [-5.22, 5.95], 0, 145);
    case 'kejar': return moveTo(lf, [-5.22, 5.95], [-4.82, 5.95], 0, 140);
    case 'putar': {
      const a = sm(lf / 165) * Math.PI * 4;
      return [-4.82 + Math.sin(a) * 0.16, 5.95 + (1 - Math.cos(a)) * 0.07];
    }
    case 'rakkosong': return moveTo(lf, [-4.82, 5.95], [-5.32, 5.95], 25, 165);
    case 'lepas': return [-5.32, 5.95];
    case 'pasang': return moveTo(lf, [-5.32, 5.95], [-5.02, 6.40], 10, 70);
    case 'payoff': return moveTo(lf, [-5.02, 6.40], [-5.28, 6.35], 0, 40);
    case 'cta': return [-5.28, 6.35];
    default: return [-6.10, 6.05];
  }
}
function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nempel': return moveTo(lf, [-5.18, 6.30], [-5.24, 6.25], 40, 80);
    case 'tunjuk': return moveTo(lf, [-5.24, 6.25], [-5.45, 6.35], 20, 100);
    case 'kejar': return moveTo(lf, [-5.45, 6.35], [-5.58, 5.75], 5, 140);
    case 'putar': return moveTo(lf, [-5.58, 5.75], [-5.62, 5.75], 0, 50);
    case 'rakkosong': return moveTo(lf, [-5.62, 5.75], [-5.92, 5.80], 25, 165);
    case 'lepas': return moveTo(lf, [-5.92, 5.80], [-5.89, 5.80], 0, 40);
    case 'pasang': return lf < 95 ? moveTo(lf, [-5.89, 5.80], [-5.82, 5.75], 0, 45) : moveTo(lf, [-5.82, 5.75], [-6.02, 5.95], 95, 140);
    case 'payoff': return moveTo(lf, [-6.02, 5.95], [-6.05, 6.10], 0, 45);
    case 'cta': return [-6.05, 6.10];
    default: return [-5.35, 6.65];
  }
}
function guestPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nempel': case 'tunjuk': return [-4.62, 6.15];
    case 'kejar': return moveTo(lf, [-4.62, 6.15], [-4.42, 5.45], 20, 80);
    case 'putar': return [-4.42, 5.45];
    case 'rakkosong': return moveTo(lf, [-4.42, 5.45], [-4.55, 5.60], 115, 175);
    case 'lepas': return [-4.55, 5.60];
    case 'pasang': return moveTo(lf, [-4.55, 5.60], [-5.18, 5.62], 55, 120);
    case 'payoff': return moveTo(lf, [-5.18, 5.62], [-4.78, 6.12], 20, 75);
    case 'cta': return [-4.78, 6.12];
    default: return [-4.20, 6.15];
  }
}

// Label di punggung/torso bawah (pusat y 0,41, tepi atas ~0,60 di bawah
// mulut Dira) + offset kiri dirapatkan -0,21: wajah terbaca, tepi kiri
// label tidak keluar frame beat 1-2 (perbaikan proof 2026-12-10).
const onBack = (D: XZ, lf: number): V3 =>
  [D[0] - 0.21, 0.41 + Math.sin(lf / 4.5) * 0.012, D[1] + 0.14];

export type PropState = {label12: V3; label12Rot: V3; loaf: V3};
const mix3 = (a: V3, b: V3, t: number, arc = 0.08): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * arc, lerp(a[2], b[2], t)];

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const A = arzaPos(shot, lf), D = diraPos(shot, lf), T = guestPos(shot, lf);
  const arzaHands: V3 = [A[0] + 0.22, 0.55, A[1] + 0.22];
  let label12: V3 = LABEL12_SLOT, label12Rot: V3 = [0, 0, 0];
  switch (shot) {
    case 'nempel': {
      const back = onBack(D, lf);
      const t = sm((lf - 18) / 18);
      label12 = mix3(LABEL12_SLOT, back, t, 0.22);
      label12Rot = [0, 0.5 * Math.sin(t * Math.PI), (lf < 18 ? Math.sin(lf / 2.5) * 0.07 * sm(lf / 6) : -0.14 * t)];
      break;
    }
    case 'tunjuk': case 'kejar': case 'rakkosong':
      label12 = onBack(D, lf); label12Rot = [0, 0.12, -0.14]; break;
    case 'putar': {
      const a = Math.PI + sm(lf / 165) * Math.PI * 4;
      label12 = [D[0] + Math.cos(a) * 0.22, 0.41 + Math.sin(lf / 5) * 0.015, D[1] + 0.14 + Math.sin(a) * 0.2];
      label12Rot = [0, Math.sin(a) * 0.35, -0.14 + Math.sin(a) * 0.1];
      break;
    }
    case 'lepas': {
      const t = sm((lf - 45) / 65);
      label12 = mix3(onBack(D, lf), arzaHands, t, 0.03);
      label12Rot = [0, 0.12 * (1 - t), -0.14 * (1 - t)];
      break;
    }
    case 'pasang': {
      if (lf < 45) label12 = arzaHands;
      else {
        const t = sm((lf - 45) / 35);
        label12 = mix3(arzaHands, LABEL12_SLOT, t, 0.03);
        if (lf >= 80 && lf < 95) label12 = [label12[0], label12[1], label12[2] - Math.sin((lf - 80) / 15 * Math.PI) * 0.02];
      }
      break;
    }
    default: label12 = LABEL12_SLOT;
  }
  let loaf: V3 = [-5.77, 1.24, 5.18];
  const basket: V3 = [T[0] - 0.02, 0.48, T[1] + 0.20];
  if (shot === 'pasang') loaf = mix3(loaf, basket, sm((lf - 90) / 35), 0.1);
  else if (shot === 'payoff' || shot === 'cta') loaf = basket;
  return {label12, label12Rot, loaf};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf), T = guestPos(st.name, lf);
  const rackGaze: V3 = [RACK[0], 0.95, RACK[1]];
  const labelGaze: V3 = [D[0] - 0.21, 0.41, D[1]];
  switch (st.name) {
    case 'nempel':
      put('dira', D, {pace: 1.7, gaze: [T[0], 0.9, T[1]], ...seq(lf, [[0, 'walk', 'happy']])});
      put('arza', A, {pace: 1.4, gaze: lf < 36 ? rackGaze : labelGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [40, 'stepFreeze', 'surprised'], [62, 'point', 'surprised']])});
      put('woman', T, {basket: true, gaze: rackGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [52, 'idle', 'surprised']])});
      break;
    case 'tunjuk':
      put('dira', D, {pace: 1.6, gaze: [T[0], 0.9, T[1]], ...seq(lf, [[0, 'walk', 'happy']])});
      put('arza', A, {pace: 1.5, gaze: labelGaze,
        ...seq(lf, [[0, 'point', 'surprised'], [20, 'walk', 'worried']])});
      put('woman', T, {basket: true, dir: -1, gaze: labelGaze,
        ...seq(lf, [[0, 'idle', 'surprised'], [18, 'point', 'surprised'], [95, 'point', 'listen']])});
      break;
    case 'kejar':
      put('dira', D, {pace: 1.8, gaze: lf < 70 ? [T[0], 0.9, T[1]] : [A[0], 0.75, A[1]],
        ...seq(lf, [[0, 'walk', 'happy'], [95, 'walk', 'listen']])});
      put('arza', A, {pace: 2.2, talk: lf >= 45 && lf < 140, gaze: [D[0], 0.8, D[1]],
        ...seq(lf, [[0, 'walk', 'worried'], [30, 'wave', 'worried'], [70, 'walk', 'worried']])});
      put('woman', T, {basket: true, pace: 1.4, gaze: labelGaze,
        ...seq(lf, [[0, 'point', 'surprised'], [55, 'walk', 'surprised'], [115, 'point', 'listen']])});
      break;
    case 'putar':
      put('dira', D, {pace: 1.9, gaze: lf % 60 < 30 ? [A[0], 0.75, A[1]] : [T[0], 0.9, T[1]],
        ...seq(lf, [[0, 'walk', 'listen'], [25, 'think', 'worried'], [60, 'walk', 'worried'],
                    [95, 'lookSide', 'worried'], [130, 'walk', 'worried'], [165, 'idle', 'worried']])});
      put('arza', A, {pace: 1.5, gaze: labelGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [50, 'point', 'worried'], [120, 'guard', 'listen']])});
      put('woman', T, {basket: true, gaze: labelGaze,
        ...seq(lf, [[0, 'point', 'listen'], [70, 'idle', 'listen']])});
      break;
    case 'rakkosong':
      put('dira', D, {pace: 1.6, gaze: [T[0], 0.9, T[1]],
        ...seq(lf, [[0, 'idle', 'worried'], [25, 'walk', 'listen'], [165, 'idle', 'listen']])});
      put('arza', A, {pace: 1.7, gaze: lf < 80 ? rackGaze : labelGaze,
        ...seq(lf, [[0, 'guard', 'listen'], [25, 'walk', 'listen'], [165, 'idle', 'listen']])});
      put('woman', T, {basket: true, dir: -1, pace: 1.3, talk: lf >= 10 && lf < 150,
        gaze: lf < 85 ? rackGaze : labelGaze,
        ...seq(lf, [[0, 'idle', 'listen'], [10, 'point', 'listen'], [85, 'point', 'surprised'], [150, 'idle', 'happy']])});
      break;
    case 'lepas':
      put('dira', D, {gaze: [A[0], 0.75, A[1]],
        ...seq(lf, [[0, 'idle', 'listen'], [45, 'guard', 'worried'], [115, 'idle', 'happy']])});
      put('arza', A, {pace: 1.3, gaze: labelGaze,
        ...seq(lf, [[0, 'walk', 'listen'], [40, 'pull', 'listen'], [112, 'carry', 'happy']])});
      put('woman', T, {basket: true, gaze: labelGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [55, 'idle', 'listen']])});
      break;
    case 'pasang':
      put('dira', D, {pace: 1.4, gaze: rackGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [10, 'walk', 'happy'], [70, 'idle', 'happy']])});
      put('arza', A, {pace: 1.4, gaze: [LABEL12_SLOT[0], 0.94, LABEL12_SLOT[2]],
        ...seq(lf, [[0, 'carryWalk', 'happy'], [45, 'push', 'happy'], [100, 'present', 'proud']])});
      put('woman', T, {basket: true, pace: 1.5, gaze: rackGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [25, 'walk', 'happy'], [85, 'present', 'happy'], [125, 'idle', 'happy']])});
      break;
    case 'payoff':
      put('dira', D, {pace: 1.3, gaze: lf < 55 ? [D[0] - 1, 0.6, D[1]] : 'cam',
        ...seq(lf, [[0, 'walk', 'listen'], [40, 'lookSide', 'listen'], [68, 'cheer', 'happy']])});
      put('arza', A, {pace: 1.3, gaze: lf < 45 ? rackGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [45, 'idle', 'proud']])});
      put('woman', T, {basket: true, pace: 1.4, gaze: 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [60, 'idle', 'happy']])});
      break;
    case 'cta':
      put('dira', D, {gaze: 'cam', ...seq(lf, [[0, 'cheer', 'happy'], [10, 'wave', 'happy'], [72, 'idle', 'happy']])});
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'proud'], [24, 'wave', 'happy'], [80, 'idle', 'happy']])});
      put('woman', T, {basket: true, gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [40, 'wave', 'happy'], [84, 'idle', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 7.5 + f / 30 / 240, nStoryCars: 0};
}

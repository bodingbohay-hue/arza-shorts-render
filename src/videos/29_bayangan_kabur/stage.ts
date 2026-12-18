// STAGE: "Bayangan Arza Kabur Sendiri!" (36 dtk, 8 beat,
// audiens umum). Halaman rumah siang terik: bayangan hitam Arza
// LEPAS dari badan dan berlari sendiri (frame 1 sudah menjauh
// ke kiri, tanah di kaki Arza kosong), dikejar lompat pagar
// kecil, ngumpet di bayangan pohon kanan (ujung kepala+topi
// menyembul), ditangkap malah pindah berkacak pinggang, Dira
// (resolver) menuntun Arza berdiri tepat di bawah matahari
// tengah halaman sampai bayangan menyusut di bawah kaki, lalu
// memanjang menempel lagi, payoff nari bareng + jempol
// bayangan. Amira+Goldman tidak tampil (variasi pemain).
// Bayangan Dira tetap menempel di kakinya sepanjang episode
// (kontras: cuma bayangan Arza yang kabur).
// FACE-DIRECTION GATE (user 2026-12-13): beat bergerak
// muka+badan profil ngadep bayangan/arah lari, frontal HANYA
// CTA melambai berhenti. Sub-gerak tiap 2-3 dtk: bayangan
// berlari/mengejek/ngumpet menyembul/berkacak pinggang,
// lompat pagar dua arah, menyusut-memanjang, nari.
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

export const TREE_X = 2.35;
export const FENCE_X = -2.15;
export const SUN_SPOT: V3 = [0, 0.02, 6.15];   // titik tepat di bawah matahari

type CharState = {p: V3; sit: boolean; dir: 1 | -1};
function arzaState(t: number): CharState {
  if (t < 4) return {p: [lerp(0.68, 0.55, sm(t / 1.2)), 0, 6.1], sit: false, dir: -1}; // menatap bayangan kabur
  if (t < 7.6) { const k = sm((t - 4) / 3.6);                                          // lari mengejar ke kiri
    return {p: [lerp(0.55, -1.45, k), 0, 6.1], sit: false, dir: -1}; }
  if (t < 9.6) return {p: [-1.45, 0, 6.1], sit: false, dir: -1};                       // berhenti di pagar
  if (t < 10.6) return {p: [-1.45, 0, 6.1], sit: false, dir: 1};                       // bayangan melesat balik, menoleh
  if (t < 13.2) { const k = sm((t - 10.6) / 2.6);                                      // mengendap ke pohon
    return {p: [lerp(-1.45, 0.95, k), 0, 6.1], sit: false, dir: 1}; }
  if (t < 14.2) return {p: [0.95, 0, 6.1], sit: false, dir: 1};                        // mengintip ujung kepala
  if (t < 15.1) { const k = sm((t - 14.2) / 0.9);                                      // MENERKAM tanah
    return {p: mix3([0.95, 0, 6.1], [1.58, 0, 6.18], k, 0.34), sit: k > 0.01 && k < 0.99, dir: 1}; }
  if (t < 15.7) return {p: [1.58, 0, 6.18], sit: true, dir: 1};                        // jongkok di tanah kosong
  if (t < 19) return {p: [lerp(1.58, 1.5, sm((t - 15.7) / 0.8)), 0, 6.15], sit: false, dir: -1}; // menoleh: berkacak pinggang
  if (t < 21.4) { const k = sm((t - 19.4) / 2.0);                                      // dituntun Dira ke tengah
    return {p: [lerp(1.5, 0, k), 0, lerp(6.15, 6.1, k)], sit: false, dir: -1}; }
  if (t < 24) return {p: [0, 0, 6.1], sit: false, dir: 1};                             // tepat di bawah matahari
  if (t < 25.4) return {p: [0, 0, 6.1], sit: false, dir: -1};                          // menatap bayangan memanjang
  if (t < 26.1) { const k = cl((t - 25.4) / 0.7);                                      // lompat kecil 1
    return {p: [0, Math.sin(k * Math.PI) * 0.3, 6.1], sit: k > 0.01 && k < 0.99, dir: -1}; }
  if (t < 27) return {p: [0, 0, 6.1], sit: false, dir: -1};
  if (t < 27.7) { const k = cl((t - 27) / 0.7);                                        // lompat kecil 2
    return {p: [0, Math.sin(k * Math.PI) * 0.3, 6.1], sit: k > 0.01 && k < 0.99, dir: 1}; }
  if (t < 29) return {p: [lerp(0, -0.2, sm((t - 27.7) / 1.0)), 0, 6.12], sit: false, dir: 1};
  if (t < 33) return {p: [lerp(-0.2, 0.32, sm((t - 29) / 0.8)), 0, 6.12], sit: false, dir: -1}; // nari
  return {p: [lerp(0.32, 0.45, sm((t - 33) / 0.6)), 0, 6.15], sit: false, dir: 1};
}
function diraState(t: number): CharState {
  if (t < 4) return {p: [1.52, 0, 6.5], sit: false, dir: -1};                          // menunjuk bayangan kabur
  if (t < 7.8) { const k = sm((t - 4) / 3.8);                                          // menyusul di belakang
    return {p: [lerp(1.52, 0.15, k), 0, 6.5], sit: false, dir: -1}; }
  if (t < 10.6) return {p: [0.15, 0, 6.5], sit: false, dir: -1};
  if (t < 14) return {p: [lerp(0.15, -0.4, sm((t - 10.6) / 2.0)), 0, 6.52], sit: false, dir: 1}; // mundur, menatap pohon
  if (t < 18.2) return {p: [-0.4, 0, 6.52], sit: false, dir: 1};
  if (t < 19.6) { const k = sm((t - 18.2) / 1.4);                                      // eureka: mundur ke kiri titik matahari
    return {p: [lerp(-0.4, -0.95, k), 0, lerp(6.52, 6.4, k)], sit: false, dir: -1}; }
  if (t < 24) return {p: [lerp(-0.95, -0.9, sm((t - 19.6) / 1.6)), 0, 6.4], sit: false, dir: 1}; // menunjuk matahari lalu kaki
  if (t < 29) return {p: [lerp(-0.9, -1.0, sm((t - 24) / 1.5)), 0, 6.38], sit: false, dir: 1};
  if (t < 33) return {p: [lerp(-1.0, -0.88, sm((t - 29) / 0.8)), 0, 6.35], sit: false, dir: 1};  // nari
  return {p: [lerp(-0.88, -0.55, sm((t - 33) / 0.6)), 0, 6.3], sit: false, dir: 1};
}

export type ShadowMode = 'run' | 'taunt' | 'hide' | 'shrink' | 'idle' | 'dance' | 'wave' | 'thumb';
export type ShadowState = {
  pos: V3; dir: 1 | -1; scale: number; squashY: number;
  mode: ShadowMode; streak: number; sparkleK: number;
};

/** bayangan Arza yang lepas: siluet hitam bertopi di tanah */
export function shadowState(f: number): ShadowState {
  const t = f / 30;
  const base = {pos: [0, 0, 6.38] as V3, dir: -1 as 1 | -1, scale: 0.9, squashY: 1,
    mode: 'run' as ShadowMode, streak: 0, sparkleK: 0};
  if (t < 4) {                                                                          // hook: sudah kabur ke kiri
    base.pos = [lerp(-0.35, -1.55, sm(t / 4)), 0, 6.38];
    return base;
  }
  if (t < 7.4) {                                                                        // kejar + lompat pagar
    const k = sm((t - 4) / 3.4);
    const hop = t > 5.45 && t < 6.25 ? Math.sin(cl((t - 5.45) / 0.8) * Math.PI) * 0.62 : 0;
    base.pos = [lerp(-1.55, -2.82, k), hop, 6.38];
    base.streak = hop > 0.05 ? 0.7 : 0.35;
    return base;
  }
  if (t < 9) {                                                                          // mengejek di balik pagar
    base.pos = [-2.82, Math.abs(Math.sin((t - 7.4) * 5.2)) * 0.07, 6.38];
    base.dir = 1; base.mode = 'taunt';
    return base;
  }
  if (t < 10.6) {                                                                       // melesat balik ke pohon
    const k = sm((t - 9) / 1.6);
    const hop = t > 9.35 && t < 10.0 ? Math.sin(cl((t - 9.35) / 0.65) * Math.PI) * 0.55 : 0;
    base.pos = [lerp(-2.82, 1.42, k), hop, 6.42];
    base.dir = 1; base.streak = 1;
    return base;
  }
  if (t < 14.2) {                                                                       // ngumpet: ujung kepala menyembul
    const peek = 0.5 + 0.5 * Math.sin((t - 10.6) * 2.6);
    base.pos = [lerp(1.42, 1.3, sm((t - 10.6) / 0.7)), 0, 6.3];
    base.dir = -1; base.mode = 'hide'; base.squashY = 0.16 + 0.1 * peek;
    return base;
  }
  if (t < 15.4) {                                                                       // meluncur ke belakang Arza
    const k = sm((t - 14.2) / 1.2);
    base.pos = [lerp(1.3, 0.52, k), Math.sin(k * Math.PI) * 0.1, 6.42];
    base.dir = 1; base.squashY = lerp(0.22, 1, k); base.streak = 0.6 * (1 - k);
    return base;
  }
  if (t < 19.4) {                                                                       // berkacak pinggang mengejek
    base.pos = [0.52, Math.abs(Math.sin((t - 15.4) * 4.6)) * 0.06, 6.42];
    base.dir = 1; base.mode = 'taunt';
    return base;
  }
  if (t < 22.6) {                                                                       // terseret ke bawah matahari, menyusut
    const k = sm((t - 19.4) / 3.2);
    base.pos = [lerp(0.52, -0.02, k), 0, lerp(6.42, 6.3, k)];
    base.dir = -1; base.mode = 'shrink';
    base.scale = lerp(0.9, 0.34, k); base.squashY = lerp(1, 0.32, k);
    base.sparkleK = t > 21.6 ? Math.sin(cl((t - 21.6) / 1.6) * Math.PI) : 0;
    return base;
  }
  if (t < 24) {                                                                         // lingkaran kecil di bawah kaki
    base.pos = [-0.02, 0, 6.3];
    base.dir = -1; base.mode = 'shrink'; base.scale = 0.34 + 0.03 * Math.sin(t * 6);
    base.squashY = 0.32; base.sparkleK = Math.sin(cl((t - 21.6) / 2.4) * Math.PI);
    return base;
  }
  if (t < 29) {                                                                         // memanjang menempel + lompat sama
    const k = sm((t - 24) / 1.6);
    let y = 0;
    if (t > 25.4 && t < 26.1) y = Math.sin(cl((t - 25.4) / 0.7) * Math.PI) * 0.3;
    if (t > 27 && t < 27.7) y = Math.sin(cl((t - 27) / 0.7) * Math.PI) * 0.3;
    base.pos = [lerp(-0.02, -0.12, k), y, 6.34];
    base.dir = -1; base.mode = 'idle';
    base.scale = lerp(0.34, 0.9, k); base.squashY = lerp(0.32, 1, k);
    base.sparkleK = t < 25.6 ? Math.sin(cl((t - 24) / 1.6) * Math.PI) : 0;
    return base;
  }
  if (t < 33) {                                                                         // nari + jempol
    base.pos = [-0.08, Math.abs(Math.sin((t - 29) * 5.4)) * 0.1, 6.36];
    base.dir = 1; base.mode = t > 31.4 ? 'thumb' : 'dance';
    return base;
  }
  base.pos = [-0.02, 0, 6.38];                                                          // ikut melambai
  base.dir = 1; base.mode = 'wave';
  return base;
}

/** bayangan Dira: selalu menempel di kakinya */
export function diraShadowState(f: number): ShadowState {
  const t = f / 30;
  const d = diraState(t);
  const mode: ShadowMode = t >= 33 ? 'wave' : t >= 29 ? 'dance' : 'idle';
  const y = t >= 29 && t < 33 ? Math.abs(Math.sin((t - 29) * 5.4 + 0.6)) * 0.08 : 0;
  return {pos: [d.p[0] - 0.3, y, d.p[2] + 0.14], dir: -1, scale: 0.78,
    squashY: 1, mode, streak: 0, sparkleK: 0};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const az = arzaState(t), di = diraState(t);
  const sh = shadowState(f);
  const SH: V3 = [sh.pos[0], 0.55, sh.pos[2]];
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: az.p, sit: az.sit, view: 'side', dir: az.dir, gaze: SH, pace: 3.1, ...extra} as PersonP);
  const dira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'dira', p: di.p, sit: di.sit, view: 'side', dir: di.dir, gaze: SH, pace: 2.7, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // bayangan sudah berlari lepas frame 1, tanah di kaki
      // Arza kosong, Dira menunjuk, pohon kanan terlihat
      P.push(arza({gaze: lf < 40 ? [az.p[0] - 0.3, 0.05, 6.3] : SH,
        ...seq(lf, [[0, 'guard', 'surprised'], [42, 'point', 'surprised'], [88, 'guard', 'worried']])}));
      P.push(dira({...seq(lf, [[0, 'point', 'surprised'], [58, 'guard', 'surprised']])}));
      break;
    case 'kejar':
      // Arza berlari profil mengejar, bayangan lompat pagar,
      // Arza berhenti menatap pagar, Dira menyusul
      P.push(arza({...seq(lf, [[0, 'walk', 'surprised'], [108, 'guard', 'surprised'], [132, 'point', 'worried']])}));
      P.push(dira({...seq(lf, [[0, 'walk', 'worried'], [114, 'guard', 'surprised']])}));
      break;
    case 'ngumpet':
      // bayangan melesat balik + ngumpet di bayangan pohon,
      // ujung kepala menyembul, Arza mengendap mengintip
      P.push(arza({...seq(lf, [[0, 'guard', 'surprised'], [24, 'point', 'surprised'],
        [48, 'walk', 'worried'], [126, 'bend', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'guard', 'surprised'], [40, 'point', 'surprised'], [96, 'guard', 'worried']])}));
      break;
    case 'tangkap':
      // Arza menerkam tanah kosong, bayangan berkacak pinggang
      // di belakangnya, Dira eureka posisi matahari
      P.push(arza({gaze: lf < 48 ? [1.35, 0.05, 6.3] : SH,
        ...seq(lf, [[0, 'bend', 'surprised'], [12, 'guard', 'surprised'],
          [48, 'bend', 'worried'], [78, 'point', 'surprised'], [118, 'guard', 'worried']])}));
      P.push(dira({gaze: lf < 120 ? SH : [-0.6, 3.6, 4.2],
        ...seq(lf, [[0, 'guard', 'surprised'], [62, 'point', 'worried'], [122, 'eureka', 'happy']])}));
      break;
    case 'twist':
      // Dira menuntun Arza ke titik bawah matahari, bayangan
      // menyusut jadi lingkaran kecil di bawah kaki
      P.push(arza({gaze: lf < 72 ? SH : [az.p[0] - 0.1, 0.05, 6.3],
        ...seq(lf, [[0, 'walk', 'worried'], [72, 'guard', 'surprised'], [112, 'bend', 'happy']])}));
      P.push(dira({gaze: lf < 60 ? [-0.6, 3.6, 4.2] : [0, 0.05, 6.3],
        ...seq(lf, [[0, 'walk', 'happy'], [42, 'point', 'happy'], [88, 'present', 'happy']])}));
      break;
    case 'balik':
      // bayangan memanjang menempel lagi, Arza lompat kecil
      // dua kali bayangannya ikut persis sama
      P.push(arza({...seq(lf, [[0, 'bend', 'happy'], [40, 'guard', 'happy'],
        [92, 'present', 'happy'], [122, 'proud', 'happy']])}));
      P.push(dira({...seq(lf, [[0, 'present', 'happy'], [52, 'cheer', 'happy'], [104, 'present', 'happy']])}));
      break;
    case 'payoff':
      // nari kecil berdua, bayangan ikut nari + jempol
      P.push(arza({gaze: [di.p[0], 1.0, di.p[2]],
        ...seq(lf, [[0, 'bounce', 'happy'], [58, 'cheer', 'happy'], [92, 'bounce', 'happy']])}));
      P.push(dira({gaze: [az.p[0], 1.0, az.p[2]],
        ...seq(lf, [[0, 'bounce', 'happy'], [52, 'cheer', 'happy'], [96, 'bounce', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti), bayangan ikut
      // melambai, loop ke hook bayangan berlari
      P.push(arza({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [16, 'wave', 'happy']])}));
      P.push(dira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [24, 'wave', 'happy']])}));
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 12.0 + f / 30 / 240, nStoryCars: 0};
}

// STAGE: "Bulannya Nyangkut di Pohon!" (36 dtk, 8 beat, audiens
// umum). Depan toko MALAM: bulan purnama raksasa (balon dekorasi)
// nyangkut ranting pohon besar, Arza narik talinya, Dira manjat
// tangga, Amira dorong sapu, bulan jatuh melayang, mendarat
// memantul (simpul balon kelihatan), meletus confetti, Goldman
// cameo payoff/CTA saja. Resolver bertiga, bukan Goldman.
// FACE-DIRECTION GATE (user 2026-12-13): semua beat bergerak
// muka+badan profil ngadep bulan/target (gaze = pusat bulan),
// frontal HANYA cheer berhenti payoff + CTA melambai berhenti.
// Sub-gerak tiap 2-3 dtk: bulan goyang makin besar, daun jatuh,
// tangga goyang, tali menegang/kendur, sapu mendorong berirama.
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

export const MOON_R = 0.88;
export const MOON_STUCK: V3 = [0.72, 2.82, 5.0];   // nyangkut ranting pohon timur
export const MOON_LAND: V3 = [0.45, 0.88, 5.5];     // mendarat di trotoar
export const POP_T = 29.4;                          // balon meletus confetti

/** pusat bulan + rotasi goyang + squash pantulan + terlihat? */
export function moonAt(t: number): {pos: V3; rotZ: number; squash: number; visible: boolean} {
  if (t >= POP_T) return {pos: [MOON_LAND[0], 1.25, MOON_LAND[2]], rotZ: 0, squash: 1, visible: false};
  if (t < 19.6) {
    // nyangkut: goyang makin besar tiap usaha (tarik<tangga<sapu)
    const amp = t < 4 ? 0.016 : t < 9 ? 0.032 : t < 14 ? 0.05 : 0.095;
    const fr = t < 14 ? 1.6 : 2.3;
    const sway = amp * Math.sin(2 * Math.PI * fr * 0.5 * t);
    return {pos: [MOON_STUCK[0] + sway, MOON_STUCK[1] + 0.4 * amp * Math.sin(2 * Math.PI * fr * 0.5 * t + 1.2), MOON_STUCK[2]],
      rotZ: 1.6 * sway, squash: 1, visible: true};
  }
  if (t < 24) {
    // lepas, jatuh MELAYANG pelan (ringan): turun ease + ayun samping
    const k = sm((t - 19.6) / 4.1);
    const p = mix3(MOON_STUCK, [MOON_LAND[0], 1.08, MOON_LAND[2]], k);
    p[0] += 0.16 * Math.sin((t - 19.6) * 2.1) * (1 - k * 0.6);
    return {pos: p, rotZ: 0.14 * Math.sin((t - 19.6) * 1.7) * (1 - k * 0.5), squash: 1, visible: true};
  }
  // twist: mendarat empuk, squash, memantul sekali kecil, reda
  const u = t - 24;
  let y = 1.08, squash = 1;
  if (u < 0.35) { y = lerp(1.08, 0.8, sm(u / 0.35)); squash = lerp(1, 0.8, sm(u / 0.35)); }
  else if (u < 1.15) { const v = (u - 0.35) / 0.8; y = 0.8 + 0.22 * Math.sin(v * Math.PI); squash = 0.8 + 0.24 * Math.sin(v * Math.PI); }
  else { const v = cl((u - 1.15) / 1.6); y = lerp(0.8, 0.88, sm(v)) + 0.03 * Math.sin(v * 9) * (1 - v); squash = 1 + 0.05 * Math.sin(v * 9) * (1 - v); }
  return {pos: [MOON_LAND[0], y, MOON_LAND[2]], rotZ: 0.05 * Math.sin(u * 3.2) * Math.exp(-u * 0.9), squash, visible: true};
}

/** titik simpul balon (bawah-depan bulan): tali Arza terikat di sini */
export function knotAt(t: number): V3 {
  const m = moonAt(t);
  return [m.pos[0] - 0.2, m.pos[1] - MOON_R * m.squash + 0.04, m.pos[2] + 0.42];
}

// ---------- posisi pemain (kontinu antar beat, tanpa teleport) ----------
function arzaX(t: number): number {
  if (t < 4) return -1.18 - 0.055 * Math.max(0, Math.sin(t * 3.4));            // narik berdenyut
  if (t < 9) {                                                                  // tarik: kaki selip 6,2-6,8
    if (t < 6.2) return -1.18 - 0.05 * Math.max(0, Math.sin(t * 3.4));
    if (t < 6.8) return lerp(-1.2, -1.42, sm((t - 6.2) / 0.6));
    return lerp(-1.42, -1.24, sm((t - 6.8) / 1.4)) - 0.04 * Math.max(0, Math.sin(t * 3.4));
  }
  if (t < 19) return -1.24 - 0.045 * Math.max(0, Math.sin(t * 3.1));           // tetap narik tangga+sapu
  if (t < 24) {                                                                 // tali kendur: terhuyung mundur
    if (t < 20.6) return lerp(-1.26, -1.52, sm((t - 19.7) / 0.9));
    return lerp(-1.52, -1.34, sm((t - 20.6) / 2.2));
  }
  if (t < 29) return t < 25 ? -1.34 : lerp(-1.34, -0.98, sm((t - 25) / 1.4));  // mendekati balon
  if (t < 33) return t < 29.7 ? -0.98 : lerp(-0.98, -1.42, sm((t - 29.7) / 1.3)); // baris payoff
  return -1.42;
}
function diraP(t: number): V3 {
  if (t < 4) return [-3.0, 0, 6.3];                                             // di luar frame barat
  if (t < 9) return [lerp(-3.0, -2.0, sm((t - 4.2) / 2.2)), 0, 6.3];           // masuk menatap bulan
  if (t < 10.4) return [lerp(-2.0, 2.02, sm((t - 9) / 1.4)), 0, lerp(6.3, 5.62, sm((t - 9) / 0.7))]; // lari ke tangga jalur utara
  if (t < 14) { const k = sm((t - 10.4) / 2.6); return [lerp(2.02, 1.82, k), 1.48 * k, lerp(5.85, 5.52, k)]; } // manjat
  if (t < 19.3) return [1.82, 1.48, 5.52];                                      // di tangga goyang ranting
  if (t < 21.8) { const k = sm((t - 19.3) / 2.5); return [lerp(1.82, 2.02, k), 1.48 * (1 - k), lerp(5.52, 5.85, k)]; } // turun
  if (t < 29) return [lerp(2.02, 1.95, sm((t - 21.8) / 2)), 0, lerp(5.85, 6.15, sm((t - 21.8) / 2))];
  if (t < 33) return t < 29.9 ? [1.95, 0, 6.15] : [lerp(1.95, -0.55, sm((t - 29.9) / 1.7)), 0, lerp(6.15, 5.8, sm((t - 29.9) / 0.8))]; // baris payoff jalur depan
  return [-0.55, 0, 5.8];
}
function amiraP(t: number): V3 {
  if (t < 4) return [3.0, 0, 6.4];                                              // di luar frame timur
  if (t < 9) return [lerp(3.0, 1.85, sm((t - 4.6) / 2.2)), 0, 6.4];             // masuk menatap bulan
  if (t < 14) return [lerp(1.85, 1.48, sm((t - 9) / 1.5)), 0, lerp(6.4, 6.62, sm((t - 9) / 1.5))]; // minggir, tidak menutup Dira di tangga
  if (t < 15.0) return [lerp(1.48, 1.55, sm((t - 14) / 1.0)), 0, lerp(6.62, 6.0, sm((t - 14) / 1.0))]; // ambil sapu di pohon
  if (t < 19) return [lerp(1.55, 1.08, sm((t - 15.0) / 0.9)), 0, 6.35];         // posisi dorong sapu
  if (t < 24) return [lerp(1.08, 1.42, sm((t - 19.4) / 1.6)), 0, 6.35];         // mundur, sapu turun
  if (t < 29) return [lerp(1.42, 1.52, sm((t - 25) / 1.4)), 0, 6.3];
  if (t < 33) return t < 29.7 ? [1.52, 0, 6.3] : [lerp(1.52, 0.38, sm((t - 29.7) / 1.6)), 0, lerp(6.3, 6.38, sm((t - 29.7) / 0.8))];
  return [0.38, 0, 6.38];
}
function goldmanP(t: number): V3 {
  if (t < 29.2) return [3.25, 0, 5.9];                                          // di dalam/arah toko, luar frame
  if (t < 33) return [lerp(3.25, 1.5, sm((t - 29.2) / 1.9)), 0, lerp(5.9, 6.15, sm((t - 29.2) / 1.9))];
  return [1.5, 0, 6.15];
}

export type PropState = {
  moon: ReturnType<typeof moonAt>;
  ropeA: V3; ropeB: V3; ropeSag: number;
  broomGrip: V3; broomTip: V3;
  ladderWobble: number;
};

export function propState(f: number): PropState {
  const t = f / 30, moon = moonAt(t);
  // tali: simpul balon -> tangan Arza; kendur saat jatuh, lepas twist
  const ax = arzaX(t);
  let ropeB: V3 = [ax + 0.18, t >= 19.6 ? 0.5 : 0.62, 6.18];
  let ropeSag = t < 19.6 ? 0.07 : 0.07 + 0.5 * sm((t - 19.6) / 1.6);
  if (t >= 23.6) { ropeB = mix3([arzaX(23.6) + 0.18, 0.5, 6.18], [-0.5, 0.06, 6.0], sm((t - 23.6) / 1.0)); ropeSag = 0.18; }
  // sapu: bersandar pohon -> dipegang Amira -> dorong bawah bulan
  // berirama -> diturunkan -> bersandar trotoar twist/payoff
  let broomGrip: V3 = [1.72, 0.55, 5.62], broomTip: V3 = [1.86, 1.62, 5.5];
  const ap = amiraP(t);
  if (t >= 14.7 && t < 19.4) {
    const push = t >= 15.9 ? Math.max(0, Math.sin((t - 15.9) * 3.6)) : 0;
    broomGrip = [ap[0] - 0.42, 0.85, ap[2] - 0.05];
    broomTip = t < 15.9
      ? mix3([1.86, 1.62, 5.5], [moon.pos[0] - 0.3, moon.pos[1] - 0.78, 5.4], sm((t - 14.7) / 1.2))
      : [moon.pos[0] - 0.3 - 0.05 * push, moon.pos[1] - 0.78 + 0.07 * push, 5.4];
  } else if (t >= 19.4) {
    const k = sm((t - 19.4) / 1.8);
    broomGrip = mix3([0.78, 0.92, 6.27], [1.85, 0.5, 6.05], k);
    broomTip = mix3([0.82, 2.1, 5.35], [2.05, 1.45, 5.95], k);
  }
  // tangga goyang saat Dira manjat + sapu mendorong
  const ladderWobble = (t >= 10.4 && t < 21.8)
    ? (t < 14 ? 0.02 : 0.032) * Math.sin(t * 5.2) : 0;
  return {moon, ropeA: knotAt(t), ropeB, ropeSag, broomGrip, broomTip, ladderWobble};
}

/** daun jatuh dari kanopi (deterministik per daun): aktif tarik-sapu */
export function leafAt(i: number, t: number): {pos: V3; rot: number; visible: boolean} {
  const start = 4.4 + (i % 7) * 1.9 + Math.floor(i / 7) * 0.8;
  const u = (t - start) / 2.6;
  if (u < 0 || u > 1 || t > 20.5) return {pos: [0, -1, 0], rot: 0, visible: false};
  const x0 = 1.25 + ((i * 37) % 11) / 10;  // 1,25..2,25 timur, tidak menimpa wajah bulan
  return {pos: [x0 + 0.35 * Math.sin(u * 7 + i), lerp(3.5, 0.06, u * u * 0.4 + u * 0.6), 5.45 + ((i * 13) % 5) / 10],
    rot: u * 9 + i, visible: true};
}

/** confetti letusan balon: burst dari pusat balon, jatuh flutter */
export function confettiAt(i: number, t: number): {pos: V3; rot: [number, number, number]; visible: boolean} {
  const u = t - POP_T;
  if (u < 0) return {pos: [0, -1, 0], rot: [0, 0, 0], visible: false};
  const h1 = ((i * 73) % 100) / 100, h2 = ((i * 41) % 100) / 100, h3 = ((i * 29) % 100) / 100;
  const vx = (h1 - 0.5) * 2.6, vy = 1.5 + h2 * 1.9, vz = (h3 - 0.35) * 1.4;
  const fall = Math.min(u, 2.2);
  const x = MOON_LAND[0] + vx * (1 - Math.exp(-u * 1.6)) / 1.6 + 0.08 * Math.sin(u * 6 + i);
  const y = Math.max(0.04, 1.3 + vy * fall - 1.55 * fall * fall - Math.max(0, u - 2.2) * 0.25);
  const z = MOON_LAND[2] + vz * (1 - Math.exp(-u * 1.6)) / 1.6;
  return {pos: [x, y, z], rot: [u * (3 + h1 * 5) + i, u * (2 + h2 * 4), i * 1.7], visible: true};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const moon = moonAt(t);
  const moonGaze: V3 = moon.visible ? moon.pos : [MOON_LAND[0], 1.3, MOON_LAND[2]];
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: [arzaX(t), 0, 6.2], view: 'side', dir: (t >= 29.7 && t < 31.2) ? -1 : 1, gaze: moonGaze, pace: 2.0, ...extra} as PersonP);
  const dira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'dira', p: diraP(t), view: 'side', dir: t < 10.4 ? 1 : -1, gaze: moonGaze, pace: 2.2, ...extra} as PersonP);
  const amira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'amira', p: amiraP(t), view: 'side', dir: -1, gaze: moonGaze, pace: 2.0, ...extra} as PersonP);
  const goldman = (extra: Partial<PersonP>): PersonP =>
    ({who: 'goldman', p: goldmanP(t), view: 'side', dir: -1, gaze: moonGaze, pace: 1.8, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // bulan raksasa nyangkut frame 1, Arza narik tali badan miring
      P.push(arza({...seq(lf, [[0, 'pull', 'surprised'], [62, 'pull', 'worried']])}));
      P.push(dira({act: 'idle', expr: 'surprised'}));
      P.push(amira({act: 'idle', expr: 'surprised'}));
      break;
    case 'tarik':
      // Arza narik kaki selip, bulan cuma goyang, Dira+Amira masuk
      P.push(arza({...seq(lf, [[0, 'pull', 'worried'], [66, 'bend', 'surprised'], [96, 'pull', 'worried']])}));
      P.push(dira({...seq(lf, [[0, 'walk', 'surprised'], [72, 'point', 'surprised'], [112, 'present', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'idle', 'surprised'], [18, 'walk', 'surprised'], [90, 'point', 'worried']])}));
      break;
    case 'tangga':
      // Dira lari ke tangga lalu manjat menggapai bulan, tangga goyang
      P.push(arza({...seq(lf, [[0, 'pull', 'worried'], [84, 'pull', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'walk', 'worried'], [42, 'pull', 'worried'], [96, 'point', 'surprised'], [126, 'pull', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'point', 'worried'], [70, 'guard', 'surprised']])}));
      break;
    case 'sapu':
      // Amira ambil sapu, dorong bulan dari bawah; Dira goyang ranting
      P.push(arza({...seq(lf, [[0, 'pull', 'worried'], [88, 'pull', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'pull', 'worried'], [58, 'bend', 'surprised'], [108, 'pull', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'walk', 'worried'], [30, 'pull', 'worried'], [57, 'push', 'worried'], [112, 'push', 'surprised']])}));
      break;
    case 'jatuh':
      // bulan lepas jatuh melayang, tali kendur, Dira turun tangga
      P.push(arza({...seq(lf, [[0, 'pull', 'surprised'], [30, 'bend', 'surprised'], [78, 'point', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'pull', 'surprised'], [12, 'bend', 'worried'], [88, 'guard', 'surprised']])}));
      P.push(amira({...seq(lf, [[0, 'push', 'surprised'], [36, 'guard', 'surprised'], [96, 'point', 'surprised']])}));
      break;
    case 'twist':
      // balon mendarat memantul, simpul kelihatan, bertiga mendekat
      P.push(arza({...seq(lf, [[0, 'point', 'surprised'], [36, 'walk', 'surprised'], [84, 'present', 'happy']])}));
      P.push(dira({...seq(lf, [[0, 'guard', 'surprised'], [52, 'point', 'surprised'], [102, 'present', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [44, 'point', 'happy'], [96, 'present', 'happy']])}));
      break;
    case 'payoff':
      // balon meletus confetti, Goldman cameo masuk, semua ketawa
      P.push(arza({...seq(lf, [[0, 'present', 'happy'], [14, 'cheer', 'happy'], [24, 'walk', 'happy'], [66, 'cheer', 'happy']])}));
      P.push(dira({...seq(lf, [[0, 'present', 'happy'], [16, 'cheer', 'happy'], [26, 'walk', 'happy'], [84, 'cheer', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'present', 'happy'], [12, 'cheer', 'happy'], [24, 'walk', 'happy'], [72, 'cheer', 'happy']])}));
      P.push(goldman({...seq(lf, [[0, 'walk', 'surprised'], [58, 'cheer', 'happy'], [92, 'present', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti), confetti masih jatuh
      P.push(arza({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [14, 'wave', 'happy']])}));
      P.push(dira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [20, 'wave', 'happy']])}));
      P.push(amira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [26, 'wave', 'happy']])}));
      P.push(goldman({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [32, 'wave', 'happy']])}));
      break;
  }
  // payoff cheer berhenti = frontal boleh (reaksi), walk tetap profil
  if (st.name === 'payoff') {
    P.forEach((p) => { if (p.act === 'cheer' || p.act === 'present') { p.view = 'front'; p.dir = 1; p.gaze = 'cam'; } });
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 20.4 + f / 30 / 240, nStoryCars: 0};
}

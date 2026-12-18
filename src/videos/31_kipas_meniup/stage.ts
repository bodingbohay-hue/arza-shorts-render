// STAGE: "Kipasnya Meniup Semua!" (36 dtk, 8 beat x 4,5,
// audiens umum). Ruang tamu dinding biru muda, jendela kanan
// terbuka sejak hook, kipas berdiri BESAR kiri meniup ke
// kanan: kertas beterbangan frame 1, Arza condong melawan
// angin, lompat menangkap kertas (nempel di wajah), topi biru
// terbang dikejar sampai berputar di atas jendela, Amira
// menahan kursi yang bergeser, Amira (resolver) memutar
// kepala kipas menghadap jendela, angin keluar, topi turun
// pelan mendarat tepat di kepala Arza, duduk santai sejuk.
// Dira/Goldman tidak tampil (variasi pemain).
// FACE-DIRECTION GATE (user 2026-12-13): beat bergerak
// muka+badan ngadep target/arah gerak (Arza dir-1 melawan
// angin lalu dir+1 mengejar topi, Amira dir-1 ke kipas saat
// twist), frontal HANYA CTA melambai berhenti.
// Rig limit jujur: topi Arza nempel di rig dan tidak bisa
// dilepas; topi prop biru besar terbang/mendarat di kepala
// (payoff menyatu jadi cap rig), cap rig tetap terlihat
// selama topi terbang.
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

export const FAN: V3 = [-2.15, 1.58, 6.0];      // kepala kipas besar kiri
export const WINDOW: V3 = [2.35, 2.15, 4.78];   // jendela kanan sejak hook
export const TABLE_X = 0.05;
const ZA = 6.25;  // jalur Arza (depan)
const ZM = 5.92;  // jalur Amira (belakang, anti tabrakan PP)

type CharState = {p: V3; dir: 1 | -1; sit?: boolean};
function arzaState(t: number): CharState {
  if (t < 4.5) { // hook: condong melawan angin, kertas beterbangan
    const x = -0.55 + 0.05 * Math.sin(t * 3.1);
    return {p: [x, 0, ZA], dir: -1};
  }
  if (t < 6.4) { // lompat menangkap kertas
    const k = sm((t - 4.5) / 1.9);
    return {p: mix3([-0.55, 0, ZA], [0.18, 0, ZA], k, 0.42), dir: 1};
  }
  if (t < 9) return {p: [lerp(0.18, 0.30, sm((t - 6.4) / 1.2)), 0, ZA], dir: 1}; // kertas nempel wajah
  if (t < 13.5) { // lari mengejar topi ke kanan
    const k = sm((t - 9) / 3.6);
    return {p: [lerp(0.30, 1.25, k), 0, ZA], dir: 1};
  }
  if (t < 15) { // balik memegang tepi meja
    const k = sm((t - 13.5) / 1.5);
    return {p: [lerp(1.25, 0.78, k), 0, ZA], dir: -1};
  }
  if (t < 22.5) return {p: [0.78 + 0.03 * Math.sin(t * 3.4), 0, ZA], dir: -1}; // pegang meja, tatap Amira
  if (t < 27) return {p: [lerp(0.78, 0.15, sm((t - 22.5) / 2.2)), 0, ZA], dir: 1}; // tatap topi turun
  if (t < 27.9) { // duduk di bantal lantai
    const k = sm((t - 27) / 0.9);
    return {p: mix3([0.15, 0, ZA], [0.55, -0.24, ZA - 0.05], k, 0.05), dir: -1, sit: true};
  }
  if (t < 31.5) return {p: [0.55, -0.24, ZA - 0.05], dir: -1, sit: true}; // santai sejuk
  if (t < 32.2) { // berdiri untuk CTA
    const k = sm((t - 31.5) / 0.7);
    return {p: mix3([0.55, -0.24, ZA - 0.05], [0.12, 0, ZA], k, 0.04), dir: 1, sit: true};
  }
  return {p: [0.12, 0, ZA], dir: 1};
}
function amiraState(t: number): CharState {
  // jalur belakang ZM saat diam; jalur DEPAN z6,85 saat jalan
  // melintasi Arza (anti OCCL muka tertutup, gate engine)
  if (t < 13.5) return {p: [1.85 + 0.04 * Math.sin(t * 2.7), 0, ZM], dir: -1}; // pegang sandaran kursi
  if (t < 18) { // menahan kursi yang bergeser ke kanan
    const k = sm((t - 13.5) / 3.4);
    return {p: [lerp(1.85, 2.18, k), 0, ZM], dir: 1};
  }
  if (t < 20.2) { // jalan melawan angin ke kipas (jalur depan)
    const k = sm((t - 18) / 2.2);
    const z = t < 18.6 ? lerp(ZM, 6.85, sm((t - 18) / 0.6))
      : t > 19.7 ? lerp(6.85, ZM + 0.05, sm((t - 19.7) / 0.5)) : 6.85;
    return {p: [lerp(2.18, -1.26, k), 0, z], dir: -1};
  }
  if (t < 22.5) return {p: [-1.26, 0, ZM + 0.05], dir: -1}; // putar kepala kipas ke jendela
  if (t < 27) { // kembali ke tengah jalur depan, tatap topi turun
    const k = sm((t - 22.5) / 2.4);
    const z = t < 23.1 ? lerp(ZM + 0.05, 6.85, sm((t - 22.5) / 0.6)) : 6.85;
    return {p: [lerp(-1.26, 1.05, k), 0, z], dir: 1};
  }
  if (t < 27.9) {
    const k = sm((t - 27) / 0.9);
    return {p: mix3([1.05, 0, 6.85], [1.42, -0.24, 6.82], k, 0.05), dir: -1, sit: true};
  }
  if (t < 31.5) return {p: [1.42, -0.24, 6.82], dir: -1, sit: true};
  if (t < 32.2) {
    const k = sm((t - 31.5) / 0.7);
    return {p: mix3([1.42, -0.24, 6.82], [1.02, 0, 6.85], k, 0.04), dir: 1, sit: true};
  }
  return {p: [1.02, 0, 6.85], dir: 1};
}

export type PropState = {
  t: number;
  fanYaw: number;      // arah kepala kipas (rad, 0 = ke kamera)
  blade: number;       // fase baling-baling
  windK: number;       // 1 kencang -> 0,18 sepoi
  toWindow: number;    // 0 angin ke kanan, 1 angin keluar jendela
  chairX: number;      // kursi yang bergeser
  cap: V3; capRot: number; capOn: boolean;  // topi prop terbang
  paperFace: boolean;  // kertas nempel di wajah Arza
  sparkleK: number;
};
export function propState(f: number): PropState {
  const t = f / 30;
  const fanYaw = t < 20.2 ? 0.82 : lerp(0.82, 1.38, sm((t - 20.2) / 1.5));
  const windK = t < 20.8 ? 1 : lerp(1, 0.2, sm((t - 20.8) / 1.8));
  const toWindow = sm((t - 20.8) / 1.4);
  const chairX = t < 13.5 ? 2.32 : lerp(2.32, 2.66, sm((t - 13.5) / 3.4));
  let cap: V3 = [0.30, 1.14, ZA], capOn = false;
  if (t >= 9 && t < 13.5) { // topi terlepas terbang ke atas jendela
    const k = sm((t - 9) / 3.8);
    cap = mix3([0.32, 1.16, ZA], [2.28, 2.38, 5.55], k, 0.32);
    capOn = true;
  } else if (t >= 13.5 && t < 22.5) { // berputar di atas jendela
    cap = [2.28 + 0.16 * Math.sin(t * 2.2), 2.38 + 0.10 * Math.sin(t * 3.1), 5.55];
    capOn = true;
  } else if (t >= 22.5 && t < 26.35) { // turun pelan mendarat di kepala Arza
    const k = sm((t - 22.5) / 3.7);
    cap = mix3([2.28, 2.38, 5.55], [0.57, 1.15, ZA], k, 0.22);
    capOn = true;
  }
  return {
    t, fanYaw, blade: t * (t < 22.5 ? 22 : 13), windK, toWindow, chairX,
    cap, capRot: t * 5.2, capOn,
    paperFace: t >= 6.35 && t < 9.4,
    sparkleK: t >= 26.3 && t < 28.6 ? Math.sin(cl((t - 26.3) / 2.3) * Math.PI) : 0,
  };
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const az = arzaState(t), am = amiraState(t);
  const ps = propState(f);
  const ARZA_UP: V3 = [az.p[0], az.p[1] + 0.78, az.p[2]];
  const AMIRA_UP: V3 = [am.p[0], am.p[1] + 0.78, am.p[2]];
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: az.p, view: 'side', dir: az.dir, sit: az.sit, gaze: FAN, pace: 2.8, ...extra} as PersonP);
  const amira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'amira', p: am.p, view: 'side', dir: am.dir, sit: am.sit, gaze: ARZA_UP, pace: 2.4, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // frame 1: kipas besar berputar, kertas sudah beterbangan,
      // Arza condong melawan angin, Amira pegang kursi, jendela kanan
      P.push(arza({sweat: true, ...seq(lf, [[0, 'push', 'surprised'], [65, 'guard', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [70, 'point', 'worried']])}));
      break;
    case 'kertas':
      // lompat menangkap kertas, kertas lain nempel di wajah
      P.push(arza({gaze: [1.2, 1.7, ZA], ...seq(lf, [[0, 'raise', 'surprised'], [58, 'guard', 'surprised'], [95, 'point', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'point', 'surprised'], [75, 'guard', 'worried']])}));
      break;
    case 'topi':
      // topi biru terbang, Arza lari mengejar muka+badan ngadep topi
      P.push(arza({pace: 3.4, sweat: true, gaze: ps.cap, ...seq(lf, [[0, 'walk', 'surprised'], [70, 'raise', 'worried'], [105, 'walk', 'worried']])}));
      P.push(amira({gaze: ps.cap, ...seq(lf, [[0, 'point', 'surprised'], [80, 'guard', 'worried']])}));
      break;
    case 'tahan':
      // Amira menahan kursi bergeser, Arza pegang tepi meja
      P.push(arza({...seq(lf, [[0, 'walk', 'worried'], [48, 'push', 'worried'], [100, 'guard', 'surprised']])}));
      P.push(amira({gaze: [ps.chairX, 0.9, ZM], ...seq(lf, [[0, 'pull', 'worried'], [75, 'guard', 'surprised']])}));
      break;
    case 'twist':
      // Amira jalan ke kipas lalu memutar kepalanya ke jendela
      P.push(arza({gaze: AMIRA_UP, ...seq(lf, [[0, 'guard', 'worried'], [80, 'point', 'surprised']])}));
      P.push(amira({gaze: FAN, pace: 3.0, ...seq(lf, [[0, 'walk', 'worried'], [66, 'push', 'surprised'], [105, 'present', 'happy']])}));
      break;
    case 'sejuk':
      // angin keluar jendela, topi turun pelan ke kepala Arza
      P.push(arza({gaze: ps.capOn ? ps.cap : WINDOW, ...seq(lf, [[0, 'raise', 'surprised'], [80, 'guard', 'surprised'], [118, 'cheer', 'happy']])}));
      P.push(amira({gaze: ps.capOn ? ps.cap : ARZA_UP, pace: 2.6, ...seq(lf, [[0, 'walk', 'happy'], [95, 'present', 'happy']])}));
      break;
    case 'payoff':
      // duduk santai sejuk di bantal, jempol, baju berkibar pelan
      P.push(arza({gaze: FAN, ...seq(lf, [[0, 'proud', 'happy'], [60, 'present', 'happy']])}));
      P.push(amira({gaze: FAN, ...seq(lf, [[0, 'present', 'happy'], [65, 'proud', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal berhenti, kertas terakhir melintas pelan
      P.push(arza({view: 'front', dir: 1, gaze: 'cam', ...seq(lf, [[0, 'present', 'happy'], [20, 'wave', 'happy']])}));
      P.push(amira({view: 'front', dir: 1, gaze: 'cam', ...seq(lf, [[0, 'present', 'happy'], [28, 'wave', 'happy']])}));
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 11.0 + f / 30 / 240, nStoryCars: 0};
}

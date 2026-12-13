// STAGE: "Airnya Muncrat, Lantai Toko Jadi Kolam!" (38 dtk, 7 beat,
// audiens umum). Set workshop belakang toko pagi: dinding pegboard
// utara z~4,3, keran kecil + roda merah barat x-2,2, selang oranye
// menyusuri lantai ke timur, keran utama dinding timur x2,95
// tersembunyi di balik kotak besar, meja kerja + rak perkakas.
// Cast Dira (hijau) + Amira (ungu) + Goldman (biru tua/cokelat,
// resolver, masuk beat ember). Kontinuitas posisi akhir beat = awal
// beat berikut (tanpa teleport).
// FACE-DIRECTION GATE (user 2026-12-13): semua gerak view 'side'
// dir = arah jalan, gaze = target di depan; muka ke kamera hanya
// saat berhenti (moral/CTA). Tidak ada walk view 'front'.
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

export const FAUCET: V3 = [-2.2, 1.28, 4.62];   // roda keran kecil barat
export const MAIN_VALVE: V3 = [2.95, 1.02, 4.62]; // roda keran utama timur
export const NOZZLE_BASE: V3 = [-1.82, 0.42, 5.32];

function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-1.5, 6.05], [-1.32, 6.22], 70, 120);
    case 'keran': return moveTo(lf, [-1.32, 6.22], [-2.04, 5.34], 0, 52);
    case 'ember': return moveTo(lf, [-2.04, 5.34], [-1.12, 6.18], 12, 72);
    case 'kejar': return moveTo(lf, [-1.12, 6.18], [1.5, 6.02], 0, 162);
    case 'twist': return moveTo(lf, [1.5, 6.02], [1.92, 6.38], 0, 44);
    case 'payoff': return moveTo(lf, [1.92, 6.38], [0.52, 6.55], 0, 46);
    case 'cta': return moveTo(lf, [0.52, 6.55], [0.12, 6.52], 0, 40);
    default: return [-1.5, 6.05];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [-0.42, 6.52];
    case 'keran': return moveTo(lf, [-0.42, 6.52], [-0.98, 5.98], 0, 50);
    case 'ember': return moveTo(lf, [-0.98, 5.98], [0.08, 6.34], 22, 88);
    case 'kejar': return moveTo(lf, [0.08, 6.34], [2.28, 6.38], 0, 168);
    case 'twist': return moveTo(lf, [2.28, 6.38], [2.38, 5.82], 0, 40);
    case 'payoff': return moveTo(lf, [2.38, 5.82], [2.12, 6.48], 4, 40);
    case 'cta': return moveTo(lf, [2.12, 6.48], [1.24, 6.52], 0, 46);
    default: return [-0.42, 6.52];
  }
}
function goldmanPos(shot: string, lf: number): XZ | null {
  switch (shot) {
    case 'hook': case 'keran': return null; // resolver masuk beat ember
    case 'ember': return moveTo(lf, [-3.55, 6.62], [-2.58, 6.48], 6, 86);
    case 'kejar': return moveTo(lf, [-2.58, 6.48], [1.02, 6.72], 8, 172);
    case 'twist': return moveTo(lf, [1.02, 6.72], [1.32, 6.86], 0, 52);
    case 'payoff': return lf < 42 ? moveTo(lf, [1.32, 6.86], [2.42, 6.88], 10, 42) : moveTo(lf, [2.42, 6.88], [2.72, 5.72], 70, 105);
    case 'cta': return moveTo(lf, [2.72, 5.72], [2.52, 6.32], 0, 50);
    default: return null;
  }
}

export type PropState = {
  sprayOrigin: V3; sprayDir: V3; sprayPower: number; // 0..1,15
  bucket: V3; bucketRot: V3; bucketWater: number;     // ember biru
  crateX: number;                                      // kotak penutup keran utama
  puddle: number;                                      // skala genangan 0..1
  faucetWheel: number; mainWheel: number;              // rotasi roda (rad)
  broom: V3; broomRot: number; broomOn: number;        // sapu payoff
  redBucketWater: number;                              // ember merah timur terisi
  splash: number;                                      // cipratan ember tumpah
};

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  // --- semburan: ujung selang oranye di lantai barat ---
  let sprayOrigin: V3 = [...NOZZLE_BASE];
  let sprayDir: V3 = [0.85, 1.55, 0.75];
  let sprayPower = 1;
  if (shot === 'hook') { sprayPower = 0.55 + 0.5 * sm(lf / 26); }
  else if (shot === 'keran') { sprayDir = [0.95, 1.8, 0.65]; sprayPower = 1.02 + 0.13 * sm((lf - 52) / 60); }
  else if (shot === 'ember') {
    // ujung selang berputar: asal + arah menyapu busur besar
    const a = Math.sin(f / 13) * 1.05;
    sprayOrigin = [NOZZLE_BASE[0] + Math.sin(f / 11) * 0.22, 0.42 + Math.abs(Math.sin(f / 9)) * 0.3, NOZZLE_BASE[2] + Math.cos(f / 15) * 0.14];
    sprayDir = [Math.sin(a) * 1.5, 1.65, Math.cos(a) * 0.95];
    sprayPower = 1.12;
  } else if (shot === 'kejar') { sprayDir = [0.7, 1.7, 0.8]; sprayPower = 0.95; }
  else if (shot === 'twist') { sprayDir = [0.75, 1.65, 0.75]; sprayPower = 0.9; }
  else if (shot === 'payoff') {
    sprayDir = [0.6, 1.2, 0.7];
    sprayPower = lf < 105 ? 0.9 : 0.9 * (1 - sm((lf - 105) / 16)) + 0.03;
  } else { sprayPower = 0; } // cta: berhenti total
  // --- ember biru: melayang -> ditampung -> tumpah -> tergeletak ---
  let bucket: V3, bucketRot: V3, bucketWater = 0.35, splash = 0;
  if (shot === 'hook') {
    const t = sm(lf / 128);
    bucket = mix3([-1.66, 0.9, 5.66], [-0.78, 0.66, 5.92], t, 0.62);
    bucketRot = [lf / 16, lf / 21, lf / 13];
  } else if (shot === 'keran') {
    const t = sm(lf / 50);
    bucket = mix3([-0.78, 0.66, 5.92], [-1.28, 0.52, 5.7], t, 0.08);
    bucketRot = [lerp(8.4, 0, sm(lf / 46)), 0, lerp(10.3, 0.06, sm(lf / 46))];
    bucketWater = 0.35 + 0.5 * sm((lf - 50) / 100);
  } else if (shot === 'ember') {
    const t = sm((lf - 8) / 42);
    bucket = mix3([-1.28, 0.52, 5.7], [-0.48, 0.24, 6.12], t, 0.34);
    bucketRot = [0, 0, lerp(0.06, 1.5, t)];
    bucketWater = 0.85 * (1 - t);
    splash = Math.exp(-Math.pow(lf - 52, 2) / 260);
  } else {
    bucket = [-0.48, 0.24, 6.12]; bucketRot = [0, 0, 1.5]; bucketWater = 0;
  }
  // --- kotak penutup keran utama digeser ke timur saat twist ---
  const crateX = shot === 'twist' ? lerp(2.95, 3.82, sm((lf - 38) / 42))
    : shot === 'payoff' || shot === 'cta' ? 3.82 : 2.95;
  // --- genangan: membesar sampai twist, menyusut disapu payoff ---
  const puddle = shot === 'hook' ? 0.55 + 0.3 * sm(lf / 120)
    : shot === 'keran' ? 0.85 + 0.15 * sm(lf / 150)
    : shot === 'ember' || shot === 'kejar' || shot === 'twist' ? 1
    : shot === 'payoff' ? 1 - 0.62 * sm((lf - 56) / 76)
    : 0.38;
  // --- roda keran: Dira memutar (tak berhenti), Goldman menutup utama ---
  const faucetWheel = shot === 'keran' ? sm((lf - 52) / 90) * Math.PI * 5
    : shot === 'hook' ? 0 : Math.PI * 5;
  const mainWheel = shot === 'payoff' ? sm((lf - 105) / 16) * Math.PI * 4
    : shot === 'cta' ? Math.PI * 4 : 0;
  // --- sapu: bersandar dinding barat, dipakai Dira payoff ---
  const broomOn = shot === 'payoff' ? sm((lf - 40) / 14) : shot === 'cta' ? 1 : 0;
  const sweep = shot === 'payoff' && lf > 54 ? Math.sin((lf - 54) / 7.5) * 0.34 : 0;
  const broom: V3 = broomOn > 0
    ? [0.52 + sweep + 0.3, 0.52, 6.85]
    : [-3.05, 0.62, 4.78];
  const redBucketWater = shot === 'payoff' ? 0.25 + 0.7 * sm(lf / 120)
    : shot === 'cta' ? 0.95 : 0.25;
  return {sprayOrigin, sprayDir, sprayPower, bucket, bucketRot, bucketWater,
    crateX, puddle, faucetWheel, mainWheel, broom, broomRot: sweep * 0.9,
    broomOn, redBucketWater, splash};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const D = diraPos(st.name, lf), A = amiraPos(st.name, lf), G = goldmanPos(st.name, lf);
  const sprayGaze: V3 = [-1.0, 1.5, 5.9];
  // Amira kejar: gaze lurus ke timur setinggi mata, z sama dengan badan,
  // ke arah kotak/keran utama — profil penuh menghadap target, bukan
  // diagonal turun ke lantai (perketat face-direction gate 2026-12-13).
  const hoseAhead: V3 = [2.95, 0.95, A[1]];
  switch (st.name) {
    case 'hook':
      // berhenti kaget kena semburan, lalu mundur selangkah ke timur
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.8, view: 'side', dir: lf < 70 ? -1 : 1, gaze: lf < 70 ? sprayGaze : [0.1, 0.8, 6.35] as V3,
        ...seq(lf, [[0, 'guard', 'surprised'], [70, 'walk', 'worried']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], gaze: sprayGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [26, 'point', 'surprised']])});
      break;
    case 'keran':
      // Dira jalan ke barat ke keran, lalu memutar roda (flex, berhenti)
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.2, view: 'side', dir: -1, gaze: FAUCET,
        ...seq(lf, [[0, 'walk', 'worried'], [52, 'flex', 'worried']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.0, view: 'side', dir: -1, gaze: sprayGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [50, 'carry', 'worried']])});
      break;
    case 'ember':
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.3, view: 'side', dir: 1, gaze: lf < 76 ? [-0.4, 0.7, 6.15] as V3 : sprayGaze,
        ...seq(lf, [[0, 'flex', 'surprised'], [12, 'walk', 'worried'], [76, 'guard', 'surprised']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.2, view: 'side', dir: 1, gaze: lf < 92 ? [0.75, 0.6, 6.3] as V3 : sprayGaze,
        ...seq(lf, [[0, 'carry', 'surprised'], [22, 'walk', 'worried'], [92, 'point', 'surprised']])});
      if (G) P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.1, view: 'side', dir: 1, gaze: sprayGaze,
        ...seq(lf, [[0, 'walk', 'surprised'], [90, 'guard', 'surprised']])});
      break;
    case 'kejar':
      // mengikuti selang ke timur: muka+badan ke arah gerak/target
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.6, view: 'side', dir: 1, gaze: hoseAhead,
        ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.6, view: 'side', dir: 1, gaze: [Math.min(2.9, D[0] + 1.2), 0.3, 5.7],
        ...seq(lf, [[0, 'walk', 'worried']])});
      if (G) P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.5, view: 'side', dir: 1, gaze: [Math.min(2.9, G[0] + 1.3), 0.4, 5.8],
        ...seq(lf, [[0, 'walk', 'worried']])});
      break;
    case 'twist':
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.0, view: 'side', dir: 1, gaze: MAIN_VALVE,
        ...seq(lf, [[0, 'walk', 'worried'], [42, 'point', 'surprised']])});
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.0, view: 'side', dir: 1, gaze: MAIN_VALVE,
        ...seq(lf, [[0, 'walk', 'worried'], [46, 'bend', 'worried'], [104, 'present', 'happy']])});
      if (G) P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.0, view: 'side', dir: 1, gaze: MAIN_VALVE,
        ...seq(lf, [[0, 'walk', 'worried'], [54, 'eureka', 'happy']])});
      break;
    case 'payoff':
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.3, view: 'side', dir: lf < 48 ? -1 : 1, gaze: [0.85, 0.15, 6.7],
        ...seq(lf, [[0, 'walk', 'happy'], [48, 'push', 'happy']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 2.2, view: 'side', dir: 1, gaze: [3.32, 0.45, 6.08],
        ...seq(lf, [[0, 'walk', 'happy'], [42, 'present', 'happy']])});
      if (G) P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.2, view: 'side', dir: 1, gaze: MAIN_VALVE,
        ...seq(lf, [[0, 'present', 'happy'], [10, 'walk', 'worried'], [105, 'flex', 'happy']])});
      break;
    case 'cta':
      // berhenti: moral menghadap kamera, lalu melambai CTA
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.9, view: lf < 42 ? 'side' : 'front', dir: -1, gaze: lf < 42 ? [0.12, 0.8, 6.52] : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [44, 'present', 'happy'], [150, 'wave', 'happy']])});
      P.push({who: 'amira', p: [A[0], 0, A[1]], pace: 1.9, view: lf < 42 ? 'side' : 'front', dir: -1, gaze: lf < 42 ? [1.24, 0.8, 6.52] : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [44, 'present', 'happy'], [162, 'wave', 'happy']])});
      if (G) P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.9, view: lf < 52 ? 'side' : 'front', dir: -1, gaze: lf < 52 ? [2.52, 0.9, 6.32] : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [54, 'present', 'happy'], [174, 'wave', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 8.2 + f / 30 / 240, nStoryCars: 0};
}

// STAGE: "Telur Retak, Jalan Pulang Penuh Rintangan" (43 dtk, 9 beat,
// audiens umum, revisi anti-template naskah stok bagian 5). Pemain HANYA
// Arza (kuning, bawa telur dua telapak) + Dira (hijau, buka jalan mundur
// di depan, geser kotak). Tanpa Goldman/Amira/tamu.
// Set interior grocery aisle kit: rak dua sisi x=+-1,15..1,62, z -11,85..
// -2,25, pendant indoor. Perjalanan SATU ARAH kontinu menyusuri aisle
// dari z=-8,80 (hook) ke wadah di ujung aisle z=-3,62, melewati karung
// (z=-6,78, dilangkahi), kotak (z=-5,62, digeser Dira ke rak kiri), dan
// keranjang kit yang meluncur lewat di belakang Arza (jalur kanan
// x=0,72, parkir awal z=-9,55 terlihat sejak hook, berhenti z=-5,18).
// Kontinuitas: posisi akhir beat = awal beat berikut semua karakter/prop
// (diaudit kode di README); perpindahan pose walk/carryWalk, reaksi
// distagger 3-8 frame, telur bergoyang sinkron langkah dan miring lalu
// stabil di beat keranjang. Payoff visual (telur utuh di wadah + kain
// melipat) sebelum moral beat payoff.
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
/** jalur multi-titik [frame, x, z]; smoothstep per segmen */
const path = (lf: number, pts: [number, number, number][]): XZ => {
  if (lf <= pts[0][0]) return [pts[0][1], pts[0][2]];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [f0, x0, z0] = pts[i], [f1, x1, z1] = pts[i + 1];
    if (lf <= f1) return lerpXZ([x0, z0], [x1, z1], sm((lf - f0) / Math.max(1, f1 - f0)));
  }
  const last = pts[pts.length - 1];
  return [last[1], last[2]];
};

export const CART_SC = 1.15;
export const SACK: XZ = [-0.52, -6.78];        // karung menghalangi jalur Arza
export const BOX0: XZ = [0.28, -5.62];         // kotak awal di tengah jalur
export const BOX1: XZ = [-0.78, -5.62];        // kotak sesudah digeser ke rak kiri
export const WADAH: XZ = [-0.66, -3.62];       // crate + wadah di ujung aisle
export const EGG_BOWL: V3 = [-0.66, 0.60, -3.62]; // telur duduk di wadah beralas kain
const CART0: XZ = [0.80, -9.55];               // keranjang parkir jalur kanan (terlihat sejak hook)
const CART1: XZ = [0.82, -5.18];               // berhenti sesudah lewat di belakang Arza

// ---------- posisi karakter per beat (kontinuitas batas beat) ----------
function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'retak': return [-0.25, -8.80];                                   // membeku, telur retak
    case 'jalan': return moveTo(lf, [-0.25, -8.80], [-0.25, -7.95], 15, 145);
    case 'karung': return path(lf, [[0, -0.25, -7.95], [55, -0.36, -7.28], [95, -0.42, -6.78], [135, -0.28, -6.38], [180, -0.25, -6.32]]);
    case 'kotak': return moveTo(lf, [-0.25, -6.32], [-0.24, -5.98], 20, 120);
    case 'keranjang': return moveTo(lf, [-0.24, -5.98], [-0.24, -5.88], 0, 28); // lalu berhenti mendadak
    case 'wadah': return moveTo(lf, [-0.24, -5.88], [-0.20, -4.55], 10, 165);
    case 'turunkan': return moveTo(lf, [-0.20, -4.55], [-0.18, -4.05], 0, 55);
    case 'payoff': return moveTo(lf, [-0.18, -4.05], [-0.16, -4.02], 0, 30);
    case 'cta': return [-0.16, -4.02];
    default: return [-0.25, -8.80];
  }
}
function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'retak': return [0.48, -8.02];
    case 'jalan': return moveTo(lf, [0.48, -8.02], [0.48, -7.18], 10, 140);  // jalan mundur membuka jalan
    case 'karung': return moveTo(lf, [0.48, -7.18], [0.52, -6.05], 0, 90);
    case 'kotak': return path(lf, [[0, 0.52, -6.05], [35, 0.58, -5.95], [115, 0.05, -5.88], [135, 0.30, -5.55], [175, 0.52, -5.35]]);
    case 'keranjang': return moveTo(lf, [0.52, -5.35], [0.42, -5.28], 15, 70); // tetap di kanan, tidak menutup Arza/telur
    case 'wadah': return moveTo(lf, [0.42, -5.28], [0.38, -4.15], 15, 150);
    case 'turunkan': return moveTo(lf, [0.38, -4.15], [0.36, -4.05], 0, 60);
    case 'payoff': return moveTo(lf, [0.36, -4.05], [0.33, -4.02], 5, 35);
    case 'cta': return [0.33, -4.02];
    default: return [0.48, -8.02];
  }
}

// ---------- keadaan keranjang (sumber tunggal stage + set) ----------
export type CartState = {p: V3; ry: number; spin: number; fill: number};
export function cartState(f: number): CartState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  let c: XZ = CART0, ry = -Math.PI / 2, spin = 0;
  if (shot === 'keranjang') {
    // meluncur dari belakang: percepatan pelan, lewat di belakang Arza
    // (~lf105, z=-6,55), lalu melambat berhenti di jalur kanan.
    const t = sm((lf - 10) / 115);
    c = lerpXZ(CART0, CART1, t);
    ry = lerp(-Math.PI / 2, -1.32, sm((lf - 105) / 40));
    spin = 14 * t;
  } else if (['wadah', 'turunkan', 'payoff', 'cta'].includes(shot)) {
    c = CART1; ry = -1.32; spin = 14;
  }
  return {p: [c[0], 0, c[1]], ry, spin, fill: 1};
}

// ---------- keadaan prop lain (sumber tunggal untuk set.tsx) ----------
export type PropState = {
  egg: V3; eggTilt: number;   // telur besar retak: posisi + miring (rad, sumbu z layar)
  box: XZ; boxRy: number;     // kotak yang digeser Dira
  cloth: number;              // 0 kain alas rata di wadah, 1 melipat membungkus telur
};
export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const A = arzaPos(shot, lf);
  // telur di dua telapak Arza: di depan dada, di bawah wajah
  let egg: V3 = [A[0], 0.39, A[1] + 0.23];
  let eggTilt = 0;
  switch (shot) {
    case 'retak': {
      // retak di awal beat: telur bergetar kecil lalu diam, Arza membeku
      const j = Math.sin(lf * 1.4) * 0.006 * Math.exp(-lf / 16);
      egg = [egg[0] + j, egg[1] + Math.abs(j) * 0.5, egg[2]];
      eggTilt = Math.sin(lf * 1.4) * 0.03 * Math.exp(-lf / 16);
      break;
    }
    case 'jalan': // goyang halus sinkron langkah pelan
      eggTilt = Math.sin(lf * 0.14) * 0.05;
      egg = [egg[0] + Math.sin(lf * 0.14) * 0.008, egg[1] + Math.abs(Math.sin(lf * 0.14)) * 0.006, egg[2]];
      break;
    case 'karung': { // goyang membesar saat melangkahi karung (lf55-135)
      const amp = 0.05 + 0.16 * sm((lf - 50) / 30) * (1 - sm((lf - 125) / 35));
      eggTilt = Math.sin(lf * 0.16) * amp;
      egg = [egg[0] + Math.sin(lf * 0.16) * amp * 0.09, egg[1] + Math.abs(Math.sin(lf * 0.16)) * 0.01, egg[2]];
      break;
    }
    case 'kotak':
      eggTilt = Math.sin(lf * 0.13) * 0.04;
      break;
    case 'keranjang': { // berhenti mendadak: telur miring besar lalu stabil
      const lean = sm((lf - 55) / 25) * (1 - sm((lf - 105) / 38));
      eggTilt = 0.42 * lean + Math.sin(lf * 0.35) * 0.05 * lean;
      egg = [egg[0] + 0.055 * lean, egg[1] - 0.015 * lean, egg[2]];
      break;
    }
    case 'wadah': // langkah makin kecil, goyang mengecil
      eggTilt = Math.sin(lf * 0.11) * 0.035 * (1 - lf / 220);
      break;
    case 'turunkan': { // turun pelan ke wadah beralas kain (lf65-115)
      const t = sm((lf - 65) / 50);
      egg = [lerp(egg[0], EGG_BOWL[0], t), lerp(egg[1], EGG_BOWL[1], t) + Math.sin(t * Math.PI) * 0.03, lerp(egg[2], EGG_BOWL[2], t)];
      eggTilt = Math.sin(lf * 0.12) * 0.03 * (1 - t);
      break;
    }
    default: // payoff + cta: telur aman di wadah
      egg = EGG_BOWL;
  }

  let box: XZ = BOX0, boxRy = 0.06;
  if (shot === 'kotak') {
    const t = sm((lf - 45) / 70);
    box = lerpXZ(BOX0, BOX1, t);
    boxRy = 0.06 + Math.sin(t * Math.PI) * 0.10;
  } else if (['keranjang', 'wadah', 'turunkan', 'payoff', 'cta'].includes(shot)) {
    box = BOX1; boxRy = 0.06;
  }

  let cloth = 0;
  if (shot === 'payoff') cloth = sm((lf - 8) / 34);
  else if (shot === 'cta') cloth = 1;

  return {egg, eggTilt, box, boxRy, cloth};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf);
  const ps = propState(f);
  const eggGaze = ps.egg;
  const cart = cartState(f);
  const cartGaze: V3 = [cart.p[0], 0.5, cart.p[2]];

  switch (st.name) {
    case 'retak':
      put('arza', A, {pace: 0.6, gaze: eggGaze,
        ...seq(lf, [[0, 'carry', 'surprised'], [40, 'carry', 'worried']])});
      put('dira', D, {pace: 0.8, gaze: eggGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [8, 'guard', 'surprised'], [45, 'guard', 'worried']])});
      break;
    case 'jalan':
      put('arza', A, {pace: 0.62, gaze: eggGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [15, 'carryWalk', 'worried'], [145, 'carry', 'worried']])});
      put('dira', D, {pace: 0.78, gaze: eggGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [10, 'walk', 'worried'], [140, 'guard', 'worried']])});
      break;
    case 'karung':
      put('arza', A, {pace: 0.6, gaze: lf < 55 ? [SACK[0], 0.25, SACK[1]] : eggGaze,
        ...seq(lf, [[0, 'carryWalk', 'worried'], [58, 'stepFreeze', 'surprised'], [118, 'carryWalk', 'worried'], [160, 'carry', 'worried']])});
      put('dira', D, {pace: 0.8, gaze: lf < 95 ? [SACK[0], 0.25, SACK[1]] : eggGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [90, 'guard', 'worried'], [125, 'point', 'worried'], [155, 'guard', 'happy']])});
      break;
    case 'kotak':
      put('arza', A, {pace: 0.55, gaze: lf < 120 ? [ps.box[0], 0.3, ps.box[1]] : eggGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [20, 'carryWalk', 'worried'], [120, 'carry', 'happy']])});
      put('dira', D, {pace: 0.85, gaze: lf < 125 ? [ps.box[0], 0.3, ps.box[1]] : eggGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [5, 'walk', 'worried'], [35, 'bend', 'worried'], [118, 'present', 'happy'], [135, 'walk', 'happy'], [175, 'guard', 'happy']])});
      break;
    case 'keranjang':
      put('arza', A, {pace: 0.6, gaze: lf < 48 ? eggGaze : cartGaze, sweat: lf > 60 && lf < 145,
        ...seq(lf, [[0, 'carryWalk', 'happy'], [52, 'stepFreeze', 'surprised'], [118, 'carry', 'worried'], [150, 'carry', 'happy']])});
      put('dira', D, {pace: 0.9, gaze: cartGaze,
        ...seq(lf, [[0, 'guard', 'happy'], [12, 'walk', 'surprised'], [70, 'guard', 'worried'], [145, 'guard', 'happy']])});
      break;
    case 'wadah':
      put('arza', A, {pace: 0.52, gaze: lf < 60 ? [WADAH[0], 0.55, WADAH[1]] : eggGaze,
        ...seq(lf, [[0, 'carry', 'happy'], [10, 'carryWalk', 'worried'], [165, 'carry', 'worried']])});
      put('dira', D, {pace: 0.8, gaze: lf < 100 ? eggGaze : [WADAH[0], 0.55, WADAH[1]],
        ...seq(lf, [[0, 'guard', 'happy'], [15, 'walk', 'happy'], [150, 'point', 'happy']])});
      break;
    case 'turunkan':
      put('arza', A, {pace: 0.55, gaze: eggGaze,
        ...seq(lf, [[0, 'carryWalk', 'worried'], [55, 'carry', 'worried'], [72, 'bend', 'worried'], [118, 'present', 'happy'], [135, 'idle', 'proud']])});
      put('dira', D, {pace: 0.8, gaze: eggGaze,
        ...seq(lf, [[0, 'point', 'happy'], [18, 'guard', 'worried'], [126, 'cheer', 'happy']])});
      break;
    case 'payoff':
      put('arza', A, {pace: 0.7, gaze: lf < 30 ? eggGaze : [D[0], 0.75, D[1]],
        ...seq(lf, [[0, 'idle', 'proud'], [30, 'tosArza', 'happy'], [72, 'idle', 'happy']])});
      put('dira', D, {pace: 0.7, gaze: lf < 34 ? eggGaze : [A[0], 0.75, A[1]],
        ...seq(lf, [[0, 'cheer', 'happy'], [14, 'idle', 'happy'], [36, 'tosDira', 'happy'], [76, 'idle', 'happy']])});
      break;
    case 'cta':
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy'], [6, 'wave', 'happy'], [72, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy'], [18, 'wave', 'happy'], [78, 'idle', 'happy']])});
      break;
  }
  return {
    people: P,
    carts: [{p: cart.p, ry: cart.ry, sc: CART_SC, fill: cart.fill, spin: cart.spin, wheels: 1, b1: 1, b2: 1}],
    extra: [], cars: [], meters: [],
    things: {}, clock: 11.5 + f / 30 / 240, nStoryCars: 0,
  };
}

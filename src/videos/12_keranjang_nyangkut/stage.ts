// STAGE: "Keranjang Nyangkut di Pintu" (43 dtk, 9 beat, audiens umum).
// Set: grocery front sudut samping arah HATS (kanan), siang day. Pintu
// x=0 z=4,12, ambang z~4,55, sign GROCERY x=-2,3 y=3,7 (sengaja di luar frame,
// sy kamera 0,21; tidak tampil terpotong), fasad HATS mulai x=4,1. Cart kit (sc 1,35) nyangkut
// diagonal di ambang: pusat (0,15, 4,62), ry=-1,35 (depan ke jalan,
// handle ke dalam toko). Pemain: Arza kuning (dorong dari dalam pintu),
// Dira hijau (temukan+tarik tali, buang ke bin), Amira ungu (tahan cart),
// tamu 'woman' gaun merah polkadot + cloche teal (terjebak di dalam,
// keluar sesudah cart jalan; diganti dari 'banker' fedora+suit yang
// mirip Goldman — siluet gaun+cloche dan warna merah beda jelas).
// Konflik fisik bergerak tiap beat: judder -> dorong gagal + tamu coba
// menyelinap -> tali ditemukan -> cart diangkat miring -> tali meregang
// lalu terlepas + cart melonjak -> cart meluncur keluar, tamu keluar ->
// tali dibuang -> payoff pintu bebas -> CTA. Payoff visual (beat jalan/
// buang) sebelum moral (beat payoff).
// Kontinuitas: posisi akhir beat = awal beat berikut semua karakter/prop;
// perpindahan pose walk/carryWalk/push; reaksi distagger 3-8 frame;
// tali terlepas lf135 beat lepas = 25,5 dtk pada kata "terlepas".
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
/** jalur multi-titik [frame, x, z]; smoothstep per segmen (berhenti alami di titik belok) */
const path = (lf: number, pts: [number, number, number][]): XZ => {
  if (lf <= pts[0][0]) return [pts[0][1], pts[0][2]];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [f0, x0, z0] = pts[i], [f1, x1, z1] = pts[i + 1];
    if (lf <= f1) return lerpXZ([x0, z0], [x1, z1], sm((lf - f0) / Math.max(1, f1 - f0)));
  }
  const last = pts[pts.length - 1];
  return [last[1], last[2]];
};

export const CART_SC = 1.35;
export const BIN: XZ = [2.02, 5.42];
const CART0: XZ = [0.15, 4.62];           // nyangkut di ambang pintu
const CART_LURCH: XZ = [0.20, 4.80];      // sesudah tali terlepas
const CART_PARK: XZ = [1.52, 5.48];        // parkir rapi arah HATS
const WHEEL: V3 = [0.40, 0.07, 4.83];     // roda depan kanan; tali digeser sedikit ke depan/atas roda agar lilitan terbaca, tidak tenggelam di lantai

// ---------- posisi karakter per beat (kontinuitas batas beat) ----------
function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nyangkut': return moveTo(lf, [-0.30, 4.02], [-0.28, 4.10], 8, 60);
    case 'dorong': return path(lf, [[0, -0.28, 4.10], [35, -0.27, 4.20], [58, -0.29, 4.08], [100, -0.27, 4.22], [140, -0.29, 4.08], [180, -0.29, 4.08]]);
    case 'tali': return [-0.29, 4.08];
    case 'angkat': return path(lf, [[0, -0.29, 4.08], [45, -0.70, 4.42], [85, -0.72, 5.10], [115, -0.25, 5.18], [180, -0.25, 5.18]]);
    case 'lepas': return path(lf, [[0, -0.25, 5.18], [142, -0.25, 5.18], [180, -0.42, 4.38]]);
    case 'jalan': return path(lf, [[0, -0.42, 4.38], [30, 0.08, 4.25], [80, 0.34, 4.45], [135, 0.72, 4.98], [150, 0.72, 4.98]]);
    case 'buang': return path(lf, [[0, 0.72, 4.98], [45, 0.78, 5.28], [150, 0.78, 5.32]]);
    case 'payoff': return moveTo(lf, [0.78, 5.32], [0.55, 5.70], 0, 45);
    case 'cta': return [0.55, 5.70];
    default: return [-0.30, 4.02];
  }
}
function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nyangkut': return moveTo(lf, [1.00, 5.52], [0.88, 5.16], 15, 65); // awal dirapatkan (hook detik pertama dekat, fix 2026-12-10)
    case 'dorong': return moveTo(lf, [0.88, 5.16], [0.80, 5.08], 25, 80);
    case 'tali': return moveTo(lf, [0.80, 5.08], [0.70, 4.98], 0, 40);
    case 'angkat': return moveTo(lf, [0.70, 4.98], [0.76, 5.04], 60, 120);
    case 'lepas': return path(lf, [[0, 0.76, 5.04], [20, 0.76, 5.04], [110, 0.92, 5.20], [135, 0.98, 5.26], [180, 0.98, 5.26]]);
    case 'jalan': return path(lf, [[0, 0.98, 5.26], [70, 1.22, 5.62], [135, 1.76, 6.06], [150, 1.76, 6.06]]);
    case 'buang': return path(lf, [[0, 1.76, 6.06], [35, 1.90, 6.04], [70, 1.84, 5.78], [150, 1.84, 5.78]]);
    case 'payoff': return moveTo(lf, [1.84, 5.78], [1.70, 6.02], 5, 55);
    case 'cta': return [1.70, 6.02];
    default: return [1.38, 5.38];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nyangkut': return moveTo(lf, [-0.80, 5.58], [-0.78, 5.24], 20, 70); // awal dirapatkan (hook detik pertama dekat, fix 2026-12-10)
    case 'dorong': return moveTo(lf, [-0.78, 5.24], [-0.64, 5.12], 35, 95);
    case 'tali': return moveTo(lf, [-0.64, 5.12], [-0.82, 5.28], 10, 70);
    case 'angkat': return moveTo(lf, [-0.82, 5.28], [-1.04, 4.88], 25, 85);
    case 'lepas': return path(lf, [[0, -0.86, 4.92], [135, -0.86, 4.92], [155, -0.88, 5.02], [180, -0.88, 5.02]]);
    case 'jalan': return moveTo(lf, [-1.0, 5.0], [-0.66, 5.48], 10, 80);
    case 'buang': return moveTo(lf, [-0.66, 5.48], [-0.20, 5.58], 15, 85);
    case 'payoff': return moveTo(lf, [-0.20, 5.58], [0.18, 5.78], 0, 45);
    case 'cta': return [0.18, 5.78];
    default: return [-1.08, 5.48];
  }
}
function guestPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'nyangkut': return moveTo(lf, [0.88, 3.72], [0.80, 3.94], 15, 75);
    case 'dorong': return path(lf, [[0, 0.80, 3.94], [60, 0.97, 4.22], [85, 0.97, 4.22], [130, 0.84, 3.92], [180, 0.84, 3.92]]);
    case 'tali': return moveTo(lf, [0.84, 3.92], [0.72, 4.06], 20, 90);
    case 'angkat': return moveTo(lf, [0.72, 4.06], [0.66, 3.86], 10, 70);
    case 'lepas': return path(lf, [[0, 0.66, 3.86], [135, 0.66, 3.86], [160, 0.70, 4.12], [180, 0.70, 4.12]]);
    case 'jalan': return path(lf, [[0, 0.70, 4.12], [80, 0.82, 4.32], [120, 0.86, 5.38], [150, 1.02, 5.72]]);
    case 'buang': return moveTo(lf, [1.02, 5.72], [1.18, 6.04], 10, 110);
    case 'payoff': return moveTo(lf, [1.18, 6.04], [1.02, 5.95], 0, 45);
    case 'cta': return [1.02, 5.95];
    default: return [0.88, 3.72];
  }
}

// ---------- keadaan cart (sumber tunggal stage + set) ----------
export type CartState = {p: V3; ry: number; tilt: number; spin: number; fill: number};
export function cartState(f: number): CartState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  let c: XZ = CART0, ry = -1.35, tilt = 0, spin = 0;
  switch (shot) {
    case 'nyangkut': {
      const j = Math.sin(lf * 0.9) * 0.015 * sm(lf / 12);
      c = [CART0[0] + j * 0.4, CART0[1] + j]; ry += Math.sin(lf * 0.9) * 0.02 * sm(lf / 12);
      break;
    }
    case 'dorong': {
      // getaran membesar pada dua dorongan (lf10-35, lf70-100), barang bergeser
      const pulse = Math.max(sm((lf - 8) / 10) * (1 - sm((lf - 38) / 14)), sm((lf - 68) / 10) * (1 - sm((lf - 102) / 14)));
      const j = Math.sin(lf * 1.1) * (0.008 + 0.026 * pulse);
      c = [CART0[0] + j * 0.5, CART0[1] + j + 0.02 * pulse]; ry += Math.sin(lf * 1.1) * 0.03 * pulse;
      break;
    }
    case 'tali': {
      const j = Math.sin(lf * 0.8) * 0.008;
      c = [CART0[0], CART0[1] + j]; ry += Math.sin(lf * 0.8) * 0.01;
      break;
    }
    case 'angkat':
      tilt = 0.17 * sm((lf - 88) / 62); // roda depan terangkat pelan-pelan
      break;
    case 'lepas': {
      if (lf < 135) {
        tilt = 0.17 + Math.sin(lf * 0.7) * 0.008; // menahan miring, tali meregang
      } else {
        const t = sm((lf - 135) / 20);
        tilt = 0.17 * (1 - t) + Math.sin((lf - 135) / 6) * 0.02 * Math.exp(-(lf - 135) / 18); // jatuh + settle
        c = lerpXZ(CART0, CART_LURCH, t); // melonjak maju saat terlepas
        spin = 2.5 * t;
      }
      break;
    }
    case 'jalan': {
      const t = sm((lf - 15) / 115);
      c = lerpXZ(CART_LURCH, CART_PARK, t);
      ry = lerp(-1.35, -0.5, t);
      spin = 2.5 + 12 * t;
      break;
    }
    case 'buang':
      c = CART_PARK; ry = lerp(-0.5, -0.38, sm((lf - 10) / 50)); spin = 14.5;
      break;
    default:
      c = CART_PARK; ry = -0.38; spin = 14.5;
  }
  return {p: [c[0], 0, c[1]], ry, tilt, spin, fill: 2};
}

// ---------- keadaan prop lain (sumber tunggal untuk set.tsx) ----------
export type PropState = {
  tali: V3; taliScale: number; taliStretch: number; taliWheel: number; // 0 di roda, 1 meregang ke tangan Dira
  bag: V3;          // kantong belanjaan tamu
  lidBounce: number; // tutup bin memantul sesudah ditepuk Dira
  orangeShift: number; // jeruk di keranjang bergeser saat didorong
};
const mix3 = (a: V3, b: V3, t: number, arc = 0.06): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * arc, lerp(a[2], b[2], t)];

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const D = diraPos(shot, lf), T = guestPos(shot, lf);
  const diraHands: V3 = [D[0] - 0.05, 0.45, D[1] + 0.28];
  const wheelUp: V3 = [WHEEL[0], WHEEL[1] + 0.14, WHEEL[2]]; // roda terangkat beat angkat/lepas

  let tali: V3 = WHEEL, taliScale = 1, taliStretch = 0, taliWheel = 1;
  switch (shot) {
    case 'angkat':
      tali = mix3(WHEEL, wheelUp, sm((lf - 88) / 62), 0);
      break;
    case 'lepas':
      if (lf < 135) {
        taliStretch = sm((lf - 20) / 115); taliWheel = 1 - sm((lf - 55) / 70);
        tali = mix3(wheelUp, [(wheelUp[0] + diraHands[0]) / 2, 0.22, (wheelUp[2] + diraHands[2]) / 2], taliStretch * 0.7, 0);
      } else {
        tali = mix3([(wheelUp[0] + diraHands[0]) / 2, 0.22, (wheelUp[2] + diraHands[2]) / 2], diraHands, sm((lf - 135) / 14), 0.05);
        taliWheel = 0; taliScale = 0.55; // gulungan di tangan, tidak sebesar lilitan di roda
      }
      break;
    case 'jalan':
      taliWheel = 0; tali = diraHands; taliScale = 0.55;
      break;
    case 'buang':
      taliWheel = 0; if (lf < 65) { tali = diraHands; taliScale = 0.55; }
      else if (lf < 83) tali = mix3(diraHands, [BIN[0], 0.68, BIN[1]], sm((lf - 65) / 18), 0.1);
      else { tali = [BIN[0], 0.38, BIN[1]]; taliScale = 0.7; } // di dalam bin, tertutup lid
      break;
    case 'payoff': case 'cta':
      taliWheel = 0; tali = [BIN[0], 0.38, BIN[1]]; taliScale = 0.7;
      break;
    default:
      tali = WHEEL;
  }

  let lidBounce = 0;
  if (shot === 'buang' && lf >= 90) lidBounce = Math.sin((lf - 90) / 5) * 0.035 * Math.exp(-(lf - 90) / 22);

  let orangeShift = 0;
  if (shot === 'dorong') orangeShift = Math.sin(lf * 0.55) * 0.03;
  else if (shot === 'lepas' && lf >= 135) orangeShift = Math.sin((lf - 135) / 5) * 0.04 * Math.exp(-(lf - 135) / 20);

  return {tali, taliScale, taliStretch, taliWheel, bag: [T[0] + 0.27, 0.38, T[1] + 0.2], lidBounce, orangeShift};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf),
        M = amiraPos(st.name, lf), T = guestPos(st.name, lf);
  const cart = cartState(f);
  const wheelGaze: V3 = [WHEEL[0], 0.12, WHEEL[2]];
  const cartGaze: V3 = [cart.p[0], 0.55, cart.p[2]];
  const holdCart = {p: cart.p, ry: cart.ry, sc: CART_SC, id: 0, k: 1};

  switch (st.name) {
    case 'nyangkut':
      put('arza', A, {pace: 1.5, gaze: wheelGaze, hold: holdCart,
        ...seq(lf, [[0, 'push', 'surprised'], [45, 'push', 'worried']])});
      put('dira', D, {pace: 1.5, gaze: cartGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [14, 'idle', 'surprised'], [20, 'walk', 'worried'], [80, 'guard', 'worried']])});
      put('amira', M, {pace: 1.5, gaze: cartGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [20, 'idle', 'surprised'], [28, 'walk', 'worried'], [85, 'guard', 'worried']])});
      put('woman', T, {pace: 1.3, gaze: cartGaze,
        ...seq(lf, [[0, 'idle', 'listen'], [15, 'walk', 'worried'], [75, 'guard', 'worried']])});
      break;
    case 'dorong':
      put('arza', A, {pace: 1.7, gaze: wheelGaze, hold: holdCart, sweat: lf > 60,
        ...seq(lf, [[0, 'push', 'worried'], [140, 'push', 'tired']])});
      put('dira', D, {pace: 1.4, gaze: wheelGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [30, 'walk', 'worried'], [90, 'guard', 'worried']])});
      put('amira', M, {pace: 1.4, gaze: cartGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [40, 'walk', 'worried'], [110, 'guard', 'worried']])});
      put('woman', T, {pace: 1.4, gaze: cartGaze, view: 'front',
        ...seq(lf, [[0, 'guard', 'worried'], [5, 'walk', 'worried'], [60, 'stepFreeze', 'surprised'], [85, 'walk', 'worried'], [130, 'guard', 'worried']])});
      break;
    case 'tali':
      put('arza', A, {pace: 1.4, gaze: wheelGaze, hold: holdCart,
        ...seq(lf, [[0, 'push', 'tired'], [70, 'push', 'listen']])});
      put('dira', D, {pace: 1.5, gaze: wheelGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [38, 'bend', 'listen'], [82, 'point', 'surprised'], [128, 'bend', 'listen']])});
      put('amira', M, {pace: 1.4, gaze: lf < 95 ? cartGaze : wheelGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [10, 'walk', 'worried'], [70, 'guard', 'worried'], [102, 'guard', 'surprised']])});
      put('woman', T, {pace: 1.3, gaze: wheelGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [20, 'walk', 'listen'], [90, 'idle', 'listen']])});
      break;
    case 'angkat':
      put('arza', A, {pace: 1.6, gaze: lf < 85 ? cartGaze : wheelGaze,
        ...seq(lf, [[0, 'walk', 'listen'], [82, 'bend', 'worried'], [112, 'carry', 'worried']])});
      put('dira', D, {pace: 1.3, gaze: wheelGaze,
        ...seq(lf, [[0, 'bend', 'listen'], [60, 'bend', 'worried']])});
      put('amira', M, {pace: 1.4, gaze: cartGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [32, 'walk', 'worried'], [95, 'guard', 'worried']])});
      put('woman', T, {pace: 1.3, gaze: cartGaze,
        ...seq(lf, [[0, 'idle', 'listen'], [10, 'walk', 'listen'], [70, 'guard', 'listen']])});
      break;
    case 'lepas':
      put('arza', A, {pace: 1.6, gaze: wheelGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [135, 'guard', 'surprised'], [142, 'walk', 'happy']])});
      put('dira', D, {pace: 1.5, gaze: wheelGaze,
        ...seq(lf, [[0, 'bend', 'worried'], [20, 'pull', 'worried'], [135, 'carry', 'surprised'], [150, 'carry', 'happy']])});
      put('amira', M, {pace: 1.4, gaze: lf < 135 ? cartGaze : wheelGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [140, 'guard', 'surprised'], [158, 'idle', 'happy']])});
      put('woman', T, {pace: 1.4, gaze: cartGaze,
        ...seq(lf, [[0, 'guard', 'listen'], [142, 'idle', 'surprised'], [150, 'walk', 'happy'], [180, 'idle', 'happy']])});
      break;
    case 'jalan':
      put('arza', A, {pace: 1.6, gaze: cartGaze, hold: lf >= 28 ? holdCart : undefined,
        ...seq(lf, [[0, 'walk', 'happy'], [28, 'push', 'happy'], [135, 'idle', 'proud']])});
      put('dira', D, {pace: 1.5, gaze: cartGaze,
        ...seq(lf, [[0, 'carryWalk', 'happy'], [135, 'carry', 'happy']])});
      put('amira', M, {pace: 1.5, gaze: [T[0], 1.0, T[1]],
        ...seq(lf, [[0, 'idle', 'happy'], [10, 'walk', 'happy'], [80, 'wave', 'happy'], [120, 'idle', 'happy']])});
      put('woman', T, {pace: 1.5, gaze: lf < 55 ? cartGaze : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [125, 'idle', 'happy']])});
      break;
    case 'buang':
      put('arza', A, {pace: 1.3, gaze: cartGaze,
        ...seq(lf, [[0, 'push', 'happy'], [45, 'idle', 'proud']])});
      put('dira', D, {pace: 1.5, gaze: [BIN[0], 0.6, BIN[1]],
        ...seq(lf, [[0, 'carryWalk', 'happy'], [58, 'carry', 'happy'], [63, 'present', 'happy'], [84, 'bend', 'happy'], [108, 'idle', 'proud']])});
      put('amira', M, {pace: 1.4, gaze: [T[0], 1.0, T[1]],
        ...seq(lf, [[0, 'idle', 'happy'], [15, 'walk', 'happy'], [85, 'wave', 'happy'], [125, 'idle', 'happy']])});
      put('woman', T, {pace: 1.5, gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [10, 'walk', 'happy'], [110, 'idle', 'happy']])});
      break;
    case 'payoff':
      put('arza', A, {pace: 1.3, gaze: lf < 40 ? [0, 1.2, 4.2] : 'cam',
        ...seq(lf, [[0, 'walk', 'proud'], [45, 'cheer', 'proud']])});
      put('dira', D, {pace: 1.3, gaze: lf < 48 ? [0, 1.2, 4.2] : 'cam',
        ...seq(lf, [[0, 'idle', 'proud'], [5, 'walk', 'happy'], [58, 'cheer', 'happy']])});
      put('amira', M, {pace: 1.3, gaze: lf < 44 ? [0, 1.2, 4.2] : 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [52, 'cheer', 'happy']])});
      put('woman', T, {pace: 1.3, gaze: 'cam',
        ...seq(lf, [[0, 'walk', 'happy'], [45, 'idle', 'happy']])});
      break;
    case 'cta':
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'cheer', 'proud'], [6, 'wave', 'happy'], [72, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam', ...seq(lf, [[0, 'cheer', 'happy'], [18, 'wave', 'happy'], [78, 'idle', 'happy']])});
      put('amira', M, {gaze: 'cam', ...seq(lf, [[0, 'cheer', 'happy'], [12, 'wave', 'happy'], [75, 'idle', 'happy']])});
      put('woman', T, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy'], [30, 'wave', 'happy'], [82, 'idle', 'happy']])});
      break;
  }
  return {
    people: P,
    carts: [{p: cart.p, ry: cart.ry, sc: CART_SC, fill: cart.fill, spin: cart.spin, wheels: 1, b1: 1, b2: 1}],
    extra: [], cars: [], meters: [],
    things: {}, clock: 11.5 + f / 30 / 240, nStoryCars: 0, // siang ~11.30
  };
}

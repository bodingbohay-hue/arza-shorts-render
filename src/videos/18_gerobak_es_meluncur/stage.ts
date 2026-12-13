// STAGE: "Gerobak Esnya Meluncur Sendiri, Kejar!" (40 dtk, 9 beat,
// audiens umum). Naskah final 2026-12-13 verbatim. Set jalan turunan
// siang depan DINER (custom, bukan Town kit datar): jalan menurun ke
// barat (-x, kemiringan 14%) dari x~+6, lembah x=-12, lalu tanjakan
// kecil 11% ke pasar/antrean di barat. Gerobak es prop besar meluncur
// -x, Arza (kuning+topi biru) + Dira (hijau+cloche hijau) mengejar.
// Pemain naskah cuma Arza+Dira; figuran pasar 3 dewasa rig (minggir
// beat pasar) + antrean 4 anak figuran custom di set.tsx (warna
// redup, tidak mengalahkan kuning/hijau). Kontinuitas posisi akhir
// beat = awal beat berikut di semua beat (CTA tanpa teleport).
// Kaki semua orang di permukaan miring: p[1] = slopeY(x) (+ lompat
// Dira beat es). Gate FLOOR engine mengasumsi lantai datar y=0,
// jadi di-waive per shot di solids.ts dengan alasan ini; audit
// kaki-vs-permukaan dilakukan numerik terpisah.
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
/** glide: hampir kecepatan konstan, ease lembut di ujung (kejar-kejaran
 *  tidak berhenti di batas beat seperti smoothstep penuh). */
const glide = (lf: number, a: XZ, b: XZ, lf0: number, lf1: number): XZ => {
  if (lf <= lf0) return a;
  if (lf >= lf1) return b;
  const u = (lf - lf0) / (lf1 - lf0);
  return lerpXZ(a, b, u - Math.sin(2 * Math.PI * u) / (2 * Math.PI) * 0.35);
};
const moveTo = (lf: number, a: XZ, b: XZ, lf0: number, lf1: number): XZ => {
  if (lf <= lf0) return a;
  if (lf >= lf1) return b;
  return lerpXZ(a, b, sm((lf - lf0) / (lf1 - lf0)));
};
const mix3 = (a: V3, b: V3, t: number, arc = 0): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * arc, lerp(a[2], b[2], t)];

/** permukaan jalan: turunan 14% ke barat sampai lembah x=-12 (y=0),
 *  tanjakan 11% sesudahnya (PROOF FIX 2 2026-12-13: dulu 9%/8%,
 *  turunan terbaca halus; dinaikkan + marka panah di set.tsx).
 *  Dipakai kaki, gerobak, set, prop. */
export const slopeY = (x: number): number => x >= -12 ? 0.14 * (x + 12) : 0.11 * (-12 - x);
export const slopePitch = (x: number): number => {
  // pitch gerobak/set mengikuti kemiringan, dibaur di sekitar lembah
  const k = sm((x + 13.5) / 3);
  return lerp(-Math.atan(0.11), Math.atan(0.14), k);
};

// ---------- gerobak: jalur kontinu per frame global ----------
const CART_KEYS: [number, number, number][] = [ // [frame, x, z]
  [0, 2.4, 10.6], [90, 0.7, 10.6], [240, -3.3, 10.6], [390, -7.1, 10.6],
  [540, -10.5, 10.75], [690, -14.6, 11.9], [810, -17.4, 12.1], [1200, -17.4, 12.1],
];
function rawCart(f: number): XZ {
  if (f <= 0) return [CART_KEYS[0][1], CART_KEYS[0][2]];
  for (let i = 1; i < CART_KEYS.length; i++) {
    const [f1, x1, z1] = CART_KEYS[i], [f0, x0, z0] = CART_KEYS[i - 1];
    if (f <= f1) {
      let u = (f - f0) / (f1 - f0);
      if (f0 === 690) u = 1 - Math.pow(1 - u, 2.2);        // berhenti: deselerasi tanjakan
      else if (f0 === 0) u = u * u * 0.35 + u * 0.65;      // hook: mulai meluncur
      return [lerp(x0, x1, u), lerp(z0, z1, sm(u))];
    }
  }
  const k = CART_KEYS[CART_KEYS.length - 1];
  return [k[1], k[2]];
}
/** posisi gerobak terhaluskan +-6 frame (kecepatan tidak patah di batas beat) */
export function cartPos(f: number): XZ {
  let x = 0, z = 0, n = 0;
  for (let d = -6; d <= 6; d += 3) { const p = rawCart(f + d); x += p[0]; z += p[1]; n++; }
  return [x / n, z / n];
}
export const CART_STOP: XZ = [-17.4, 12.1];
/** antrean anak figuran (custom di set.tsx): kepala antrean timur,
 *  memanjang ke barat di trotoar jauh, menghadap gerobak/kamera. */
// PROOF FIX 2026-12-13 (cek visual pain): antrean dirapatkan +
// didekatkan ke gerobak berhenti (dulu x-18,7..-20,5 z9,4, klaster
// payoff terlalu menyebar -> kamera jauh, payoff terbaca wide).
// Sekarang kepala antrean 1,6 m diagonal dari ujung depan gerobak,
// jarak antar anak 0,52 m, sedikit lebih besar supaya es terbaca.
export const QUEUE: {x: number; z: number; col: string; hat: string; sc: number; seed: number}[] = [
  {x: -18.45, z: 10.55, col: '#b56a7a', hat: '#7a3b4a', sc: 0.55, seed: 1},
  {x: -18.91, z: 10.32, col: '#6a7fb5', hat: '#3a4a7a', sc: 0.52, seed: 2},
  {x: -19.37, z: 10.55, col: '#9a7ab5', hat: '#5a3a7a', sc: 0.57, seed: 3},
  {x: -19.83, z: 10.32, col: '#b58a5a', hat: '#7a4a2a', sc: 0.5, seed: 4},
];
export const queueHand = (i: number): V3 => {
  const q = QUEUE[i], s = q.sc / 0.62;
  // telapak tangan kanan figuran antrean sesudah terima es
  // (lengan rotasi z 0,95 di set.tsx QueueKid, dihitung dari rig:
  // bahu [0,2;0,66] + tangan [0;-0,37] terotasi, lalu yaw +0,42:
  // tangan di sisi kamera (selatan) supaya es tidak ketutup badan
  return [q.x + 0.46 * s, slopeY(q.x) + 0.13 + 0.45 * s, q.z - 0.2 * s];
};
/** telapak tangan kanan saat melambai (moral/CTA, rotasi z -2,45) */
export const queueWaveHand = (i: number, f: number): V3 => {
  const q = QUEUE[i], s = q.sc / 0.62;
  const wave = Math.sin(f / 4.2 + q.seed * 1.6);
  const bounce = Math.abs(Math.sin(f / 6.5 + q.seed * 1.9)) * 0.055;
  return [q.x + (-0.04 + wave * 0.13) * s, slopeY(q.x) + 0.13 + bounce + 0.95 * s, q.z + 0.02 * s];
};

function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return glide(lf, [3.55, 11.5], [2.05, 11.55], 0, 90);
    case 'kejar': return glide(lf, [2.05, 11.55], [-1.15, 12.1], 0, 150);
    case 'es':
      if (lf < 92) return glide(lf, [-1.15, 12.1], [-3.85, 12.85], 0, 92); // v2: geser selatan supaya wajah tidak ketutup Dira (OCCL)
      if (lf < 126) return glide(lf, [-3.85, 12.85], [-4.1, 12.8], 92, 126); // terpeleset es
      return glide(lf, [-4.1, 12.8], [-4.75, 12.1], 126, 150);
    // PROOF FIX 2: Arza mendekat ke jalur gerobak/Dira (z12,1 -> 11,0)
    // supaya klaster rem rapat dan Dira terbaca lebih besar.
    case 'rem': return lf < 60 ? glide(lf, [-4.75, 12.1], [-6.35, 11.2], 0, 60) : glide(lf, [-6.35, 11.2], [-8.15, 11.0], 60, 150);
    case 'pasar': return glide(lf, [-8.15, 11.0], [-12.3, 12.2], 0, 150);
    case 'berhenti': return glide(lf, [-12.3, 12.2], [-15.55, 12.4], 0, 108);
    // proof fix: Arza merapat ke sisi kamera gerobak (klaster rapat)
    case 'payoff': return moveTo(lf, [-15.55, 12.4], [-16.55, 10.55], 0, 45);
    case 'moral': return [-16.55, 10.55];
    case 'cta': return moveTo(lf, [-16.55, 10.55], [-16.7, 10.35], 0, 30);
    default: return [3.55, 9.7];
  }
}
function diraPos(shot: string, lf: number, f: number): XZ {
  switch (shot) {
    case 'hook': return glide(lf, [3.9, 10.15], [2.2, 10.1], 0, 90);
    case 'kejar': return glide(lf, [2.2, 10.1], [-0.35, 9.0], 0, 150);
    case 'es': return glide(lf, [-0.35, 9.0], [-5.35, 9.05], 0, 150);
    case 'rem': {
      if (lf < 30) return glide(lf, [-5.35, 9.05], [-7.05, 10.0], 0, 30);
      // PROOF FIX 2: Dira lebih ke timur-selatan gerobak, badan tidak
      // menutupi tuas; telapak lengan pull (ke belakang/timur) jatuh
      // tepat di grip tuas yang digeser ke sisi kamera.
      if (lf < 105) { const c = cartPos(f); const drag: XZ = [c[0] + 0.88, c[1] - 0.92];
        return lf < 45 ? lerpXZ([-7.05, 10.0], drag, sm((lf - 30) / 15)) : drag; } // terseret pegang rem
      if (lf < 150) return glide(lf, [-8.6, 9.95], [-8.7, 10.1], 105, 150);   // rem lepas, terhuyung mundur
      return [-8.7, 10.1];
    }
    case 'pasar': return glide(lf, [-8.7, 10.1], [-13.6, 10.6], 0, 150);
    case 'berhenti': return glide(lf, [-13.6, 10.6], [-15.95, 10.9], 0, 108);
    // proof fix: Dira di ujung depan sisi kamera, 0,6 m dari kepala antrean
    case 'payoff': return glide(lf, [-15.95, 10.9], [-18.2, 10.8], 0, 55);
    case 'moral': return moveTo(lf, [-18.2, 10.8], [-17.9, 10.8], 0, 35);
    case 'cta': return moveTo(lf, [-17.9, 10.8], [-17.75, 10.55], 0, 30);
    default: return [4.45, 11.5];
  }
}
/** figuran pasar dewasa: diam di lapak sampai beat pasar, lalu minggir. */
function marketPos(who: string, shot: string, lf: number): XZ {
  const home: Record<string, XZ> = {woman: [-13.2, 14.0], shopper: [-10.2, 14.0], man: [-16.9, 14.0]}; // FIX4 man ujung barat lapak, keluar frame pasar penuh (EDGE)
  const aside: Record<string, XZ> = {woman: [-12.35, 14.45], // FIX4 minggir barat-selatan meja, wajah utuh di frame pasar
     shopper: [-9.25, 14.3], man: [-17.7, 14.9]};
  const far: Record<string, XZ> = {woman: [-13.2, 15.65], shopper: [-10.2, 15.65], man: [-15.6, 15.65]}; // FIX4 man far ujung timur lapak, keluar frame payoff penuh (EDGE)
  if (shot === 'pasar') return moveTo(lf, home[who], aside[who], 35, 95);
  // FIX4: mid woman timur meja (jalan berhenti tidak motong meja lapak)
  const mid: Record<string, XZ> = {woman: [-11.8, 15.65], shopper: [-9.2, 15.65], man: [-17.2, 15.65]};
  const walkT: Record<string, [number, number, number]> = {woman: [5, 50, 105], shopper: [28, 78, 118], man: [0, 45, 100]};
  if (shot === 'berhenti') { const [t0, t1, t2] = walkT[who];
    return lf < t1 ? glide(lf, aside[who], mid[who], t0, t1) : glide(lf, mid[who], far[who], t1, t2); }
  const order = ['hook', 'kejar', 'es', 'rem', 'pasar', 'berhenti', 'payoff', 'moral', 'cta'];
  return order.indexOf(shot) < 4 ? home[who] : far[who];
}

export type IceState = {pos: V3; rot: V3; col: string; visible: boolean};
export type PropState = {
  cart: XZ; cartY: number; yaw: number; pitch: number; speed: number;
  wheelSpin: number; lidOpen: number; rackCount: number; pileK: number;
  leverPull: number; lever: IceState; falling: IceState[]; payoffIce: IceState[];
  umbrellaWobble: number; bellWobble: number;
};
const ICE_COLS = ['#e86a8a', '#5ab5d6', '#f2a03d', '#9a6ad6', '#e84a4a', '#4ab58a', '#f2d24a'];
/** es jatuh beat es: [frame global spawn, z lane, warna] */
const FALLS: [number, number, number][] = [
  [258, 10.9, 0], [288, 9.05, 1], [318, 12.15, 2], [348, 10.8, 3], [372, 11.2, 4],
];
export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const cart = cartPos(f), cartY = slopeY(cart[0]);
  const ahead = cartPos(f + 4), behind = cartPos(f - 4);
  const speed = Math.hypot(ahead[0] - behind[0], ahead[1] - behind[1]) / 8 * 30;
  // yaw: belok ke arah pasar (depan gerobak ke barat-laut) beat pasar
  let yaw = 0;
  if (shot === 'pasar') yaw = 0.38 * sm(lf / 90);
  else if (shot === 'berhenti') yaw = lerp(0.38, 0.14, sm(lf / 100));
  else if (['payoff', 'moral', 'cta'].includes(shot)) yaw = 0.14;
  // jarak tempuh kumulatif aproksimasi untuk putaran roda (deterministik)
  let dist = 0, prev = cartPos(0);
  for (let g = 15; g <= Math.min(f, 810); g += 15) { const p = cartPos(g); dist += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; }
  if (f > 0 && f < 810) { const p = cartPos(f); dist += Math.hypot(p[0] - prev[0], p[1] - prev[1]); }
  // tutup gerobak dibuka Dira beat payoff
  const lidOpen = shot === 'payoff' ? sm((lf - 18) / 34) : ['moral', 'cta'].includes(shot) ? 1 : 0;
  // rak es: 7 -> jatuh 5 beat es (2 dari rak + sisanya dari dalam), payoff 4 ke antrean -> kosong
  let rackCount = 7;
  if (f >= 258) rackCount = 6;
  if (f >= 288) rackCount = 5;
  if (shot === 'payoff') rackCount = Math.max(0, 5 - Math.floor(Math.max(0, lf - 30) / 28) - (lf >= 30 ? 1 : 0));
  if (['moral', 'cta'].includes(shot)) rackCount = 0;
  const pileK = shot === 'payoff' ? 1 - sm((lf - 25) / 110) : ['moral', 'cta'].includes(shot) ? 0 : 1;
  // tuas rem: ditarik Dira lf45-105 beat rem, lalu lepas & jatuh
  const leverPull = shot === 'rem' ? sm((lf - 45) / 55) : 0;
  let lever: IceState;
  if (shot === 'rem' && lf >= 105) {
    const t = cl((lf - 105) / 26), c105 = cartPos(SHOT_START.rem + 105);
    const from: V3 = [c105[0] + 0.82, slopeY(c105[0]) + 0.66, c105[1] - 0.74];
    const to: V3 = [-9.35, slopeY(-9.35) + 0.07, 9.85];
    lever = {pos: mix3(from, to, t * t, 0.12), rot: [0.4 + t * 2.4, 0.3, 0.9 * t], col: '#c83a2e', visible: true};
  } else if (['pasar', 'berhenti', 'payoff', 'moral', 'cta'].includes(shot)) {
    lever = {pos: [-9.35, slopeY(-9.35) + 0.07, 9.85], rot: [2.8, 0.3, 0.9], col: '#c83a2e', visible: true};
  } else {
    // PROOF FIX 2: tuas di sisi kamera (z-0,74, di luar badan gerobak
    // z-0,46) + lebih timur, grip merah terbaca dan dekat telapak Dira.
    lever = {pos: [cart[0] + 0.48, cartY + 0.22, cart[1] - 1.0], rot: [0, 0, -0.35 - leverPull * 0.35], col: '#c83a2e', visible: true};
  }
  // es berjatuhan: meluncur dari atas gerobak, memantul, menggelinding, diam di jalan
  const falling: IceState[] = FALLS.map(([f0, z, ci], i) => {
    if (f < f0) return {pos: [0, -5, 0], rot: [0, 0, 0], col: ICE_COLS[ci], visible: false};
    const c0 = cartPos(f0);
    const from: V3 = [c0[0] + 0.45, slopeY(c0[0]) + 1.32, c0[1] + (z - 10.6) * 0.4];
    const landX = c0[0] + 1.15 + i * 0.12;
    const to: V3 = [landX, slopeY(landX) + 0.1, z];
    const t = cl((f - f0) / 30);
    if (t < 1) return {pos: mix3(from, to, t, 0.22), rot: [t * 3.2, i * 0.7, t * 1.8], col: ICE_COLS[ci], visible: true};
    const roll = Math.min(0.55, (f - f0 - 30) / 90 * 0.55); // menggelinding menuruni jalan
    const rx = landX - roll;
    return {pos: [rx, slopeY(rx) + 0.1 + Math.abs(Math.sin((f - f0) / 6)) * 0.03 * Math.max(0, 1 - (f - f0 - 30) / 60), z],
      rot: [3.2 + roll * 4, i * 0.7, 1.8], col: ICE_COLS[ci], visible: true};
  });
  // es payoff: dari dalam gerobak ke telapak antrean, satu-satu.
  // Proof fix: es diperbesar (skala 1,55 di set.tsx) supaya terbaca
  // di ukuran Shorts; origin es = tengah badan, stik menjulur
  // 0,255*1,55=0,40 di bawah origin, jadi origin ditaruh 0,30 di
  // atas telapak -> stik menembus telapak (grip tanpa jari, jujur).
  // Moral/CTA anak melambai pakai tangan yang sama: es mengikuti
  // telapak melambai (dulu es melayang di dada saat tangan naik),
  // dibaur 20 frame pertama moral supaya tidak teleport.
  const payoffIce: IceState[] = QUEUE.map((q, i) => {
    const start = SHOT_START.payoff + 34 + i * 28;
    const hand = queueHand(i);
    const held: V3 = [hand[0], hand[1] + 0.26, hand[2]];
    if (f < start) return {pos: [0, -5, 0], rot: [0, 0, 0], col: ICE_COLS[(i + 2) % 7], visible: false};
    const from: V3 = [CART_STOP[0] - 0.2, slopeY(CART_STOP[0]) + 1.18, CART_STOP[1] + 0.1];
    const t = cl((f - start) / 24);
    if (t < 1) return {pos: mix3(from, held, sm(t), 0.34), rot: [lerp(0.5, 0.12, t), 0.2, lerp(0.6, 0.1, t)], col: ICE_COLS[(i + 2) % 7], visible: true};
    if (['moral', 'cta'].includes(shot)) {
      const wh = queueWaveHand(i, f);
      const waved: V3 = [wh[0], wh[1] + 0.26, wh[2]];
      const k = shot === 'moral' ? sm(lf / 20) : 1;
      return {pos: mix3(held, waved, k), rot: [0.12, 0.2, 0.1 + Math.sin(f / 4.2 + q.seed * 1.6) * 0.18 * k], col: ICE_COLS[(i + 2) % 7], visible: true};
    }
    return {pos: held, rot: [0.12, 0.2, 0.1], col: ICE_COLS[(i + 2) % 7], visible: true};
  });
  const umbrellaWobble = shot === 'pasar' ? Math.sin(lf / 4.2) * 0.09 * sm(lf / 40) : Math.sin(f / 9) * 0.02 * Math.min(1, speed);
  return {
    cart, cartY, yaw, pitch: slopePitch(cart[0]), speed,
    wheelSpin: dist / 0.42, lidOpen, rackCount, pileK,
    leverPull, lever, falling, payoffIce, umbrellaWobble,
    bellWobble: Math.sin(f / 2.6) * 0.35 * Math.min(1, speed * 1.6),
  };
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>, yOff = 0) =>
    P.push({p: [p[0], slopeY(p[0]) + yOff, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), D = diraPos(st.name, lf, f);
  const ps = propState(f);
  const cartGaze: V3 = [ps.cart[0], ps.cartY + 1.05, ps.cart[1]];
  const queueGaze: V3 = [-19.4, slopeY(-19.4) + 0.75, 10.45];
  // lompatan Dira melewati es jatuh (beat es lf68-98)
  const diraJump = st.name === 'es' && lf >= 68 && lf <= 98
    ? Math.sin((lf - 68) / 30 * Math.PI) * 0.34 : 0;
  // FIX v2 (kritik user 2026-12-13): gerak dunia -x terproyeksi ke
  // KANAN frame kamera az~132-160, jadi profil lari wajib dir:+1
  // (muka/badan menghadap gerobak di kanan). dir:-1 lama membuat
  // muka menghadap belakang/kiri walau lari mengejar ke kanan.
  switch (st.name) {
    case 'hook':
      put('arza', A, {pace: 2.3, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'push', 'surprised']])});
      put('dira', D, {pace: 2.2, view: 'side', dir: 1, gaze: cartGaze,
        ...seq(lf, [[0, 'walk', 'surprised']])});
      break;
    case 'kejar':
      put('arza', A, {pace: 2.5, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried']])});
      put('dira', D, {pace: 2.5, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried']])});
      break;
    case 'es':
      put('arza', A, {pace: 2.4, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried'], [92, 'stepFreeze', 'surprised'], [126, 'walk', 'worried']])});
      put('dira', D, {pace: 2.5, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried'], [68, 'bounce', 'surprised'], [98, 'walk', 'worried']])}, diraJump);
      break;
    case 'rem':
      put('arza', A, {pace: 2.4, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried'], [104, 'point', 'surprised'], [128, 'walk', 'worried']])});
      put('dira', D, {pace: lf < 105 ? 2.5 : 1.6, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried'], [42, 'pull', 'worried'], [105, 'stepFreeze', 'surprised'], [132, 'walk', 'worried']])});
      break;
    case 'pasar':
      put('arza', A, {pace: 2.4, view: 'side', dir: 1, gaze: cartGaze, sweat: true, talk: lf >= 55 && lf < 125,
        ...seq(lf, [[0, 'walk', 'worried'], [52, 'point', 'surprised'], [126, 'walk', 'worried']])});
      put('dira', D, {pace: 2.4, view: 'side', dir: 1, gaze: cartGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried']])});
      break;
    case 'berhenti':
      put('arza', A, {pace: 1.9, view: 'side', dir: 1, gaze: lf < 80 ? cartGaze : queueGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried'], [96, 'tired', 'tired']])});
      put('dira', D, {pace: 1.9, view: 'side', dir: 1, gaze: lf < 80 ? cartGaze : queueGaze, sweat: true,
        ...seq(lf, [[0, 'walk', 'worried'], [100, 'tired', 'surprised']])});
      break;
    case 'payoff':
      put('arza', A, {gaze: queueGaze,
        ...seq(lf, [[0, 'tired', 'tired'], [42, 'present', 'happy']])});
      put('dira', D, {pace: 1.7, ...(lf < 52 ? {view: 'side' as const, dir: 1 as const} : {}), gaze: lf < 55 ? cartGaze : queueGaze,
        ...seq(lf, [[0, 'walk', 'surprised'], [52, 'present', 'happy']])});
      break;
    case 'moral':
      put('arza', A, {gaze: [D[0], slopeY(D[0]) + 0.8, D[1]],
        ...seq(lf, [[0, 'present', 'happy'], [26, 'bounce', 'grin'], [78, 'idle', 'happy']])});
      put('dira', D, {gaze: [A[0], slopeY(A[0]) + 0.8, A[1]],
        ...seq(lf, [[0, 'present', 'happy'], [34, 'bounce', 'grin'], [84, 'idle', 'happy']])});
      break;
    case 'cta':
      put('arza', A, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [14, 'wave', 'happy'], [80, 'idle', 'happy']])});
      put('dira', D, {gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy'], [30, 'wave', 'happy'], [86, 'idle', 'happy']])});
      break;
  }
  // figuran pasar (urutan roster tetap semua beat demi velocities)
  const marketExpr = st.name === 'pasar' ? 'surprised' as const : ['moral', 'cta', 'payoff'].includes(st.name) ? 'happy' as const : 'listen' as const;
  for (const who of ['woman', 'shopper', 'man'] as const) {
    const p = marketPos(who, st.name, lf);
    put(who, p, {pace: 2.3, view: 'side', dir: -1, gaze: cartGaze, bg: !['pasar', 'berhenti'].includes(st.name),
      ...seq(lf, st.name === 'pasar'
        ? [[0, 'idle', 'listen'], [32, 'guard', 'surprised'], [92, 'idle', 'surprised']]
        : st.name === 'berhenti' ? [[0, 'walk', 'surprised'], [112, 'idle', 'happy']]
        : [[0, 'idle', marketExpr]])});
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 12.1 + f / 30 / 240, nStoryCars: 0};
}

// STAGE: "Kopernya Nggak Mau Tutup, Isinya Mental Semua!"
// (36 dtk, 8 beat, audiens umum). Teras rumah sore: koper merah
// BESAR kepenuhan baju+bantal, Arza duduk di tutup yang menganga,
// ditekan bertiga baju menyembul, tutup mental bantal+baju
// terlontar Arza terjungkal, duduk berdua kaus kaki menyembul,
// Goldman (resolver) keluarkan bantal besar + ikat tali
// pengikat (terlihat sejak hook di lantai kanan), terkunci,
// payoff Arza angkat koper satu tangan jempol ke Goldman,
// Amira pegang bantal. Dira tidak tampil.
// FACE-DIRECTION GATE (user 2026-12-13): beat bergerak
// muka+badan profil ngadep koper/celah/tali/bantal, frontal
// HANYA CTA melambai berhenti. Sub-gerak tiap 2-3 dtk: tutup
// memantul/bergetar, baju menyembul, kaus kaki bergoyang,
// tali ditarik, bantal dipindah.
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

export const CASE_Z = 5.75;
export const POP_T = 9.35;          // tutup mental
export const GAP: V3 = [0, 0.82, 6.12];        // celah depan koper
export const STRAP_COIL: V3 = [1.42, 0.08, 6.62]; // tali sejak hook

/** sudut tutup koper (rad, + = depan terangkat menganga) */
export function lidAngle(t: number): number {
  if (t < 4) return 0.50 + 0.045 * Math.sin(t * 8.8);                       // Arza memantul di tutup
  if (t < 9) return lerp(0.50, 0.31, sm((t - 4) / 1.2))                     // ditekan bertiga
    + 0.035 * Math.sin(t * 9) + 0.09 * sm((t - 8.4) / 0.6);                 // berderit mau mental
  if (t < POP_T) return 0.40 - 0.08 * sm((t - 9) / 0.35);                   // antisipasi
  if (t < 9.75) { const k = cl((t - POP_T) / 0.4); return lerp(0.32, 1.14, 1 - Math.pow(1 - k, 3)); } // MENTAL
  if (t < 14) return 1.04 + 0.05 * Math.sin((t - 9.75) * 7) * Math.exp(-(t - 9.75) * 1.2);
  if (t < 15.4) return lerp(1.04, 0.44, sm((t - 14.1) / 1.3));              // didudukin berdua
  if (t < 19) return 0.44 + 0.028 * Math.sin(t * 24) + 0.015 * Math.sin(t * 9); // bergetar
  if (t < 19.9) return lerp(0.44, 0.78, sm((t - 19) / 0.9));                // mereka turun, tutup memegas
  if (t < 21.2) return lerp(0.78, 0.62, sm((t - 19.9) / 1.3));              // bantal dikeluarkan
  if (t < 23.3) return lerp(0.62, 0.015, sm((t - 21.2) / 2.1));             // diikat tali, turun rapat
  if (t < 24) return Math.max(0, 0.015 + 0.035 * Math.sin((t - 23.3) * 18) * Math.exp(-(t - 23.3) * 4)); // klik
  if (t > 25.3 && t < 26.2) return 0.012 * Math.abs(Math.sin((t - 25.3) * 10)) * (1 - (t - 25.3) / 0.9); // ditepuk
  return 0;
}
/** p.y pemain duduk di atas tutup (permukaan tutup - 0,30) */
const seatP = (t: number): number => {
  const a = lidAngle(t);
  return 0.62 + Math.sin(a) * 0.68 + 0.28 * Math.cos(a) - 0.44;
};

type CharState = {p: V3; sit: boolean; dir: 1 | -1};
function arzaState(t: number): CharState {
  if (t < POP_T) return {p: [-0.38, seatP(t), 6.04], sit: true, dir: 1};
  if (t < 10.35) { const k = sm((t - POP_T) / 1.0);                          // terjungkal ke teras
    return {p: mix3([-0.38, seatP(POP_T), 6.04], [-1.5, -0.28, 6.52], k, 0.5), sit: true, dir: 1}; }
  if (t < 13.7) return {p: [-1.5, -0.28, 6.52], sit: true, dir: 1};          // duduk di lantai, muka ke koper
  if (t < 14.1) return {p: [-1.5, lerp(-0.28, 0, sm((t - 13.7) / 0.4)), 6.52], sit: t < 14.05, dir: 1};
  if (t < 15.2) { const k = sm((t - 14.1) / 1.1);                            // lompat naik tutup lagi
    return {p: mix3([-1.5, 0, 6.52], [-0.48, seatP(15.2), 6.04], k, 0.35), sit: true, dir: 1}; }
  if (t < 19) return {p: [-0.48, seatP(t), 6.04], sit: true, dir: 1};        // duduk berdua berpegangan
  if (t < 19.8) { const k = sm((t - 19) / 0.8);                              // turun, Goldman ambil alih
    return {p: mix3([-0.48, seatP(19), 6.04], [-1.55, 0, 6.35], k, 0.25), sit: t < 19.78, dir: 1}; }
  if (t < 24) return {p: [lerp(-1.55, -1.45, sm((t - 19.8) / 2)), 0, 6.3], sit: false, dir: 1};
  if (t < 29) return {p: [lerp(-1.45, -1.42, sm((t - 24) / 1.5)), 0, 6.25], sit: false, dir: 1};
  if (t < 33) return {p: [lerp(-1.42, -1.42, sm((t - 29) / 1)), 0, 6.2], sit: false, dir: 1};
  return {p: [lerp(-1.42, -1.75, sm((t - 33) / 0.6)), 0, 6.25], sit: false, dir: 1};
}
function amiraState(t: number): CharState {
  if (t < 4) return {p: [-1.5, 0, 6.12], sit: false, dir: 1};
  if (t < POP_T) return {p: [lerp(-1.5, -1.3, sm((t - 4) / 1.1)), 0, 6.1], sit: false, dir: 1}; // ikut menekan
  if (t < 14.2) return {p: [lerp(-1.3, -1.8, sm((t - POP_T) / 0.65)), 0, 6.5], sit: false, dir: 1}; // kaget mundur
  if (t < 15.4) { const k = sm((t - 14.2) / 1.2);                            // lompat naik tutup
    return {p: [lerp(-1.8, 0.45, k), lerp(0, seatP(15.4), k) + Math.sin(k * Math.PI) * 0.55, lerp(6.5, 6.04, k) + Math.sin(k * Math.PI) * 0.5], sit: true, dir: 1}; }
  if (t < 19) return {p: [0.45, seatP(t), 6.04], sit: true, dir: -1};        // berpegangan Arza
  if (t < 19.8) { const k = sm((t - 19) / 0.8);
    return {p: mix3([0.45, seatP(19), 6.04], [-0.85, 0, 6.6], k, 0.3), sit: t < 19.78, dir: -1}; }
  if (t < 29) return {p: [lerp(-0.85, -0.8, sm((t - 19.8) / 2)), 0, 6.55], sit: false, dir: 1};
  if (t < 30) return {p: [lerp(-0.8, 0.52, sm((t - 29) / 1.0)), 0, 6.45], sit: false, dir: 1}; // ke bantal
  if (t < 33) return {p: [0.52, 0, 6.3], sit: false, dir: -1};              // pegang bantal, lihat Arza
  return {p: [lerp(0.52, 0.55, sm((t - 33) / 0.6)), 0, 6.25], sit: false, dir: 1};
}
function goldmanState(t: number): CharState {
  if (t < 4) return {p: [1.5, 0, 6.12], sit: false, dir: -1};
  if (t < POP_T) return {p: [lerp(1.5, 1.32, sm((t - 4) / 1.1)), 0, 6.1], sit: false, dir: -1}; // ikut menekan
  if (t < 19) return {p: [lerp(1.32, 1.5, sm((t - POP_T) / 0.65)), 0, 6.2], sit: false, dir: -1};
  if (t < 21.2) return {p: [lerp(1.5, 1.3, sm((t - 19) / 1.0)), 0, 6.15], sit: false, dir: -1}; // keluarkan bantal
  if (t < 24) return {p: [lerp(1.3, 1.5, sm((t - 21.2) / 1.6)), 0, 6.2], sit: false, dir: -1};   // tarik tali
  if (t < 26.4) return {p: [lerp(1.5, 1.24, sm((t - 24) / 1.0)), 0, 6.18], sit: false, dir: -1}; // tepuk tutup
  if (t < 33) return {p: [lerp(1.24, 1.7, sm((t - 26.4) / 2.4)), 0, 6.2], sit: false, dir: -1};
  return {p: [lerp(1.7, 1.6, sm((t - 33) / 0.6)), 0, 6.25], sit: false, dir: 1};
}

export type PropState = {
  lid: number; moundK: number; bulgeK: number;
  casePos: V3; caseRotZ: number;
  pillow: {pos: V3; rotZ: number; squash: number};
  shirts: {pos: V3; rotZ: number; rotX: number}[];
  ball: V3;
  sock: {pos: V3; rotZ: number; k: number};
  strap: {coil: boolean; wrapK: number; tailTo: V3 | null};
  sparkleK: number;
};

export function propState(f: number): PropState {
  const t = f / 30;
  // gunungan baju: tinggi relatif (ditekan gepeng, mental berkurang)
  let moundK = 1;
  if (t >= 4 && t < POP_T) moundK = lerp(1, 0.76, sm((t - 4) / 1.2));
  else if (t >= POP_T && t < 14) moundK = 0.58;
  else if (t >= 14 && t < 19) moundK = 0.8;
  else if (t >= 19) moundK = lerp(0.8, 0.42, sm((t - 19.9) / 1.3));
  // baju menyembul celah samping saat ditekan
  let bulgeK = 0;
  if (t >= 4.6 && t < POP_T) bulgeK = sm((t - 4.6) / 1.4) * (0.85 + 0.15 * Math.sin(t * 9));
  else if (t >= 15.4 && t < 19) bulgeK = 0.55 + 0.1 * Math.sin(t * 24);
  // koper: diam, diangkat Arza payoff, turun lagi CTA
  let casePos: V3 = [0, 0, CASE_Z], caseRotZ = 0;
  if (t >= 29.6 && t < 32.5) {
    const k = sm((t - 29.6) / 0.9);
    casePos = mix3([0, 0, CASE_Z], [-0.5, 0.4, CASE_Z], k);
    casePos[1] += t > 30.5 ? 0.03 * Math.sin((t - 30.5) * 5) : 0;
    caseRotZ = -0.38 * k;
  } else if (t >= 32.5) {
    const k = sm((t - 32.5) / 0.7);
    casePos = mix3([-0.5, 0.4, CASE_Z], [-0.45, 0, CASE_Z], k);
    caseRotZ = -0.38 * (1 - k);
  }
  // bantal besar: gunungan -> mental -> mendarat lagi di gunungan
  // -> dikeluarkan Goldman ke lantai -> dipegang Amira payoff
  let pillow: PropState['pillow'] = {pos: [0.5, 0.98, 5.7], rotZ: 0.18, squash: 0.9};
  if (t >= 4 && t < POP_T) pillow = {pos: [0.5, lerp(0.98, 0.9, sm((t - 4) / 1.2)), 5.7], rotZ: 0.18, squash: 0.8};
  else if (t >= POP_T && t < 12.6) {
    const k = cl((t - POP_T) / 3.25);
    pillow = {pos: mix3([0.5, 0.92, 5.7], [0.55, 1.0, 5.82], k, 1.35), rotZ: 0.18 - k * 2.6, squash: 1};
  } else if (t >= 12.6 && t < 20) {
    const vib = t >= 15.4 && t < 19 ? 0.012 * Math.sin(t * 24) : 0;
    pillow = {pos: [0.55, 1.0 + vib, 5.82], rotZ: -0.5, squash: 0.9};
  } else if (t >= 20 && t < 21.1) {
    const k = sm((t - 20) / 1.1);
    pillow = {pos: mix3([0.55, 1.0, 5.82], [1.5, 0.3, 6.2], k, 0.35), rotZ: lerp(-0.5, 0.12, k), squash: 1};
  } else if (t >= 21.1 && t < 29.9) pillow = {pos: [1.5, 0.3, 6.2], rotZ: 0.12, squash: 0.95};
  else if (t >= 29.9 && t < 30.7) {
    const k = sm((t - 29.9) / 0.8);
    pillow = {pos: mix3([1.5, 0.3, 6.2], [1.14, 0.56, 6.42], k, 0.15), rotZ: lerp(0.12, -0.1, k), squash: 1};
  } else if (t >= 30.7 && t < 33) pillow = {pos: [1.14, 0.56 + 0.015 * Math.sin(t * 5), 6.42], rotZ: -0.1, squash: 0.95};
  else if (t >= 33) pillow = {pos: [lerp(1.14, 1.08, sm((t - 33) / 0.6)), 0.56, 6.42], rotZ: -0.1, squash: 0.95};
  // dua baju + bola mainan terlontar saat mental, berserakan
  const fly = (from: V3, to: V3, arc: number, spin: number) => {
    if (t < POP_T) return {pos: from, rotZ: spin * 0.1, rotX: 0};
    const k = cl((t - POP_T) / 1.7);
    return {pos: mix3(from, to, k, arc), rotZ: spin * k, rotX: k * 2.2};
  };
  const shirts = [
    fly([-0.55, 0.92, 5.7], [-1.95, 0.1, 6.35], 1.0, 3.4),
    fly([-0.1, 1.0, 5.66], [0.7, 0.1, 7.0], 0.7, -4.2),
  ];
  let ball: V3 = [-0.15, 0.95, 5.62];
  if (t >= POP_T) {
    const k = cl((t - POP_T) / 2.2);
    ball = mix3([-0.15, 0.95, 5.62], [-2.25, 0.14, 6.7], k, 0.9);
    if (t > 11.6) ball = [-2.25 - 0.12 * sm((t - 11.6) / 2), 0.14, 6.7];
  }
  // kaus kaki menyembul celah depan beat duduk, jatuh saat twist
  let sock: PropState['sock'] = {pos: [-0.32, 0.64, 6.18], rotZ: 0, k: 0};
  if (t >= 15.2 && t < 19.2) {
    const k = sm((t - 15.2) / 1.2);
    sock = {pos: [-0.32, 0.64 - 0.12 * k, 6.18 + 0.2 * k], rotZ: 0.25 * Math.sin(t * 10) * k, k};
  } else if (t >= 19.2) {
    const k = sm((t - 19.2) / 0.7);
    sock = {pos: mix3([-0.32, 0.52, 6.38], [-0.35, 0.07, 6.55], k), rotZ: lerp(0, 1.2, k), k: 1};
  }
  // tali pengikat: gulungan di lantai sejak hook -> dililitkan
  const wrapK = t < 21 ? 0 : sm((t - 21) / 1.2);
  const strap: PropState['strap'] = {
    coil: t < 21.1,
    wrapK,
    tailTo: t >= 21 && t < 23.8 ? [goldmanState(t).p[0] - 0.35, 0.85, 6.2] : null,
  };
  const sparkleK = t >= 23.4 && t < 25.2 ? Math.sin(cl((t - 23.4) / 1.8) * Math.PI) : 0;
  return {lid: lidAngle(t), moundK, bulgeK, casePos, caseRotZ, pillow, shirts, ball, sock, strap, sparkleK};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const az = arzaState(t), am = amiraState(t), go = goldmanState(t);
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: az.p, sit: az.sit, view: 'side', dir: az.dir, gaze: GAP, pace: 2.0, ...extra} as PersonP);
  const amira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'amira', p: am.p, sit: am.sit, view: 'side', dir: am.dir, gaze: GAP, pace: 2.0, ...extra} as PersonP);
  const goldman = (extra: Partial<PersonP>): PersonP =>
    ({who: 'goldman', p: go.p, sit: go.sit, view: 'side', dir: go.dir, gaze: GAP, pace: 1.8, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // koper kepenuhan frame 1, Arza duduk memantul di tutup
      // menganga, Amira+Goldman menatap celah, tali terlihat kanan
      P.push(arza({...seq(lf, [[0, 'bend', 'surprised'], [48, 'guard', 'worried'], [88, 'bend', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [55, 'point', 'worried']])}));
      P.push(goldman({...seq(lf, [[0, 'guard', 'worried'], [62, 'point', 'surprised']])}));
      break;
    case 'tekan':
      // ditekan bertiga, baju menyembul celah samping
      P.push(arza({...seq(lf, [[0, 'bend', 'worried'], [60, 'guard', 'surprised'], [110, 'bend', 'surprised']])}));
      P.push(amira({...seq(lf, [[0, 'walk', 'worried'], [33, 'push', 'worried'], [100, 'push', 'surprised']])}));
      P.push(goldman({...seq(lf, [[0, 'walk', 'worried'], [33, 'push', 'worried'], [104, 'push', 'surprised']])}));
      break;
    case 'mental':
      // tutup mental, bantal+baju terlontar, Arza terjungkal
      P.push(arza({...seq(lf, [[0, 'bend', 'surprised'], [11, 'guard', 'surprised'], [70, 'point', 'surprised'], [115, 'guard', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'push', 'surprised'], [20, 'guard', 'surprised'], [85, 'point', 'worried']])}));
      P.push(goldman({...seq(lf, [[0, 'push', 'surprised'], [20, 'guard', 'surprised'], [90, 'point', 'worried']])}));
      break;
    case 'duduk':
      // duduk berdua di tutup bergetar, kaus kaki menyembul,
      // Goldman menatap celah lalu sadar tali di lantai
      P.push(arza({gaze: lf < 60 ? GAP : [-0.32, 0.55, 6.35],
        ...seq(lf, [[0, 'guard', 'worried'], [55, 'bend', 'surprised'], [105, 'guard', 'worried']])}));
      P.push(amira({gaze: lf < 60 ? GAP : [-0.32, 0.55, 6.35],
        ...seq(lf, [[0, 'guard', 'worried'], [62, 'bend', 'surprised'], [110, 'guard', 'worried']])}));
      P.push(goldman({gaze: lf < 105 ? [-0.32, 0.55, 6.35] : STRAP_COIL,
        ...seq(lf, [[0, 'point', 'surprised'], [70, 'guard', 'worried'], [118, 'eureka', 'happy']])}));
      break;
    case 'twist':
      // Goldman keluarkan bantal besar, lilitkan + tarik tali,
      // tutup turun rapat; Arza+Amira menatap tali/koper
      P.push(arza({gaze: lf < 55 ? [0.55, 1.0, 5.82] : [0.7, 0.7, 6.0],
        ...seq(lf, [[0, 'guard', 'surprised'], [45, 'point', 'surprised'], [100, 'present', 'happy']])}));
      P.push(amira({gaze: lf < 55 ? [0.55, 1.0, 5.82] : [0.7, 0.7, 6.0],
        ...seq(lf, [[0, 'guard', 'surprised'], [52, 'point', 'surprised'], [108, 'present', 'happy']])}));
      P.push(goldman({gaze: lf < 55 ? [0.55, 1.0, 5.82] : [0.55, 0.65, 6.05],
        ...seq(lf, [[0, 'walk', 'worried'], [30, 'pull', 'worried'], [58, 'carry', 'worried'], [82, 'pull', 'worried'], [128, 'bend', 'happy']])}));
      break;
    case 'terkunci':
      // koper rapat terikat, Goldman menepuk tutupnya
      P.push(arza({...seq(lf, [[0, 'present', 'happy'], [55, 'point', 'happy'], [105, 'present', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'present', 'happy'], [62, 'point', 'happy'], [112, 'present', 'happy']])}));
      P.push(goldman({...seq(lf, [[0, 'bend', 'happy'], [48, 'present', 'happy'], [95, 'proud', 'happy']])}));
      break;
    case 'payoff':
      // Arza angkat koper terikat satu tangan, jempol ke Goldman;
      // Amira pegang bantal besar (yang besar dipisah)
      P.push(arza({gaze: [go.p[0], 1.35, go.p[2]],
        ...seq(lf, [[0, 'bend', 'happy'], [30, 'proud', 'happy'], [78, 'present', 'happy']])}));
      P.push(amira({gaze: lf < 30 ? [1.5, 0.3, 6.2] : [az.p[0], 1.0, az.p[2]],
        ...seq(lf, [[0, 'walk', 'happy'], [30, 'bend', 'happy'], [55, 'carry', 'happy'], [95, 'present', 'happy']])}));
      P.push(goldman({gaze: [az.p[0], 1.0, az.p[2]],
        ...seq(lf, [[0, 'present', 'happy'], [60, 'proud', 'happy'], [100, 'present', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti), koper terikat +
      // bantal terlihat, loop ke hook koper menganga
      P.push(arza({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [16, 'wave', 'happy']])}));
      P.push(amira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'carry', 'happy'], [22, 'wave', 'happy']])}));
      P.push(goldman({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [28, 'wave', 'happy']])}));
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.6 + f / 30 / 240, nStoryCars: 0};
}

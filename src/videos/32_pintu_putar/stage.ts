// STAGE: "Terjebak di Pintu Putar!" (38 dtk, 8 beat, audiens
// umum). Pintu masuk mall: Arza terjebak di kompartemen drum
// pintu putar kaca (pusat -0,75/6,0, orbit r0,72), muter
// terus kelewatan celah keluar selatan, makin kencang makin
// kelewatan, Goldman (resolver) masuk kompartemen SEBELAH
// (orbit theta-pi/2) ikut muter saling menatap, berdua dorong
// pelan seirama putaran melambat, Arza langkah kecil mengikuti
// irama, celah mendekat, keluar mulus di 24,5 (theta=12pi pas
// celah selatan), Goldman menyusul keluar seperempat putaran berikutnya,
// payoff tunjuk pintu tertawa + Goldman jempol. Dira/Amira
// tidak tampil (variasi pemain).
// FACE-DIRECTION GATE (user 2026-12-13): di dalam drum
// view:'auto' rig — muka+badan mengikuti arah tangen putaran
// (profil saat melintas, frontal saat mendekat kamera,
// punggung saat menjauh), Goldman di luar profil ngadep
// pintu, frontal HANYA CTA melambai berhenti. Sub-gerak tiap
// 2-3 dtk: sayap kaca muter terus, Arza lewat celah tiap
// putaran, garis gerak melingkar, tangan menempel panel,
// Goldman masuk, isyarat pelan, langkah kecil irama, keluar
// bergantian, derit payoff.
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

/** geometri drum pintu putar: pusat, radius drum, radius orbit pemain */
export const DOOR_C: [number, number] = [-0.75, 6.0];
export const DOOR_R = 1.30;
export const ORBIT_R = 0.72;
const THETA0 = -0.45; // frame 1: Arza sisi depan-dekat celah keluar selatan

// profil kecepatan sudut pintu (rad/dtk): hook muter, makin
// kencang, ikut, dorong pelan melambat, irama pelan teratur,
// keluar tetap pelan, payoff derit pelan.
const OMEGA_KNOTS: [number, number][] = [
  [0, 1.35], [4.5, 1.35], [6, 2.05], [9.5, 1.95], [11, 1.80],
  [14.5, 1.65], [19.5, 1.05], [24.5, 0.95], [27.5, 0.95],
  [29.5, 0.55], [34, 0.30], [38, 0.30],
];
function omegaRaw(t: number): number {
  const K = OMEGA_KNOTS;
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) {
    if (t <= K[i][0]) {
      const [t0, w0] = K[i - 1], [t1, w1] = K[i];
      return lerp(w0, w1, (t - t0) / (t1 - t0));
    }
  }
  return K[K.length - 1][1];
}
// tabel integral omega; skala dipilih agar theta(24,5)=12pi
// persis (kompartemen Arza pas menghadap celah keluar selatan
// saat beat keluar mulai) tanpa mengubah bentuk profil.
const DT = 0.01, N = Math.round(38 / DT);
const RAW_CUM: number[] = [0];
for (let i = 1; i <= N; i++) {
  RAW_CUM.push(RAW_CUM[i - 1] + 0.5 * (omegaRaw((i - 1) * DT) + omegaRaw(i * DT)) * DT);
}
const rawCumAt = (t: number): number => {
  const x = cl(t / DT, 0, N), i = Math.min(N - 1, Math.floor(x));
  return lerp(RAW_CUM[i], RAW_CUM[i + 1], x - i);
};
const SCALE = (12 * Math.PI - THETA0) / rawCumAt(24.5);
export const thetaAt = (t: number): number => THETA0 + SCALE * rawCumAt(t);
export const omegaAt = (t: number): number => SCALE * omegaRaw(t);
const orbit = (theta: number): V3 =>
  [DOOR_C[0] + ORBIT_R * Math.sin(theta), 0, DOOR_C[1] + ORBIT_R * Math.cos(theta)];

const GOLD_WAIT: V3 = [1.45, 0, 6.55];   // Goldman menunggu di dalam mall
const GOLD_RIM: V3 = [0.30, 0, 7.20];    // menunggu celah selatan-tenggara drum
const ARZA_OUT: V3 = [0.95, 0, 6.88];    // Arza bebas payoff/cta
const GOLD_OUT: V3 = [1.70, 0, 7.18];    // Goldman bebas payoff/cta
// Goldman masuk kompartemen sebelah (theta-pi/2) saat
// kompartemen itu lewat celah selatan (theta Arza = 13pi/2,
// t~11,8); blend 11,3-12,3.
const GOLD_ENTER_T0 = 11.3, GOLD_ENTER_T1 = 12.3;
// Goldman keluar saat kompartemennya pas celah selatan lagi
// (theta Arza = 12pi+pi/2, t~26,1); blend keluar 26,1-27,9
// lewat jalur selatan drum.
const GOLD_EXIT_T0 = 26.1, GOLD_EXIT_T1 = 27.9;

function arzaPos(t: number): V3 {
  if (t < 24.5) return orbit(thetaAt(t));
  if (t < 26.9) return mix3(orbit(12 * Math.PI), ARZA_OUT, sm((t - 24.5) / 2.4), 0.015);
  return ARZA_OUT;
}
function goldmanPos(t: number): V3 {
  if (t < 9.5) return GOLD_WAIT;
  if (t < 11.0) return mix3(GOLD_WAIT, GOLD_RIM, sm((t - 9.5) / 1.5), 0.015);
  if (t < GOLD_ENTER_T0) return GOLD_RIM;
  if (t < GOLD_ENTER_T1) {
    return mix3(GOLD_RIM, orbit(thetaAt(t) - Math.PI / 2), sm((t - GOLD_ENTER_T0) / (GOLD_ENTER_T1 - GOLD_ENTER_T0)), 0.015);
  }
  if (t < GOLD_EXIT_T0) return orbit(thetaAt(t) - Math.PI / 2);
  if (t < 26.9) { // keluar lewat selatan drum, hindari lengkung timur
    return mix3(orbit(thetaAt(GOLD_EXIT_T0) - Math.PI / 2), [0.30, 0, 7.50], sm((t - GOLD_EXIT_T0) / 0.8), 0.015);
  }
  if (t < GOLD_EXIT_T1) {
    return mix3([0.30, 0, 7.50], GOLD_OUT, sm((t - 26.9) / (GOLD_EXIT_T1 - 26.9)), 0.015);
  }
  return GOLD_OUT;
}

export type PropState = {
  theta: number;     // sudut kompartemen Arza (sayap di theta-pi/4+k*pi/2)
  omega: number;     // kecepatan sudut pintu (garis gerak melingkar)
  sparkleK: number;  // kilau ding celah keluar + payoff
};
export function propState(f: number): PropState {
  const t = f / 30;
  return {
    theta: thetaAt(t),
    omega: omegaAt(t),
    sparkleK: (t >= 24.5 && t < 26.2) ? Math.sin(cl((t - 24.5) / 1.7) * Math.PI)
      : (t >= 29.8 && t < 32.2) ? Math.sin(cl((t - 29.8) / 2.4) * Math.PI) : 0,
  };
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const azP = arzaPos(t), goP = goldmanPos(t);
  const AZ_UP: V3 = [azP[0], 0.85, azP[2]];
  const GO_UP: V3 = [goP[0], 0.95, goP[2]];
  const EXIT_PT: V3 = [0.30, 0.80, 7.20]; // celah keluar selatan-tenggara
  const P: PersonP[] = [];
  const arzaIn = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: azP, view: 'auto', gaze: EXIT_PT, pace: 2.6, ...extra} as PersonP);
  const goldIn = (extra: Partial<PersonP>): PersonP =>
    ({who: 'goldman', p: goP, view: 'auto', gaze: AZ_UP, pace: 2.0, ...extra} as PersonP);
  const goldOut = (extra: Partial<PersonP>): PersonP =>
    ({who: 'goldman', p: goP, view: 'side', dir: -1, gaze: AZ_UP, pace: 2.0, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // frame 1: Arza di dalam drum sisi depan dekat celah
      // keluar, tangan menempel panel, terbawa muter lewat
      // celah; Goldman menunggu di kanan menatapnya
      P.push(arzaIn({pace: 2.7, ...seq(lf, [[0, 'point', 'surprised'], [60, 'walk', 'worried']])}));
      P.push(goldOut({...seq(lf, [[0, 'guard', 'surprised'], [70, 'point', 'worried']])}));
      break;
    case 'muter':
      // putaran makin kencang, Arza kelewatan celah lagi,
      // keringatan; Goldman berpikir lalu menunjuk pintu
      P.push(arzaIn({pace: 3.5, sweat: true, ...seq(lf, [[0, 'walk', 'worried'], [80, 'point', 'surprised'], [140, 'walk', 'worried']])}));
      P.push(goldOut({...seq(lf, [[0, 'think', 'worried'], [90, 'eureka', 'happy']])}));
      break;
    case 'ikut':
      // Goldman melangkah ke celah selatan lalu masuk
      // kompartemen sebelah, berdua muter bersebelahan sisi
      // kaca saling menatap
      P.push(arzaIn({pace: 2.8, gaze: GO_UP, ...seq(lf, [[0, 'walk', 'worried'], [70, 'point', 'surprised'], [125, 'guard', 'surprised']])}));
      P.push(t < GOLD_ENTER_T0
        ? goldOut({pace: 2.4, ...seq(lf, [[0, 'walk', 'happy'], [75, 'guard', 'happy']])})
        : goldIn({pace: 2.6, ...seq(lf, [[0, 'walk', 'happy'], [110, 'point', 'happy']])}));
      break;
    case 'pelan':
      // Goldman isyarat pelan, berdua dorong panel
      // pelan-pelan seirama, putaran melambat teratur
      P.push(arzaIn({pace: 1.7, gaze: GO_UP, ...seq(lf, [[0, 'point', 'worried'], [75, 'walk', 'happy']])}));
      P.push(goldIn({pace: 1.7, ...seq(lf, [[0, 'present', 'happy'], [80, 'point', 'happy']])}));
      break;
    case 'irama':
      // kaki Arza langkah kecil mengikuti putaran pelan,
      // celah keluar mendekat di depannya, Goldman aba-aba
      P.push(arzaIn({pace: 1.35, gaze: lf < 80 ? EXIT_PT : GO_UP,
        ...seq(lf, [[0, 'walk', 'happy'], [80, 'proud', 'happy']])}));
      P.push(goldIn({pace: 1.35, ...seq(lf, [[0, 'point', 'happy'], [85, 'present', 'happy']])}));
      break;
    case 'keluar':
      // Arza melangkah keluar mulus pas celah, pintu muter
      // pelan terus, Goldman menyusul keluar berikutnya
      P.push(t < 26.9
        ? arzaIn({pace: 2.3, gaze: GO_UP, ...seq(lf, [[0, 'walk', 'happy'], [60, 'cheer', 'happy']])})
        : ({who: 'arza', p: azP, view: 'side', dir: -1, gaze: GO_UP, pace: 2.0,
            ...seq(lf, [[0, 'cheer', 'happy'], [95, 'present', 'happy']])} as PersonP));
      P.push(goldIn({pace: t < GOLD_EXIT_T0 ? 1.5 : 2.3,
        ...seq(lf, [[0, 'walk', 'happy'], [95, 'cheer', 'happy']])}));
      break;
    case 'payoff':
      // berdua bebas, Arza tunjuk pintu putar tertawa, pintu
      // berderit muter pelan teratur di belakang, Goldman jempol
      P.push({who: 'arza', p: azP, view: 'side', dir: -1, gaze: [DOOR_C[0], 1.2, DOOR_C[1]], pace: 2.0,
        ...seq(lf, [[0, 'point', 'happy'], [55, 'bounce', 'happy']])} as PersonP);
      P.push(goldOut({gaze: AZ_UP, ...seq(lf, [[0, 'wink', 'happy'], [60, 'proud', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti) di depan pintu
      // putar, loop ke hook Arza berputar
      P.push({who: 'arza', p: azP, view: 'front', dir: 1, gaze: 'cam', pace: 2.0,
        ...seq(lf, [[0, 'present', 'happy'], [16, 'wave', 'happy']])} as PersonP);
      P.push({who: 'goldman', p: goP, view: 'front', dir: 1, gaze: 'cam', pace: 2.0,
        ...seq(lf, [[0, 'present', 'happy'], [24, 'wave', 'happy']])} as PersonP);
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.2 + f / 30 / 240, nStoryCars: 0};
}

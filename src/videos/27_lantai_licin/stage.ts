// STAGE: "Lantainya Licin, Arza Meluncur Terus!" (36 dtk, 8
// beat, audiens umum). Dalam toko pagi lantai keramik mengkilap
// habis dipel: Arza meluncur ke timur nggak bisa ngerem,
// pegangan rak timur raknya goyang, meluncur balik ke barat
// melewati ember pel terbalik, Dira (resolver sendiri)
// menghampar keset+kardus kontras jadi jalur kasar, Arza
// ngerem berhenti di depan Dira, jalan pelan di jalur keset,
// CTA melambai. Goldman/Amira tidak tampil.
// FACE-DIRECTION GATE (user 2026-12-13): beat bergerak muka+
// badan profil ngadep arah luncur/target (Arza timur hook-rem-
// rak, barat balik-twist; Dira barat saat lari tepi kering,
// timur menatap Arza/keset), frontal HANYA cheer berhenti
// payoff akhir + CTA melambai berhenti.
// Sub-gerak tiap 2-3 dtk: kaki selip bergantian, rak+kaleng
// goyang, ember terguling, keset terhampar satu-satu, kilau
// lantai berkilap, genangan air beriak.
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

export const RACK_X = 2.02;          // rak barang timur
export const ARZA_Z = 6.18;          // jalur licin tengah lorong
export const DIRA_Z = 5.18;          // tepi kering utara (belakang Arza, tidak menutup wajah)
export const KESET_X0 = -1.88;       // ujung barat jalur keset
export const KESET_X1 = -0.18;       // ujung timur jalur keset

/** Arza x: meluncur timur, pegangan rak, luncur balik barat,
 *  ngerem di keset, jalan pelan di jalur keset. Kontinu. */
function arzaX(t: number): number {
  if (t < 4) return lerp(-0.78, 0.34, cl(t / 4)) + 0.03 * Math.sin(t * 5.2); // hook meluncur miring
  if (t < 9) { // rem gagal: kaki selip, tetap meluncur timur
    const k = cl((t - 4) / 5);
    return lerp(0.34, 1.18, k * k * 0.35 + k * 0.65) + 0.055 * Math.sin(t * 7.4);
  }
  if (t < 9.7) return lerp(1.18, 1.44, sm((t - 9) / 0.7));        // menyambar rak
  if (t < 14) return 1.44 + 0.035 * Math.sin(t * 6.1);             // pegangan, rak goyang
  if (t < 19) { // luncur balik barat melewati ember
    const k = cl((t - 14) / 5);
    return lerp(1.44, -0.52, k * k * 0.3 + k * 0.7) + 0.03 * Math.sin(t * 6.4);
  }
  if (t < 24) { // twist: kaki menyentuh keset, melambat nyata
    const k = cl((t - 19) / 5);
    return lerp(-0.52, -1.3, 1 - Math.pow(1 - k, 2.2));
  }
  if (t < 29) return -1.3 + 0.012 * Math.sin(t * 3.0);             // berhenti di keset
  if (t < 31.6) return lerp(-1.3, -0.42, sm((t - 29.2) / 2.4));    // jalan pelan di jalur
  return -0.42;
}
/** Dira: ujung timur menatap Arza, lari tepi kering ke barat,
 *  hampar keset, tegakkan ember, jalan di jalur keset. */
function diraP(t: number): V3 {
  if (t < 8.55) return [1.4, 0, DIRA_Z];                            // ujung lorong timur, barat rak
  if (t < 14) return [lerp(1.4, -1.86, sm((t - 8.55) / 4.9)), 0, DIRA_Z]; // lari tepi kering
  if (t < 19) return [lerp(-1.86, -1.7, sm((t - 14) / 2.0)), 0, lerp(DIRA_Z, 6.6, sm((t - 14) / 2.0))]; // ke tumpukan keset, berhenti menatap
  if (t < 24) return [lerp(-1.7, -1.72, sm((t - 19.2) / 2.0)), 0, lerp(6.6, 6.55, sm((t - 19.2) / 2.0))]; // hampar keset
  if (t < 29) { // tegakkan ember pel lalu kembali
    if (t < 25.4) return [lerp(-1.72, -1.58, sm((t - 24.2) / 1.2)), 0, 6.55];
    if (t < 27.2) return [-1.58, 0, 6.55];
    return [lerp(-1.58, -1.74, sm((t - 27.2) / 1.4)), 0, lerp(6.55, 6.7, sm((t - 27.2) / 1.4))];
  }
  if (t < 31.8) return [lerp(-1.74, -1.08, sm((t - 29.4) / 2.4)), 0, lerp(6.7, 6.35, sm((t - 29.4) / 2.4))];
  return [-1.08, 0, 6.35];
}

export type PropState = {
  rackWobble: number;        // rotZ rak timur
  canShift: number;          // geser kaleng di rak (m)
  bucket: {pos: V3; rotZ: number; rotX: number}; // ember pel
  mopLean: number;           // gagang pel miring
  kesetK: number[];          // 0..1 terhampar per potong (5)
  shine: number;             // fase kilau lantai
};

export function propState(f: number): PropState {
  const t = f / 30;
  // rak goyang saat dipegang 9,7-14, reda sesudah lepas
  const rackWobble = t >= 9.5 && t < 15.2
    ? 0.045 * Math.sin((t - 9.5) * 7.0) * Math.exp(-Math.max(0, t - 13.6) * 1.4) : 0;
  const canShift = t >= 9.7 && t < 15.2
    ? 0.05 * Math.sin((t - 9.7) * 7.0 + 0.7) * Math.exp(-Math.max(0, t - 13.6) * 1.2) : 0;
  // ember pel: terbalik di barat sejak hook, ditegakkan Dira 25,4-27,2
  let bucket: PropState['bucket'] = {pos: [-1.55, 0.24, 5.82], rotZ: 1.85, rotX: 0.25};
  if (t >= 25.4) {
    const k = sm((t - 25.4) / 1.8);
    bucket = {
      pos: [lerp(-1.55, -1.98, k), lerp(0.24, 0.27, k), lerp(5.82, 5.68, k)],
      rotZ: lerp(1.85, 0, k), rotX: lerp(0.25, 0, k),
    };
  }
  // keset+kardus terhampar satu-satu dari barat ke timur 19,4-23,2
  const kesetK = [0, 1, 2, 3, 4].map((i) => sm((t - 19.4 - i * 0.72) / 0.75));
  return {rackWobble, canShift, bucket, mopLean: 0.5 + 0.04 * Math.sin(t * 2.2),
    kesetK, shine: t};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30;
  const ax = arzaX(t), dp = diraP(t);
  // arah luncur Arza: timur hook-rem-rak, barat balik-twist,
  // timur jalan payoff, frontal CTA
  const arzaDir: 1 | -1 = t < 14 ? 1 : t < 29 ? -1 : 1;
  const arzaGaze: V3 = t < 9 ? [RACK_X, 1.15, 5.7]
    : t < 14 ? [RACK_X, 1.3, 5.7]
    : t < 24 ? [-1.7, 0.35, 6.3]
    : t < 29 ? [dp[0], 1.05, dp[2]] : [0.45, 0.4, ARZA_Z];
  // Dira: menatap Arza (barat dari timur), lari barat, lalu
  // menatap Arza/keset (timur), payoff timur, frontal CTA
  const diraDir: 1 | -1 = t < 19 ? -1 : 1;
  const diraGaze: V3 = [ax, 0.95, ARZA_Z];
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: [ax, 0, ARZA_Z], view: 'side', dir: arzaDir, gaze: arzaGaze, pace: 2.6, ...extra} as PersonP);
  const dira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'dira', p: dp, view: 'side', dir: diraDir, gaze: diraGaze, pace: 2.9, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // meluncur miring frame 1, tangan menggapai rak timur
      P.push(arza({pace: 2.3, ...seq(lf, [[0, 'point', 'surprised'], [44, 'walk', 'worried'], [84, 'bend', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'point', 'surprised'], [64, 'guard', 'worried']])}));
      break;
    case 'rem':
      // coba ngerem pakai kaki, kaki selip bergantian (walk cepat)
      P.push(arza({pace: 3.4, ...seq(lf, [[0, 'walk', 'worried'], [52, 'bend', 'surprised'], [88, 'walk', 'worried'], [126, 'guard', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'guard', 'worried'], [70, 'point', 'surprised'], [116, 'guard', 'worried']])}));
      break;
    case 'rak':
      // Arza menyambar rak, rak goyang; Dira lari tepi kering
      P.push(arza({...seq(lf, [[0, 'point', 'surprised'], [24, 'pull', 'worried'], [96, 'pull', 'surprised']])}));
      P.push(dira({pace: 3.2, ...seq(lf, [[0, 'guard', 'surprised'], [10, 'walk', 'worried'], [128, 'bend', 'surprised']])}));
      break;
    case 'balik':
      // lepas rak, meluncur balik barat melewati ember
      P.push(arza({...seq(lf, [[0, 'pull', 'surprised'], [26, 'guard', 'surprised'], [84, 'bend', 'worried'], [124, 'guard', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'bend', 'worried'], [54, 'point', 'surprised'], [108, 'guard', 'worried']])}));
      break;
    case 'twist':
      // Dira hampar keset+kardus, Arza melambat di atasnya
      P.push(arza({...seq(lf, [[0, 'guard', 'surprised'], [66, 'bend', 'worried'], [116, 'guard', 'surprised']])}));
      P.push(dira({...seq(lf, [[0, 'bend', 'worried'], [58, 'push', 'worried'], [104, 'point', 'surprised']])}));
      break;
    case 'berhenti':
      // berhenti di depan Dira, saling menatap, ember ditegakkan
      P.push(arza({dir: -1, ...seq(lf, [[0, 'guard', 'surprised'], [48, 'present', 'happy'], [104, 'cheer', 'happy']])}));
      P.push(dira({...seq(lf, [[0, 'present', 'happy'], [36, 'bend', 'happy'], [92, 'present', 'happy'], [124, 'cheer', 'happy']])}));
      break;
    case 'payoff':
      // jalan pelan di jalur keset, acung jempol (cheer berhenti)
      P.push(arza({pace: 1.7, ...seq(lf, [[0, 'walk', 'happy'], [86, 'cheer', 'happy']])}));
      P.push(dira({pace: 1.7, ...seq(lf, [[0, 'present', 'happy'], [16, 'walk', 'happy'], [88, 'cheer', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti), jalur keset terlihat
      P.push(arza({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [14, 'wave', 'happy']])}));
      P.push(dira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [22, 'wave', 'happy']])}));
      break;
  }
  // cheer/present berhenti payoff+berhenti akhir = frontal boleh
  if (st.name === 'payoff' || st.name === 'berhenti') {
    P.forEach((p) => {
      if ((p.act === 'cheer' || p.act === 'present') && t >= 27.5) {
        p.view = 'front'; p.dir = 1; p.gaze = 'cam';
      }
    });
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 8.2 + f / 30 / 240, nStoryCars: 0};
}

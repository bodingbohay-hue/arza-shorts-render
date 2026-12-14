// STAGE: "Jungkat-Jungkitnya Nggak Mau Turun!" (36 dtk, 8 beat,
// audiens umum). Lapangan sore keemasan: jungkat-jungkit kayu
// besar titik tumpu tengah + karung pasir. Cast Arza (kuning/topi
// biru, ujung kiri) + Amira (ungu, ujung kanan, resolver geser ke
// tengah), Goldman TIDAK tampil. Mekanik keseimbangan tuas:
// miring ekstrem frame 1 -> karung pasir naik papan -> papan
// berbalik -> goyang makin cepat -> Amira geser ke tengah ->
// seimbang -> naik-turun bergantian -> payoff -> CTA.
// Keduanya duduk di papan sepanjang video (pose sit profil saling
// menghadap); posisi badan mengikuti sudut papan tiap frame.
// FACE-DIRECTION GATE (user 2026-12-13): muka+badan profil
// menghadap lawan main/papan saat bergerak, frontal HANYA CTA
// berhenti melambai.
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

export const PIVOT_Y = 0.82;
export const PIVOT_Z = 6.0;
export const SEAT_X = 1.32;          // jarak duduk dari titik tumpu
export const AMIRA_CENTRE_X = 0.74;  // Amira setelah geser ke tengah (twist)

/** sudut papan (rad): + = ujung kiri Arza naik, - = ujung kanan Amira naik */
export function tiltAt(t: number): number {
  if (t < 4) return 0.335 + 0.010 * Math.sin(t * 2.4);                    // hook miring ekstrem
  if (t < 9) {                                                             // karung: papan mulai bergerak
    if (t < 6.5) return lerp(0.333, 0.325, sm((t - 4) / 2.5));
    return lerp(0.325, 0.10, sm((t - 6.5) / 2.5));                        // karung naik papan, Arza turun pelan
  }
  if (t < 14) {                                                            // balik: Amira+karung terlalu berat
    if (t < 10) return lerp(0.10, 0.06, sm(t - 9));
    if (t < 12.2) return lerp(0.06, -0.335, sm((t - 10) / 2.2));
    return lerp(-0.335, -0.30, sm((t - 12.2) / 1.8));
  }
  if (t < 19) {                                                            // goyang makin cepat + makin besar
    const u = t - 14, amp = lerp(0.30, 0.345, u / 5);
    return amp * Math.sin(-Math.PI / 2 + 2 * Math.PI * (0.45 * u + 0.07 * u * u));
  }
  if (t < 24) {                                                            // twist: geser ke tengah, goyangan reda
    const u = t - 19;
    return -0.345 * Math.cos(2 * Math.PI * 0.6 * u) * (1 - sm(u / 4.2));
  }
  if (t < 29) return 0.155 * Math.sin(2 * Math.PI * 0.4 * (t - 24));       // main naik-turun bergantian pelan
  if (t < 33) {                                                            // payoff: berhenti seimbang mendatar
    const u = t - 29;
    return 0.09 * Math.sin(2 * Math.PI * 0.4 * u) * (1 - sm(u / 1.8));
  }
  return 0;                                                                // cta mendatar
}

/** posisi duduk Amira di papan: ujung -> geser ke tengah saat twist */
export function amiraSeatX(t: number): number {
  if (t < 19.6) return SEAT_X;
  return lerp(SEAT_X, AMIRA_CENTRE_X, sm((t - 19.6) / 3.0));
}

/** titik di permukaan papan pada jarak lokal x dari titik tumpu */
export function plankPoint(x: number, a: number, lift = 0): V3 {
  return [x * Math.cos(a), PIVOT_Y - x * Math.sin(a) + lift, PIVOT_Z];
}

export type PropState = {
  tilt: number;
  sack: {pos: V3; rotZ: number};
};

export function propState(f: number): PropState {
  const t = f / 30, a = tiltAt(t);
  // --- karung pasir: tanah tenggara -> diseret Amira -> naik ujung papan -> ikut papan ---
  let sack: PropState['sack'] = {pos: [1.95, 0.22, 6.45], rotZ: 0.15};
  if (t >= 4.6 && t < 6.8) {
    const k = sm((t - 4.6) / 2.2);
    sack = {pos: mix3([1.95, 0.22, 6.45], [1.72, 0.22, 6.32], k), rotZ: lerp(0.15, -0.1, k)};
  } else if (t >= 6.8 && t < 8.6) {
    const k = sm((t - 6.8) / 1.8), on = plankPoint(1.50, a, 0.18); on[2] += 0.13;
    sack = {pos: mix3([1.72, 0.22, 6.32], on, k, 0.16), rotZ: lerp(-0.1, -a, k)};
  } else if (t >= 8.6) {
    // di ujung papan samping Amira; bergeser halus saat goyang
    const shift = t >= 14 && t < 19 ? -0.07 * Math.sin(2 * Math.PI * 0.9 * (t - 14)) : 0;
    const on = plankPoint(1.50 + shift, a, 0.18); on[2] += 0.13;
    sack = {pos: on, rotZ: -a};
  }
  return {tilt: a, sack};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const t = f / 30, a = tiltAt(t);
  const ax = -SEAT_X, mx = amiraSeatX(t);
  const aSeat = plankPoint(ax, a), mSeat = plankPoint(mx, a);
  // p.y = permukaan papan - 0,30 (pinggul pose sit di atas papan)
  const arzaP: V3 = [aSeat[0], aSeat[1] - 0.30, PIVOT_Z];
  const amiraP: V3 = [mSeat[0], mSeat[1] - 0.30, PIVOT_Z];
  const arzaHead: V3 = [aSeat[0], aSeat[1] + 0.72, PIVOT_Z];
  const amiraHead: V3 = [mSeat[0], mSeat[1] + 0.72, PIVOT_Z];
  const sackGaze: V3 = [1.95, 0.35, 6.45];
  const P: PersonP[] = [];
  const arza = (extra: Partial<PersonP>): PersonP =>
    ({who: 'arza', p: arzaP, sit: true, view: 'side', dir: 1, gaze: amiraHead, pace: 2.0, ...extra} as PersonP);
  const amira = (extra: Partial<PersonP>): PersonP =>
    ({who: 'amira', p: amiraP, sit: true, view: 'side', dir: -1, gaze: arzaHead, pace: 2.0, ...extra} as PersonP);
  switch (st.name) {
    case 'hook':
      // papan miring ekstrem frame 1: Arza terangkat tinggi memegang
      // pegangan, Amira di ujung kanan bawah menatap Arza
      P.push(arza({...seq(lf, [[0, 'guard', 'surprised'], [58, 'guard', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'worried'], [52, 'point', 'surprised']])}));
      break;
    case 'karung':
      // Amira menyeret karung pasir dari tanah naik ke ujungnya,
      // papan mulai bergerak, Arza menatap ke bawah ke Amira
      P.push(arza({...seq(lf, [[0, 'guard', 'worried'], [86, 'point', 'surprised']])}));
      P.push(amira({gaze: lf < 96 ? sackGaze : arzaHead,
        ...seq(lf, [[0, 'pull', 'worried'], [52, 'bend', 'worried'], [92, 'push', 'surprised']])}));
      break;
    case 'balik':
      // papan berbalik miring: Arza meluncur turun, Amira terangkat
      P.push(arza({...seq(lf, [[0, 'guard', 'surprised'], [78, 'guard', 'worried']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'surprised'], [84, 'guard', 'worried']])}));
      break;
    case 'goyang':
      // papan bergoyang naik-turun makin cepat, berdua berpegangan
      P.push(arza({...seq(lf, [[0, 'guard', 'surprised'], [62, 'guard', 'worried'], [112, 'guard', 'surprised']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'worried'], [58, 'guard', 'surprised'], [110, 'guard', 'worried']])}));
      break;
    case 'twist':
      // Amira bergeser duduk mendekati tengah, goyangan melambat
      // sampai papan berhenti seimbang mendatar
      P.push(arza({...seq(lf, [[0, 'guard', 'worried'], [92, 'present', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'bend', 'worried'], [58, 'bend', 'surprised'], [104, 'present', 'happy']])}));
      break;
    case 'main':
      // naik-turun bergantian pelan dan teratur, saling menatap
      P.push(arza({...seq(lf, [[0, 'guard', 'happy'], [76, 'present', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'guard', 'happy'], [82, 'present', 'happy']])}));
      break;
    case 'payoff':
      // berhenti seimbang mendatar, tersenyum saling menatap
      P.push(arza({...seq(lf, [[0, 'present', 'happy'], [56, 'cheer', 'happy']])}));
      P.push(amira({...seq(lf, [[0, 'present', 'happy'], [64, 'cheer', 'happy']])}));
      break;
    case 'cta':
      // melambai frontal ke kamera (berhenti), papan mendatar
      P.push(arza({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [18, 'wave', 'happy']])}));
      P.push(amira({view: 'front', dir: 1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [24, 'wave', 'happy']])}));
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.4 + f / 30 / 240, nStoryCars: 0};
}

// STAGE: "Bola-Bolanya Kabur Semua!" (32 dtk, 8 beat x 4 dtk, audiens
// umum). Set taman siang cerah custom: trotoar krem z6,2-8,2, rumput,
// pohon + bangku x2,7 + papan TAMAN x4,6 latar utara. Cast Arza kuning
// + Goldman biru tua/fedora + anak kecil figuran prop teal (lebih pendek
// dari Arza, di timur x5,08 sejak awal, tidak teleport). Adaptasi pola
// 19 Payung: kontinuitas posisi akhir beat = awal beat berikut, gerak
// ke timur profil dir=1 muka/badan ke arah bola (gate arah muka 14),
// frontal hanya berhenti/reaksi/payoff/CTA.
// Beat: hook kotak mainan tumpah bola warna-warni menggelinding frame1
// Arza kaget -> kejar profil -> pantul bola hijau kena bangku, Goldman
// tangkap satu, Arza kejar sisanya -> topi bola ungu kena fedora miring
// -> tangkap Arza lompat tangkap bola biru -> twist bola merah terakhir
// berhenti di kaki adik kecil tertawa -> payoff lempar bola bertiga ->
// cta melambai frontal.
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
/** lompatan: tinggi y parabola di jendela frame [lf0,lf1] */
const hop = (lf: number, lf0: number, lf1: number, h: number): number =>
  lf <= lf0 || lf >= lf1 ? 0 : Math.sin(((lf - lf0) / (lf1 - lf0)) * Math.PI) * h;
/** bola menggelinding/memantul dari a ke b di jendela frame, pantulan mereda */
const roll = (lf: number, a: V3, b: V3, lf0: number, lf1: number, amp = 0.16, cycles = 3): V3 => {
  const t = sm((lf - lf0) / (lf1 - lf0));
  const p = mix3(a, b, t);
  p[1] = lerp(a[1], b[1], t) + Math.abs(Math.sin(cl(t) * Math.PI * cycles)) * amp * (1 - t * 0.55);
  return p;
};

export const BENCH: XZ = [2.7, 6.35];
export const SIGN: XZ = [4.6, 5.55];
export const BOX: XZ = [-2.78, 7.15];
export const CHILD: XZ = [5.08, 7.15];
/** urutan bola: merah, biru, hijau, ungu, oranye, pink */
export const BALL_R = [0.17, 0.17, 0.16, 0.15, 0.15, 0.14];

function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-1.95, 7.4], [-1.82, 7.4], 30, 90);
    case 'kejar': return moveTo(lf, [-1.82, 7.4], [0.1, 7.4], 2, 112);
    case 'pantul': return moveTo(lf, [0.1, 7.4], [2.45, 7.45], 2, 100);
    case 'topi': return moveTo(lf, [2.45, 7.45], [3.15, 7.4], 2, 112);
    case 'tangkap': return lf < 40 ? moveTo(lf, [3.15, 7.4], [3.45, 7.4], 0, 40)
      : moveTo(lf, [3.45, 7.4], [3.78, 7.4], 40, 78);
    case 'twist': return moveTo(lf, [3.78, 7.4], [4.08, 7.45], 10, 70);
    case 'payoff': return moveTo(lf, [4.08, 7.45], [3.98, 7.45], 0, 20);
    case 'cta': return [3.98, 7.45];
    default: return [-1.95, 7.4];
  }
}
function goldmanPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return [-3.65, 6.95];
    case 'kejar': return lf < 38 ? moveTo(lf, [-3.65, 6.95], [-3.38, 7.92], 6, 38)
      : lf < 82 ? moveTo(lf, [-3.38, 7.92], [-2.0, 7.88], 38, 82)
      : moveTo(lf, [-2.0, 7.88], [-0.6, 6.82], 82, 114); // memutar selatan (depan) kotak tumpah
    case 'pantul': return moveTo(lf, [-0.6, 6.82], [1.05, 6.95], 2, 70);
    case 'topi': return moveTo(lf, [1.05, 6.95], [1.24, 6.95], 46, 66);
    case 'tangkap': return moveTo(lf, [1.24, 6.95], [2.3, 6.95], 6, 110);
    case 'twist': return moveTo(lf, [2.3, 6.95], [3.38, 6.95], 5, 80);
    case 'payoff': return moveTo(lf, [3.38, 6.95], [3.34, 6.95], 0, 20);
    case 'cta': return [3.34, 6.95];
    default: return [-3.65, 6.95];
  }
}

export type PropState = {
  balls: V3[];          // merah, biru, hijau, ungu, oranye, pink
  hatPos: V3; hatTilt: number; hatOn: boolean; // fedora overlay (miring sesudah kena bola)
  impact: number;       // 0..1 bintang benturan di fedora (beat topi)
  childLaugh: number;   // 0..1 adik kecil tertawa (twist/payoff)
  childArm: 'idle' | 'clap' | 'throw' | 'wave';
};

const MOUTH: V3 = [-2.42, 0.34, 7.15]; // mulut kotak tumpah
function ballPos(i: number, shot: string, lf: number, A: XZ, G: XZ): V3 {
  const r = BALL_R[i];
  const gHold: V3 = [G[0] + 0.26, 0.7, G[1] + 0.14];       // bola hijau di dada Goldman
  const aHold: V3 = [A[0] + 0.31, 0.52, A[1] + 0.05];      // bola biru di dada Arza
  switch (shot) {
    case 'hook': {
      const ends: V3[] = [[-1.12, r, 7.58], [-1.32, r, 7.05], [-1.52, r, 6.8],
        [-1.72, r, 7.38], [-1.98, r, 7.72], [-2.12, r, 6.92]];
      return roll(lf, [MOUTH[0], MOUTH[1] + (i % 3) * 0.1, MOUTH[2] + (i - 2.5) * 0.09],
        ends[i], i * 6, 112, 0.2 - i * 0.02, 3);
    }
    case 'kejar': {
      const from: V3[] = [[-1.12, r, 7.58], [-1.32, r, 7.05], [-1.52, r, 6.8],
        [-1.72, r, 7.38], [-1.98, r, 7.72], [-2.12, r, 6.92]];
      const ends: V3[] = [[0.95, r, 7.62], [0.78, r, 7.12], [0.58, r, 6.85],
        [0.38, r, 7.36], [0.12, r, 7.78], [-0.08, r, 6.96]];
      return roll(lf, from[i], ends[i], 0, 116, 0.22, 4);
    }
    case 'pantul': {
      if (i === 2) { // hijau: kena bangku lalu pantul ke tangan Goldman
        if (lf < 42) return mix3([0.58, r, 6.85], [2.55, 0.66, 6.48], sm(lf / 42), 0.3);
        if (lf < 78) return mix3([2.55, 0.66, 6.48], gHold, sm((lf - 42) / 36), 0.22);
        return gHold;
      }
      const from: V3[] = [[0.95, r, 7.62], [0.78, r, 7.12], [0, 0, 0],
        [0.38, r, 7.36], [0.12, r, 7.78], [-0.08, r, 6.96]];
      const ends: V3[] = [[2.92, r, 7.66], [2.72, r, 7.16], [0, 0, 0],
        [2.48, r, 7.42], [1.72, r, 7.82], [1.48, r, 7.02]];
      return roll(lf, from[i], ends[i], 0, 116, 0.2, 4);
    }
    case 'topi': {
      if (i === 2) return gHold;
      if (i === 3) { // ungu: melengkung balik kena fedora Goldman, lalu jatuh menggelinding
        if (lf < 10) return [2.48, r, 7.42];
        if (lf < 48) return mix3([2.48, r, 7.42], [G[0] + 0.3, 1.46, G[1] + 0.05], sm((lf - 10) / 38), 0.55);
        return roll(lf, [G[0] + 0.3, 1.46, G[1] + 0.05], [2.18, r, 7.62], 48, 104, 0.3, 2);
      }
      const from: V3[] = [[2.92, r, 7.66], [2.72, r, 7.16], [0, 0, 0], [0, 0, 0], [1.72, r, 7.82], [1.48, r, 7.02]];
      const ends: V3[] = [[3.82, r, 7.66], [3.56, r, 7.16], [0, 0, 0], [0, 0, 0], [2.62, r, 7.86], [2.32, r, 7.06]];
      return roll(lf, from[i], ends[i], 0, 116, i === 1 ? 0.42 : 0.18, 4);
    }
    case 'tangkap': {
      if (i === 2) return gHold;
      if (i === 1) { // biru: memantul tinggi, ditangkap Arza melompat
        if (lf < 35) return roll(lf, [3.56, r, 7.16], [3.82, r, 7.22], 0, 35, 0.3, 2);
        if (lf < 62) return mix3([3.82, r, 7.22], [3.9, 1.32, 7.5], sm((lf - 35) / 27), 0.3);
        return [A[0] + 0.3, hop(lf, 40, 78, 0.38) + 0.92, A[1] + 0.1];
      }
      const from: V3[] = [[3.82, r, 7.66], [0, 0, 0], [0, 0, 0], [2.18, r, 7.62], [2.62, r, 7.86], [2.32, r, 7.06]];
      const ends: V3[] = [[4.56, r, 7.62], [0, 0, 0], [0, 0, 0], [2.92, r, 7.66], [3.32, r, 7.9], [3.02, r, 7.1]];
      return roll(lf, from[i], ends[i], 0, 116, 0.16, 3);
    }
    case 'twist': {
      if (i === 2) return gHold;
      if (i === 1) return aHold;
      if (i === 0) { // merah terakhir: berhenti di kaki adik, lalu diangkatnya
        if (lf < 55) return roll(lf, [4.56, r, 7.62], [4.72, r, 7.32], 0, 55, 0.1, 2);
        if (lf < 75) return [4.72, r, 7.32];
        return mix3([4.72, r, 7.32], [5.0, 0.54, 7.4], sm((lf - 75) / 30), 0.08);
      }
      const from: V3[] = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [2.92, r, 7.66], [3.32, r, 7.9], [3.02, r, 7.1]];
      const ends: V3[] = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [3.26, r, 7.7], [3.66, r, 7.92], [3.36, r, 7.12]];
      return roll(lf, from[i], ends[i], 0, 90, 0.08, 2);
    }
    case 'payoff': {
      if (i === 0) { // merah dilempar bertiga: adik -> Arza -> Goldman -> adik
        const kid: V3 = [5.0, 0.54, 7.4], arz: V3 = [4.12, 0.84, 7.68], gol: V3 = [3.56, 0.88, 7.18];
        if (lf < 8) return kid;
        if (lf < 38) return mix3(kid, arz, sm((lf - 8) / 30), 0.38);
        if (lf < 45) return arz;
        if (lf < 75) return mix3(arz, gol, sm((lf - 45) / 30), 0.2);
        if (lf < 82) return gol;
        if (lf < 112) return mix3(gol, kid, sm((lf - 82) / 30), 0.42);
        return kid;
      }
      if (i === 1) return lf < 14 ? mix3(aHold, [3.94, r, 7.78], sm(lf / 14), 0.05) : [3.94, r, 7.78];
      if (i === 2) return lf < 14 ? mix3(gHold, [3.28, r, 7.28], sm(lf / 14), 0.05) : [3.28, r, 7.28];
      const rest: V3[] = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [3.26, r, 7.7], [3.66, r, 7.92], [3.36, r, 7.12]];
      return rest[i];
    }
    default: { // cta
      const rest: V3[] = [[5.0, 0.54, 7.4], [3.94, r, 7.78], [3.28, r, 7.28],
        [3.26, r, 7.7], [3.66, r, 7.92], [3.36, r, 7.12]];
      return rest[i];
    }
  }
}

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const A = arzaPos(shot, lf), G = goldmanPos(shot, lf);
  const balls = BALL_R.map((_, i) => ballPos(i, shot, lf, A, G));
  // fedora overlay: tegak menutupi fedora asli sejak beat topi, miring
  // kena bola ungu lf48 (pegas mereda), tetap miring sampai CTA.
  const after = shot === 'tangkap' || shot === 'twist' || shot === 'payoff' || shot === 'cta';
  const hitT = shot === 'topi' ? Math.max(0, lf - 48) : after ? 72 : -1;
  const hatTilt = hitT < 0 ? 0
    : 0.42 * sm(hitT / 10) + Math.sin(hitT / 4.5) * 0.1 * Math.exp(-hitT / 22);
  const impact = shot === 'topi' && lf >= 46 && lf <= 78
    ? Math.exp(-Math.pow(lf - 50, 2) / 90) : 0;
  const childLaugh = shot === 'twist' ? sm((lf - 30) / 30)
    : shot === 'payoff' ? 0.85 : shot === 'cta' ? 0.5 : shot === 'tangkap' ? 0.3 : 0;
  const childArm: PropState['childArm'] = shot === 'payoff' ? 'throw'
    : shot === 'cta' ? 'wave' : shot === 'twist' ? 'clap' : 'idle';
  return {
    balls,
    hatPos: [G[0] + 0.04 + hatTilt * 0.16, 1.26 + Math.abs(hatTilt) * 0.05, G[1]],
    hatTilt, hatOn: shot === 'topi' || after,
    impact, childLaugh, childArm,
  };
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const A = arzaPos(st.name, lf), G = goldmanPos(st.name, lf);
  const ps = propState(f);
  const red = ps.balls[0], blue = ps.balls[1], green = ps.balls[2], purple = ps.balls[3];
  const kidGaze: V3 = [CHILD[0], 0.55, CHILD[1]];
  switch (st.name) {
    case 'hook':
      P.push({who: 'arza', p: [A[0], 0, A[1]], gaze: red,
        ...seq(lf, [[0, 'guard', 'surprised'], [36, 'raise', 'surprised'], [84, 'point', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], gaze: red,
        ...seq(lf, [[0, 'guard', 'surprised'], [60, 'raise', 'worried']])});
      break;
    case 'kejar':
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 3.2, view: 'side', dir: 1, gaze: blue,
        ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.9, view: 'side', dir: 1, gaze: green,
        ...seq(lf, [[0, 'walk', 'surprised']])});
      break;
    case 'pantul':
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 3.2, view: 'side', dir: 1, gaze: blue,
        ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.9, view: 'side', dir: 1, gaze: green,
        ...seq(lf, [[0, 'walk', 'worried'], [66, 'carry', 'surprised'], [94, 'carry', 'happy']])});
      break;
    case 'topi':
      P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 3.0, view: 'side', dir: 1, gaze: blue,
        ...seq(lf, [[0, 'walk', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], view: 'side', dir: 1, gaze: purple,
        ...seq(lf, [[0, 'carry', 'happy'], [46, 'carry', 'shock'], [84, 'carry', 'worried']])});
      break;
    case 'tangkap':
      P.push({who: 'arza', p: [A[0], hop(lf, 40, 78, 0.38), A[1]], pace: 3.0, view: 'side', dir: 1, gaze: blue,
        ...seq(lf, [[0, 'walk', 'worried'], [40, 'bounce', 'surprised'], [78, 'cheer', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.2, view: 'side', dir: 1, gaze: blue,
        ...seq(lf, [[0, 'carry', 'worried'], [80, 'carry', 'happy']])});
      break;
    case 'twist':
      if (lf < 70) {
        P.push({who: 'arza', p: [A[0], 0, A[1]], pace: 2.4, view: 'side', dir: 1, gaze: red,
          ...seq(lf, [[0, 'carry', 'worried']])});
        P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.2, view: 'side', dir: 1, gaze: red,
          ...seq(lf, [[0, 'carry', 'worried']])});
      } else {
        P.push({who: 'arza', p: [A[0], 0, A[1]], gaze: kidGaze,
          ...seq(lf, [[70, 'point', 'surprised'], [98, 'present', 'happy']])});
        P.push({who: 'goldman', p: [G[0], 0, G[1]], gaze: kidGaze,
          ...seq(lf, [[70, 'carry', 'surprised'], [98, 'carry', 'happy']])});
      }
      break;
    case 'payoff':
      P.push({who: 'arza', p: [A[0], 0, A[1]], gaze: red,
        ...seq(lf, [[0, 'present', 'happy'], [34, 'raise', 'happy'], [52, 'present', 'happy'], [90, 'cheer', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], gaze: red,
        ...seq(lf, [[0, 'present', 'happy'], [70, 'raise', 'happy'], [88, 'present', 'happy']])});
      break;
    case 'cta':
      P.push({who: 'arza', p: [A[0], 0, A[1]], gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [16, 'wave', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [30, 'wave', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 10.2 + f / 30 / 240, nStoryCars: 0};
}

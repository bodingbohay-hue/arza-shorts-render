// STAGE: "Magnetnya Menarik Semua Benda Besi!" (36 dtk, 8 beat,
// audiens umum). Depan toko perkakas sore: fasad krem-mustard papan
// PERKAKAS, awning slate, pegboard perkakas, meja kerja panjang di
// trotoar (magnet tapal kuda merah raksasa tengah, kotak kayu barat,
// papan kayu sandar). Cast Dira (hijau, resolver) + Goldman (biru
// tua fedora, BUKAN penolong: kacamatanya yang kena tarik).
// Mekanik tarikan magnet: benda besi terbang/meluncur nempel
// berlapis 0-19 dtk, twist papan kayu diselipkan -> lepas semua,
// susun rapi di papan, magnet masuk kotak kayu tertutup payoff.
// Kontinuitas posisi akhir beat = awal beat berikut (tanpa teleport).
// FACE-DIRECTION GATE (user 2026-12-13): gerak/menatap view 'side'
// dir = arah hadap ke magnet/troli/papan, gaze = muka target itu;
// muka ke kamera HANYA berhenti payoff akhir/CTA.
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

export const BENCH_Y = 0.95;
export const BENCH_Z = 5.75;
export const MAGNET: V3 = [-0.55, 1.42, 5.78];   // pusat magnet tapal kuda di meja
export const BOX_X = -1.18;                        // kotak kayu barat di meja

function diraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [-1.32, 6.55], [-1.55, 6.6], 8, 95);      // mundur kaget
    case 'tarik': return moveTo(lf, [-1.55, 6.6], [-1.38, 6.52], 10, 130);   // menahan meja
    case 'kacamata': return moveTo(lf, [-1.38, 6.52], [-1.18, 6.55], 8, 120);
    case 'troli': return moveTo(lf, [-1.18, 6.55], [-1.78, 6.78], 18, 70);   // melompat mundur
    case 'twist': return moveTo(lf, [-1.78, 6.78], [-1.12, 6.5], 4, 75);     // menyelipkan papan
    case 'susun': return lf < 95 ? moveTo(lf, [-1.12, 6.5], [-0.98, 6.84], 6, 60)
      : moveTo(lf, [-0.98, 6.84], [0.62, 6.8], 95, 146);                     // menyusun barisan
    case 'payoff': return moveTo(lf, [0.62, 6.8], [0.72, 6.56], 0, 42);
    case 'cta': return [0.72, 6.56];
    default: return [-1.5, 6.55];
  }
}
function goldPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hook': return moveTo(lf, [0.28, 6.55], [0.45, 6.58], 10, 100);
    case 'tarik': return moveTo(lf, [0.45, 6.58], [0.38, 6.52], 12, 135);
    case 'kacamata': return moveTo(lf, [0.38, 6.52], [0.58, 6.58], 30, 110);  // mundur meraba
    case 'troli': return moveTo(lf, [0.58, 6.58], [0.05, 6.8], 18, 72);      // melompat mundur
    case 'twist': return moveTo(lf, [0.05, 6.8], [0.32, 6.56], 10, 120);
    case 'susun': return lf < 80 ? moveTo(lf, [0.32, 6.56], [-0.55, 6.48], 8, 80)
      : moveTo(lf, [-0.55, 6.48], [-0.82, 6.48], 80, 112);                   // pasang kacamata lagi
    case 'payoff': return moveTo(lf, [-0.82, 6.48], [-0.28, 6.56], 0, 42);
    case 'cta': return [-0.28, 6.56];
    default: return [0.28, 6.55];
  }
}

export type ItemKind = 'spoon' | 'fork' | 'key' | 'bolt' | 'can' | 'scissors' | 'wrench' | 'hammer';
type ItemDef = {kind: ItemKind; from: V3; stuck: V3; stuckRot: number; t0: number; dur: number; arc: number; fallT: number; row: V3};
// benda besi: terbang/meluncur nempel di muka magnet (z~6,06) ->
// jatuh satu-satu twist -> barisan rapi di papan kayu susun.
const ITEMS: ItemDef[] = [
  {kind: 'spoon',    from: [-1.85, 1.35, 6.05], stuck: [-0.82, 1.32, 6.08], stuckRot: 0.5,  t0: -0.55, dur: 1.15, arc: 0.22, fallT: 20.7, row: [0.42, 1.08, 5.72]},
  {kind: 'fork',     from: [0.55, 1.5, 6.1],    stuck: [-0.28, 1.3, 6.08],  stuckRot: -0.55, t0: -0.25, dur: 1.3,  arc: 0.26, fallT: 21.0, row: [0.66, 1.08, 5.72]},
  {kind: 'key',      from: [-0.1, 1.05, 6.25],  stuck: [-0.55, 1.62, 6.1],  stuckRot: 0.9,  t0: 0.35,  dur: 1.1,  arc: 0.3,  fallT: 21.3, row: [0.9, 1.08, 5.72]},
  {kind: 'bolt',     from: [-1.35, 1.02, 6.15], stuck: [-0.86, 1.68, 6.08], stuckRot: 0.3,  t0: 1.1,   dur: 1.0,  arc: 0.24, fallT: 21.6, row: [1.14, 1.08, 5.72]},
  {kind: 'can',      from: [1.75, 1.12, 5.8],   stuck: [-0.22, 1.72, 6.06], stuckRot: -0.35, t0: 4.6,  dur: 1.7,  arc: 0.1,  fallT: 21.9, row: [1.42, 1.14, 5.72]},
  {kind: 'scissors', from: [1.25, 1.0, 6.0],    stuck: [-0.62, 1.98, 6.08], stuckRot: 0.65, t0: 5.7,   dur: 1.6,  arc: 0.12, fallT: 22.2, row: [1.7, 1.08, 5.72]},
  {kind: 'wrench',   from: [-2.35, 1.0, 5.9],   stuck: [-0.95, 1.95, 6.06], stuckRot: -0.7, t0: 6.6,   dur: 1.7,  arc: 0.14, fallT: 22.5, row: [1.96, 1.08, 5.72]},
  {kind: 'hammer',   from: [2.3, 1.02, 5.95],   stuck: [-0.14, 2.02, 6.06], stuckRot: 0.45, t0: 7.4,   dur: 1.6,  arc: 0.16, fallT: 22.8, row: [2.22, 1.08, 5.72]},
];

export type ItemState = {kind: ItemKind; pos: V3; rotZ: number; scale: number};
export type PropState = {
  items: ItemState[];
  glasses: {pos: V3; rotZ: number; scale: number};
  board: {pos: V3; rotX: number; rotZ: number};
  magnet: {pos: V3; scale: number};
  lidRotX: number;                       // tutup kotak kayu: terbuka -> tertutup payoff
  trolley: {pos: V3; wheel: number};
};

export function propState(f: number): PropState {
  const t = f / 30;
  // --- benda besi ---
  const items: ItemState[] = ITEMS.map((d, i) => {
    const fly = sm((t - d.t0) / d.dur);
    let pos = mix3(d.from, d.stuck, fly, d.arc);
    let rotZ = d.stuckRot * fly + Math.sin(fly * Math.PI) * 0.8 * (i % 2 ? -1 : 1);
    if (fly >= 1 && t < d.fallT) { // nempel: getar halus ketarik
      pos = [d.stuck[0], d.stuck[1] + Math.sin(t * 14 + i * 2) * 0.006, d.stuck[2]];
      rotZ = d.stuckRot;
    }
    if (t >= d.fallT) { // lepas jatuh ke meja satu-satu (twist)
      const drop = sm((t - d.fallT) / 0.55);
      const land: V3 = [d.stuck[0] + 0.55 + i * 0.13, 1.04, 6.4];
      pos = mix3(d.stuck, land, drop, 0);
      rotZ = d.stuckRot * (1 - drop) + (i % 2 ? 1.35 : -1.35) * drop;
      if (t >= 24) { // disusun jadi barisan rapi di papan kayu
        const s = sm((t - 24.3 - i * 0.25) / 1.2);
        pos = mix3(pos, d.row, s, 0.3);
        rotZ = rotZ * (1 - s);
      }
    }
    return {kind: d.kind, pos, rotZ, scale: 1};
  });
  // --- kacamata Goldman: lepas nempel magnet -> jatuh -> dipasang lagi ---
  let glasses: PropState['glasses'] = {pos: [0.24, 1.56, 6.42], rotZ: 0, scale: 0};
  const gFly = sm((t - 9.7) / 1.25);
  if (t >= 9.7) {
    glasses = {pos: mix3([0.24, 1.56, 6.42], [-0.18, 1.5, 6.12], gFly, 0.2),
      rotZ: -0.4 * gFly + Math.sin(gFly * Math.PI) * 1.2, scale: Math.min(1.35, gFly * 4)};
  }
  if (t >= 23.1) { // ikut lepas jatuh ke meja
    const drop = sm((t - 23.1) / 0.55);
    glasses = {pos: mix3([-0.18, 1.5, 6.12], [0.28, 1.04, 6.05], drop, 0),
      rotZ: -0.4 * (1 - drop), scale: 1.35};
  }
  if (t >= 25.4) { // Goldman memasang kacamatanya lagi
    const back = sm((t - 25.4) / 1.15);
    glasses = {pos: mix3([0.28, 1.04, 6.05], [-0.52, 1.56, 6.42], back, 0.25),
      rotZ: 0, scale: 1.35 * (1 - sm((back - 0.82) / 0.18))};
  }
  // --- papan kayu: sandar barat -> diselipkan nutup magnet -> alas barisan ---
  let board: PropState['board'] = {pos: [-2.52, 1.28, 5.95], rotX: 0, rotZ: 0.22};
  const insert = sm((t - 19.7) / 1.0);
  if (t >= 19.7) {
    board = {pos: mix3([-2.52, 1.28, 5.95], [-0.55, 1.45, 6.16], insert, 0.18),
      rotX: 0, rotZ: 0.22 * (1 - insert)};
  }
  if (t >= 24) {
    const lay = sm((t - 24.1) / 1.1);
    board = {pos: mix3([-0.55, 1.45, 6.16], [1.32, 1.01, 5.92], lay, 0.22),
      rotX: lay * Math.PI / 2, rotZ: 0};
  }
  // --- magnet: di meja -> masuk kotak kayu saat susun ---
  const mMove = sm((t - 27.3) / 1.55);
  const magnet = {pos: mix3(MAGNET, [BOX_X, 0.98, BENCH_Z], mMove, 0.35),
    scale: 1 - 0.38 * mMove};
  // --- tutup kotak kayu menutup payoff ---
  const lidRotX = lerp(-1.95, 0, sm((t - 29.5) / 1.0));
  // --- troli besi: bergeser sendiri mendekat, berhenti dekat meja ---
  const roll = sm((t - 14.4) / 3.0);
  const pushBack = sm((t - 24.2) / 2.3);   // troli didorong balik ke timur saat susun
  const trolley = {pos: [lerp(2.6, 1.38, roll) + pushBack * 0.95, 0, 6.38] as V3,
    wheel: roll * 7.5 - pushBack * 5};
  return {items, glasses, board, magnet, lidRotX, trolley};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const D = diraPos(st.name, lf), G = goldPos(st.name, lf);
  const magnetGaze: V3 = [MAGNET[0], 1.55, MAGNET[2]];
  const trolleyGaze: V3 = [1.6, 0.85, 6.38];
  const boardGaze: V3 = [-0.55, 1.4, 6.1];
  const rowGaze: V3 = [1.32, 1.1, 5.8];
  const boxGaze: V3 = [BOX_X, 1.2, BENCH_Z];
  switch (st.name) {
    case 'hook':
      // benda besi terbang nempel frame 1: Dira mundur kaget, Goldman menatap
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.0, view: 'side', dir: 1, gaze: magnetGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [42, 'point', 'surprised']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.7, view: 'side', dir: -1, gaze: magnetGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [66, 'guard', 'surprised']])});
      break;
    case 'tarik':
      // benda di meja meluncur nempel berlapis: Dira menahan meja
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.2, view: 'side', dir: 1, gaze: magnetGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [52, 'push', 'worried'], [112, 'point', 'surprised']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.0, view: 'side', dir: -1, gaze: magnetGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [70, 'guard', 'surprised'], [118, 'point', 'surprised']])});
      break;
    case 'kacamata':
      // kacamata Goldman tertarik lepas nempel: dia meraba-raba
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.1, view: 'side', dir: 1, gaze: magnetGaze,
        ...seq(lf, [[0, 'walk', 'surprised'], [46, 'point', 'surprised'], [104, 'guard', 'worried']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.0, view: 'side', dir: -1, gaze: magnetGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [40, 'point', 'surprised'], [82, 'guard', 'worried'], [122, 'point', 'worried']])});
      break;
    case 'troli':
      // troli besi jalan sendiri mendekat: berdua melompat mundur
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 3.2, view: 'side', dir: 1, gaze: trolleyGaze,
        ...seq(lf, [[0, 'walk', 'surprised'], [58, 'guard', 'surprised'], [112, 'point', 'surprised']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 3.0, view: 'side', dir: 1, gaze: trolleyGaze,
        ...seq(lf, [[0, 'walk', 'surprised'], [62, 'guard', 'surprised'], [116, 'point', 'worried']])});
      break;
    case 'twist':
      // Dira menyelipkan papan kayu: benda besi lepas jatuh satu-satu
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.4, view: 'side', dir: 1, gaze: boardGaze,
        ...seq(lf, [[0, 'carry', 'worried'], [58, 'push', 'surprised'], [108, 'present', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.0, view: 'side', dir: -1, gaze: boardGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [76, 'guard', 'surprised'], [124, 'present', 'happy']])});
      break;
    case 'susun':
      // barisan rapi di papan + Goldman pasang kacamata + magnet ke kotak
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 2.5, view: 'side', dir: 1,
        gaze: lf < 100 ? rowGaze : boxGaze,
        ...seq(lf, [[0, 'carry', 'happy'], [48, 'bend', 'happy'], [92, 'carry', 'happy'], [128, 'present', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 2.1, view: 'side', dir: lf < 96 ? -1 : 1,
        gaze: lf < 96 ? boardGaze : rowGaze,
        ...seq(lf, [[0, 'walk', 'happy'], [52, 'guard', 'happy'], [100, 'present', 'happy']])});
      break;
    case 'payoff':
      // kotak kayu tertutup + barisan rapi: berhenti tersenyum
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.9, view: lf < 46 ? 'side' : 'front', dir: -1,
        gaze: lf < 46 ? boxGaze : 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [50, 'cheer', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.9, view: lf < 46 ? 'side' : 'front', dir: -1,
        gaze: lf < 46 ? boxGaze : 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [58, 'cheer', 'happy']])});
      break;
    case 'cta':
      // melambai frontal berhenti, kotak kayu + barisan di samping
      P.push({who: 'dira', p: [D[0], 0, D[1]], pace: 1.9, view: 'front', dir: -1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [20, 'wave', 'happy']])});
      P.push({who: 'goldman', p: [G[0], 0, G[1]], pace: 1.9, view: 'front', dir: -1, gaze: 'cam',
        ...seq(lf, [[0, 'present', 'happy'], [34, 'wave', 'happy']])});
      break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 17.1 + f / 30 / 240, nStoryCars: 0};
}

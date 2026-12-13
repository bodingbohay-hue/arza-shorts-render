// SOLIDS: town kit + bangku halte timur + tiang papan HALTE timur.
// Tanpa bus (episode payung): anak berlari di trotoar z~7,1-7,5,
// tidak menembus bangku (x2,475..4,025 z7,32..7,78) / tiang papan.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const HALTE: Box[] = [
  [1.825, 3.375, 0, 0.55, 7.47, 7.93, 'halte bench'],
  [1.5, 1.7, 0, 2.6, 7.8, 8.0, 'halte sign pole'],
];
export const SOLIDS: Box[] = [...townSolids(), ...HALTE];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...HALTE,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'kejar0', kind: 'FLOOR', why: 'lompatan genangan Arza lf28-50 parabola y maks 0,34, mendarat y=0'},
  {key: 'kejar1', kind: 'FLOOR', why: 'lompatan genangan Amira lf42-62 parabola y maks 0,30, mendarat y=0'},
];

// SOLIDS: town kit + rak roti + wadah terpisah (orang tidak menembus rak).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const EXTRA: Box[] = [
  [-7.07, -5.33, 0, 1.3, 4.87, 5.43, 'bread rack'],
  [-7.72, -7.18, 0, 0.52, 5.82, 6.34, 'separate bin'],
];
export const SOLIDS: Box[] = [...townSolids(), ...EXTRA];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...EXTRA];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

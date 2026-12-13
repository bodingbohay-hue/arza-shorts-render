// LOOK: pagi cerah di workshop belakang toko (interior: lampu praktis
// hangat + cahaya jendela pagi). Beda dari fasad grocery frontal, halte
// hujan (19) dan diner/jalanan (18): dinding pegboard teal-abu, lantai
// beton, pipa + selang oranye, genangan biru besar. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: ['hook', 'keran', 'ember', 'kejar', 'twist', 'payoff', 'cta'],
  centre: [0, 6.2] as [number, number],
  pool: [0, 0, 6.2] as [number, number, number],
  lamp: [0, 3.1, 6.6] as [number, number, number],
  lampPt: [0, 2.9, 6.6] as [number, number, number],
  cool: [-3.5, 2.6, 8.5] as [number, number, number],
  warm: [0, 2.9, 7.5] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

// LOOK: dalam toko pagi, lorong lantai keramik cyan mengkilap
// habis dipel (tod indoor; beda dari depan toko malam 26,
// lapangan sore 25, toko perkakas sore 24, lorong kaleng mint
// 23): dinding peach krem, rak kayu timur, kilau lantai putih
// terbaca frame 1, keset merah/oranye/teal/ungu kontras lawan
// keramik. Arza kuning + Dira hijau pop lawan lantai cyan.
// Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
export const INTERIOR = {
  shots: ['hook', 'rem', 'rak', 'balik', 'twist', 'berhenti', 'payoff', 'cta'],
  centre: [0, 6.1] as [number, number],
  pool: [0, 0, 6.1] as [number, number, number],
  lamp: [0, 3.0, 6.1] as [number, number, number],
  lampPt: [0, 2.9, 6.1] as [number, number, number],
  cool: [-3.0, 2.4, 8.4] as [number, number, number],
  warm: [2.5, 3.0, 5.6] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

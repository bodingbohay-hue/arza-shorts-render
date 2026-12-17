// LOOK: teras rumah SORE keemasan (TOD golden; beda dari dalam
// toko pagi 27, depan toko malam 26, lapangan sore 25).
// Lantai teras abu-biru, dinding krem-sage, koper merah besar
// pop lawan lantai; baju gunungan teal/pink/putih/biru (bukan
// kuning Arza). Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const DEFAULT_TOD: Tod = 'golden';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.0] as [number, number],
  pool: [0, 0, 6.0] as [number, number, number],
  lamp: [0, 2.8, 6.0] as [number, number, number],
  lampPt: 70,
  cool: [-3.0, 2.4, 8.6] as [number, number, number],
  warm: [2.5, 3.0, 5.6] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

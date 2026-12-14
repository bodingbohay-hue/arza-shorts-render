// LOOK: sore golden di depan toko PERKAKAS (TOD golden; beda dari
// dalam toko pagi 23, bakery sore 22, taman siang 21). Fasad
// krem-mustard + awning slate, cahaya sore hangat. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const DEFAULT_TOD: Tod = 'golden';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.1] as [number, number],
  pool: [0, 0, 6.1] as [number, number, number],
  lamp: [0, 2.8, 6.1] as [number, number, number],
  lampPt: 70,
  cool: [-3.0, 2.4, 8.6] as [number, number, number],
  warm: [2.5, 3.0, 5.6] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

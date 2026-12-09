// LOOK: siang day di grocery front sudut samping arah HATS, mood 0.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0.4, 2.5] as [number, number],
  pool: [0.4, 0, 2.5] as [number, number, number],
  lamp: [0.4, 2.3, 2.5] as [number, number, number],
  lampPt: 70,
  cool: [0.4, 2.2, 3.9] as [number, number, number],
  warm: [0.4, 2.7, 1.5] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
// Caption di trotoar/jalan (85% tinggi frame), tidak menutup cart/roda/subjek.
export const CAPTION_Y = 0.85;

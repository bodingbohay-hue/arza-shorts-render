// LOOK: pagi day di fasad BAKERY pink/krem sepanjang cerita, mood 0.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: [] as string[],
  centre: [-6.85, 2.5] as [number, number],
  pool: [-6.85, 0, 2.5] as [number, number, number],
  lamp: [-6.85, 2.3, 2.5] as [number, number, number],
  lampPt: 70,
  cool: [-6.85, 2.2, 3.9] as [number, number, number],
  warm: [-6.85, 2.7, 1.5] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
// Caption di trotoar/jalan (85% tinggi frame), tidak menutup rak/label/subjek.
export const CAPTION_Y = 0.85;

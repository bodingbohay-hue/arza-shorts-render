// LOOK: siang cerah di taman (TOD day, bukan golden hujan 19 / DINER 18).
// Rumput hijau + trotoar krem + pohon + bangku + papan TAMAN. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: [] as string[],
  centre: [1.0, 7.2] as [number, number],
  pool: [1.0, 0, 7.2] as [number, number, number],
  lamp: [1.0, 2.6, 7.2] as [number, number, number],
  lampPt: 70,
  cool: [1.0, 2.4, 8.6] as [number, number, number],
  warm: [1.0, 3.0, 5.8] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

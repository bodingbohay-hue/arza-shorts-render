// LOOK: siang cerah di luar toko sepanjang cerita (naskah Cerita 1), mood 0.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 2.5] as [number, number],
  pool: [0, 0, 2.5] as [number, number, number],
  lamp: [0, 2.3, 2.5] as [number, number, number],
  lampPt: [0, 2.3, 2.5] as [number, number, number],
  cool: [0, 2.2, 3.9] as [number, number, number],
  warm: [0, 2.7, 1.5] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;

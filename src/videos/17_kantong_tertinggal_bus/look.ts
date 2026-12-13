// LOOK: golden + gerimis ringan di halte sisi jalan (naskah stok bagian 2).
// Beda set/warna dominan dari Kucing (fasad BAKERY pink/krem): bus teal/krem
// besar + halte teal + jalan abu-biru + backdrop DINER/BOOKS sisi jauh.
// Lampu bus + lampu halte menyala di golden. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const DEFAULT_TOD: Tod = 'golden';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0.1, 10.55] as [number, number],
  pool: [0.1, 0, 10.55] as [number, number, number],
  lamp: [0.1, 2.3, 10.55] as [number, number, number],
  lampPt: 70,
  cool: [0.1, 2.2, 11.9] as [number, number, number],
  warm: [0.1, 2.7, 9.2] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

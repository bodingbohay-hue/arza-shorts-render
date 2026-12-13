// LOOK: siang terik di jalan turunan depan DINER (naskah: siang,
// anak kepanasan). Beda set/warna dominan dari Bus (halte golden
// gerimis) dan Kucing (fasad BAKERY golden sore): langit biru siang,
// jalan abu miring, DINER teal/krem + pasar warna-warni redup.
// Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: [] as string[],
  centre: [-8, 11] as [number, number],
  pool: [-8, 0, 11] as [number, number, number],
  lamp: [-8, 2.3, 11] as [number, number, number],
  lampPt: 70,
  cool: [-8, 2.2, 12.5] as [number, number, number],
  warm: [-8, 2.7, 9.5] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

// LOOK: halaman rumah SIANG terik (TOD day; beda dari teras
// sore 28, dalam toko pagi 27, depan toko malam 26). Tanah krem
// terang supaya bayangan hitam pekat kontras, pagar kayu
// cokelat, pohon hijau kanan, matahari kuning di langit.
// Arza kuning topi biru + Dira hijau pop lawan tanah krem.
// Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.1] as [number, number],
  pool: [0, 0, 6.1] as [number, number, number],
  lamp: [0, 3.2, 6.1] as [number, number, number],
  lampPt: 70,
  cool: [-3.0, 2.6, 8.6] as [number, number, number],
  warm: [2.5, 3.2, 5.6] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

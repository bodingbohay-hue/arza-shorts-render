// LOOK: ruang tamu siang dinding biru muda (tod indoor;
// beda dari mall 30 / teras sore 28 / dalam toko pagi 27).
// Arza kuning + topi biru pop lawan biru muda, Amira ungu.
// Garis angin + kertas putih kontras. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
export const INTERIOR = {
  shots: ['hook', 'kertas', 'topi', 'tahan', 'twist', 'sejuk', 'payoff', 'cta'],
  centre: [0, 6.1] as [number, number],
  pool: [0, 1.2, 6.1] as [number, number, number],
  lamp: [0, 4.4, 6.1] as [number, number, number],
  lampPt: [0, 4.2, 6.3] as [number, number, number],
  cool: [2.6, 2.6, 5.2] as [number, number, number],
  warm: [-2.6, 3.4, 7.4] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

// LOOK: dalam mall terang (tod indoor; beda dari teras sore 28,
// dalam toko pagi 27, depan toko malam 26). Lantai bawah krem-
// teal berubin, eskalator perak panel teal (salah, depan) dan
// panel hijau (benar, belakang), papan panah merah turun /
// hijau naik. Arza kuning pop lawan teal/perak. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
export const INTERIOR = {
  shots: ['hook', 'kencang', 'dibantu', 'mundur', 'twist', 'santai', 'payoff', 'cta'],
  centre: [0, 6.0] as [number, number],
  pool: [0, 1.2, 6.0] as [number, number, number],
  lamp: [0, 4.6, 6.0] as [number, number, number],
  lampPt: [0, 4.4, 6.2] as [number, number, number],
  cool: [-3.0, 3.2, 8.6] as [number, number, number],
  warm: [2.8, 4.2, 5.4] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

// LOOK: dalam toko pagi, lorong rak kaleng panjang (tod indoor;
// beda dari bakery sore golden 22, taman siang 21, workshop 20,
// halte hujan 19). Dinding mint pucat + rak kayu, lampu gantung
// hangat di atas lorong. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
export const INTERIOR = {
  shots: ['hook', 'senggol', 'lorong', 'tangkap', 'twist', 'susun', 'payoff', 'cta'],
  centre: [0, 5.9] as [number, number],
  pool: [0, 0, 5.9] as [number, number, number],
  lamp: [0, 3.0, 5.9] as [number, number, number],
  lampPt: [0, 2.9, 5.9] as [number, number, number],
  cool: [-3.0, 2.4, 8.4] as [number, number, number],
  warm: [2.5, 3.0, 5.6] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

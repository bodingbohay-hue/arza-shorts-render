// LOOK: interior grocery aisle rak, tod indoor pendant hangat (naskah
// stok bagian 5). INTERIOR.shots = semua beat: lampu praktis hangat di
// tengah perjalanan aisle (z=-6,5) jadi key, rak kaleng/kotak depth dua
// sisi. CAPTION_Y 0.85 standar Arza (09): caption jatuh di lantai aisle
// foreground, tidak menutup telur/wajah/karung/kotak.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
export const INTERIOR = {
  shots: ['retak', 'jalan', 'karung', 'kotak', 'keranjang', 'wadah', 'turunkan', 'payoff', 'cta'],
  centre: [0, -6.5] as [number, number],
  pool: [0, 0, -6.5] as [number, number, number],
  lamp: [0, 3.0, -6.5] as [number, number, number],
  lampPt: [0, 2.9, -6.5] as [number, number, number],
  cool: [0, 2.2, -3.4] as [number, number, number],
  warm: [0, 2.9, -6.5] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

// LOOK: depan toko MALAM hari. Kit belum punya Tod 'night'
// (references/11: paling gelap golden), jadi grade golden dipakai
// sebagai lampu hangat toko, dan malamnya dibangun di set.tsx:
// backdrop langit biru tua + bintang menutup sky cylinder, fasad
// gelap, jendela/awning lampu hangat, tanah biru-hijau gelap.
// Karakter unlit billboard tetap terang -> kuning/hijau/ungu pop
// lawan latar malam, bulan krem pucat (bukan kuning Arza).
// Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const DEFAULT_TOD: Tod = 'golden';
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.0] as [number, number],
  pool: [0, 0, 6.0] as [number, number, number],
  lamp: [0, 2.8, 6.0] as [number, number, number],
  lampPt: 70,
  cool: [-3.0, 2.4, 8.6] as [number, number, number],
  warm: [2.5, 3.0, 5.6] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

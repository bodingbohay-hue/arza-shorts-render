// LOOK: golden sore + hujan deras di halte/trotoar (naskah 2026-12-14).
// Beda dari Bus (gerimis ringan + bus teal): hujan deras partikel rapat,
// payung merah besar dominan, genangan besar. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const DEFAULT_TOD: Tod = 'golden';
export const INTERIOR = {
  shots: [] as string[],
  centre: [1.0, 7.5] as [number, number],
  pool: [1.0, 0, 7.5] as [number, number, number],
  lamp: [1.0, 2.3, 7.5] as [number, number, number],
  lampPt: 70,
  cool: [1.0, 2.2, 8.8] as [number, number, number],
  warm: [1.0, 2.7, 6.2] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

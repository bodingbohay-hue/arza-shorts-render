// LOOK (story): episode C "Arza dan Hujan Deras".
// TOD: day outside (beats 1-3), indoor while inside the shop (beats 4-8),
// day again after the rain (beats 9-10).
// MOOD (0 warm / 1 blue night): 0 in beat 1, ramps to 0.65 as the sky darkens
// (beat 2), 0.75 in the storm (beat 3), ramps back to 0 while entering the warm
// shop (beat 4), 0 through beats 5-10. Rain itself is a SetAfter overlay.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [17, 'indoor'],
  [47, 'day'],
];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: ['toko', 'masuk', 'cokelat', 'jendela', 'reda'],
  centre: [0, 2.5] as [number, number],
  pool: [0, 0, 2.5] as [number, number, number],
  lamp: [0, 2.3, 2.5] as [number, number, number],
  lampPt: 70,
  cool: [0, 2.2, 3.9] as [number, number, number],
  warm: [0, 2.7, 1.5] as [number, number, number],
};
export const MOOD = (rt: number): number => {
  if (rt < 6) return 0;
  if (rt < 11) return ((rt - 6) / 5) * 0.65;
  if (rt < 17) return 0.75;
  if (rt < 23) return 0.75 * (1 - (rt - 17) / 6);
  return 0;
};

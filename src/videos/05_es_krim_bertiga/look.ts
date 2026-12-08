// LOOK (story): episode A "Arza dan Es Krim Bertiga".
// TOD: bright day outside (beats 1-5), indoor inside the shop (beats 6-7),
// day again outside (beats 8-9). No rain, no storm in this episode.
// MOOD (0 warm / 1 blue night): 0 throughout - sunny day, warm shop.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [27, 'indoor'],
  [39, 'day'],
];
export const DEFAULT_TOD: Tod = 'day';
export const INTERIOR = {
  shots: ['goldman', 'rasa'],
  centre: [2.3, 2.2] as [number, number],
  pool: [2.3, 0, 2.2] as [number, number, number],
  lamp: [2.3, 2.3, 2.2] as [number, number, number],
  lampPt: [2.3, 2.3, 2.2] as [number, number, number],
  cool: [2.3, 2.2, 3.9] as [number, number, number],
  warm: [2.3, 2.7, 1.2] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;

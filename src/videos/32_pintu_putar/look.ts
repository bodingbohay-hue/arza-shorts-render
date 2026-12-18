// LOOK: pintu masuk mall sore hangat (tod indoor; beda dari
// dalam mall eskalator 30, halaman siang 29, teras sore 28).
// Drum pintu putar kaca biru pucat rangka navy + kanopi koral,
// fasad kaca cahaya oranye luar, lantai kotak krem-koral.
// Arza kuning pop lawan kaca biru pucat. Caption 85%.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
export const INTERIOR = {
  shots: ['hook', 'muter', 'ikut', 'pelan', 'irama', 'keluar', 'payoff', 'cta'],
  centre: [-0.2, 6.0] as [number, number],
  pool: [-0.2, 1.2, 6.0] as [number, number, number],
  lamp: [-0.2, 4.6, 6.0] as [number, number, number],
  lampPt: [-0.2, 4.4, 6.2] as [number, number, number],
  cool: [-3.0, 3.2, 8.6] as [number, number, number],
  warm: [2.8, 4.2, 5.4] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
export const CAPTION_Y = 0.85;

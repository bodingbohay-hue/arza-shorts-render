// LOOK: interior grocery counter, tod indoor, pendant hangat di atas
// counter kit (x=-2,4 z=1,6). Semua beat interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const DEFAULT_TOD: Tod = 'indoor';
const SHOTS = ['menempel', 'kibas', 'tarik', 'tiup', 'struk', 'lepas', 'hitung', 'payoff', 'cta'];
export const INTERIOR = {
  shots: SHOTS,
  centre: [-1.1, 0.9] as [number, number],
  pool: [-1.5, 0, 1.2] as [number, number, number],
  lamp: [-2.4, 2.8, 1.6] as [number, number, number],
  lampPt: [-1.6, 2.4, 1.3] as [number, number, number],
  cool: [0.4, 2.1, 3.4] as [number, number, number],
  warm: [-1.4, 2.6, 1.4] as [number, number, number],
};
export const MOOD = (_rt: number): number => 0;
// Caption 85% tinggi frame: jatuh di lantai checker, tidak menutup
// tangan/wajah/uang (subjek MS + sy kamera mengangkat badan ke atas).
export const CAPTION_Y = 0.85;

// SOLIDS: town kit + bus (segmen, lubang pintu/jendela dibiarkan terbuka
// supaya ray occlusion ke wajah pemilik di pintu tidak kena dinding bus)
// + bangku/atap halte + tiang tanda. Bus TIDAK masuk LOGIC_SOLIDS: pemilik
// berdiri di pintu/dalam bus (inCar) dan bus bergerak beat berangkat;
// anak tidak pernah masuk badan bus (berhenti di trotoar z<=8,95).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const BUS: Box[] = [
  // sisi pintu (z 9,4): segmen depan pintu, segmen belakang pintu, band atas, skirt bawah
  [-3.85, -3.48, 0, 2.95, 9.32, 9.52, 'bus front side'],
  [-2.42, 4.05, 0.35, 1.05, 9.32, 9.52, 'bus side lower'],
  [-2.42, 4.05, 2.25, 2.95, 9.32, 9.52, 'bus side upper'],
  [-3.48, -2.42, 2.25, 2.95, 9.32, 9.52, 'bus door header'],
  [-3.85, 4.05, 2.85, 3.05, 9.4, 11.7, 'bus roof'],
];
const HALTE: Box[] = [
  [2.475, 4.025, 0, 0.55, 7.32, 7.78, 'halte bench'],
  [4.75, 4.95, 0, 2.6, 7.8, 8.0, 'halte sign pole'],
];
export const SOLIDS: Box[] = [...townSolids(), ...BUS];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...HALTE,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

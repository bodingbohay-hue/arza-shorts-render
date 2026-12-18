// SOLIDS: pintu masuk mall custom: fasad kaca belakang utara
// (segmen barat + timur, celah tengah di belakang drum pintu
// putar), lengkung kaca drum sisi timur + barat (celah keluar
// selatan menghadap kamera + celah utara terbuka), papan
// direktori timur. Sayap pintu yang muter prop set tidak
// dimasukkan (audit visual di proof stills: pemain di
// kompartemen antar-sayap, tidak menembus sayap).
type Box = [number, number, number, number, number, number, string];
const MALL: Box[] = [
  [-6.5, -2.10, 0, 6.2, 4.45, 4.70, 'fasad kaca barat'],
  [0.60, 6.5, 0, 6.2, 4.45, 4.70, 'fasad kaca timur'],
  // lengkung drum: timur x0,48..0,58 z5,55..6,45; barat x-2,08..-1,98
  [0.48, 0.58, 0, 2.9, 5.55, 6.45, 'lengkung kaca drum timur'],
  [-2.08, -1.98, 0, 2.9, 5.55, 6.45, 'lengkung kaca drum barat'],
  [2.55, 3.05, 0, 2.0, 5.15, 5.35, 'papan direktori mall'],
];
export const SOLIDS: Box[] = [...MALL];
export const LOGIC_SOLIDS: Box[] = [...MALL];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

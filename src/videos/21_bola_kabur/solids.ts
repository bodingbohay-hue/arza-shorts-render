// SOLIDS: set taman custom (Town/grocery TIDAK dipakai): bangku taman
// x2,7 z6,35, tiang papan TAMAN x4,6 z5,55, batang pohon latar,
// kotak mainan tumpah x-2,75. Pemain di trotoar z~6,95-7,45, kamera
// selatan; tidak menembus bangku/papan/pohon.
type Box = [number, number, number, number, number, number, string];
const PARK: Box[] = [
  [1.95, 3.45, 0, 0.85, 6.12, 6.58, 'park bench'],
  [4.13, 4.23, 0, 2.2, 5.48, 5.62, 'taman sign post L'],
  [4.97, 5.07, 0, 2.2, 5.48, 5.62, 'taman sign post R'],
  [3.93, 5.27, 1.55, 2.25, 5.48, 5.62, 'taman sign board'],
  [-4.35, -4.05, 0, 2.6, 4.65, 4.95, 'tree trunk W'],
  [0.35, 0.65, 0, 2.6, 4.55, 4.85, 'tree trunk C'],
  [3.15, 3.45, 0, 2.6, 4.65, 4.95, 'tree trunk E'],
  [7.05, 7.35, 0, 2.6, 4.7, 5.0, 'tree trunk far E'],
  [-3.25, -2.3, 0, 0.75, 6.75, 7.55, 'toy box tipped'],
];
export const SOLIDS: Box[] = [...PARK];
export const LOGIC_SOLIDS: Box[] = [...PARK];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'tangkap0', kind: 'FLOOR', why: 'lompatan tangkap bola biru Arza lf40-78 parabola y maks 0,38, mendarat y=0'},
];

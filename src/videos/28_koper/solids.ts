// SOLIDS: teras rumah sore custom (Town/grocery/workshop TIDAK
// dipakai): dinding rumah utara z3,5-3,7 + tiang teras kiri-
// kanan. Pemain di lantai teras z~5,7-6,6. Koper merah prop
// bergerak tidak dimasukkan (Arza/Amira memang duduk di atas
// tutupnya, pose sit bebas FLOOR; audit visual di proof).
type Box = [number, number, number, number, number, number, string];
const TERAS: Box[] = [
  [-4.6, 4.6, 0, 3.4, 3.5, 3.7, 'dinding rumah'],
  [-2.75, -2.5, 0, 3.0, 4.55, 4.8, 'tiang teras barat'],
  [2.5, 2.75, 0, 3.0, 4.55, 4.8, 'tiang teras timur'],
];
export const SOLIDS: Box[] = [...TERAS];
export const LOGIC_SOLIDS: Box[] = [...TERAS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

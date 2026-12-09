// Solids interior grocery (geometri kit store.tsx): counter kasir,
// register di atasnya, rak dinding kiri, rak aisle, dinding. Format
// [x0,x1,y0,y1,z0,z1,nama]. Kamera + subjek tidak boleh masuk kotak ini.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-3.26, -1.54, 0, 1.05, 1.18, 2.02, 'counter kasir kit'],
  [-0.56, 1.26, 0, 1.05, 1.66, 2.44, 'meja kasir'],
  [-2.88, -2.32, 1.05, 1.62, 1.36, 1.84, 'register'],
  [-3.95, -3.45, 0.9, 2.3, 0.5, 2.7, 'rak dinding kiri'],
  [-1.62, -1.0, 0, 2.2, -11.9, -2.2, 'rak aisle kiri'],
  [1.0, 1.62, 0, 2.2, -11.9, -2.2, 'rak aisle kanan'],
  [-4.05, -3.95, 0, 3.6, -14, 4, 'dinding kiri'],
  [3.95, 4.05, 0, 3.6, -14, 4, 'dinding kanan'],
  [-4, 4, 0, 3.6, -14.05, -13.95, 'dinding belakang'],
  [-4, -1.2, 0, 3.6, 3.95, 4.05, 'dinding depan kiri'],
  [1.2, 4, 0, 3.6, 3.95, 4.05, 'dinding depan kanan'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 0.5);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

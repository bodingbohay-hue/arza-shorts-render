// SOLIDS: set depan BAKERY custom (Town/grocery/workshop/taman TIDAK
// dipakai): dinding fasad utara z4,14-4,38, meja adonan tengah
// x-1,15..1,15 z5,33..6,17, oven display trotoar timur, bangku
// loyang barat. Pemain di trotoar z>=6,35 atau x di luar meja,
// kamera di selatan; kursi/keranjang bergeser = prop dinamis.
type Box = [number, number, number, number, number, number, string];
const BAKERY: Box[] = [
  [-6.5, 6.5, 0, 4.6, 4.12, 4.38, 'bakery facade wall'],
  [-1.15, 1.15, 0, 0.95, 5.33, 6.17, 'dough table'],
  [2.35, 3.45, 0, 1.75, 4.95, 5.8, 'oven display'],
  [-3.35, -2.45, 0, 0.8, 5.0, 5.7, 'tray bench west'],
];
export const SOLIDS: Box[] = [...BAKERY];
export const LOGIC_SOLIDS: Box[] = [...BAKERY];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'dorong0', kind: 'FLOOR', why: 'lompatan mundur Dira+Amira beat dorong lf10-50 parabola y maks 0,2, mendarat y=0'},
];

// SOLIDS: interior toko pagi custom (Town/grocery/workshop TIDAK
// dipakai): dinding belakang utara z4,12-4,38 dengan rak kaleng,
// meja counter panjang tengah x-2,75..2,75 z5,42..6,08 tempat
// barisan kaleng domino + menara barat + kaleng raksasa timur.
// Pemain di lorong selatan z>=6,35, kamera di selatan lagi.
type Box = [number, number, number, number, number, number, string];
const TOKO: Box[] = [
  [-6.5, 6.5, 0, 4.6, 4.12, 4.38, 'dinding belakang toko'],
  [-2.75, 2.75, 0, 0.95, 5.42, 6.08, 'counter kaleng panjang'],
];
export const SOLIDS: Box[] = [...TOKO];
export const LOGIC_SOLIDS: Box[] = [...TOKO];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'tangkap0', kind: 'FLOOR', why: 'lompatan tangkap Arza beat tangkap lf16-58 parabola y maks 0,26, mendarat y=0'},
];

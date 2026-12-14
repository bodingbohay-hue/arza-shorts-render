// SOLIDS: depan toko perkakas sore custom (Town/grocery/workshop
// TIDAK dipakai): dinding fasad utara z4,12-4,38 papan PERKAKAS +
// pegboard, meja kerja panjang tengah x-2,75..2,75 z5,37..6,13
// tempat magnet raksasa + kotak kayu + papan kayu. Pemain di
// trotoar selatan z>=6,4, kamera di selatan lagi.
type Box = [number, number, number, number, number, number, string];
const TOKO: Box[] = [
  [-6.5, 6.5, 0, 4.6, 4.12, 4.38, 'dinding fasad toko perkakas'],
  [-2.75, 2.75, 0, 0.95, 5.37, 6.13, 'meja kerja panjang'],
];
export const SOLIDS: Box[] = [...TOKO];
export const LOGIC_SOLIDS: Box[] = [...TOKO];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

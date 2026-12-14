// SOLIDS: lapangan sore custom (Town/grocery/workshop TIDAK
// dipakai): pagar kayu utara z3,82-3,98 + batang pohon kiri-kanan.
// Pemain di area jungkat-jungkit z~6,0 x-1,9..2,7, kamera di
// selatan lagi. Titik tumpu tengah tidak dimasukkan: Amira duduk
// bergeser sampai x0,72 di atas papan (PS checker abaikan y).
type Box = [number, number, number, number, number, number, string];
const LAPANGAN: Box[] = [
  [-7, 7, 0, 1.15, 3.82, 3.98, 'pagar kayu lapangan'],
  [-3.75, -3.35, 0, 2.6, 4.35, 4.75, 'batang pohon barat'],
  [3.35, 3.75, 0, 2.6, 4.35, 4.75, 'batang pohon timur'],
];
export const SOLIDS: Box[] = [...LAPANGAN];
export const LOGIC_SOLIDS: Box[] = [...LAPANGAN];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

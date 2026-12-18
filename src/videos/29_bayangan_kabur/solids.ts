// SOLIDS: halaman rumah siang custom (Town/grocery/workshop
// TIDAK dipakai): pagar kayu belakang z3,95-4,15, batang pohon
// kanan, pagar kecil kiri yang dilompati bayangan. Pemain di
// tanah halaman z~6,1-6,55; Arza berhenti di kanan pagar kecil
// (x-1,45), tidak menembus. Bayangan = siluet prop di set.tsx,
// bukan pemain, tidak masuk solids.
type Box = [number, number, number, number, number, number, string];
const HALAMAN: Box[] = [
  [-5.2, 5.2, 0, 1.15, 3.95, 4.15, 'pagar kayu belakang'],
  [2.18, 2.52, 0, 2.3, 4.58, 4.92, 'batang pohon kanan'],
  [-2.68, -1.62, 0, 0.58, 5.95, 6.15, 'pagar kecil kiri'],
];
export const SOLIDS: Box[] = [...HALAMAN];
export const LOGIC_SOLIDS: Box[] = [...HALAMAN];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

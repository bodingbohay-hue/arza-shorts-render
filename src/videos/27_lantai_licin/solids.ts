// SOLIDS: dalam toko pagi custom: dinding belakang utara,
// rak barang timur (yang digoyang Arza), tumpukan keset/kardus
// barat. Pemain di lorong z~6,05 (Arza, lantai licin) dan tepi
// kering utara z~5,42 (Dira). Ember pel/keset hamparan prop
// bergerak tidak dimasukkan.
type Box = [number, number, number, number, number, number, string];
const TOKO: Box[] = [
  [-4.4, 4.4, 0, 4.4, 4.12, 4.38, 'dinding belakang toko'],
  [1.62, 2.42, 0, 2.6, 5.42, 5.98, 'rak barang timur'],
  [-2.42, -1.92, 0, 0.62, 5.95, 6.45, 'tumpukan keset kardus barat'],
];
export const SOLIDS: Box[] = [...TOKO];
export const LOGIC_SOLIDS: Box[] = [...TOKO];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

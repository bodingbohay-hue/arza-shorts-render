// SOLIDS: depan toko malam custom (Town/grocery TIDAK dipakai):
// fasad toko utara z3,45-3,65, batang pohon besar timur, peti kayu
// barat. Pemain di trotoar z~5,5-6,5. Bulan/tangga/sapu prop
// bergerak tidak dimasukkan (checker abaikan y untuk PS, tangga
// memang disandarkan ke pohon dan Dira berdiri di anak tangga).
type Box = [number, number, number, number, number, number, string];
const MALAM: Box[] = [
  [-4.4, 4.4, 0, 3.3, 3.45, 3.65, 'fasad toko malam'],
  [1.38, 1.78, 0, 2.7, 4.62, 5.02, 'batang pohon besar'],
  [-2.35, -1.85, 0, 0.5, 4.95, 5.45, 'peti kayu barat'],
];
export const SOLIDS: Box[] = [...MALAM];
export const LOGIC_SOLIDS: Box[] = [...MALAM];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // Gate FLOOR mengasumsi lantai y=0; Dira memang memanjat tangga
  // sandar pohon (kaki di anak tangga, p[1] naik 0->1,5 lalu turun
  // lagi beat jatuh). Audit kaki-vs-anak-tangga visual di proof.
  {key: 'tangga0', kind: 'FLOOR', why: 'Dira memanjat tangga sandar pohon, kaki di anak tangga y0->1,5'},
  {key: 'sapu0', kind: 'FLOOR', why: 'Dira tetap di atas tangga menggoyang ranting y1,5'},
  {key: 'jatuh0', kind: 'FLOOR', why: 'Dira turun tangga y1,5->0 saat bulan jatuh melayang'},
];

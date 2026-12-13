// SOLIDS: set turunan custom (bukan Town kit datar). Fasad jauh
// (z>=16,2) + lapak pasar + tiang banner sebagai solid kamera/
// oklusi; LOGIC hanya rintangan rendah yang tidak boleh ditembus
// orang (lapak, tiang, pohon, bangku antrean). Gerobak TIDAK masuk
// solid: prop bergerak, Dira menempel di sisinya beat rem/payoff.
// Jalan/trotoar miring tidak masuk solid (permukaan, bukan dinding).
type Box = [number, number, number, number, number, number, string];

// fasad jauh bertingkat mengikuti turunan: [x0,x1] per bangunan set.tsx
const FACADES: Box[] = [
  [5.5, 11.5, 0, 9, 16.2, 22, 'bldg timur'],
  [-0.5, 5.5, 0, 9, 16.2, 22, 'bldg kopi'],
  [-5.2, -0.5, 0, 9, 16.2, 22, 'bldg DINER'],
  [-10.5, -5.2, 0, 9, 16.2, 22, 'bldg buku'],
  [-15.5, -10.5, 0, 9, 16.2, 22, 'bldg toko'],
  [-21.5, -15.5, 0, 9, 16.2, 22, 'bldg pasar'],
  [-27, -21.5, 0, 9, 16.2, 22, 'bldg barat'],
];
const STALLS: Box[] = [
  [-14.1, -12.3, 0, 2.6, 14.2, 15.6, 'lapak woman'],
  [-17.1, -15.3, 0, 2.6, 14.05, 15.45, 'lapak man'],
  [-11.1, -9.3, 0, 2.6, 14.2, 15.6, 'lapak shopper'],
];
export const SOLIDS: Box[] = [...FACADES, ...STALLS];
export const LOGIC_SOLIDS: Box[] = [
  // meja lapak (orang minggir ke belakang/samping, tidak menembus)
  [-13.9, -12.5, 0, 1.0, 14.7, 15.3, 'meja lapak woman'],
  [-16.9, -15.5, 0, 1.0, 14.7, 15.3, 'meja lapak man'],
  [-10.9, -9.5, 0, 1.0, 14.7, 15.3, 'meja lapak shopper'],
  // pohon trotoar jauh
  [3.85, 4.15, 0, 2.2, 14.65, 14.95, 'pohon'],
  [-3.65, -3.35, 0, 2.2, 14.65, 14.95, 'pohon'],
  [-11.65, -11.35, 0, 2.2, 14.65, 14.95, 'pohon'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // Gate FLOOR engine mengasumsi lantai datar y=0. Episode ini jalan
  // turunan/tanjakan beneran: kaki semua orang di p[1]=slopeY(x)
  // (+ lompatan Dira beat es). Waive per shot, audit kaki-vs-
  // permukaan miring dilakukan numerik terpisah (lihat README).
  ...['hook', 'kejar', 'es', 'rem', 'pasar', 'berhenti', 'payoff', 'moral', 'cta']
    .map((key) => ({key: key + '0', kind: 'FLOOR', why: 'jalan turunan/tanjakan: kaki di permukaan miring slopeY(x), bukan lantai datar y=0'})),
];

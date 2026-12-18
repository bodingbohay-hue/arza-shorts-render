// SOLIDS: dalam mall custom: dinding toko belakang utara +
// kolom atrium kiri-kanan. Pemain di eskalator diagonal /
// lantai atas y2,20 / lantai bawah y0 (z~5,0-6,4). Eskalator,
// lantai atas, papan arah prop set tidak dimasukkan (audit
// kaki-vs-anak-tangga visual di proof stills).
type Box = [number, number, number, number, number, number, string];
const MALL: Box[] = [
  [-6.5, 6.5, 0, 6.2, 3.35, 3.6, 'dinding toko mall belakang'],
  [-4.35, -3.95, 0, 5.6, 4.3, 4.7, 'kolom atrium barat'],
  [4.55, 4.95, 0, 5.6, 4.3, 4.7, 'kolom atrium timur'],
];
export const SOLIDS: Box[] = [...MALL];
export const LOGIC_SOLIDS: Box[] = [...MALL];
// Gate FLOOR engine mengasumsi lantai datar y=0. Episode ini
// memang bertingkat: Arza lari/berdiri di anak tangga eskalator
// (p[1]=slopeY(x)), Amira+Goldman di lantai atas y2,20, payoff/
// CTA bertiga di lantai atas. Waive per shot, audit kaki-vs-
// anak tangga/lantai atas dilakukan visual di proof stills.
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] =
  [...['hook', 'kencang', 'dibantu', 'mundur', 'twist', 'santai', 'payoff', 'cta']
    .map((key) => key + '0'), 'kencang1', 'kencang1~']
    .map((key) => ({key, kind: 'FLOOR',
      why: 'mall bertingkat: kaki di anak tangga eskalator slopeY(x) / lantai atas y2,20, bukan lantai datar y=0'}));

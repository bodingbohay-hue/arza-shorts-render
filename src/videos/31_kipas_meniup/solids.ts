// SOLIDS: ruang tamu custom: dinding belakang utara +
// dinding samping jauh. Pemain di lantai datar y=0 z~6,1-6,5.
// Kipas/meja/kursi/jendela prop set tidak dimasukkan (audit
// visual di proof stills).
type Box = [number, number, number, number, number, number, string];
const ROOM: Box[] = [
  [-6.5, 6.5, 0, 5.2, 4.45, 4.7, 'dinding ruang tamu belakang'],
  [-4.6, -4.35, 0, 5.2, 4.7, 8.6, 'dinding samping barat'],
  [4.35, 4.6, 0, 5.2, 4.7, 8.6, 'dinding samping timur'],
];
export const SOLIDS: Box[] = [...ROOM];
export const LOGIC_SOLIDS: Box[] = [...ROOM];
// Gate FLOOR: Arza melompat menangkap kertas di beat kertas
// (y>0 sesaat) dan duduk di kursi payoff/cta (sit exempt
// engine). Waive FLOOR shot kertas saja, audit visual proof.
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'kertas0', kind: 'FLOOR',
   why: 'Arza melompat menangkap kertas beterbangan, kaki memang lepas lantai sesaat'},
];

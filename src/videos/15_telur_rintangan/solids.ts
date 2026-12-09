// Solids checker: kota kit + interior grocery aisle episode ini.
// Format Box = [x0, x1, y0, y1, z0, z1, label].
// Rak aisle kit: muka rak x=+-1,15, slab x=+-1,5, z -11,85..-2,25.
// Kamera episode selalu di koridor aisle (|az| <= 10), pemain x -0,34..
// 0,52, keranjang jalur kanan x=0,72..0,76: tidak ada yang menembus rak.
// Karung/kotak/crate wadah TIDAK masuk solids: karung memang dilangkahi
// Arza, kotak digeser Dira, crate wadah didekati dari depan; memasukkannya
// membuat checker menandai kontak yang memang disengaja cerita. Kontak
// visualnya dicek di proof still tiap beat.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const INTERIOR_SOLIDS: Box[] = [
  [-1.62, -1.12, 0, 2.2, -11.9, -2.2, 'rak aisle kiri'],
  [1.12, 1.62, 0, 2.2, -11.9, -2.2, 'rak aisle kanan'],
  [-4.05, -3.95, 0, 3.6, -14, 4, 'dinding kiri toko'],
  [3.95, 4.05, 0, 3.6, -14, 4, 'dinding kanan toko'],
  [-4, -1.2, 0, 3.6, 3.9, 4.25, 'dinding depan kiri'],
  [1.2, 4, 0, 3.6, 3.9, 4.25, 'dinding depan kanan'],
  [-1.2, 1.2, 2.62, 3.6, 3.9, 4.25, 'header pintu toko'],
  [-3.25, -1.55, 0, 1.1, 1.2, 2.0, 'counter lama kit'],
];
export const SOLIDS: Box[] = [...townSolids(), ...INTERIOR_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...INTERIOR_SOLIDS,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

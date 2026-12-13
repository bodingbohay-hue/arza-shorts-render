// SOLIDS: town kit (di belakang dinding workshop, tidak pernah
// dimasuki) + perabot workshop: dinding utara z4,15-4,4, meja kerja
// barat, rak timur, tumpukan kotak timur (menutupi keran utama).
// Pemain selalu z>=5,0 di lantai beton z4,4-9,2; kamera di selatan.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const WORKSHOP: Box[] = [
  [-6.5, 6.5, 0, 3.6, 4.1, 4.42, 'workshop back wall'],
  [-4.55, -3.25, 0, 0.98, 4.42, 5.25, 'workbench'],
  [4.05, 5.15, 0, 2.5, 4.42, 5.05, 'east shelf'],
  [2.35, 3.6, 0, 1.42, 4.42, 5.35, 'crate stack main valve'],
  [-5.6, -4.75, 0, 2.3, 4.42, 5.0, 'west shelf'],
];
export const SOLIDS: Box[] = [...townSolids(), ...WORKSHOP];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...WORKSHOP,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

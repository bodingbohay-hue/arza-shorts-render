// TAKES: "Kipasnya Meniup Semua!" — variasi jarak kamera
// aturan user 2026-12-11 + rencana staging naskah: hook MS
// medium (kipas besar + kertas beterbangan + jendela kanan
// terbaca frame 1), kertas FS wide tracking samping, topi
// MS medium kejar, tahan FS wide, twist MCU close penting
// (Amira putar kipas, satu-satunya close + push-in), sejuk
// FS wide topi turun, payoff MS medium, cta MS medium.
// Proporsi: close 4,5/36=12,5%, wide 13,5/36=37,5%,
// medium 18/36=50% (camera-kipas-meniup.json).
// Kamera selatan menghadap dinding utara; muka+badan ngadep
// target/arah gerak (face-direction gate 2026-12-13),
// frontal hanya CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: kipas besar berputar kiri, Arza condong melawan angin, kertas beterbangan melintasi frame, Amira pegang kursi, jendela kanan terlihat', keys: [
    K(R.hook, ['arza', 'amira', 'prop:kipas'], 'MS', 14, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.32})]},
  {name: 'kertas', why: 'FS wide tracking samping: kertas berputar mengelilingi ruangan, Arza lompat menangkap, kertas nempel di wajah', keys: [
    K(R.kertas, ['arza', 'amira', 'prop:kipas'], 'FS', 18, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.20})]},
  {name: 'topi', why: 'MS medium: topi biru terlepas terbang ke kanan, Arza lari mengejar muka+badan ngadep topi, topi berputar di atas jendela', keys: [
    K(R.topi, ['arza', 'amira'], 'MS', 10, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.02})]},
  {name: 'tahan', why: 'FS wide: Amira menahan kursi yang bergeser, Arza pegang tepi meja, badan miring melawan angin', keys: [
    K(R.tahan, ['arza', 'amira', 'prop:kipas'], 'FS', -12, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.20})]},
  {name: 'twist', why: 'MCU close penting + push-in satu-satunya: Amira memutar kepala kipas menghadap jendela, garis angin berbelok keluar', keys: [
    K(R.twist, ['amira', 'prop:kipas'], 'MCU', 20, 7, 40, {arc: 0, settle: [0, 0.01], push: 1.24, smooth: 0, sx: -0.02, sy: 0.08})]},
  {name: 'sejuk', why: 'FS wide: angin sepoi keluar jendela, topi melayang turun mendarat tepat di kepala Arza', keys: [
    K(R.sejuk, ['arza', 'amira', 'prop:jendela'], 'FS', 8, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22})]},
  {name: 'payoff', why: 'MS medium: berdua duduk santai di bantal, sejuk, jempol, kipas menghadap jendela', keys: [
    K(R.payoff, ['arza', 'amira'], 'MS', -6, 6, 40, {...STILL, sx: -0.02, sy: 0.02, push: 1.10})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal berhenti, kertas terakhir melintas pelan, loop ke hook kipas kencang', keys: [
    K(R.cta, ['arza', 'amira'], 'MS', 0, 6, 40, {...STILL, sx: -0.02, sy: 0.02, push: 1.10})]},
];

export const PROPS: Props = {
  kipas: [[-2.15, 1.30, 6.0], [0.80, 1.05, 0.45]],
  jendela: [[2.35, 2.15, 4.78], [0.95, 1.10, 0.15]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

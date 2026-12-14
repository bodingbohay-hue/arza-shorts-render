// TAKES: "Jungkat-Jungkitnya Nggak Mau Turun!" — variasi jarak
// kamera aturan user 2026-12-11 sesuai naskah: hook MS medium,
// karung MS medium, balik MS medium, goyang FS wide, twist MCU
// close (Amira geser ke tengah, momen penting satu-satunya close),
// main FS wide, payoff MS medium, cta MS medium. Proporsi:
// close 5/36=14%, medium 21/36=58%, wide 10/36=28%
// (camera-shots.json di folder stills). Push/pull 0 (stabil).
// CATATAN hook: naskah menulis wide, tetapi camera_distance_check
// menolak beat-1 wide (hook detik pertama wajib close/medium agar
// terbaca tanpa suara). MS grup dengan subjek kedua ujung papan
// tetap menampilkan papan miring ekstrem UTUH frame 1 (kamera grup
// MS justru lebih jauh dari FS), jadi maksud naskah terpenuhi dan
// gate lolos. Kamera selatan menghadap lapangan utara; muka+badan
// profil ke lawan main/papan (face-direction gate 2026-12-13),
// frontal hanya CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: papan jungkat-jungkit miring ekstrem utuh, Arza terangkat tinggi ujung kiri memegang pegangan, Amira ujung kanan bawah menatap Arza, terbaca tanpa suara', keys: [
    K(R.hook, ['arza', 'amira', 'pos:0,1.0,6.0,0.95'], 'MS', -6, 5, 40, {...STILL, sx: 0, sy: 0.07})]},
  {name: 'karung', why: 'MS medium: Amira menyeret karung pasir dari tanah naik ke ujung papannya, papan mulai bergerak, Arza menatap ke bawah', keys: [
    K(R.karung, ['arza', 'amira', 'pos:0.35,0.85,6.1,0.95'], 'MS', 5, 5, 40, {...STILL, sx: -0.04, sy: 0.06})]},
  {name: 'balik', why: 'MS medium: papan berbalik miring, Arza meluncur turun cepat, Amira terangkat tinggi, keduanya saling menatap', keys: [
    K(R.balik, ['arza', 'amira', 'pos:0,1.0,6.0,0.95'], 'MS', -8, 5, 40, {...STILL, sx: -0.04, sy: 0.07})]},
  {name: 'goyang', why: 'FS wide: papan bergoyang naik-turun makin cepat, karung pasir bergeser di ujung, Arza+Amira berpegangan menghadap satu sama lain, pagar+pohon lapangan terbaca', keys: [
    K(R.goyang, ['arza', 'amira', 'pos:0,0.95,6.0,1.0'], 'FS', 5, 5, 40, {...STILL, sx: -0.06, sy: 0.04})]},
  {name: 'twist', why: 'MCU close penting: Amira bergeser duduk mendekati tengah papan, goyangan melambat, papan berhenti seimbang mendatar', keys: [
    K(R.twist, ['amira', 'pos:0.4,0.9,6.0,0.55'], 'MCU', 4, 5, 40, {...STILL, sx: 0, sy: 0.06})]},
  {name: 'main', why: 'FS wide: Arza+Amira naik-turun bergantian pelan teratur, karung pasir penyeimbang di ujung Amira, lapangan sore terbaca', keys: [
    K(R.main, ['arza', 'amira', 'pos:0,0.95,6.0,1.0'], 'FS', -5, 5, 40, {...STILL, sx: -0.1, sy: 0.04})]},
  {name: 'payoff', why: 'MS medium: berdua berhenti seimbang papan mendatar, tersenyum saling menatap, karung di ujung Amira', keys: [
    K(R.payoff, ['arza', 'amira', 'pos:0,0.95,6.0,0.9'], 'MS', 0, 5, 40, {...STILL, sx: -0.1, sy: 0.06})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal ke kamera berhenti di papan mendatar, loop ke hook miring ekstrem', keys: [
    K(R.cta, ['arza', 'amira', 'pos:0,0.95,6.0,0.9'], 'MS', 0, 5, 40, {...STILL, sx: -0.1, sy: 0.06})]},
];

export const PROPS: Props = {
  plank: [[0, 0.95, 6.0], [1.65, 0.55, 0.25]],
  pivot: [[0, 0.45, 6.0], [0.35, 0.45, 0.3]],
  sacks: [[2.55, 0.3, 5.85], [0.55, 0.3, 0.35]],
  sign: [[-2.6, 1.35, 3.95], [0.75, 0.22, 0.06]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

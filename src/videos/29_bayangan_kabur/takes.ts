// TAKES: "Bayangan Arza Kabur Sendiri!" — variasi jarak kamera
// aturan user 2026-12-11: hook MS medium (bayangan hitam sudah
// berlari lepas dari badan + pohon kanan terlihat sejak frame
// 1), kejar FS wide tracking, ngumpet MS medium, tangkap MS
// medium, twist MCU close (berdiri di bawah matahari, bayangan
// menyusut di bawah kaki, momen penting satu-satunya close),
// balik FS wide, payoff MS medium, cta MS medium. Proporsi:
// close 5/36=14%, medium 21/36=58%, wide 10/36=28%
// (camera-shots.json di folder stills). Push-in 1x saja (twist,
// push 1,06 ke lingkaran bayangan kecil), sisanya stabil +
// variasi azimuth. Kamera selatan menghadap halaman utara;
// muka+badan profil ke bayangan/arah lari (face-direction gate
// 2026-12-13), frontal hanya CTA melambai berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: bayangan hitam Arza sudah berlari menjauh ke kiri tanpa badan di atasnya, Arza menatap tanah kosong di kakinya, Dira menunjuk bayangan, pohon besar kanan + pagar terlihat', keys: [
    K(R.hook, ['arza', 'dira', 'pos:0.3,0.62,6.05,1.55'], 'MS', -5, 6, 40, {...STILL, sx: -0.03, sy: 0.02})]},
  {name: 'kejar', why: 'FS wide tracking samping: Arza berlari profil mengejar bayangannya ke kiri, bayangan melompat pagar kecil, Arza berhenti menatap pagar, Dira menyusul di belakang', keys: [
    K(R.kejar, ['arza', 'pos:-0.9,0.6,6.1,1.4'], 'FS', 4, 6, 40, {...STILL, sx: -0.04, sy: 0.02})]},
  {name: 'ngumpet', why: 'MS medium: bayangan melesat balik melewati Arza lalu bersembunyi di bayangan pohon kanan, cuma ujung kepala+topi menyembul, Arza mengintip dari sisi lain pohon', keys: [
    K(R.ngumpet, ['arza', 'dira', 'pos:0.4,0.62,6.1,1.4'], 'MS', -4, 6, 40, {...STILL, sx: -0.03, sy: 0.02})]},
  {name: 'tangkap', why: 'MS medium: Arza menerkam tanah tempat bayangan ngumpet, bayangan meluncur ke belakangnya berdiri berkacak pinggang, Arza menoleh menatapnya, Dira sadar posisi matahari', keys: [
    K(R.tangkap, ['arza', 'dira', 'pos:0.45,0.62,6.15,1.3'], 'MS', 5, 6, 40, {...STILL, sx: -0.03, sy: 0.02})]},
  {name: 'twist', why: 'MCU close penting + push-in satu-satunya: Dira menuntun Arza berdiri tepat di bawah matahari tengah halaman, bayangan menyusut jadi lingkaran kecil persis di bawah kaki Arza', keys: [
    K(R.twist, ['arza', 'dira', 'pos:-0.1,0.55,6.15,1.0'], 'MCU', -5, 7, 40, {arc: 0, settle: [0, 0.01], push: 1.06, smooth: 0, sx: -0.02, sy: 0.02})]},
  {name: 'balik', why: 'FS wide: bayangan kecil di bawah kaki memanjang menempel lagi ke kaki Arza, Arza melompat kecil dua kali bayangannya ikut melompat persis sama, Dira bersorak', keys: [
    K(R.balik, ['arza', 'dira', 'pos:-0.15,0.62,6.15,1.35'], 'FS', 4, 6, 40, {...STILL, sx: -0.04, sy: 0.02})]},
  {name: 'payoff', why: 'MS medium: Arza dan Dira menari kecil, dua bayangan di tanah menari persis mengikuti, bayangan Arza mengacungkan jempol', keys: [
    K(R.payoff, ['arza', 'dira', 'pos:-0.25,0.62,6.2,1.25'], 'MS', -4, 6, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal ke kamera berhenti, bayangan ikut melambai, loop ke hook bayangan berlari', keys: [
    K(R.cta, ['arza', 'dira', 'pos:-0.05,0.62,6.2,1.2'], 'MS', 0, 6, 40, {...STILL, sx: -0.03, sy: 0.04})]},
];

export const PROPS: Props = {
  tree: [[2.35, 1.9, 4.75], [1.05, 1.9, 0.6]],
  fence: [[-2.15, 0.3, 6.05], [0.53, 0.3, 0.1]],
  sunspot: [[0, 0.05, 6.15], [0.85, 0.05, 0.5]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// TAKES: "Eskalatornya Melawan, Lari-lari Nggak Sampai!" —
// variasi jarak kamera aturan user 2026-12-11: hook MS medium
// (eskalator diagonal besar utuh frame 1), kencang MS medium
// tracking arc samping lalu FS wide pull-back (checker menolak
// medium berurutan >15 dtk), dibantu MS medium, mundur FS
// wide, twist MCU close (Goldman tunjuk papan -> eskalator
// sebelah, momen penting satu-satunya close + push-in
// satu-satunya 1,06), santai FS wide, payoff MS medium, cta
// MS medium.
// Proporsi: close 5/38=13%, medium 19/38=50%, wide 14/38=37%
// (camera-shots.json di folder stills).
// CATATAN hook: naskah menulis wide, tetapi camera_distance_
// check menolak beat-1 wide (hook detik pertama wajib
// close/medium agar terbaca tanpa suara) — pola ep25/26/28. MS
// grup + prop eskalator tetap menampilkan diagonal besar +
// Arza lari di titik sama + anak tangga turun + papan panah +
// Amira/Goldman di lantai atas UTUH frame 1, maksud naskah
// terpenuhi dan gate lolos. Kamera selatan menghadap mall
// utara; muka+badan profil ke arah lari/target
// (face-direction gate 2026-12-13), frontal hanya CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: eskalator diagonal besar, Arza lari naik tetap di titik sama anak tangga bergerak turun, papan panah kiri bawah, Amira+Goldman menatap dari lantai atas', keys: [
    K(R.hook, ['arza', 'amira', 'goldman', 'prop:eskalator'], 'MS', 16, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22})]},
  {name: 'kencang', why: 'MS medium tracking arc samping lalu FS wide pull-back: Arza lari lebih kencang keringatan posisinya tetap, chevron merah turun + papan panah turun jelas', keys: [
    K(R.kencang, ['arza', 'amira', 'goldman', 'prop:eskalator'], 'MS', 6, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22}),
    K(R.kencang + 3, ['arza', 'amira', 'goldman', 'prop:eskalator'], 'FS', 24, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.10, move: 'arc', lead: 2.8, dur: 2.8})]},
  {name: 'dibantu', why: 'MS medium: Amira dari lantai atas ulurkan tangan, Arza meraih sambil lari, tangan tidak pernah bertemu', keys: [
    K(R.dibantu, ['arza', 'amira', 'goldman', 'prop:eskalator'], 'MS', 20, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22})]},
  {name: 'mundur', why: 'FS wide: Arza berhenti terbawa turun sampai lantai bawah, menatap eskalator + papan dari bawah', keys: [
    K(R.mundur, ['arza', 'amira', 'goldman', 'prop:eskalator'], 'FS', 14, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.03})]},
  {name: 'twist', why: 'MCU close penting + push-in satu-satunya: Goldman menunjuk papan panah lalu eskalator sebelah yang naik, Arza menatap lalu pindah', keys: [
    K(R.twist, ['arza', 'goldman', 'prop:eskalator'], 'MCU', 18, 7, 40, {arc: 0, settle: [0, 0.01], push: 1.28, smooth: 0, sx: -0.02, sy: 0.08})]},
  {name: 'santai', why: 'FS wide: Arza berdiri santai di eskalator sebelah terbawa naik sendiri sampai lantai atas, Amira menyambut', keys: [
    K(R.santai, ['arza', 'amira', 'goldman', 'prop:eskalator'], 'FS', 12, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.108})]},
  {name: 'payoff', why: 'MS medium lantai atas: Arza menunjuk eskalator salah sambil tertawa, Goldman jempol, eskalator bergerak di belakang', keys: [
    K(R.payoff, ['arza', 'amira', 'goldman', 'pos:1.8,2.2,6.1,1.2'], 'MS', 10, 6, 40, {...STILL, sx: -0.03, sy: -0.15, push: 1.08})]},
  {name: 'cta', why: 'MS medium: bertiga melambai frontal berhenti di lantai atas, eskalator bergerak di belakang, loop ke hook lari di tempat', keys: [
    K(R.cta, ['arza', 'amira', 'goldman', 'pos:1.8,2.2,6.1,1.2'], 'MS', 0, 6, 40, {...STILL, sx: -0.03, sy: -0.15, push: 1.08})]},
];

export const PROPS: Props = {
  eskalator: [[-0.1, 1.25, 5.9], [1.75, 1.30, 1.0]],
  sign: [[-1.82, 1.25, 7.30], [0.62, 0.48, 0.12]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

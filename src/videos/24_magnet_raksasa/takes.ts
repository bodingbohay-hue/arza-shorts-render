// TAKES: "Magnetnya Menarik Semua Benda Besi!" — variasi jarak
// kamera aturan user 2026-12-11 sesuai naskah: hook MCU close
// (magnet raksasa + benda besi terbang nempel, momen penting),
// tarik MS medium, kacamata MS medium, troli FS wide (troli jalan
// sendiri + berdua melompat mundur, papan PERKAKAS terbaca),
// twist MCU close (papan kayu diselipkan, besi lepas, momen
// penting), susun FS wide (barisan rapi di papan), payoff MS
// medium, cta MS medium. Proporsi: close 9/36=25%, medium
// 17/36=47%, wide 10/36=28%. Push/pull 0 (stabil).
// Kamera selatan menghadap fasad utara; muka+badan ke
// magnet/troli/papan (face-direction gate 2026-12-13), frontal
// hanya payoff akhir/CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: magnet tapal kuda merah raksasa di meja, sendok garpu kunci sudah terbang nempel, Dira mundur kaget menatap magnet, terbaca tanpa suara', keys: [
    K(R.hook, ['dira', 'goldman', 'pos:-0.55,1.4,5.85,0.5'], 'MCU', -8, 4, 40, {...STILL, sx: 0, sy: 0.08})]},
  {name: 'tarik', why: 'MS medium: kaleng gunting kunci inggris palu meluncur di meja lalu nempel berlapis di magnet, Dira menahan meja menghadap magnet', keys: [
    K(R.tarik, ['dira', 'goldman', 'pos:-0.3,1.2,5.85,0.6'], 'MS', 8, 4, 40, {...STILL, sy: 0.04})]},
  {name: 'kacamata', why: 'MS medium: kacamata Goldman tertarik lepas terbang nempel di magnet, Goldman meraba-raba menghadap magnet, Dira menunjuk', keys: [
    K(R.kacamata, ['dira', 'goldman', 'pos:0.1,1.3,5.9,0.55'], 'MS', 10, 4, 40, {...STILL, sy: 0.05})]},
  {name: 'troli', why: 'FS wide: troli besi kecil bergeser sendiri mendekat dari timur, Dira+Goldman melompat mundur menghadap troli, papan PERKAKAS terbaca', keys: [
    K(R.troli, ['dira', 'goldman', 'pos:0.65,1.0,6.05,0.95'], 'FS', -5, 5, 40, {...STILL, sy: 0})]},
  {name: 'twist', why: 'MCU close: Dira menyelipkan papan kayu di antara magnet dan tumpukan besi, benda besi jatuh satu-satu, tarikan berhenti', keys: [
    K(R.twist, ['dira', 'goldman', 'pos:-0.55,1.4,5.9,0.5'], 'MCU', 12, 4, 40, {...STILL, sx: 0, sy: 0.08})]},
  {name: 'susun', why: 'FS wide: benda besi disusun jadi barisan rapi di papan kayu, Goldman memasang kacamatanya lagi, magnet masuk kotak kayu', keys: [
    K(R.susun, ['dira', 'goldman', 'pos:0.25,1.05,5.9,0.8'], 'FS', 6, 5, 40, {...STILL, sy: 0})]},
  {name: 'payoff', why: 'MS medium: meja bersih, magnet di kotak kayu tertutup, barisan besi rapi di papan, Dira+Goldman berhenti tersenyum', keys: [
    K(R.payoff, ['dira', 'goldman', 'pos:-0.3,1.15,5.9,0.65'], 'MS', 0, 4, 40, {...STILL, sy: 0.03})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal ke kamera berhenti, kotak kayu + barisan rapi di samping, loop ke magnet hook', keys: [
    K(R.cta, ['dira', 'goldman', 'pos:-0.3,1.15,5.9,0.65'], 'MS', 0, 4, 40, {...STILL, sy: 0.03})]},
];

export const PROPS: Props = {
  magnet: [[-0.55, 1.42, 5.78], [0.55, 0.62, 0.3]],
  bench: [[0, 0.95, 5.75], [2.75, 0.1, 0.38]],
  box: [[-1.18, 1.2, 5.75], [0.42, 0.3, 0.36]],
  sign: [[0, 3.35, 4.46], [1.7, 0.34, 0.06]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

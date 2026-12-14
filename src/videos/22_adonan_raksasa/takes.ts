// TAKES: "Adonannya Mengembang Jadi Raksasa!" — variasi jarak kamera
// aturan user 2026-12-11 sesuai naskah: hook MCU close (adonan sebesar
// kepala melewati tepi mangkuk, momen penting), tumbuh MS medium,
// dorong FS wide (adonan sebesar meja dorong kursi+keranjang), potong
// MS medium, twist MCU close (label ragi dobel + tekan pelan, momen
// penting), bagi FS wide (loyang berjajar), payoff MS medium, cta MS
// medium. Proporsi: close 9/36=25%, medium 17/36=47%, wide 10/36=28%.
// Push/pull 0 (stabil). Kamera selatan menghadap fasad BAKERY utara;
// Dira barat profil dir=1, Amira timur profil dir=-1, muka+badan ke
// adonan/loyang (face-direction gate 2026-12-13), frontal hanya
// payoff/CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: bola adonan sebesar kepala mengembang melewati tepi mangkuk, Dira mundur kaget menatap adonan, terbaca tanpa suara', keys: [
    K(R.hook, ['dira', 'amira', 'pos:0,1.2,5.75,0.35'], 'MCU', -10, 4, 40, {...STILL, sx: 0, sy: 0.08})]},
  {name: 'tumbuh', why: 'MS medium: adonan meluber ke meja mendorong sendok kayu jatuh, Amira menahan mangkuk menghadap adonan', keys: [
    K(R.tumbuh, ['dira', 'amira', 'pos:0,1.05,5.85,0.55'], 'MS', 12, 4, 40, {...STILL, sy: 0.02})]},
  {name: 'dorong', why: 'FS wide: adonan sebesar meja mendorong kursi dan keranjang roti bergeser, Dira+Amira melompat mundur menghadap adonan, fasad BAKERY terbaca', keys: [
    K(R.dorong, ['dira', 'amira', 'pos:0,1.0,5.85,0.7'], 'FS', -6, 5, 40, {...STILL, sy: 0})]},
  {name: 'potong', why: 'MS medium: Amira memotong sepotong kecil, potongannya ikut mengembang jadi roti mini, keduanya menatap potongan itu', keys: [
    K(R.potong, ['dira', 'amira', 'pos:0.35,1.05,5.9,0.55'], 'MS', 14, 4, 40, {...STILL, sy: 0.02})]},
  {name: 'twist', why: 'MCU close: Dira menunjuk label ragi dobel di mangkuk lalu menekan adonan pelan sampai berhenti naik', keys: [
    K(R.twist, ['dira', 'amira', 'pos:-0.15,1.15,5.8,0.5'], 'MCU', -14, 4, 40, {...STILL, sx: 0, sy: 0.08})]},
  {name: 'bagi', why: 'FS wide: adonan raksasa dibagi jadi banyak roti kecil di loyang berjajar, Dira+Amira menyusun cepat menghadap loyang', keys: [
    K(R.bagi, ['dira', 'amira', 'pos:0,0.95,5.9,0.7'], 'FS', 6, 5, 40, {...STILL, sy: 0})]},
  {name: 'payoff', why: 'MS medium: loyang penuh roti mini matang keemasan, Dira+Amira masing-masing memegang satu, tersenyum berhenti', keys: [
    K(R.payoff, ['dira', 'amira'], 'MS', 0, 4, 40, {...STILL, sy: 0.02})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal ke kamera berhenti, loyang roti di samping, papan BAKERY latar', keys: [
    K(R.cta, ['dira', 'amira'], 'MS', 0, 4, 40, {...STILL, sy: 0.02})]},
];

export const PROPS: Props = {
  dough: [[0, 1.2, 5.75], [0.55, 0.5, 0.45]],
  table: [[0, 0.92, 5.75], [1.1, 0.1, 0.42]],
  sign: [[0, 3.3, 4.46], [1.5, 0.34, 0.06]],
  oven: [[2.9, 0.85, 5.35], [0.55, 0.85, 0.42]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

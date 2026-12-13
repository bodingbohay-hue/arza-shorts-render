// TAKES: "Payungnya Terbang, Arza Kehujanan!" — variasi jarak kamera aturan
// user 2026-12-11: hook MCU close (payung merah terbalik terbang + Arza
// basah meraih, momen penting), kejar MS medium tracking lompat genangan,
// nyangkut FS wide (payung di papan HALTE + hujan deras), twist MS medium
// (kucing di bawah payung), payoff MCU close (tenda bertiga, momen
// penting), cta MS medium melambai. Push/pull 0. Azimuth 272-285 (kamera barat menghadap timur: anak profil/3-4
// mengejar payung ke timur, payung + papan HALTE di depan terbaca,
// latar fasad selatan), elevasi 4-6.
// Caption 85%. Subjek pos: = posisi payung tengah beat (framing rect).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: payung merah besar terbalik terbang dari tangan Arza yang basah kuyup meraih luput, Amira kaget di samping, statis', keys: [
    K(R.hook, ['arza', 'amira'], 'MCU', 278, 6, 40, {...STILL, sx: 0, sy: -0.34, push: 0.92})]},
  {name: 'kejar', why: 'MS medium tracking: Arza+Amira kejar ke timur, lompat genangan cipratan besar, payung makin jauh di atas', keys: [
    K(R.kejar, ['arza', 'amira'], 'MS', 272, 5, 40, {...STILL, sy: -0.38, push: 0.85})]},
  {name: 'nyangkut', why: 'FS wide: payung nyangkut miring di papan HALTE, hujan deras, keduanya berhenti menengadah di bawah', keys: [
    K(R.nyangkut, ['arza', 'amira'], 'FS', 262, 7, 40, {...STILL, sy: -0.34, push: 0.68})]},
  {name: 'twist', why: 'MS medium: anak kucing gemetar di bawah payung nyangkut, Amira menunjuk, Arza jongkok mendekat', keys: [
    K(R.twist, ['arza', 'amira', 'prop:cat'], 'MS', 278, 6, 40, {...STILL, sy: -0.36, push: 0.9})]},
  {name: 'payoff', why: 'MCU close: payung jadi tenda merah di atas Arza+Amira+kucing berteduh bertiga, kucing tenang', keys: [
    K(R.payoff, ['arza', 'amira', 'prop:cat'], 'MCU', 262, 6, 40, {...STILL, sy: -0.30, push: 0.74})]},
  {name: 'cta', why: 'MS medium: bertiga melambai di bawah payung tenda, loop ke hook', keys: [
    K(R.cta, ['arza', 'amira', 'prop:cat'], 'MS', 262, 5, 40, {...STILL, sy: -0.42})]},
];

export const PROPS: Props = {
  sign: [[1.6, 1.7, 7.9], [0.4, 1.35, 0.15]],
  cat: [[1.3, 0.3, 7.16], [0.28, 0.32, 0.28]],
  bench: [[2.6, 0.5, 7.7], [0.8, 0.5, 0.3]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

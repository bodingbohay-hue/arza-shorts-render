// TAKES: "Satu Kaleng Jatuh, Semua Ikut Roboh!" — variasi jarak
// kamera aturan user 2026-12-11 sesuai naskah: hook MCU close
// (menara kaleng miring, kaleng atas meluncur, momen penting),
// senggol MS medium, lorong FS wide (robohan merambat sepanjang
// counter, Arza berlari sejajar), tangkap MS medium, twist MCU
// close (kaleng terakhir bersandar kaleng raksasa, momen penting),
// susun FS wide (piramida di counter), payoff MS medium, cta MS
// medium. Proporsi: close 9/36=25%, medium 17/36=47%, wide 10/36=28%.
// Push/pull 0 (stabil, satu kesan tracking dari gerak Arza+robohan).
// Kamera selatan menghadap dinding rak utara; muka+badan ke
// robohan/piramida (face-direction gate 2026-12-13), frontal hanya
// payoff akhir/CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: menara kaleng setinggi Goldman sudah miring, kaleng paling atas meluncur jatuh, Arza menatap ke atas kaget, terbaca tanpa suara', keys: [
    K(R.hook, ['arza', 'goldman', 'pos:-2.05,1.55,5.75,0.5'], 'MCU', -10, 4, 40, {...STILL, sx: 0, sy: 0.1})]},
  {name: 'senggol', why: 'MS medium: Goldman mundur menyenggol counter, barisan kaleng pertama tumbang berurutan seperti domino, Goldman menoleh ke robohan', keys: [
    K(R.senggol, ['arza', 'goldman', 'pos:-1.35,1.15,5.75,0.6'], 'MS', 10, 4, 40, {...STILL, sy: 0.04})]},
  {name: 'lorong', why: 'FS wide: robohan merambat sepanjang counter lorong toko, kaleng bergelinding ke lantai, Arza berlari sejajar muka ngadep robohan, papan TOKO PAGI terbaca', keys: [
    K(R.lorong, ['arza', 'goldman', 'pos:0,1.05,5.75,0.85'], 'FS', -5, 5, 40, {...STILL, sy: 0})]},
  {name: 'tangkap', why: 'MS medium: Arza melompat menangkap satu kaleng di ujung barisan, barisan belakang tetap roboh melewati dia', keys: [
    K(R.tangkap, ['arza', 'goldman', 'pos:1.35,1.1,5.8,0.55'], 'MS', 12, 4, 40, {...STILL, sy: 0.03})]},
  {name: 'twist', why: 'MCU close: kaleng terakhir berhenti miring bersandar di kaleng raksasa display, Arza+Goldman menahan napas menatapnya', keys: [
    K(R.twist, ['arza', 'goldman', 'pos:2.15,1.25,5.75,0.5'], 'MCU', 14, 4, 40, {...STILL, sx: 0, sy: 0.08})]},
  {name: 'susun', why: 'FS wide: Arza+Goldman menyusun ulang kaleng jadi piramida rapi di tengah counter, bergerak cepat menghadap piramida', keys: [
    K(R.susun, ['arza', 'goldman', 'pos:0,1.05,5.8,0.75'], 'FS', 6, 5, 40, {...STILL, sy: 0})]},
  {name: 'payoff', why: 'MS medium: piramida kaleng utuh berkilau, kaleng raksasa jadi puncaknya, Arza+Goldman berhenti tersenyum di sampingnya', keys: [
    K(R.payoff, ['arza', 'goldman', 'pos:0,1.15,5.8,0.55'], 'MS', 0, 4, 40, {...STILL, sy: 0.03})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal ke kamera berhenti, piramida kaleng di samping, loop ke menara miring hook', keys: [
    K(R.cta, ['arza', 'goldman', 'pos:0,1.15,5.8,0.55'], 'MS', 0, 4, 40, {...STILL, sy: 0.03})]},
];

export const PROPS: Props = {
  tower: [[-2.3, 1.6, 5.75], [0.35, 0.7, 0.35]],
  counter: [[0, 0.95, 5.75], [2.75, 0.1, 0.35]],
  giant: [[2.45, 1.35, 5.75], [0.36, 0.45, 0.36]],
  sign: [[0, 3.35, 4.46], [1.6, 0.34, 0.06]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

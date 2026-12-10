// TAKES: "Keranjang Nyangkut di Pintu". CLOSE {push:1.06, sx:-0.02,
// sy:0.21}, subjek solver FS = 4 pemain + cart:0 (prop:door dikeluarkan
// dari solver pada perbaikan proof 2026-12-10: kamera lebih dekat, beat
// akhir tidak lagi kecil; sy 0,21 memotong sign GROCERY bersih keluar
// frame — sign asli di x=-2,3 tidak bisa utuh tanpa mengecilkan subjek,
// jadi tidak ditampilkan sebagian). Kamera stabil; push/pull TOTAL 2:
// (1) push-in beat lepas 21-27 (1.06 -> 1.12), (2) pull-back payoff
// 37-40 (1.12 -> 1.07, kecil supaya tableau akhir tetap dekat).
// Beat lain statis/pan/arc, azimuth -6..-13, elevasi 4..7.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const CORE = ['arza', 'dira', 'amira', 'woman', 'cart:0'];
const ALL = CORE; // sign sengaja di luar frame (sy 0,21), bukan terpotong sebagian
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.02};
const CLOSE = {...STILL, push: 1.06, sx: 0, sy: 0.06, smooth: 0};
const CLOSE_IN = {...CLOSE, push: 1.06, sy: 0.03};

export const TAKES: Take[] = [
  {name: 'nyangkut', why: 'hook elevasi rendah sudut HATS: cart diagonal menghalangi pintu, tamu terjebak di dalam, statis', keys: [
    K(R.nyangkut, CORE, 'FS', -11, 4, 40, {...CLOSE})]},
  {name: 'dorong', why: 'statis sudut berlawanan lebih tinggi: dua dorongan gagal + tamu coba menyelinap', keys: [
    K(R.dorong, CORE, 'FS', -9, 5, 40, {...CLOSE})]},
  {name: 'tali', why: 'pan pendek mengikuti Dira berjongkok ke roda, elevasi rendah tali terbaca', keys: [
    K(R.tali, CORE, 'FS', -12, 3, 40, {...CLOSE}),
    K(15, CORE, 'FS', -10, 4, 40, {...CLOSE, move: 'pan', lead: 5, dur: 5})]},
  {name: 'angkat', why: 'arc kecil mengikuti Arza memutar ke depan cart, cart miring terangkat', keys: [
    K(R.angkat, CORE, 'FS', -6, 4, 40, {...CLOSE}),
    K(21, CORE, 'FS', -9, 5, 40, {...CLOSE, move: 'arc', lead: 5, dur: 5})]},
  {name: 'lepas', why: 'push-in SATU dari dua: tali meregang lalu terlepas, cart melonjak', keys: [
    K(R.lepas, CORE, 'FS', -9, 5, 40, {...CLOSE}),
    K(27, CORE, 'FS', -11, 4, 40, {...CLOSE_IN, move: 'dolly', lead: 5.5, dur: 5.5})]},
  {name: 'jalan', why: 'pan mengikuti cart meluncur keluar + tamu keluar pintu (payoff visual)', keys: [
    K(R.jalan, CORE, 'FS', -11, 4, 40, {...CLOSE_IN}),
    K(32, CORE, 'FS', -8, 5, 40, {...CLOSE_IN, move: 'pan', lead: 4.5, dur: 4.5})]},
  {name: 'buang', why: 'pan pelan mengikuti Dira membuang tali ke bin arah HATS', keys: [
    K(R.buang, CORE, 'FS', -8, 5, 40, {...CLOSE_IN}),
    K(37, CORE, 'FS', -10, 5, 40, {...CLOSE_IN, move: 'pan', lead: 4.5, dur: 4.5})]},
  {name: 'payoff', why: 'pull-back KEDUA dari dua (kecil): pintu bebas, cart rapi, tableau moral tetap dekat', keys: [
    K(R.payoff, ALL, 'FS', -10, 5, 40, {...CLOSE_IN}),
    K(40, ALL, 'FS', -8, 5, 40, {...CLOSE, push: 1.06, sx: -0.07, sy: 0.04, move: 'dolly', lead: 3, dur: 3})]},
  {name: 'cta', why: 'statis sama framing akhir payoff: loop pintu bebas vs terhalang di awal + CTA', keys: [
    K(R.cta, ALL, 'FS', -8, 5, 40, {...CLOSE, push: 1.06, sx: -0.07, sy: 0.04})]},
];

export const PROPS: Props = {
  door: [[0, 1.3, 4.2], [1.15, 1.3, 0.1]],
  sign: [[-2.3, 3.7, 4.2], [1.42, 0.40, 0.1]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

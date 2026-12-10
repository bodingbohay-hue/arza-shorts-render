// TAKES: "Keranjang Nyangkut di Pintu" — CLOSE NYATA (fix 2026-12-10,
// cek strip Pain: jalan kosong dominan, karakter/keranjang kecil, tali
// kecil). Solver TIDAK lagi FS 4 pemain: tiap beat hanya subjek aksi
// (2-3 orang + cart) ukuran MS/MCU, sy negatif menurunkan subjek
// sehingga trotoar kosong menyusut. Amira/tamu tetap terlihat sebagai
// lapisan belakang, bukan penentu jarak kamera. Push/pull TOTAL 1:
// push-in lepas 21-27; payoff/CTA TETAP dekat (pull-back lama dihapus
// supaya tableau akhir tidak kembali kecil). Beat lain statis/pan/arc
// kecil, azimuth -6..-12, elevasi 3..5 — stabil, tidak bikin pusing.
// Fix hook detik pertama 2026-12-10 (cek ulang Pain atas file final:
// t=0,5/1,0 masih jauh, baru dekat t=2-5): beat nyangkut+dorong naik
// MCU -> ECU, sy -0,20 -> -0,38 (subjek turun, trotoar kosong
// menyusut) dan push creep dimatikan (push 1,0, bukan 1,08 yang oleh
// engine CREEP 2,5 menjadi zoom bertahap ~20% rect selama beat).
// Subjek solver TETAP HOOK (Amira/Arza/Dira/cart) supaya tidak ada
// pemain terpotong tepi; posisi awal Amira/Dira di stage.ts juga
// dirapatkan (sebaran 2,04 -> 1,80 m, akhir beat tetap). Kedekatan
// datang dari rect ECU yang lebih
// lebar sejak frame pertama dan stabil, bukan dari zoom menyusul.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const HOOK = ['amira', 'arza', 'dira', 'cart:0'];
const ACT = ['amira', 'dira', 'arza', 'cart:0'];
const ALL = ['amira', 'arza', 'woman', 'dira'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.02};
const CLOSE = {...STILL, push: 1.08, sx: 0.08, sy: -0.20, smooth: 0};
const CLOSE_LOW = {...CLOSE, sx: 0.05, sy: -0.20};   // beat tali/angkat/lepas: roda+tali rendah ikut frame
const CLOSE_IN = {...CLOSE_LOW, push: 1.16, sy: -0.16};
const HOOK_CLOSE = {...CLOSE, push: 1.0, sy: -0.38};  // hook/dorong: dekat sejak t=0, tanpa creep zoom

export const TAKES: Take[] = [
  {name: 'nyangkut', why: 'hook ECU dekat sejak detik pertama: cart besar diagonal menghalangi pintu, Arza dorong, Dira mendekat, tamu terjebak di belakang', keys: [
    K(R.nyangkut, HOOK, 'ECU', -11, 4, 40, {...HOOK_CLOSE, sx: -0.01})]},
  {name: 'dorong', why: 'ECU statis dekat: dua dorongan gagal + tamu coba menyelinap di belakang cart', keys: [
    K(R.dorong, HOOK, 'ECU', -6, 7, 46, {...HOOK_CLOSE, sx: 0.04}),
    K(9, HOOK, 'ECU', 2, 6, 46, {...HOOK_CLOSE, sx: 0.04, move: 'pan', lead: 5, dur: 5})]},
  {name: 'tali', why: 'MCU rendah pan pendek: Dira berjongkok menunjuk lilitan tali merah besar di roda depan', keys: [
    K(R.tali, ACT, 'MCU', -12, 3, 40, {...CLOSE_LOW}),
    K(15, ACT, 'MCU', -10, 4, 40, {...CLOSE_LOW, move: 'pan', lead: 5, dur: 5})]},
  {name: 'angkat', why: 'MCU arc kecil: Arza mengangkat roda depan, cart miring, tali besar terbaca', keys: [
    K(R.angkat, ACT, 'MCU', -4, 4, 40, {...CLOSE_LOW}),
    K(21, ACT, 'MCU', -7, 5, 40, {...CLOSE_LOW, move: 'arc', lead: 5, dur: 5})]},
  {name: 'lepas', why: 'push-in SATU-SATUNYA: tali meregang lalu terlepas, cart melonjak', keys: [
    K(R.lepas, ACT, 'MCU', -9, 5, 40, {...CLOSE_LOW}),
    K(27, ACT, 'MCU', -11, 4, 40, {...CLOSE_IN, move: 'dolly', lead: 5.5, dur: 5.5})]},
  {name: 'jalan', why: 'MS pan mengikuti cart meluncur keluar + tamu keluar pintu (payoff visual dekat)', keys: [
    K(R.jalan, ['arza', 'dira', 'woman', 'cart:0'], 'MS', -12, 4, 40, {...CLOSE}),
    K(32, ['arza', 'dira', 'woman', 'cart:0'], 'MS', -6, 5, 40, {...CLOSE, move: 'pan', lead: 4.5, dur: 4.5})]},
  {name: 'buang', why: 'MS pan pelan: Dira membuang tali ke bin, tamu bebas di sampingnya', keys: [
    K(R.buang, ['dira', 'woman', 'prop:bin'], 'MS', -8, 5, 40, {...CLOSE}),
    K(37, ['dira', 'woman', 'prop:bin'], 'MS', -10, 5, 40, {...CLOSE, move: 'pan', lead: 4.5, dur: 4.5})]},
  {name: 'payoff', why: 'MS dekat TANPA pull-back: pintu bebas, tableau moral tetap besar', keys: [
    K(R.payoff, ALL, 'MCU', -10, 5, 40, {...CLOSE, sx: 0.02, sy: -0.20}),
    K(40, ALL, 'MCU', -8, 5, 40, {...CLOSE, sy: -0.14, move: 'arc', lead: 3, dur: 3})]},
  {name: 'cta', why: 'statis sama framing akhir payoff: loop pintu bebas vs terhalang di awal + CTA', keys: [
    K(R.cta, ALL, 'MCU', -8, 5, 40, {...CLOSE, sx: 0.02, sy: -0.20})]},
];

export const PROPS: Props = {
  door: [[0, 1.3, 4.2], [1.15, 1.3, 0.1]],
  sign: [[-2.3, 3.7, 4.2], [1.42, 0.40, 0.1]],
  bin: [[2.02, 0.35, 5.42], [0.30, 0.35, 0.30]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// TAKES: "Telur Retak, Jalan Pulang Penuh Rintangan". Interior aisle:
// kamera di koridor aisle (azimuth kecil +-10 supaya tidak menembus rak
// x=+-1,15) tracking mundur mengikuti perjalanan satu arah Arza+Dira ke
// ujung aisle; rak dua sisi jadi depth. CLOSE {push:1.08, sx:-0.02,
// sy:0.02}, CAPTION_Y 0.85 (look.ts). Push/pull TOTAL 1: push-in beat
// keranjang 20-26 dtk (1.08 -> 1.16), framing lebih dekat dipertahankan
// sampai CTA (tidak ada pull-back kedua). Beat lain statis-tracking/pan/
// arc kecil, azimuth -10..+8, elevasi 5..11 bervariasi.
// Revisi cek Pain 2026-12-10: TANPA papan teks fisik (hook = telur retak
// besar MCU + caption); karung MCU az+8/el13 supaya wadah+kotak foreground
// tidak menutup Dira/subjek; wadah-turunkan-payoff-cta sy-0,16 + subjek
// merapat ke wadah (spread solver mengecil = kamera lebih dekat, telur di
// wadah + wajah terbaca, lantai kosong berkurang). CU ditolak gates CROP.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const CORE = ['arza', 'dira'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.02};
const CLOSE = {...STILL, push: 1.08, sx: -0.02, sy: 0.02, smooth: 0};
const CLOSE_IN = {...CLOSE, push: 1.16};
const CLOSE_END = {...CLOSE_IN, sy: -0.16};  // beat akhir: subjek turun, lantai foreground berkurang

export const TAKES: Take[] = [
  {name: 'retak', why: 'hook MCU dekat: telur retak besar di telapak Arza + caption (tanpa papan teks), statis', keys: [
    K(R.retak, [...CORE, 'prop:egg'], 'MCU', -8, 8, 40, {...CLOSE, sy: -0.04})]},
  {name: 'jalan', why: 'tracking mundur menyusuri aisle mengikuti langkah pelan, pan kecil berlawanan azimuth', keys: [
    K(R.jalan, CORE, 'MCU', 6, 6, 40, {...CLOSE}),
    K(8, CORE, 'MCU', -4, 6, 40, {...CLOSE, move: 'pan', lead: 5, dur: 5})]},
  {name: 'karung', why: 'MCU az+8/el13: kamera lebih dekat+tinggi, wadah/kotak foreground keluar dari Dira, karung+langkah terbaca', keys: [
    K(R.karung, CORE, 'MCU', 8, 13, 40, {...CLOSE, sy: -0.06}),
    K(14, CORE, 'MCU', 4, 13, 40, {...CLOSE, sy: -0.06, move: 'pan', lead: 5.5, dur: 5.5})]},
  {name: 'kotak', why: 'arc kecil mengikuti Dira menggeser kotak ke rak kiri, jalur terbuka', keys: [
    K(R.kotak, CORE, 'MCU', 8, 7, 40, {...CLOSE}),
    K(20, CORE, 'MCU', -2, 7, 40, {...CLOSE, move: 'arc', lead: 5.5, dur: 5.5})]},
  {name: 'keranjang', why: 'push-in SATU-SATUNYA: keranjang lewat di belakang, Arza berhenti, telur miring lalu stabil', keys: [
    K(R.keranjang, CORE, 'MCU', -6, 6, 40, {...CLOSE}),
    K(26, CORE, 'MCU', -2, 7, 40, {...CLOSE_IN, move: 'dolly', lead: 5.5, dur: 5.5})]},
  {name: 'wadah', why: 'tracking melambat, wadah di ujung aisle masuk subjek solver, framing dekat dipertahankan', keys: [
    K(R.wadah, [...CORE, 'prop:wadah'], 'MCU', 5, 7, 40, {...CLOSE_END}),
    K(32, [...CORE, 'prop:wadah'], 'MCU', 1, 8, 40, {...CLOSE_END, move: 'pan', lead: 5.5, dur: 5.5})]},
  {name: 'turunkan', why: 'elevasi lebih tinggi melihat telur turun ke wadah beralas kain', keys: [
    K(R.turunkan, [...CORE, 'prop:wadah'], 'MCU', -7, 10, 40, {...CLOSE_END})]},
  {name: 'payoff', why: 'statis dekat: kain melipat membungkus telur + tos pelan, payoff sebelum moral', keys: [
    K(R.payoff, [...CORE, 'prop:wadah'], 'MCU', 3, 9, 40, {...CLOSE_END})]},
  {name: 'cta', why: 'statis sama framing payoff: telur aman terbungkus di wadah (loop vs retak di tangan) + CTA', keys: [
    K(R.cta, [...CORE, 'prop:wadah'], 'MCU', -3, 8, 40, {...CLOSE_END})]},
];

export const PROPS: Props = {
  // telur di telapak Arza pada hook (pusat, setengah-ukuran)
  egg: [[-0.25, 0.40, -8.57], [0.20, 0.24, 0.2]],
  // crate + wadah di ujung aisle
  wadah: [[-0.66, 0.40, -3.62], [0.26, 0.36, 0.26]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

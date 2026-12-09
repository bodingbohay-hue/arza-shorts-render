// TAKES: "Label Harga Nempel di Punggung Dira" — PERBAIKAN proof gagal cek
// Pain 2026-12-10: subjek terlalu kecil, jalan kosong ~40% frame, sign
// BAKERY terpotong, payoff/CTA terlalu jauh.
// Perbaikan: (1) solver FS = 3 pemain SAJA (prop:rack + sign keluar solver
// di SEMUA beat; rak tetap terlihat di belakang klaster, sign BAKERY tidak
// tampil sama sekali — sy 0,17 memotongnya bersih keluar atas frame, bukan
// terpotong sebagian); (2) staging dirapatkan (span klaster maks ~1,6 m,
// z lebih dekat fasad) supaya kamera jauh lebih dekat; (3) elevasi rendah
// 3–5 + azimuth diagonal −14..−8 mengurangi bidang jalan kosong;
// (4) payoff/CTA tetap dekat: pull-back SATU-SATUNYA sangat kecil
// push 1,00 → 0,97. Push/pull TOTAL tetap 1. Caption 85% (look.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const CORE = ['arza', 'dira', 'woman'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00};
const CLOSE = {...STILL, push: 1.00, sx: 0.05, sy: 0.17, smooth: 0};
// Beat 1-2 Dira paling kiri + label di sisi kirinya: framing digeser kanan
// (sx 0,11) supaya label utuh dalam frame, TANPA mengecilkan subjek
// (push tetap 1,00; margin kanan pembeli/keranjang masih cukup).
const CLOSE_R = {...CLOSE, sx: 0.11};
// sx 0,11 dipertahankan penuh beat 1-2, lalu taper ke 0,05 lewat pan
// kejar (label sudah di tengah frame): tidak ada lompatan framing di
// batas beat, payoff/CTA tetap CLOSE persis seperti semula.

export const TAKES: Take[] = [
  {name: 'nempel', why: 'hook dekat diagonal elevasi rendah: label terbang nempel punggung Dira besar terbaca thumbnail, sign keluar frame bersih, statis', keys: [
    K(R.nempel, CORE, 'FS', -12, 4, 40, {...CLOSE_R})]},
  {name: 'tunjuk', why: 'pan mengikuti Dira jalan santai, pembeli menunjuk label', keys: [
    K(R.tunjuk, CORE, 'FS', -14, 4, 40, {...CLOSE_R}),
    K(8, CORE, 'FS', -9, 4, 40, {...CLOSE_R, move: 'pan', lead: 5, dur: 5})]},
  {name: 'kejar', why: 'tracking stabil samping mengikuti Arza mengejar Dira', keys: [
    K(R.kejar, CORE, 'FS', -9, 4, 40, {...CLOSE_R}),
    K(13, CORE, 'FS', -8, 5, 40, {...CLOSE, move: 'pan', lead: 5, dur: 5})]},
  {name: 'putar', why: 'statis medium dekat: Dira berputar, label ikut berputar', keys: [
    K(R.putar, CORE, 'FS', -8, 5, 40, {...CLOSE})]},
  {name: 'rakkosong', why: 'arc kecil: pembeli tunjuk rak kosong lalu punggung Dira, rombongan balik ke rak', keys: [
    K(R.rakkosong, CORE, 'FS', -8, 4, 40, {...CLOSE}),
    K(25, CORE, 'FS', -12, 4, 40, {...CLOSE, move: 'arc', lead: 5.5, dur: 5.5})]},
  {name: 'lepas', why: 'statis dekat: Arza melepas label perlahan utuh', keys: [
    K(R.lepas, CORE, 'FS', -11, 4, 40, {...CLOSE})]},
  {name: 'pasang', why: 'pan pendek mengikuti label kembali ke rak + pembeli ambil roti', keys: [
    K(R.pasang, CORE, 'FS', -11, 4, 40, {...CLOSE}),
    K(36, CORE, 'FS', -10, 4, 40, {...CLOSE, move: 'pan', lead: 4.5, dur: 4.5})]},
  {name: 'payoff', why: 'pull-back SATU-SATUNYA sangat kecil (1,00→0,97): tableau tetap dekat, rak rapi + Dira periksa punggung, sign tetap tidak tampil', keys: [
    K(R.payoff, CORE, 'FS', -10, 4, 40, {...CLOSE}),
    K(39, CORE, 'FS', -10, 4, 40, {...CLOSE, push: 0.97, move: 'dolly', lead: 3, dur: 3})]},
  {name: 'cta', why: 'statis framing akhir payoff yang tetap dekat: loop label kuat di rak, punggung Dira bersih', keys: [
    K(R.cta, CORE, 'FS', -10, 4, 40, {...CLOSE, push: 0.97})]},
];

export const PROPS: Props = {
  bakerySign: [[-6.85, 3.62, 4.22], [1.95, 0.45, 0.1]],
  rack: [[-6.20, 0.75, 5.2], [0.9, 0.75, 0.35]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

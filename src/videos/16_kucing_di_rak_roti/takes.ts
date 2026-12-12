// TAKES: "Kucing di Rak Roti" — variasi jarak kamera aturan user
// 2026-12-11 (jangan dekat terus dari awal sampai akhir):
// hook MCU close (kucing+Arza), raih/tahan MS medium rapat (subject
// arza+dira+prop:cat, BUKAN prop:rack yang melebarkan bbox; sy negatif
// menggeser subjek turun supaya strip jalan kosong <=~15% dan anak
// ~25-30% tinggi frame), kotak FS medium-wide, lompat FS wide-ish +
// pan pendek mengikuti lompatan lalu berhenti, periksa MS medium
// (sx +0,12 + azimuth 28->20 supaya tiang lampu x=-6,75 z=7,9 tidak
// menutup Goldman), celah FS medium-wide, payoff pull-back SATU-SATUNYA
// ke wide (push 1,00 -> 0,84, sy -0,16: framing naik, jalan kosong
// berkurang, sign BAKERY tetap utuh), CTA FS medium-wide statis push
// 1,00 (tanpa creep; lebih dekat dari payoff). Push/pull TOTAL 1.
// Sign BAKERY keluar bersih di atas frame pada beat dekat (tidak
// terpotong sebagian); fasad pink + awning + rak jadi identitas toko.
// Caption 85%.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};
const HOOK = {...STILL, sx: 0.05, sy: 0.06};
const WIDE = {...STILL, sx: 0, sy: 0.13};
const MED_RAPAT = {...STILL, sx: 0, sy: -0.18};   // raih MCU: subjek turun, jalan kosong kecil, sign keluar bersih
const MED_TAHAN = {...STILL, sx: 0, sy: -0.20};   // tahan MS rapat
const PERIKSA = {...STILL, sx: 0.12, sy: 0};      // geser subjek kanan, lampu kiri lepas dari Goldman
const CELAH = {...STILL, sx: 0.05, sy: 0.03};   // fov 34: sign keluar bersih di atas frame
const PAYOFF = {...STILL, sx: 0.10, sy: -0.16};   // sx: huruf B sign lepas dari tiang lampu      // wide terlebar tapi framing naik, sign utuh
const CTA = {...STILL, sx: 0.03, sy: -0.01};   // fov 34: sign keluar bersih

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: kucing oranye duduk di rak + bungkus miring + Arza menunjuk kaget, statis', keys: [
    K(R.hook, ['arza', 'prop:cat'], 'MCU', -10, 6, 40, {...HOOK})]},
  {name: 'raih', why: 'MCU medium rapat statis: Arza meraih pelan, kucing mundur, bungkus makin miring utuh dalam frame', keys: [
    K(R.raih, ['arza', 'dira', 'prop:cat'], 'MCU', 8, 7, 38, {...MED_RAPAT})]},
  {name: 'tahan', why: 'MS medium rapat, arc sangat kecil: Dira menahan bungkus + isyarat berhenti, kucing+bungkus utuh', keys: [
    K(R.tahan, ['arza', 'dira', 'prop:cat'], 'MS', 8, 7, 38, {...MED_TAHAN}),
    K(R.kotak, ['arza', 'dira', 'prop:cat'], 'MS', 5, 7, 38, {...MED_TAHAN, move: 'arc', lead: 5.4, dur: 5.4})]},
  {name: 'kotak', why: 'FS medium-wide: Arza ambil kotak beralas kain, letakkan di bawah rak, Dira tetap menahan', keys: [
    K(R.kotak, ['arza', 'dira', 'prop:rack'], 'FS', 10, 6, 40, {...WIDE})]},
  {name: 'lompat', why: 'FS wide-ish, pan pendek mengikuti lompatan kucing ke kotak lalu berhenti saat mendarat', keys: [
    K(R.lompat, ['arza', 'dira', 'prop:rack', 'prop:box'], 'FS', 9, 7, 40, {...WIDE}),
    K(22.4, ['arza', 'dira', 'prop:rack', 'prop:box'], 'FS', 2, 7, 40, {...WIDE, move: 'pan', lead: 3.6, dur: 3.6})]},
  {name: 'periksa', why: 'MS medium: Goldman keluar pintu, periksa roti, pisahkan bungkus tersentuh ke wadah terpisah; sx/azimuth lepas dari tiang lampu', keys: [
    K(R.periksa, ['goldman', 'arza', 'dira'], 'MS', 28, 12, 40, {...PERIKSA}),
    K(27.0, ['goldman', 'arza', 'dira'], 'MS', 20, 10, 40, {...PERIKSA, move: 'arc', lead: 2.6, dur: 2.6})]},
  {name: 'celah', why: 'FS medium-wide, pan kecil: Goldman pasang papan tutup celah samping rak, kucing tenang di kotak, jalan kosong kecil', keys: [
    K(R.celah, ['goldman', 'arza', 'dira', 'prop:box'], 'FS', 10, 6, 34, {...CELAH}),
    K(R.payoff, ['goldman', 'arza', 'dira', 'prop:box'], 'FS', 7, 6, 34, {...CELAH, move: 'pan', lead: 5.2, dur: 5.2})]},
  {name: 'payoff', why: 'pull-back SATU-SATUNYA (push 1,00->0,84) ke wide terlebar, framing naik (sy -0,13): sign BAKERY utuh, jalan kosong berkurang, rak rapi, kucing tenang di kotak', keys: [
    K(R.payoff, ['goldman', 'arza', 'dira', 'prop:box'], 'FS', 7, 5, 40, {...PAYOFF}),
    K(R.cta, ['goldman', 'arza', 'dira', 'prop:box'], 'FS', 14, 6, 40, {...PAYOFF, push: 0.84, move: 'dolly', lead: 5.6, dur: 5.6})]},
  {name: 'cta', why: 'FS medium-wide statis push 1,00 (cut dari wide payoff, lebih dekat): wave stagger, loop kucing di kotak bawah vs hook di rak', keys: [
    K(R.cta, ['goldman', 'arza', 'dira', 'prop:box'], 'FS', 14, 4, 34, {...CTA})]},
];

export const PROPS: Props = {
  bakerySign: [[-6.85, 3.62, 4.22], [1.95, 0.45, 0.1]],
  cat: [[-5.82, 1.34, 5.10], [0.26, 0.28, 0.26]],
  rack: [[-6.20, 0.75, 5.15], [0.9, 0.75, 0.35]],
  box: [[-5.95, 0.38, 5.92], [0.42, 0.42, 0.34]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

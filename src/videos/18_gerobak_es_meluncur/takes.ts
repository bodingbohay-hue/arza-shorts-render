// TAKES: "Gerobak Esnya Meluncur Sendiri, Kejar!" — pola jarak kamera
// PERSIS tabel naskah final (checker PASS close 20% / medium 55% /
// wide 25%): hook MCU close, kejar MS medium, es FS wide, rem MCU
// medium, pasar FS wide, berhenti MS medium, payoff MCU close,
// moral MS medium, cta MS medium. Close hanya hook + payoff.
// Kamera tenggara az132-160: kejar-kejaran bergerak ke kanan frame,
// turunan menurun ke kanan, fasad DINER/pasar jadi backdrop jauh.
// Push/pull TOTAL 1: push-in pelan 1,00->1,08 beat berhenti.
// Caption 85%.
//
// PROOF FIX 2026-12-13 (cek visual contact sheet oleh pain):
// payoff/moral/CTA dulu terbaca WIDE walau labelnya close/medium,
// karena klaster subjek menyebar +-4,5 m + radius pos besar, dan
// foreground trotoar/rumput +-sepertiga frame di hampir semua beat.
// Perbaikan tanpa mengubah naskah/beat/proporsi checker:
//  - payoff MCU -> CU (tetap close, hanya hook+payoff) + klaster
//    dirapatkan di stage.ts (antrean/Arza/Dira dekat gerobak);
//  - radius titik pos subjek diperkecil semua beat (bbox solver
//    tidak lagi digelembungkan titik pos);
//  - sy semua beat diturunkan (subjek turun mendekati caption 85%)
//    supaya foreground kosong di bawah kaki/roda menyusut;
//  - push 0,92 (pull-back diam-diam) di kejar/rem -> 1,00.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'CU close detik pertama (FIX 3: MCU foreground trotoar besar): gerobak es penuh meluncur di kanan frame, Arza meraih pegangan tapi luput, Dira di belakang, DINER backdrop', keys: [
    K(R.hook, ['arza', 'dira', 'pos:1.55,2.1,10.6,0.85'], 'CU', 142, 3, 40, {...STILL, sx: 0, sy: -0.55})]},
  {name: 'kejar', why: 'MCU medium tracking (FIX 3: MS foreground besar; MCU tetap medium): Arza+Dira mengejar menuruni turunan, gerobak makin jauh di kanan, bel berbunyi', keys: [
    K(R.kejar, ['arza', 'dira', 'pos:-1.3,1.8,10.6,0.8'], 'MCU', 152, 3, 40, {...STILL, sx: 0, sy: -0.54})]},
  {name: 'es', why: 'FS wide: es berjatuhan satu-satu di belakang gerobak, Dira melompati satu es, Arza hampir terpeleset, turunan terbaca penuh', keys: [
    K(R.es, ['arza', 'dira', 'pos:-5.2,1.5,10.6,0.8'], 'FS', 153, 4, 40, {...STILL, sx: -0.05, sy: -0.34})]},
  {name: 'rem', why: 'MCU medium-close tracking rapat: Dira meraih tuas rem di sisi kamera, terseret, rem lepas, gerobak tetap meluncur (PROOF FIX 2: MS dulu Dira kecil; MCU kategori medium di checker, Arza mendekat di stage)', keys: [
    K(R.rem, ['dira', 'arza', 'pos:-8.55,1.05,10.35,0.45'], 'MCU', 132, 5, 40, {...STILL, sx: -0.02, sy: -0.4})]},
  {name: 'pasar', why: 'FS wide: gerobak belok ke arah pasar, payung lapak bergoyang, orang minggir, Arza melambai memperingatkan', keys: [
    K(R.pasar, ['arza', 'dira', 'pos:-12.55,1.0,11.3,0.85'], 'FS', 160, 6, 40, {...STILL, sx: -0.03, sy: -0.4})]},
  {name: 'berhenti', why: 'MCU medium push-in SATU-SATUNYA (FIX 3: MS dulu paling lebar di antara medium): tanjakan kecil, gerobak melambat lalu berhenti di depan antrean, Arza-Dira terengah', keys: [
    K(R.berhenti, ['arza', 'dira', 'pos:-16.8,1.2,12.0,0.35'], 'MCU', 135, 4, 40, {...STILL, sx: 0.02, sy: -0.22, push: 1.0})]},
  {name: 'payoff', why: 'MCU close payoff (PROOF FIX 2: CU dulu memotong payung tepi kiri + antrean tepi kanan; MCU tetap kategori close, payung utuh): gerobak terbuka, Dira membagikan es besar ke antrean anak kepanasan, Arza di samping', keys: [
    K(R.payoff, ['dira', 'arza', 'pos:-17.4,1.25,12.1,0.75', 'pos:-19.4,0.9,10.45,0.6'], 'MCU', 135, 5, 40, {...STILL, sx: 0.06, sy: -0.38})]},
  {name: 'moral', why: 'MS medium: Arza-Dira saling pandang lalu tertawa, antrean melambai sambil memegang es besar', keys: [
    K(R.moral, ['arza', 'dira', 'pos:-17.4,1.2,12.1,0.65', 'pos:-19.4,0.9,10.45,0.5'], 'MS', 135, 5, 40, {...STILL, sx: 0.05, sy: -0.46})]},
  {name: 'cta', why: 'MS medium: Arza-Dira melambai ke kamera, gerobak kosong di samping, antrean melambai memegang es', keys: [
    K(R.cta, ['arza', 'dira', 'pos:-17.4,1.2,12.1,0.65', 'pos:-19.4,0.9,10.45,0.5'], 'MS', 135, 5, 40, {...STILL, sx: 0.05, sy: -0.46})]},
];

export const PROPS: Props = {
  cartStop: [[-17.4, 1.15, 12.1], [0.95, 1.05, 0.55]],
  queue: [[-19.4, 1.1, 10.45], [1.0, 0.75, 0.35]],
  diner: [[-1.75, 3.6, 16.4], [3.2, 1.1, 0.3]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

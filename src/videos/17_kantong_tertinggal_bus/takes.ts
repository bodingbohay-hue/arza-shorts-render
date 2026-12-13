// TAKES: "Kantong Tertinggal, Busnya Sudah Datang" — variasi jarak kamera
// aturan user 2026-12-11: hook MCU close (kantong penuh foreground + bus
// besar pintu terbuka sejajar sumbu pandang az118 di belakang), naik MS
// medium pan kantong->pintu, angkat MCU close tracking (usaha berat,
// momen penting), bantu MS medium tracking, panggil FS wide (Amira
// melambai + bus utuh + lampu menyala), kembali MS medium, jeruk MCU
// close (pertukaran jeruk, momen penting), berangkat FS wide pull-back
// SATU-SATUNYA (push 1,00->0,84), cta MS medium loop bangku kosong.
// Push/pull TOTAL 1. Azimuth diagonal 108-124 (kamera di trotoar, tidak
// masuk fasad), elevasi 6-8 bervariasi. Caption 85%.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: kantong penuh di bangku halte foreground, Arza menunjuk, bus teal besar pintu terbuka di belakang sejajar sumbu az118, statis', keys: [
    K(R.hook, ['arza', 'prop:bag', 'woman', 'prop:door'], 'MCU', 128, 6, 40, {...STILL, sx: 0, sy: -0.02})]},
  {name: 'naik', why: 'MS medium, pan pendek dari kantong ke pintu bus mengikuti pemilik naik tangan kosong', keys: [
    K(R.naik, ['arza', 'dira', 'prop:bag'], 'MS', 112, 6, 40, {...STILL, sy: -0.08}),
    K(7.7, ['woman', 'prop:door'], 'MS', 118, 6, 40, {...STILL, sy: -0.12, move: 'arc', lead: 4.4, dur: 4.4})]},
  {name: 'angkat', why: 'MCU close tracking samping-diagonal: Arza mengangkat kantong berat dua tangan, lutut menekuk, lari tersendat', keys: [
    K(R.angkat, ['arza', 'dira'], 'MCU', 114, 7, 40, {...STILL, sx: 0, sy: -0.14}),
    K(R.bantu, ['arza', 'dira', 'amira'], 'MCU', 116, 6, 40, {...STILL, sx: 0, sy: -0.16, move: 'arc', lead: 6, dur: 6})]},
  {name: 'bantu', why: 'MS medium tracking berlanjut tanpa putus: Dira memegang sisi kantong, lari seimbang lebih cepat', keys: [
    K(R.bantu, ['arza', 'dira', 'amira'], 'MS', 116, 6, 40, {...STILL, sy: -0.18})]},
  {name: 'panggil', why: 'FS wide: Amira melambai besar ke sopir, Arza-Dira tiba di pintu, lampu bus menyala, bus utuh terbaca', keys: [
    K(R.panggil, ['amira', 'arza', 'dira', 'woman'], 'FS', 132, 3, 40, {...STILL, sy: -0.18, push: 1.3})]},
  {name: 'kembali', why: 'MS medium: pemilik turun, menerima kantong dua tangan dari Arza-Dira, kamera berhenti bersama mereka', keys: [
    K(R.kembali, ['woman', 'arza', 'dira', 'amira'], 'MS', 116, 6, 40, {...STILL, sy: -0.16})]},
  {name: 'jeruk', why: 'MCU close pertukaran jeruk: pemilik memberi tiga jeruk satu-satu, wajah + jeruk terbaca', keys: [
    K(R.jeruk, ['woman', 'arza', 'dira', 'amira'], 'MCU', 132, 6, 40, {...STILL, sy: -0.14})]},
  {name: 'berangkat', why: 'pull-back SATU-SATUNYA (push 1,00->0,84) ke FS wide: bus berangkat, bertiga melambai memegang jeruk, halte + DINER jauh terbaca', keys: [
    K(R.berangkat, ['arza', 'dira', 'amira'], 'FS', 112, 3, 42, {...STILL, sy: -0.36}),
    K(R.cta, ['arza', 'dira', 'amira'], 'FS', 108, 3, 42, {...STILL, sy: -0.36, push: 0.84, move: 'dolly', lead: 5, dur: 5})]},
  {name: 'cta', why: 'MS medium loop cut komposisi halte: bangku kosong di belakang, bertiga memegang jeruk melambai ke kamera', keys: [
    K(R.cta, ['arza', 'dira', 'amira'], 'MS', 112, 4, 40, {...STILL, sy: -0.22})]},
];

export const PROPS: Props = {
  bag: [[2.75, 0.85, 7.55], [0.34, 0.42, 0.26]],
  door: [[-1.45, 1.35, 9.45], [0.55, 1.35, 0.15]],
  bench: [[3.25, 0.5, 7.55], [0.8, 0.5, 0.3]],
  bus: [[1.6, 1.5, 10.55], [3.9, 1.5, 1.15]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

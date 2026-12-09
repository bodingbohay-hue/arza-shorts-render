// TAKES: "Uang Menempel di Tangan Arza" (interior counter).
// CLOSE {push:1.08, sx:-0.02, sy:-0.04}, ukuran MS (bukan FS: kamera FS
// dua anak di interior menembus dinding depan z=4; MS tetap dekat,
// kaki di atas caption 85%, counter+register+rak jadi backdrop).
// Subjek solver = Arza + Amira saja (uang besar menempel di badan
// mereka, ikut terbaca). Push/pull TOTAL 1: push-in beat struk
// 20-26 dtk (1.08 -> 1.16) sesuai naskah. Beat lain statis/pan/arc,
// azimuth 30..50 (diagonal interior, depth counter-rak), elevasi 5..9.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const CORE = ['arza', 'amira'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.02};
const CLOSE = {...STILL, push: 1.08, sx: -0.02, sy: 0.10, smooth: 0};
const CLOSE_IN = {...CLOSE, push: 1.16};

export const TAKES: Take[] = [
  {name: 'menempel', why: 'hook statis dekat diagonal: uang terangkat menempel di jari Arza, counter+register backdrop', keys: [
    K(R.menempel, CORE, 'MS', 172, 7, 40, {...CLOSE})]},
  {name: 'kibas', why: 'pan pendek mengikuti kibasan tangan ke lengan baju', keys: [
    K(R.kibas, CORE, 'MS', 172, 7, 40, {...CLOSE}),
    K(8, CORE, 'MS', 164, 6, 40, {...CLOSE, move: 'pan', lead: 4, dur: 4})]},
  {name: 'tarik', why: 'arc kecil ke sisi Amira menarik tepi uang, dua lembar terungkap', keys: [
    K(R.tarik, CORE, 'MS', 164, 6, 40, {...CLOSE}),
    K(14, CORE, 'MS', 176, 8, 40, {...CLOSE, move: 'arc', lead: 5, dur: 5})]},
  {name: 'tiup', why: 'pan pendek naik mengikuti uang terbang ke dahi, Amira menahan tawa', keys: [
    K(R.tiup, CORE, 'MS', 176, 8, 40, {...CLOSE}),
    K(20, CORE, 'MS', 168, 9, 40, {...CLOSE, move: 'pan', lead: 5, dur: 5})]},
  {name: 'struk', why: 'push-in SATU-SATUNYA: tepi struk memisahkan dua lembar di dahi', keys: [
    K(R.struk, CORE, 'MS', 168, 9, 40, {...CLOSE}),
    K(26, CORE, 'MS', 168, 8, 40, {...CLOSE_IN, move: 'dolly', lead: 5.5, dur: 5.5})]},
  {name: 'lepas', why: 'statis framing push-in: lembar melayang turun ditangkap dua tangan', keys: [
    K(R.lepas, CORE, 'MS', 168, 8, 40, {...CLOSE_IN})]},
  {name: 'hitung', why: 'pan mengikuti Amira ke nampan di ujung counter, Arza minggir', keys: [
    K(R.hitung, CORE, 'MS', 178, 8, 40, {...CLOSE_IN}),
    K(38, CORE, 'MS', 178, 7, 40, {...CLOSE_IN, move: 'pan', lead: 5, dur: 5})]},
  {name: 'payoff', why: 'arc kecil kembali: kembalian pas di telapak + struk rapi, tanpa pull-back', keys: [
    K(R.payoff, CORE, 'MS', 178, 7, 40, {...CLOSE_IN}),
    K(41, CORE, 'MS', 168, 7, 40, {...CLOSE_IN, move: 'arc', lead: 2.6, dur: 2.6})]},
  {name: 'cta', why: 'statis sama framing akhir payoff: telapak bersih berlawanan hook + CTA', keys: [
    K(R.cta, CORE, 'MS', 168, 7, 40, {...CLOSE_IN})]},
];

export const PROPS: Props = {
  counter: [[-2.4, 0.55, 1.6], [0.86, 0.55, 0.42]],
  tray: [[-1.52, 0.68, 1.62], [0.16, 0.08, 0.16]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

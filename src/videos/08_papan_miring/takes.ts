// TAKES: "Papan yang Miring". Kamera stabil bervariasi, maju-mundur TOTAL 2:
// beat2 push-in pelan + beat9 pull-back. Beat lain pan/arc/crane/statis/MS.
// Semua beat memasukkan prop:sign + prop:board ke subjek FS + sy -0.20 supaya
// papan GROCERY utuh dan papan kapur terbaca (pola revisi 06).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const ALL = ['arza', 'dira', 'amira', 'goldman'];
const KIDS = ['arza', 'dira', 'amira'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.0};
const EWS = {...STILL, push: 1.08, sx: 0, sy: -0.20, smooth: 0};
const WIDE = [...ALL, 'prop:sign', 'prop:board'];
const WIDE_KIDS = [...KIDS, 'prop:sign', 'prop:board'];
// Beat4-11 diperdekat (cek visual Pain): push maksimum efektif 1.08 dan
// sy -0.20 -> +0.02 menggeser subjek ke atas frame sehingga lantai gedung
// di atas GROCERY terpotong, karakter/papan membesar, GROCERY tetap utuh
// karena prop:sign tetap masuk subjek solver.
const CLOSE = {...STILL, push: 1.08, sx: -0.02, sy: 0.02, smooth: 0};

export const TAKES: Take[] = [
  {name: 'bruk', why: 'EWS pan kanan mengikuti lari Arza, berhenti mendadak saat senggolan 1,8 dtk, tahan', keys: [
    K(R.bruk, WIDE_KIDS, 'FS', -6, 7, 40, {...EWS}),
    K(1.8, WIDE_KIDS, 'FS', 2, 7, 40, {...EWS, move: 'pan', lead: 1.8, dur: 1.8})]},
  {name: 'malu', why: 'EWS push-in pelan ke papan miring + Arza menunduk (momen maju 1 dari 2)', keys: [
    K(R.malu, WIDE_KIDS, 'FS', 2, 7, 40, {...EWS}),
    K(11, WIDE_KIDS, 'FS', 2, 7, 40, {...EWS, push: 1.02, move: 'dolly', lead: 5, dur: 5})]},
  {name: 'bilang', why: 'EWS statis: nasihat Dira, papan miring + pintu tujuan tetap di frame', keys: [
    K(R.bilang, WIDE_KIDS, 'FS', 2, 7, 40, {...EWS, push: 1.02})]},
  {name: 'maaf', why: 'shot menengah arc pelan mengelilingi pengakuan Arza-Goldman (pengecualian emosi)', keys: [
    K(R.maaf, WIDE, 'FS', -5, 6, 40, {...CLOSE}),
    K(22, WIDE, 'FS', 5, 6, 40, {...STILL, push: 1.04, sx: 0, sy: -0.20, smooth: 0, move: 'arc', lead: 6, dur: 6})]},
  {name: 'jujur', why: 'MS kelompok statis tiga perempat: pemaafan Goldman, wajah semua terbaca', keys: [
    K(R.jujur, WIDE, 'FS', 6, 6, 40, {...CLOSE})]},
  {name: 'lurus', why: 'EWS crane down (el 13->7) + arc kecil ke papan diluruskan, lalu tahan', keys: [
    K(R.lurus, WIDE, 'FS', -3, 13, 40, {...CLOSE}),
    K(30, WIDE, 'FS', 3, 7, 40, {...CLOSE, move: 'arc', lead: 3, dur: 3})]},
  {name: 'hapus', why: 'EWS pan pelan mengikuti usapan kain Arza di papan', keys: [
    K(R.hapus, WIDE, 'FS', 3, 7, 40, {...CLOSE}),
    K(38, WIDE, 'FS', -3, 7, 40, {...CLOSE, move: 'pan', lead: 5, dur: 5})]},
  {name: 'tulis', why: 'EWS statis: tulisan ROTI SEGAR per huruf terbaca penuh tanpa gerakan', keys: [
    K(R.tulis, WIDE, 'FS', 0, 7, 40, {...CLOSE})]},
  {name: 'tegak', why: 'EWS pull-back pelan ke fasad utuh (momen mundur 2 dari 2)', keys: [
    K(R.tegak, WIDE, 'FS', 0, 7, 40, {...CLOSE, push: 1.02}),
    K(49, WIDE, 'FS', 0, 7, 40, {...CLOSE, move: 'dolly', lead: 6, dur: 6})]},
  {name: 'moral', why: 'EWS statis penutup, papan tegak kiri frame + barisan moral', keys: [
    K(R.moral, WIDE, 'FS', 0, 7, 40, {...CLOSE})]},
  {name: 'cta', why: 'EWS statis sama persis moral: CTA tanpa gerakan kamera baru', keys: [
    K(R.cta, WIDE, 'FS', 0, 7, 40, {...CLOSE})]},
];

export const PROPS: Props = {
  sign: [[-2.3, 3.7, 4.2], [1.42, 0.40, 0.1]],
  board: [[-1.15, 0.85, 5.3], [0.55, 0.80, 0.3]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

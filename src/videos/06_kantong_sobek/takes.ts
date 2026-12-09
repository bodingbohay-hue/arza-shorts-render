// TAKES: Cerita 1 kantong sobek. Kamera persis naskah:
// 1 EWS statis -> pan kanan ikuti J3 -> statis; 2 EWS pan ikuti Arza -> tahan;
// 3 EWS arc 12 derajat ke kiri; 4 shot lebar-menengah statis Arza+J3 (pengecualian);
// 5 EWS push-in sangat pelan (momen maju 1); 6 EWS statis; 7 MS kelompok az28
// (pengecualian terima kasih); 8 EWS tracking samping ke pintu; 9 EWS pull-back;
// 9 pull-back (momen mundur 2); 10 EWS statis penutup. Total maju-mundur = 2 momen. STILL keys mematikan drift/settle bawaan engine.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const ALL = ['arza', 'dira', 'amira', 'goldman'];
const KIDS = ['arza', 'dira', 'amira'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.0};
const EWS = {...STILL, push: 1.08, sx: 0, sy: -0.20, smooth: 0};
const WIDE = [...ALL, 'prop:sign'];

export const TAKES: Take[] = [
  {name: 'sobek', why: 'EWS fasad GROCERY utuh + sign, pan kanan mengikuti J3 ke tepi trotoar, lalu statis', keys: [
    K(R.sobek, WIDE, 'FS', 0, 7, 40, {...EWS}),
    K(3, WIDE, 'FS', 0, 7, 40, {...EWS, move: 'pan', lead: 2, dur: 2})]},
  {name: 'kejar', why: 'EWS pan kanan mengikuti Arza mengejar J3, tahan 2 dtk', keys: [
    K(R.kejar, WIDE, 'FS', 0, 7, 40, {...EWS}),
    K(8, WIDE, 'FS', 0, 7, 40, {...EWS, move: 'pan', lead: 3, dur: 3})]},
  {name: 'kotak', why: 'EWS arc pelan 12 derajat mengikuti Amira mengambil kotak', keys: [
    K(R.kotak, WIDE, 'FS', 4, 7, 40, {...EWS}),
    K(16, WIDE, 'FS', -4, 7, 40, {...EWS, move: 'arc', lead: 6, dur: 6})]},
  {name: 'injak', why: 'shot lebar-menengah full-body Arza statis, kaki terangkat di atas J3, Dira-Amira latar kiri', keys: [
    K(R.injak, ['arza', 'prop:j3', 'prop:sign'], 'FS', 6, 5, 40, {...STILL, push: 1.08, sx: 0, sy: -0.16, smooth: 0})]},
  {name: 'ambil', why: 'EWS push-in sangat pelan ke momen hati-hati', keys: [
    K(R.ambil, WIDE, 'FS', 0, 7, 40, {...EWS}),
    K(26, WIDE, 'FS', 0, 7, 40, {...EWS, push: 1.02, move: 'dolly', lead: 5, dur: 5})]},
  {name: 'hitung', why: 'EWS statis setinggi mata anak (crane naskah dihapus: feedback user, maju-mundur hanya beat 5+9)', keys: [
    K(R.hitung, WIDE, 'FS', 0, 8, 40, {...EWS})]},
  {name: 'terima', why: 'MS kelompok tiga perempat samping: wajah Goldman + tiga anak terbaca', keys: [
    K(R.terima, WIDE, 'FS', 12, 6, 40, {...STILL, push: 1.08, sx: 0, sy: -0.20, smooth: 0})]},
  {name: 'angkat', why: 'EWS tracking menyamping mengikuti kotak diangkat bertiga ke pintu kanan', keys: [
    K(R.angkat, WIDE, 'FS', -4, 7, 40, {...EWS}),
    K(42, WIDE, 'FS', 4, 7, 40, {...EWS, move: 'pan', lead: 5, dur: 5})]},
  {name: 'selamat', why: 'pull-back dari ambang pintu ke fasad utuh', keys: [
    K(R.selamat, WIDE, 'FS', 0, 7, 40, {...STILL, push: 1.02, sx: 0, sy: -0.20, smooth: 0}),
    K(47, WIDE, 'FS', 0, 7, 40, {...EWS, move: 'dolly', lead: 5, dur: 5})]},
  {name: 'moral', why: 'EWS statis penutup, fasad utuh sama lebar pembuka', keys: [
    K(R.moral, WIDE, 'FS', 0, 7, 40, {...EWS})]},
  {name: 'cta', why: 'EWS statis sama persis moral: CTA like/subscribe tanpa gerakan kamera baru', keys: [
    K(R.cta, WIDE, 'FS', 0, 7, 40, {...EWS})]},
];

export const PROPS: Props = {
  sign: [[-2.3, 3.7, 4.2], [1.5, 0.45, 0.1]],
  j3: [[1.15, 0.12, 7.7], 0.14],
  pot: [[-1.35, 0.35, 4.8], [0.3, 0.35, 0.3]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

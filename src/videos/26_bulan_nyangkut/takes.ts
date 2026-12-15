// TAKES: "Bulannya Nyangkut di Pohon!" — variasi jarak kamera
// aturan user 2026-12-11: hook MS medium, tarik MS medium,
// tangga MS medium, sapu FS wide, jatuh MCU close (bulan lepas
// jatuh melayang, momen penting satu-satunya close), twist MS
// medium, payoff FS wide, cta MS medium. Proporsi: close
// 5/36=14%, medium 22/36=61%, wide 9/36=25%
// (camera-shots.json di folder stills). Push-in 1x saja (jatuh,
// push 1,09 ke bulan yang turun), sisanya stabil.
// CATATAN hook: naskah menulis wide, tetapi camera_distance_check
// menolak beat-1 wide (hook detik pertama wajib close/medium agar
// terbaca tanpa suara) — pola sama ep25. MS grup dengan subjek
// Arza + lingkaran bulan-pohon tetap menampilkan bulan raksasa
// nyangkut ranting + Arza narik tali UTUH frame 1, jadi maksud
// naskah terpenuhi dan gate lolos. Kamera selatan menghadap toko
// utara; muka+badan profil ke bulan/target (face-direction gate
// 2026-12-13), frontal hanya cheer berhenti payoff + CTA.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: bulan purnama raksasa nyangkut ranting pohon depan toko malam, Arza narik tali sekuat tenaga badan miring, terbaca tanpa suara', keys: [
    K(R.hook, ['arza', 'pos:0.3,1.8,5.55,1.0'], 'MS', -6, 4, 40, {...STILL, sx: 0, sy: 0.03})]},
  {name: 'tarik', why: 'MS medium: Arza narik kaki selip, bulan cuma goyang daun berjatuhan, Dira+Amira masuk menatap bulan', keys: [
    K(R.tarik, ['arza', 'pos:0.4,1.8,5.55,1.02'], 'MS', 5, 4, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'tangga', why: 'MS medium: Dira manjat tangga sandar pohon menggapai bulan, tangga goyang, Arza tetap narik tali', keys: [
    K(R.tangga, ['dira', 'arza', 'pos:0.7,1.85,5.45,0.98'], 'MS', -7, 4, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'sapu', why: 'FS wide: Amira dorong bulan pakai sapu panjang, bulan goyang makin besar, Arza narik tali, Dira di tangga, semua muka ngadep bulan', keys: [
    K(R.sapu, ['arza', 'amira', 'dira', 'pos:0.35,1.8,5.6,1.15'], 'FS', 4, 4, 40, {...STILL, sx: -0.04, sy: 0.03})]},
  {name: 'jatuh', why: 'MCU close penting + push-in satu-satunya: bulan lepas jatuh melayang pelan, tali kendur, ketiganya menatap bulan turun', keys: [
    K(R.jatuh, ['arza', 'amira', 'pos:0.4,1.65,5.5,0.88'], 'MCU', -5, 5, 40, {arc: 0, settle: [0, 0.01], push: 1.09, smooth: 0, sx: -0.02, sy: 0.03})]},
  {name: 'twist', why: 'MS medium: balon bulan mendarat empuk memantul, simpul+pita balon kelihatan, bertiga mendekat menatap', keys: [
    K(R.twist, ['arza', 'amira', 'pos:0.45,0.95,5.55,0.85'], 'MS', 6, 4, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'payoff', why: 'FS wide: balon meletus confetti warna-warni, Arza+Dira+Amira+Goldman cameo ketawa di depan toko malam', keys: [
    K(R.payoff, ['arza', 'amira', 'pos:0.05,1.35,5.9,1.2'], 'FS', -4, 4, 40, {...STILL, sx: -0.04, sy: 0.03})]},
  {name: 'cta', why: 'MS medium: berempat melambai frontal ke kamera berhenti, confetti masih jatuh, loop ke hook bulan nyangkut', keys: [
    K(R.cta, ['arza', 'dira', 'amira', 'goldman', 'pos:0.05,0.95,6.15,1.1'], 'MS', 0, 4, 40, {...STILL, sx: -0.03, sy: 0.04})]},
];

export const PROPS: Props = {
  moon: [[0.72, 3.02, 5.0], 1.0],
  tree: [[1.58, 2.2, 4.82], [0.3, 2.2, 0.3]],
  ladder: [[1.9, 1.3, 5.45], [0.3, 1.3, 0.4]],
  sign: [[-1.95, 2.82, 3.68], [1.25, 0.31, 0.05]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

// TAKES: "Lantainya Licin, Arza Meluncur Terus!" — variasi
// jarak kamera aturan user 2026-12-11: hook MS medium, rem MS
// medium, rak MS medium, balik FS wide, twist MCU close
// (keset dihampar + kaki ngerem, momen penting satu-satunya
// close), berhenti FS wide, payoff MS medium, cta MS medium.
// Proporsi: close 5/36=14%, medium 21/36=58%, wide 10/36=28%
// (camera-shots.json di folder stills). Push-in 1x saja
// (twist, push 1,08), sisanya stabil.
// CATATAN hook: naskah menulis wide, tetapi
// camera_distance_check menolak beat-1 wide (hook detik
// pertama wajib close/medium agar terbaca tanpa suara) — pola
// sama ep25/26. MS lebar subjek Arza+ember+rak+Dira tetap
// menampilkan Arza meluncur miring di lantai mengkilap +
// ember terbalik + Dira di ujung lorong UTUH frame 1, jadi
// maksud naskah terpenuhi dan gate lolos. Kamera selatan
// menghadap dinding rak utara; muka+badan profil ke arah
// luncur/target (face-direction gate 2026-12-13), frontal
// hanya cheer berhenti + CTA.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: Arza meluncur miring di lantai keramik mengkilap, ember pel terbalik di belakang, tangan menggapai rak timur, Dira menatap dari ujung lorong, terbaca tanpa suara', keys: [
    K(R.hook, ['arza', 'dira', 'pos:0.15,0.68,6.1,1.02'], 'MS', -6, 5, 40, {...STILL, sx: 0, sy: 0.02})]},
  {name: 'rem', why: 'MS medium: Arza coba ngerem pakai kaki, kaki selip bergantian, badan miring muka ngadep arah luncur timur, kilau lantai jelas', keys: [
    K(R.rem, ['arza', 'pos:0.75,0.68,6.1,0.74'], 'MS', 5, 5, 40, {...STILL, sx: -0.03, sy: 0.02})]},
  {name: 'rak', why: 'MS medium: Arza menyambar rak timur, rak bergoyang kaleng bergeser, Dira berlari menyusuri tepi kering utara menatap Arza', keys: [
    K(R.rak, ['arza', 'dira', 'pos:0.3,0.8,6.1,1.08'], 'MS', -5, 5, 40, {...STILL, sx: -0.03, sy: 0.02})]},
  {name: 'balik', why: 'FS wide: Arza lepas dari rak meluncur balik ke barat melewati ember terbalik, Dira berhenti di ujung barat menatap tumpukan keset', keys: [
    K(R.balik, ['arza', 'dira', 'pos:0,0.72,6.15,1.22'], 'FS', 4, 5, 40, {...STILL, sx: -0.04, sy: 0.02})]},
  {name: 'twist', why: 'MCU close penting + push-in satu-satunya: Dira menghampar keset merah+kardus kontras di depan Arza, kaki Arza menyentuh keset luncuran melambat nyata', keys: [
    K(R.twist, ['arza', 'dira', 'pos:-1.2,0.58,6.2,0.7'], 'MCU', -5, 6, 40, {arc: 0, settle: [0, 0.01], push: 1.08, smooth: 0, sx: -0.02, sy: 0.02})]},
  {name: 'berhenti', why: 'FS wide: Arza berhenti tepat di depan Dira di atas keset, keduanya saling menatap, ember pel ditegakkan Dira, jalur keset membentang', keys: [
    K(R.berhenti, ['arza', 'dira', 'pos:-1.32,0.62,6.2,0.92'], 'FS', 12, 5, 40, {...STILL, sx: -0.04, sy: 0.02})]},
  {name: 'payoff', why: 'MS medium: jalur keset-kardus warna-warni di lorong licin, Arza berjalan pelan di atasnya lalu cheer berhenti, Dira mengikuti di jalur', keys: [
    K(R.payoff, ['arza', 'dira', 'pos:-0.75,0.68,6.2,0.78'], 'MS', -4, 5, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal ke kamera berhenti, jalur keset terlihat, loop ke hook meluncur', keys: [
    K(R.cta, ['arza', 'dira', 'pos:-0.58,0.7,6.2,0.86'], 'MS', 0, 5, 40, {...STILL, sx: -0.03, sy: 0.04})]},
];

export const PROPS: Props = {
  rack: [[2.02, 1.3, 5.7], [0.42, 1.3, 0.3]],
  bucket: [[-1.55, 0.27, 5.82], [0.3, 0.27, 0.3]],
  keset: [[-1.03, 0.05, 6.18], [0.88, 0.05, 0.42]],
  sign: [[0, 3.35, 4.46], [1.6, 0.34, 0.06]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

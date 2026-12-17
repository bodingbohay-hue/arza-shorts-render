// TAKES: "Kopernya Nggak Mau Tutup, Isinya Mental Semua!" —
// variasi jarak kamera aturan user 2026-12-11: hook MS medium,
// tekan MS medium, mental MS medium, duduk FS wide, twist MCU
// close (Goldman keluarkan bantal + ikat tali, momen penting
// satu-satunya close), terkunci FS wide, payoff MS medium,
// cta MS medium. Proporsi: close 5/36=14%, medium 21/36=58%,
// wide 10/36=28% (camera-shots.json di folder stills). Push-in
// 1x saja (twist, push 1,06 ke tali yang ditarik), sisanya
// stabil + variasi azimuth.
// CATATAN hook: naskah menulis wide, tetapi camera_distance_
// check menolak beat-1 wide (hook detik pertama wajib
// close/medium agar terbaca tanpa suara) — pola ep25/26. MS
// grup tetap menampilkan koper merah besar menganga + Arza di
// atas tutup + gunungan baju + tali di lantai UTUH frame 1,
// maksud naskah terpenuhi dan gate lolos. Kamera selatan
// menghadap teras utara; muka+badan profil ke koper/celah/tali
// (face-direction gate 2026-12-13), frontal hanya CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: koper merah besar menganga gunungan baju, Arza duduk memantul di tutup, Amira+Goldman menatap celah, tali pengikat terlihat di lantai kanan', keys: [
    K(R.hook, ['arza', 'pos:0,1.05,5.85,1.28'], 'MS', -6, 4, 40, {...STILL, sx: -0.04, sy: 0.03})]},
  {name: 'tekan', why: 'MS medium: Amira+Goldman ikut menekan tutup dua sisi, tutup turun sedikit baju menyembul celah samping, ketiganya menatap celah', keys: [
    K(R.tekan, ['arza', 'pos:0,1.0,5.85,1.18'], 'MS', 5, 4, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'mental', why: 'MS medium: tutup mental terbuka, bantal+baju terlontar ke atas, Arza terjungkal duduk di teras muka tetap ngadep koper', keys: [
    K(R.mental, ['arza', 'amira', 'pos:0,1.12,5.9,1.04'], 'MS', -5, 4, 40, {...STILL, sx: -0.09, sy: 0.03})]},
  {name: 'duduk', why: 'FS wide: Arza+Amira duduk berdua di tutup bergetar berpegangan, kaus kaki menyembul celah depan, Goldman menatap lalu sadar tali', keys: [
    K(R.duduk, ['arza', 'amira', 'goldman', 'pos:0,1.02,5.9,1.06'], 'FS', 4, 4, 40, {...STILL, sx: -0.04, sy: 0.03})]},
  {name: 'twist', why: 'MCU close penting + push-in satu-satunya: Goldman mengangkat bantal besar keluar lalu melilitkan tali mengelilingi koper dan menariknya, tutup turun rapat', keys: [
    K(R.twist, ['goldman', 'pos:0.3,0.88,5.85,0.92'], 'MCU', 6, 5, 40, {arc: 0, settle: [0, 0.01], push: 1.06, smooth: 0, sx: -0.02, sy: 0.03})]},
  {name: 'terkunci', why: 'FS wide: koper tertutup rapat terikat tali, Goldman menepuk tutupnya, Arza+Amira menatap koper yang diam', keys: [
    K(R.terkunci, ['arza', 'amira', 'goldman', 'pos:0,0.98,5.9,1.04'], 'FS', -4, 4, 40, {...STILL, sx: -0.04, sy: 0.03})]},
  {name: 'payoff', why: 'MS medium: Arza mengangkat koper terikat satu tangan jempol ke Goldman, bantal besar di tangan Amira', keys: [
    K(R.payoff, ['arza', 'goldman', 'pos:0,1.05,5.9,0.94'], 'MS', 5, 4, 40, {...STILL, sx: -0.03, sy: 0.03})]},
  {name: 'cta', why: 'MS medium: bertiga melambai frontal ke kamera berhenti, koper terikat + bantal terlihat, loop ke hook koper menganga', keys: [
    K(R.cta, ['arza', 'amira', 'goldman', 'pos:0,1.02,5.95,0.96'], 'MS', 0, 4, 40, {...STILL, sx: -0.03, sy: 0.04})]},
];

export const PROPS: Props = {
  suitcase: [[0, 0.62, 5.75], [0.98, 0.62, 0.4]],
  strap: [[1.52, 0.1, 6.52], 0.3],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

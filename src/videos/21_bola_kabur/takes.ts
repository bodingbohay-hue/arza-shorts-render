// TAKES: "Bola-Bolanya Kabur Semua!" — variasi jarak kamera aturan user
// 2026-12-11: close HANYA hook + payoff (momen penting), medium kuda
// kerja kejar/pantul/topi/cta, wide tangkap (lompatan + taman) + twist
// (reveal adik kecil + papan TAMAN). Checker: close 25% / medium 50% /
// wide 25%. Push/pull 0. Kamera selatan az12-28 menghadap utara: gerak
// ke timur = ke kanan frame, profil dir=1 muka ke bola (gate 14), latar
// rumput/pohon/bangku/papan TAMAN. Caption 85%.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: kotak mainan tumpah, bola warna-warni menggelinding keluar, Arza kaget meraih, Goldman kaget di belakang kotak, terbaca tanpa suara', keys: [
    K(R.hook, ['arza', 'goldman', 'pos:-1.95,0.55,7.2,0.7'], 'MCU', 24, 6, 40, {...STILL, sx: 0, sy: -0.44, push: 1.0})]},
  {name: 'kejar', why: 'MS medium tracking: Arza+Goldman lari profil ke timur mengejar bola-bola di depan, muka/badan ke arah bola', keys: [
    K(R.kejar, ['arza', 'goldman'], 'MS', 16, 5, 40, {...STILL, sy: -0.25, push: 1.05})]},
  {name: 'pantul', why: 'MS medium: bola hijau memantul bangku taman balik ke tangan Goldman, Arza terus mengejar sisanya ke timur', keys: [
    K(R.pantul, ['arza', 'goldman', 'pos:2.5,0.7,6.6,0.35'], 'MS', 14, 6, 40, {...STILL, sy: -0.22, push: 1.0})]},
  {name: 'topi', why: 'MS medium: bola ungu melengkung kena fedora Goldman sampai miring, Arza mengejar bola biru di timur', keys: [
    K(R.topi, ['goldman', 'arza'], 'MS', 20, 5, 40, {...STILL, sy: -0.4, push: 1.05})]},
  {name: 'tangkap', why: 'FS wide: Arza melompat menangkap bola biru, taman/pohon/papan TAMAN/adik kecil di timur terbaca', keys: [
    K(R.tangkap, ['arza', 'goldman', 'prop:child', 'pos:3.8,0.9,7.3,0.45'], 'FS', 12, 6, 40, {...STILL, sy: -0.3, push: 1.14})]},
  {name: 'twist', why: 'FS wide: bola merah terakhir berhenti di kaki adik kecil yang tertawa, Arza+Goldman berhenti menunjuk', keys: [
    K(R.twist, ['arza', 'goldman', 'prop:child', 'pos:4.65,0.4,7.35,0.3'], 'FS', 26, 6, 40, {...STILL, sy: -0.3, push: 1.08})]},
  {name: 'payoff', why: 'MCU close payoff: main lempar bola merah bertiga Arza+Goldman+adik kecil, bola lain di kaki', keys: [
    K(R.payoff, ['arza', 'goldman', 'prop:child'], 'MCU', 18, 5, 40, {...STILL, sy: -0.44, push: 1.05})]},
  {name: 'cta', why: 'MS medium: bertiga melambai frontal ke kamera, papan TAMAN latar, moral/CTA caption', keys: [
    K(R.cta, ['arza', 'goldman', 'prop:child'], 'MS', 14, 5, 40, {...STILL, sy: -0.44, push: 1.05})]},
];

export const PROPS: Props = {
  sign: [[4.6, 1.9, 5.55], [0.6, 0.42, 0.1]],
  bench: [[2.7, 0.55, 6.35], [0.8, 0.45, 0.25]],
  child: [[5.08, 0.42, 7.15], [0.3, 0.42, 0.25]],
  box: [[-2.78, 0.42, 7.15], [0.5, 0.42, 0.42]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

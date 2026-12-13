// TAKES: "Airnya Muncrat, Lantai Toko Jadi Kolam!" — variasi jarak
// kamera aturan user 2026-12-11: hook MCU close (semburan besar +
// ember melayang, momen penting), keran MS medium, ember FS wide
// (selang berputar, lantai kolam), kejar MS medium mengikuti selang
// ke timur, twist MCU close (keran utama di balik kotak, momen
// penting), payoff FS wide (semburan berhenti, lantai disapu, ember
// terisi), cta MS medium moral+CTA. Proporsi: close 9/38=24%,
// medium 19/38=50%, wide 10/38=26%. Push/pull 0, arc 0 (stabil).
// Kamera selatan az -18..16 menghadap dinding workshop utara;
// gerak ke timur terbaca profil (face-direction gate 2026-12-13).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MCU close detik pertama: semburan air besar dari selang, ember biru melayang, lantai genang, Dira+Amira kaget, terbaca tanpa suara', keys: [
    K(R.hook, ['dira', 'amira', 'pos:-1.15,1.05,5.8,0.5'], 'MCU', -12, 7, 40, {...STILL, sx: 0, sy: -0.21})]},
  {name: 'keran', why: 'MS medium: Dira memutar roda keran dinding barat, semburan malah makin besar, Amira menampung ember', keys: [
    K(R.keran, ['dira', 'amira', 'pos:-2.15,1.05,4.95,0.38'], 'MS', 14, 6, 40, {...STILL, sy: -0.4})]},
  {name: 'ember', why: 'FS wide: ember tumpah, ujung selang berputar menyemprot ke mana-mana, lantai jadi kolam, Goldman masuk dari pintu barat', keys: [
    K(R.ember, ['dira', 'amira', 'goldman', 'pos:-0.6,0.75,5.9,0.55'], 'FS', -6, 8, 40, {...STILL, sy: -0.42})]},
  {name: 'kejar', why: 'MS medium tracking ke timur: Amira+Dira mengikuti selang oranye di lantai mencari sumber, Goldman menyusul, muka+badan ke arah gerak', keys: [
    K(R.kejar, ['amira', 'dira', 'goldman'], 'MS', -18, 6, 40, {...STILL, sy: -0.42})]},
  {name: 'twist', why: 'MCU close: kotak digeser, keran utama merah di dinding timur ketemu, Amira menunjuk, Goldman eureka', keys: [
    K(R.twist, ['amira', 'dira', 'pos:2.95,1.0,5.6,0.34'], 'MCU', 14, 7, 40, {...STILL, sx: -0.2, sy: -0.29})]},
  {name: 'payoff', why: 'FS wide: Goldman menutup keran utama, semburan berhenti, Dira menyapu genangan, ember merah terisi di timur', keys: [
    K(R.payoff, ['goldman', 'dira', 'amira', 'pos:0.7,0.65,6.1,0.65'], 'FS', 0, 9, 40, {...STILL, sy: -0.42})]},
  {name: 'cta', why: 'MS medium: bertiga berhenti menghadap kamera, moral lalu melambai CTA, selang tenang + ember terisi', keys: [
    K(R.cta, ['dira', 'amira', 'goldman'], 'MS', 0, 5, 40, {...STILL, sy: -0.44})]},
];

export const PROPS: Props = {
  faucet: [[-2.2, 1.05, 4.7], [0.35, 0.5, 0.3]],
  mainValve: [[2.95, 1.0, 4.7], [0.4, 0.55, 0.35]],
  crate: [[2.95, 0.65, 4.95], [0.55, 0.65, 0.4]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

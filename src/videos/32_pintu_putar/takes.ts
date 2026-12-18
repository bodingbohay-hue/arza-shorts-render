// TAKES: "Terjebak di Pintu Putar!" — variasi jarak kamera
// aturan user 2026-12-11: hook MS medium (drum pintu putar
// besar + Arza sisi depan dekat celah keluar utuh frame 1),
// muter MS medium lalu FS wide pull-back (checker menolak
// medium berurutan >15 dtk), ikut MS medium (Goldman masuk
// kompartemen sebelah), pelan FS wide (dua kompartemen
// berlawanan terbaca), irama MCU close (kaki langkah kecil +
// celah mendekat, momen penting satu-satunya close + push-in
// satu-satunya 1,06), keluar FS wide, payoff MS medium, cta
// MS medium.
// Proporsi: close 5/38=13%, medium 20,5/38=54%, wide
// 12,5/38=33% (camera-shots.json di folder stills).
// Kamera selatan menghadap fasad utara; muka+badan mengikuti
// arah tangen putaran (face-direction gate 2026-12-13, view
// auto rig), frontal hanya CTA berhenti.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.00, smooth: 0};

export const TAKES: Take[] = [
  {name: 'hook', why: 'MS medium detik pertama: drum pintu putar kaca besar, Arza di dalam sisi depan dekat celah keluar terbawa muter lewat celah, Goldman menunggu di kanan dalam mall', keys: [
    K(R.hook, ['arza', 'goldman', 'prop:pintu'], 'MS', 14, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22})]},
  {name: 'muter', why: 'MS medium lalu FS wide pull-back: putaran makin kencang, Arza kelewatan celah keluar lagi, garis gerak melingkar + keringat', keys: [
    K(R.muter, ['arza', 'goldman', 'prop:pintu'], 'MS', 8, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22}),
    K(R.muter + 2.5, ['arza', 'goldman', 'prop:pintu'], 'FS', 22, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.10, move: 'arc', lead: 2.8, dur: 2.8})]},
  {name: 'ikut', why: 'MS medium: Goldman melangkah masuk kompartemen sebelah, keduanya berputar bersebelahan sisi kaca saling menatap', keys: [
    K(R.ikut, ['arza', 'goldman', 'prop:pintu'], 'MS', 18, 7, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.22})]},
  {name: 'pelan', why: 'FS wide: Goldman isyarat pelan, berdua dorong panel pelan seirama, putaran melambat teratur, dua kompartemen sebelah terbaca', keys: [
    K(R.pelan, ['arza', 'goldman', 'prop:pintu'], 'FS', 12, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.03})]},
  {name: 'irama', why: 'MCU close penting + push-in satu-satunya: kaki Arza langkah kecil mengikuti putaran pelan, celah keluar mendekat di depannya, Goldman aba-aba dari sebelah', keys: [
    K(R.irama, ['arza', 'prop:pintu'], 'MCU', 16, 7, 40, {arc: 0, settle: [0, 0.01], push: 1.22, smooth: 0, sx: -0.02, sy: 0.08})]},
  {name: 'keluar', why: 'FS wide: Arza melangkah keluar mulus ke dalam mall, pintu muter pelan terus, Goldman menyusul keluar seperempat putaran berikutnya', keys: [
    K(R.keluar, ['arza', 'goldman', 'prop:pintu'], 'FS', 10, 6, 40, {...STILL, sx: -0.02, sy: 0.08, push: 1.108})]},
  {name: 'payoff', why: 'MS medium: berdua bebas, Arza tunjuk pintu putar tertawa, pintu berderit muter pelan teratur di belakang, Goldman jempol', keys: [
    K(R.payoff, ['arza', 'goldman', 'prop:pintu'], 'MS', 8, 6, 40, {...STILL, sx: -0.03, sy: -0.15, push: 1.08})]},
  {name: 'cta', why: 'MS medium: berdua melambai frontal berhenti di depan pintu putar, loop ke hook Arza berputar', keys: [
    K(R.cta, ['arza', 'goldman', 'prop:pintu'], 'MS', 0, 6, 40, {...STILL, sx: -0.03, sy: -0.15, push: 1.08})]},
];

export const PROPS: Props = {
  pintu: [[-0.75, 1.45, 6.0], [1.45, 1.50, 1.45]],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

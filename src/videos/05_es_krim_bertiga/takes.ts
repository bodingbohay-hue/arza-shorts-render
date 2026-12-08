// TAKES (story): episode A "Arza dan Es Krim Bertiga".
// Camera language EXACTLY per naskah / user camera instruction (2026-12-08):
//  beat 1: gesture-CU sad Arza (face + open palm coin + shopfront context, NOT a
//          giant head) held 0-2s, then ONE straight push-out 2-6s to EWS whole
//          GROCERY facade + price board (same az/el/sx: no pan, no tilt).
//  beat 2: MS, pan following Dira/Amira in from the left, settled/diam by 10.4s.
//  beat 3: MCU trio, slow crane down 11.2-15.8s.
//  beat 4: CU sparkling 500 coin -> whip Dira -> whip Amira -> back MS trio.
//          These are the ONLY whips in the episode.
//  beat 5: MS arc exactly 20 degrees (-10 -> +10) across the whole beat.
//  beat 6: continuous tracking dolly from the sidewalk THROUGH the door (no cut),
//          aim pans to the freezer/Goldman while widening MS -> FS, hold FS.
//  beat 7: CU three cones, rise to MS kids, then a very slow push-in only.
//  beat 8: alternating face CUs (Arza/Dira/Amira eating), crane up/pull to EWS
//          shop+street, characters back to ~10% of frame height.
//  beat 9: MS high-five, camera totally still (freeze), slow pull 48-49s to EWS,
//          final framing held 49-50s.
// arc:0 + settle:[0,0.01] + push:1 on held keys kill the engine's default arc
// drift / settle push / creep, so "diam" really is diam.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

const KIDS = ['arza', 'dira', 'amira'];
const STILL = {arc: 0, settle: [0, 0.01] as [number, number], push: 1.0};

export const TAKES: Take[] = [
  {name: 'kurang', why: 'MS sad Arza + big coin on open palm at chest, price board left, shop window behind (door/interior out of frame), straight push-out to EWS facade/sign/price board', keys: [
    K(R.kurang, ['arms:arza'], 'FS', 12, 6, 40, {...STILL, sx: 0.10, sy: -0.10, smooth: 0}),
    K(6, ['arza'], 'EWS', 12, 7, 40, {...STILL, push: 0.92, sx: 0.16, sy: -0.20, smooth: 0, move: 'dolly', lead: 4, dur: 4})]},
  {name: 'datang', why: 'FS pan following Dira (left) + Amira (right) entering, settle still on the trio row with GROCERY sign whole, road kept to a strip', keys: [
    K(R.datang, [...KIDS, 'prop:sign'], 'FS', 0, 8, 40, {...STILL, sy: -0.08, push: 1.10}),
    K(10.4, [...KIDS, 'prop:sign'], 'FS', 0, 8, 40, {...STILL, sy: -0.08, push: 1.10, move: 'pan', lead: 4.4, dur: 4.4})]},
  {name: 'ngaku', why: 'MCU trio, slow crane down to Arza outstretched palm with the coin', keys: [
    K(R.ngaku, KIDS, 'MCU', 0, 12, 40, {...STILL, sy: -0.14}),
    K(15.8, KIDS, 'MCU', 0, 6, 40, {...STILL, sy: -0.14, move: 'dolly', lead: 4.6, dur: 4.6})]},
  {name: 'koin', why: 'MS sparkling 500 coin raised by Dira (Dira fully in frame), whip to Dira smile, whip to Amira cheering, back to MS trio', keys: [
    K(R.koin, ['prop:koin500', 'dira', 'arza'], 'MS', 0, 8, 40, {...STILL, sx: 0.02, sy: -0.10, smooth: 0, dof: 10}),
    K(17.5, ['arms:dira'], 'MCU', -8, 6, 40, {...STILL, sx: -0.08, sy: -0.08, move: 'whip', lead: 0.15, dur: 0.3}),
    K(19.6, ['arms:amira'], 'MCU', 0, 6, 40, {...STILL, sy: -0.08, move: 'whip', lead: 0.15, dur: 0.3}),
    K(20.5, KIDS, 'FS', 0, 8, 40, {...STILL, sy: -0.24, move: 'dolly', lead: 0.15, dur: 0.85})]},
  {name: 'bertiga', why: 'MS arc exactly 20 deg around the laughing trio, facade stays in frame, road a strip', keys: [
    K(R.bertiga, [...KIDS, 'prop:sign'], 'FS', -10, 9, 40, {...STILL, sy: -0.08, push: 1.10}),
    K(27, [...KIDS, 'prop:sign'], 'FS', 10, 9, 40, {...STILL, sy: -0.08, push: 1.10, move: 'arc', lead: 5, dur: 5})]},
  {name: 'goldman', why: 'follow trio to the door (Goldman readable waving in the doorway), whip through it to interior FS: trio + freezer + Goldman beside freezer', keys: [
    K(R.goldman, ['prop:doorway', 'goldman'], 'ECU', 0, 8, 42, {...STILL, sy: -0.22}),
    K(28.6, ['prop:doorway', 'goldman'], 'ECU', 0, 8, 42, {...STILL, sy: -0.20, push: 0.96, move: 'dolly', lead: 1.6, dur: 1.6}),
    K(29.4, ['prop:interior'], 'ECU', 180, 8, 50, {...STILL, sy: -0.30, move: 'whip', lead: 0.25, dur: 0.5}),
    K(33, ['prop:interior'], 'ECU', 180, 8, 50, {...STILL, sy: -0.30, push: 1.03, move: 'dolly', lead: 3.6, dur: 3.6})]},
  {name: 'rasa', why: 'CU three big cones in holders on the freezer with trio+Goldman behind, pull to interior FS, very slow push-in', keys: [
    K(R.rasa, ['prop:cones'], 'CU', 180, 10, 50, {...STILL, sy: -0.20, push: 1.0, dof: 10}),
    K(35.8, ['prop:interior'], 'ECU', 180, 8, 50, {...STILL, sy: -0.30, move: 'dolly', lead: 2.8, dur: 2.8}),
    K(39, ['prop:interior'], 'ECU', 180, 8, 50, {...STILL, sy: -0.30, push: 1.05, move: 'dolly', lead: 3.2, dur: 3.2})]},
  {name: 'makan', why: 'alternating eating CUs Arza/Dira/Amira (cone gripped at chest), crane up + pull to EWS sign/shop, road a strip', keys: [
    K(R.makan, ['arms:arza'], 'MCU', 0, 4, 40, {...STILL, sx: -0.10, sy: -0.06}),
    K(40.2, ['arms:dira'], 'MCU', 0, 4, 40, {...STILL, sy: -0.06, move: 'pan', lead: 0.35, dur: 0.7}),
    K(41.4, ['arms:amira'], 'MCU', 0, 4, 40, {...STILL, sy: -0.06, move: 'pan', lead: 0.35, dur: 0.7}),
    K(45, ['arza'], 'EWS', 0, 8, 40, {...STILL, push: 0.92, sx: 0.16, sy: -0.20, move: 'dolly', lead: 2.4, dur: 2.4})]},
  {name: 'tos', why: 'MS three-way high-five under the sign, camera freeze totally still, slow pull to EWS with GROCERY sign whole, hold final framing', keys: [
    K(R.tos, KIDS, 'MS', 0, 8, 40, {...STILL, sy: -0.06, push: 1.18, smooth: 0}),
    K(49, ['arza'], 'EWS', 0, 7, 40, {...STILL, push: 0.92, sx: 0.16, sy: -0.20, smooth: 0, move: 'dolly', lead: 1, dur: 1})]},
];

/** static props (position + radius / half-extents) for 'prop:name' subjects */
export const PROPS: Props = {
  sign: [[-2.3, 3.7, 4.2], [1.5, 0.45, 0.1]],
  sidewalkLeft: [[-1.95, 0.75, 6.6], [1.25, 0.55, 0.2]],
  koin500: [[-1.95, 0.86, 6.6], [0.34, 0.34, 0.05]],
  cones: [[0, 0.62, 1.9], [0.85, 0.30, 0.22]],
  interior: [[0, 0.62, 2.05], [1.30, 0.55, 0.65]],
  doorway: [[-0.55, 0.8, 5.0], [1.35, 0.65, 0.9]],
  conesBox: [[0, 0.75, 2.0], [0.85, 0.5, 0.6]],
  insideWest: [[-0.8, 0.9, 2.6], 0.5],
};
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

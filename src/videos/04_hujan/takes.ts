// TAKES (story): episode C "Arza dan Hujan Deras".
// Camera language: EWS push 0.9 for the exterior wide shots (the user's locked framing
// was push 0.8 for ONE kid in the Dodo stills; episode C's kids stand further out in
// the street (z 9.4 vs 7), so push 0.8 creeps the camera to z 21+, into the far-side
// awnings - push 0.9 keeps it in the street at z 17-19, characters ~13-15% tall,
// world still dominating). Interior shots (MS/MCU/CU) frame the group - the kids are
// close together inside, so the camera stays inside the shop.
// Interior shots use az ~180 (camera inside the shop, looking toward the front
// wall/door) because the camera MUST be inside to see the kids inside.
// Beat 4 dollies through the open doorway EARLY (17-18.5s, lead 1.5) while the kids
// are still approaching the door, so the camera never meets them inside it; the kids
// bunch on the LEFT half of the door, the camera passes the RIGHT half (az 20).
// One whip (t=11.0) at the first raindrop. No flashes (no lightning in the naskah).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

const KIDS = ['arza', 'dira', 'amira'];
const LEAD = ['arza', 'dira', 'amira'];   // EWS frames the whole group (all 3 kids must be visible)
const ALL4 = ['goldman', 'arza', 'dira', 'amira'];

export const TAKES: Take[] = [
  {name: 'bola', why: 'kids playing ball in the street, sunny, WIDE: shop + street dominate (Arza lead)', keys: [
    K(R.bola, LEAD, 'WS', 0, 5, 40, {push: 0.95, arc: 0, sx: 0.25}),
    K(3, LEAD, 'WS', 5, 5, 40, {push: 0.95, move: 'arc', dur: 2, sx: 0.25})]},
  {name: 'gelap', why: 'sky darkens, kids look up one by one; camera dips gently (el 3, dolly not arc) to the sky - el 1 put the camera at parked-car height (CAMIN)', keys: [
    K(R.gelap, LEAD, 'WS', 2, 5, 40, {push: 0.95, arc: 0, sx: 0.25}),
    K(7.5, LEAD, 'WS', 2, 5, 40, {push: 0.95, move: 'dolly', dur: 1.5, sx: 0.25}),
    K(9.5, LEAD, 'WS', 2, 6, 40, {push: 1.0, move: 'dolly', dur: 1.5})]},
  {name: 'hujan', why: 'heavy rain, kids run to the shop; whip at the first drop, push in to FS at the door', keys: [
    K(R.hujan, LEAD, 'WS', 0, 10, 40, {push: 0.95, arc: 0}),
    K(14.5, LEAD, 'FS', 0, 5, 40, {push: 1.0, move: 'dolly', dur: 1.5, roll: 1.5, roll1: 0})]},
  {name: 'toko', why: 'dolly THROUGH the open doorway EARLY (kids left half, camera right half, az 20) then MS inside as the kids enter toward the camera', keys: [
    K(R.toko, ['arza'], 'WS', 0, 5, 40, {push: 0.95, arc: 0}),
    K(18.5, KIDS, 'MS', 20, 5, 38, {push: 1.0, move: 'dolly', lead: 1.5, dur: 1.5})]},
  {name: 'masuk', why: 'Goldman walks over with towels and hands them out; single high MS (el 20) looking down on the handoff. The shop is too small for a distant MS/MCU (az 90/120 hit HATS, az 30 peeked through the door, az 150/180 put the camera in/behind the shelves or the counter)', keys: [
    K(R.masuk, ['goldman', 'arza'], 'MS', 180, 20, 38, {push: 1.0})]},
  {name: 'cokelat', why: 'CU steaming cups -> MCU kids smiling at the camera, slow arc', keys: [
    K(R.cokelat, ['prop:cups'], 'CU', 180, 8, 38, {push: 1.0}),
    K(31.5, KIDS, 'MCU', 180, 5, 38, {push: 1.0, move: 'dolly', dur: 1.5}),
    K(34, KIDS, 'MCU', 184, 5, 38, {push: 1.0, move: 'arc', dur: 1})]},
  {name: 'jendela', why: 'quiet beat: MS from behind-side, kids backs, rain on the window in front', keys: [
    K(R.jendela, KIDS, 'MS', 165, 5, 38, {push: 1.0}),
    K(38.5, KIDS, 'MS', 180, 5, 38, {push: 1.0, move: 'arc', dur: 3})]},
  {name: 'reda', why: 'rain stops, sun through the window; MS -> crane up (el 12) toward the window', keys: [
    K(R.reda, KIDS, 'MS', 180, 5, 38, {push: 1.0}),
    K(44.5, KIDS, 'MS', 180, 12, 40, {push: 0.85, move: 'arc', dur: 2})]},
  {name: 'pelangi', why: 'rainbow appears; kids point up, Goldman in the doorway; WS hold (the dolly drove the low camera into a far car)', keys: [
    K(R.pelangi, LEAD, 'WS', 0, -2, 50, {push: 0.9, arc: 0})]},
  {name: 'teman', why: 'walking home under the rainbow, Goldman waving in the doorway (Arza lead)', keys: [
    K(R.teman, LEAD, 'WS', 0, 8, 50, {push: 0.9, arc: 0})]},
];

/** static props (position + radius) for 'prop:name' subjects */
export const PROPS: Props = {
  cups: [[-1.8, 0.85, 2.7], 0.5],
};
export const KICKS: Kick[] = [];
/** one whip: the first raindrop at t=11.0 (start of beat 3) */
export const WHIPS: Whip[] = [{t: 11.0, s: 1}];
export const FLASHES: Flash[] = [];

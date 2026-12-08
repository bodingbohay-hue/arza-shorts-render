// "Dodo dan Es Krim" camera: EXTREME WIDE framing, pulled MUCH further back (stills v3) —
// user judged the EWS stills (kid ~23-25%) "masih kurang jauh". All keys EWS with push 0.9:
// push < 1 shrinks the framing rect (k ≈ 0.75-1.0), landing the kid at ~15-18% of frame
// height — small figure in a big 3D world, like the Tajudeen reference screenshot.
// Face must stay readable (eyes + expression). Shop/street/skyline dominate.
// Backup of the EWS/push-1.3 version: takes_ews_backup.ts (WS: takes_ws_backup.ts, v1 FS/MS: takes_v1_backup.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'mau', why: 'kid sad in front of the shop, WIDE: shop + shelves visible behind him', keys: [
    K(R.mau, ['kid'], 'EWS', 15, 6, 40, {push: 0.9}),
    K(T('mau', 'tapi'), 'kid', 'EWS', 10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.9})]},
  {name: 'koin', why: 'kid spots the coin, point at it, WIDE: coin + kid + sidewalk in frame', keys: [
    K(R.koin, ['kid'], 'EWS', 20, 6, 40, {push: 0.9}),
    K(T('koin', 'ada'), 'kid', 'EWS', 15, 4, 40, {push: 0.9})]},
  {name: 'lari', why: 'kid runs to the shop, camera travels with him, WIDE: Goldman fully in frame', keys: [
    K(R.lari, ['kid'], 'EWS', 25, 6, 40, {move: 'arc', lead: 0.4, dur: 1.2, push: 0.9})]},
  {name: 'enak', why: 'kid presents the ice cream, happy, WIDE: full body + shop front', keys: [
    K(R.enak, ['kid'], 'EWS', 10, 4, 40, {push: 0.9}),
    K(T('enak', 'stroberi,'), 'kid', 'EWS', 5, 3, 40, {push: 0.9})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

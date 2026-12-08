// "Dodo dan Es Krim" camera: EXTREME WIDE framing, pulled MUCH further back (stills v4) —
// user judged the v3 stills (kid ~15-18%) TWICE "kurang mundur lagi" / "lebih jauh lagi".
// All keys EWS with push 0.8: k = 1 + (0.8-1)*2.5 = 0.5 (vs 0.75 at push 0.9),
// so the kid lands at ~10-12% of frame height — tiny figure in a big 3D world,
// like the Tajudeen reference screenshot. Face must stay readable (eyes + expression).
// Shop/street/skyline dominate totally. Backup of v3 (EWS/push-0.9): takes_v3_backup.ts
// (EWS/push-1.3: takes_ews_backup.ts, WS: takes_ws_backup.ts, v1 FS/MS: takes_v1_backup.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'mau', why: 'kid sad in front of the shop, WIDE: shop + shelves visible behind him', keys: [
    K(R.mau, ['kid'], 'EWS', 15, 6, 40, {push: 0.8}),
    K(T('mau', 'tapi'), 'kid', 'EWS', 10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 0.8})]},
  {name: 'koin', why: 'kid spots the coin, point at it, WIDE: coin + kid + sidewalk in frame', keys: [
    K(R.koin, ['kid'], 'EWS', 20, 6, 40, {push: 0.8}),
    K(T('koin', 'ada'), 'kid', 'EWS', 15, 4, 40, {push: 0.8})]},
  {name: 'lari', why: 'kid runs to the shop, camera travels with him, WIDE: Goldman fully in frame', keys: [
    K(R.lari, ['kid'], 'EWS', 25, 6, 40, {move: 'arc', lead: 0.4, dur: 1.2, push: 0.8})]},
  {name: 'enak', why: 'kid presents the ice cream, happy, WIDE: full body + shop front', keys: [
    K(R.enak, ['kid'], 'EWS', 10, 4, 40, {push: 0.8}),
    K(T('enak', 'stroberi,'), 'kid', 'EWS', 5, 3, 40, {push: 0.8})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

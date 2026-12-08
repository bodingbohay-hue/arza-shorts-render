// "Dodo dan Es Krim" camera: EXTREME WIDE framing (stills v2) — user judged the WS stills
// "kurang mundur lagi kameranya". All keys WS -> EWS (rect height 0.4 vs 0.72 NDC, so the
// subject shrinks to ~55% of WS size) with push 1.3 to land the kid at ~25-30% of frame
// height instead of ~20%. Shop/street/skyline stay visible; head + feet intact, face readable.
// Backup of the WS version: takes_ws_backup.ts (v1 FS/MS: takes_v1_backup.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'mau', why: 'kid sad in front of the shop, WIDE: shop + shelves visible behind him', keys: [
    K(R.mau, ['kid'], 'EWS', 15, 6, 40, {push: 1.3}),
    K(T('mau', 'tapi'), 'kid', 'EWS', 10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.3})]},
  {name: 'koin', why: 'kid spots the coin, point at it, WIDE: coin + kid + sidewalk in frame', keys: [
    K(R.koin, ['kid'], 'EWS', 20, 6, 40, {push: 1.3}),
    K(T('koin', 'ada'), 'kid', 'EWS', 15, 4, 40, {push: 1.3})]},
  {name: 'lari', why: 'kid runs to the shop, camera travels with him, WIDE: Goldman fully in frame', keys: [
    K(R.lari, ['kid'], 'EWS', 25, 6, 40, {move: 'arc', lead: 0.4, dur: 1.2, push: 1.3})]},
  {name: 'enak', why: 'kid presents the ice cream, happy, WIDE: full body + shop front', keys: [
    K(R.enak, ['kid'], 'EWS', 10, 4, 40, {push: 1.3}),
    K(T('enak', 'stroberi,'), 'kid', 'EWS', 5, 3, 40, {push: 1.3})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

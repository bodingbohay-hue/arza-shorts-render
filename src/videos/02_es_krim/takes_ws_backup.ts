// "Dodo dan Es Krim" camera: WIDE framing (stills version) — user judged v1 "kamera terlalu dekat".
// v1 used FS/MS (Dodo filled the frame, shop background invisible). This version pulls back:
// WS instead of FS, FS instead of MS, push reduced to ~1.01-1.02 so the subject stays small in frame
// and the shop/street/shelves stay visible. Head + feet intact, Goldman + coin fit in frame.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'mau', why: 'kid sad in front of the shop, WIDE: shop + shelves visible behind him', keys: [
    K(R.mau, ['kid'], 'WS', 15, 6, 40, {push: 1.02}),
    K(T('mau', 'tapi'), 'kid', 'WS', 10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.02})]},
  {name: 'koin', why: 'kid spots the coin, point at it, WIDE: coin + kid + sidewalk in frame', keys: [
    K(R.koin, ['kid'], 'WS', 20, 6, 40, {push: 1.02}),
    K(T('koin', 'ada'), 'kid', 'WS', 15, 4, 40, {push: 1.01})]},
  {name: 'lari', why: 'kid runs to the shop, camera travels with him, WIDE: Goldman fully in frame', keys: [
    K(R.lari, ['kid'], 'WS', 25, 6, 40, {move: 'arc', lead: 0.4, dur: 1.2, push: 1.01})]},
  {name: 'enak', why: 'kid presents the ice cream, happy, WIDE: full body + shop front', keys: [
    K(R.enak, ['kid'], 'WS', 10, 4, 40, {push: 1.02}),
    K(T('enak', 'stroberi,'), 'kid', 'WS', 5, 3, 40, {push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

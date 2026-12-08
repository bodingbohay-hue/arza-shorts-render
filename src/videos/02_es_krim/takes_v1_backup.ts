// "Dodo dan Es Krim" camera: one continuous take per beat; keys name a subject + size + angle.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'mau', why: 'kid sad in front of the shop, push in on his face', keys: [
    K(R.mau, ['kid'], 'FS', 15, 6, 40, {push: 1.06}),
    K(T('mau', 'tapi'), 'kid', 'MS', 10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'koin', why: 'kid spots the coin, point at it', keys: [
    K(R.koin, ['kid'], 'FS', 20, 6, 40, {push: 1.04}),
    K(T('koin', 'ada'), 'kid', 'FS', 15, 4, 40, {push: 1.03})]},
  {name: 'lari', why: 'kid runs to the shop, camera travels with him', keys: [
    K(R.lari, ['kid'], 'FS', 25, 6, 40, {move: 'arc', lead: 0.4, dur: 1.2, push: 1.03})]},
  {name: 'enak', why: 'kid presents the ice cream, happy close', keys: [
    K(R.enak, ['kid'], 'MS', 10, 4, 40, {push: 1.06}),
    K(T('enak', 'stroberi,'), 'kid', 'MS', 5, 3, 40, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

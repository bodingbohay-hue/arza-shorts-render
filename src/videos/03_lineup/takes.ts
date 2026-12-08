// Lineup camera: SATU shot statis, full shot, keempat karakter dalam satu frame.
// arc: 0 (lurus menghadap barisan, tanpa drift) — foto lineup, bukan video.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'lineup', why: 'cast lineup: Arza, Dira, Amira, Goldman in a row, full body, facing camera', keys: [
    K(R.lineup, ['arza', 'dira', 'amira', 'goldman'], 'FS', 0, 5, 40, {push: 1.1, arc: 0}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

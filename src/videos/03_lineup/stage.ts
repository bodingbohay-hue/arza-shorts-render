// Lineup 4 karakter: Arza, Dira, Amira, Goldman berjejer di trotoar depan toko, menghadap kamera.
// Urutan kiri->kanan di layar: Arza, Dira, Amira, Goldman (x negatif = kiri layar, kamera di +z).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const P: PersonP[] = [
    {who: 'arza', p: [-1.33, 0, 7.0], act: 'idle', expr: 'happy', gaze: 'cam'},
    {who: 'dira', p: [-0.38, 0, 7.0], act: 'idle', expr: 'happy', gaze: 'cam'},
    {who: 'amira', p: [0.58, 0, 7.0], act: 'idle', expr: 'happy', gaze: 'cam'},
    {who: 'goldman', p: [1.53, 0, 7.0], act: 'idle', expr: 'happy', gaze: 'cam'},
  ];
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}

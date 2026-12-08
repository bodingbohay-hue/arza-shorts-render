// "Dodo dan Es Krim" staging: kid Dodo + shopkeeper Goldman on the downtown sidewalk
// in front of the grocery shop. Coordinates: shop front wall ~z=5, sidewalk z 5.5-8.5, street z~9.5.
// Kid walks 1.7 m in 2 s (0.85 m/s) = natural walk pace 1.45, minimal foot slide.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'mau': // hook: kid sad in front of the shop, wants ice cream but short on money
      P.push({who: 'kid', p: [-0.6, 0, 7.4], ...seq(lf, [[0, 'slump', 'sad'], [45, 'think', 'worried']]), gaze: 'cam'});
      break;
    case 'koin': // spots the coin on the sidewalk, points at it
      P.push({who: 'kid', p: [-0.6, 0, 7.4], ...seq(lf, [[0, 'lookSide', 'surprised'], [30, 'point', 'surprised']]), gaze: [-0.4, 0.1, 7.5]});
      break;
    case 'lari': { // picks up the coin, runs toward the shop — mostly LATERAL so the face stays visible (side profile, not back view)
      const u = Math.min(1, lf / 60);
      const x = lerp(-0.6, -1.8, u), z = lerp(7.4, 6.9, u);
      P.push({who: 'kid', p: [x, 0, z], act: 'walk', expr: 'happy', pace: 1.2, gaze: [-1.8, 0.5, 6.9]});
      P.push({who: 'goldman', p: [-2.9, 0, 5.9], act: 'idle', expr: 'happy', gaze: 'cam'});
      break;
    }
    case 'enak': // presents the strawberry ice cream, happy
      P.push({who: 'kid', p: [-1.8, 0, 6.9], ...seq(lf, [[0, 'present', 'grin'], [40, 'bounce', 'grin']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [-2.9, 0, 5.9], act: 'present', expr: 'happy', gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

// "Dodo dan Es Krim" set: grocery shop front + downtown street, plus story props:
// a gold coin on the sidewalk (shot 2 only) and a strawberry ice cream cone (shot 4 only).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi.wav', bed: 'bed.wav'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);
const gold = lookToon({color: '#f2b234'});
const coneMat = lookToon({color: '#e8b06a'});
const pink = lookToon({color: '#f28bb0'});
const red = lookToon({color: '#c8432a'});
export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => {
  // Ice cream cone tracked to the kid's right hand EVERY frame via charPts FK (same math the Character
  // render uses, so the cone sits exactly where the hand is). Offsets from the frame-250 still fix:
  // handR +0.02 y, +0.08 z so the cone renders in front of the arm card. Follows the hand through
  // 'present' AND 'bounce' — no more fixed position drifting off the hand.
  const kidI = st.people.findIndex((p) => p.who === 'kid');
  const handR = kidI >= 0 ? charPts(st.people[kidI], f, cam, vel[kidI]).handR : null;
  return (<>
  {f >= 84 && f < 141 && (
    <mesh position={[-0.4, 0.01, 7.5]} material={gold}>
      <cylinderGeometry args={[0.13, 0.13, 0.02, 24]} />
    </mesh>
  )}
  {f >= 213 && handR && (
    <group position={[handR.x, handR.y + 0.02, handR.z + 0.08]}>
      <mesh position={[0, -0.08, 0]} rotation={[Math.PI, 0, 0]} material={coneMat}>
        <coneGeometry args={[0.075, 0.2, 24]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={pink}>
        <sphereGeometry args={[0.09, 24, 18]} />
      </mesh>
      <mesh position={[0, 0.11, 0]} material={red}>
        <sphereGeometry args={[0.03, 16, 12]} />
      </mesh>
    </group>
  )}
  </>);
};

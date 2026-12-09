// SET: Cerita 1 kantong sobek. Props: kantong kertas cokelat sobek di dasar
// (lubang gelap + dua flap menggantung; terlipat dari beat 7), tepat 3 jeruk
// oranye berdaun, 1 kotak kardus kosong terbuka, pot bunga di kiri pintu.
// Posisi semua prop dari stage.propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final 55,000 dtk (public/narasi-kantong-sobek.mp3), tersambung 2026-12-09.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {propState, POT, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-kantong-sobek.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const paper = lookToon({color: '#c89a62'});
const paperD = lookToon({color: '#a87c48'});
const holeMat = new THREE.MeshBasicMaterial({color: '#2a1a10', side: THREE.DoubleSide});
const orangeMat = lookToon({color: '#f28c28'});
const leafMat = lookToon({color: '#3f8a3a'});
const stemMat = lookToon({color: '#5a4028'});
const cardMat = lookToon({color: '#c9a06a'});
const cardIn = lookToon({color: '#8a6a42'});
const terraMat = lookToon({color: '#b85c38'});
const soilMat = lookToon({color: '#4a3423'});
const flowerMats = ['#e86a8a', '#f2c14e', '#e86a8a'].map((c) => lookToon({color: c}));

const Orange: React.FC<{pos: V3; spin: number}> = ({pos, spin}) => (
  <group position={pos} rotation={[0, spin, 0]}>
    <mesh material={orangeMat} castShadow><sphereGeometry args={[0.115, 24, 18]} /></mesh>
    <mesh position={[0, 0.115, 0]} material={stemMat}><cylinderGeometry args={[0.014, 0.018, 0.05, 8]} /></mesh>
    <mesh position={[0.045, 0.135, 0]} rotation={[0, 0, -0.7]} scale={[1, 0.35, 0.55]} material={leafMat}>
      <sphereGeometry args={[0.055, 14, 10]} />
    </mesh>
  </group>
);

/** kotak kardus terbuka: 4 dinding + dasar + 4 flap terbuka keluar */
const CardboardBox: React.FC<{pos: V3}> = ({pos}) => {
  const W = 0.54, H = 0.27, D = 0.42, T = 0.025;
  return (
    <group position={pos}>
      <mesh position={[0, -H / 2 + T / 2, 0]} material={cardIn} castShadow><boxGeometry args={[W, T, D]} /></mesh>
      <mesh position={[0, 0, D / 2 - T / 2]} material={cardMat} castShadow><boxGeometry args={[W, H, T]} /></mesh>
      <mesh position={[0, 0, -D / 2 + T / 2]} material={cardMat} castShadow><boxGeometry args={[W, H, T]} /></mesh>
      <mesh position={[-W / 2 + T / 2, 0, 0]} material={cardMat} castShadow><boxGeometry args={[T, H, D]} /></mesh>
      <mesh position={[W / 2 - T / 2, 0, 0]} material={cardMat} castShadow><boxGeometry args={[T, H, D]} /></mesh>
      {/* flap terbuka */}
      <mesh position={[0, H / 2 + 0.07, D / 2 + 0.1]} rotation={[0.9, 0, 0]} material={cardMat}><boxGeometry args={[W, T, 0.26]} /></mesh>
      <mesh position={[0, H / 2 + 0.07, -D / 2 - 0.1]} rotation={[-0.9, 0, 0]} material={cardMat}><boxGeometry args={[W, T, 0.26]} /></mesh>
      <mesh position={[-W / 2 - 0.09, H / 2 + 0.06, 0]} rotation={[0, 0, -0.9]} material={cardMat}><boxGeometry args={[0.24, T, D]} /></mesh>
      <mesh position={[W / 2 + 0.09, H / 2 + 0.06, 0]} rotation={[0, 0, 0.9]} material={cardMat}><boxGeometry args={[0.24, T, D]} /></mesh>
      {/* garis lakban */}
      <mesh position={[0, 0.02, D / 2 + 0.002]} material={paperD}><boxGeometry args={[0.07, H * 0.8, 0.004]} /></mesh>
    </group>
  );
};

/** kantong kertas: badan, lipatan atas, lubang sobek gelap di dasar depan + flap robek */
const PaperBag: React.FC<{pos: V3; folded: boolean; onFloor: boolean}> = ({pos, folded, onFloor}) => {
  if (folded) return (
    <group position={pos} rotation={onFloor ? [-Math.PI / 2 + 0.15, 0, 0.2] : [0, 0, 0.25]}>
      <mesh material={paper} castShadow><boxGeometry args={[0.26, 0.36, 0.07]} /></mesh>
      <mesh position={[0, 0.14, 0.038]} material={paperD}><boxGeometry args={[0.3, 0.09, 0.005]} /></mesh>
      <mesh position={[0.05, -0.16, 0.038]} rotation={[0, 0, 0.4]} material={holeMat}><circleGeometry args={[0.055, 7]} /></mesh>
    </group>
  );
  return (
    <group position={pos}>
      <mesh material={paper} castShadow><boxGeometry args={[0.3, 0.36, 0.22]} /></mesh>
      <mesh position={[0, 0.24, 0]} material={paperD}><boxGeometry args={[0.32, 0.05, 0.24]} /></mesh>
      <mesh position={[-0.155, 0, 0]} material={paperD}><boxGeometry args={[0.01, 0.36, 0.2]} /></mesh>
      <mesh position={[0.155, 0, 0]} material={paperD}><boxGeometry args={[0.01, 0.36, 0.2]} /></mesh>
      {/* sobek di dasar: lubang gelap bergerigi + dua flap kertas menggantung */}
      <mesh position={[0, -0.13, 0.113]} material={holeMat}><circleGeometry args={[0.095, 9]} /></mesh>
      <mesh position={[-0.08, -0.27, 0.12]} rotation={[0.5, 0, 0.35]} material={paperD}><boxGeometry args={[0.16, 0.18, 0.012]} /></mesh>
      <mesh position={[0.09, -0.26, 0.13]} rotation={[0.65, 0, -0.3]} material={paper}><boxGeometry args={[0.14, 0.16, 0.012]} /></mesh>
    </group>
  );
};

const FlowerPot: React.FC = () => (
  <group position={[POT[0], 0, POT[1]]}>
    <mesh position={[0, 0.2, 0]} material={terraMat} castShadow><cylinderGeometry args={[0.27, 0.19, 0.4, 20]} /></mesh>
    <mesh position={[0, 0.42, 0]} material={terraMat} castShadow><cylinderGeometry args={[0.3, 0.28, 0.09, 20]} /></mesh>
    <mesh position={[0, 0.465, 0]} material={soilMat}><cylinderGeometry args={[0.26, 0.26, 0.03, 20]} /></mesh>
    {[[-0.11, 0.58, 0.04, 0.13], [0.1, 0.63, -0.03, 0.145], [0, 0.71, 0.06, 0.125], [-0.04, 0.55, -0.1, 0.11]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} material={leafMat} castShadow><sphereGeometry args={[r, 16, 12]} /></mesh>
    ))}
    {[[-0.15, 0.66, 0.12], [0.14, 0.74, 0.07], [0.02, 0.82, 0.14]].map(([x, y, z], i) => (
      <mesh key={'f' + i} position={[x, y, z]} material={flowerMats[i]}><sphereGeometry args={[0.05, 12, 10]} /></mesh>
    ))}
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <FlowerPot />
    <CardboardBox pos={ps.box} />
    <PaperBag pos={ps.bag} folded={ps.bagFolded} onFloor={ps.bagOnFloor} />
    {ps.oranges.map((o, i) => <Orange key={i} pos={o} spin={i * 2.1 + f * 0.02} />)}
  </>);
};

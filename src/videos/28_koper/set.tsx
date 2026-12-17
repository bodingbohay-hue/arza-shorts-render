// SET: "Kopernya Nggak Mau Tutup, Isinya Mental Semua!".
// Teras rumah SORE (set custom): dinding krem-sage + atap
// teras + tiang + jendela hangat + pintu teal + lampu string,
// lantai teras ABU-BIRU berubin + karpet terakota, pot tanaman.
// Koper merah BESAR menganga gunungan baju teal/pink/putih/
// biru + bantal krem besar, tali pengikat teal tergulung di
// lantai kanan SEJAK HOOK (twist tidak muncul tiba-tiba),
// kaus kaki menyembul celah depan, baju+bola terlontar.
// AUDIO.voice null (video track dulu; narasi Rehan seg1..8
// menyusul, audio-stitch.py siap mux).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, STRAP_COIL, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#ddd3ba'});
const sageMat = lookToon({color: '#9db08c'});
const roofMat = lookToon({color: '#b06044'});
const roofDMat = lookToon({color: '#8c4630'});
const floorMat = lookToon({color: '#6f83a8'});
const floorDMat = lookToon({color: '#5b6f92'});
const rugMat = lookToon({color: '#b5654a'});
const rug2Mat = lookToon({color: '#e8dcc0'});
const grassMat = lookToon({color: '#6a7d4f'});
const doorMat = lookToon({color: '#2f6a6e'});
const trimMat = lookToon({color: '#f2ead6'});
const woodMat = lookToon({color: '#8a6a48'});
const potMat = lookToon({color: '#b06a44'});
const leafMat = lookToon({color: '#4a7a3e'});
const leafDMat = lookToon({color: '#3a6330'});
const winMat = new THREE.MeshBasicMaterial({color: '#ffcf8a'});
const bulbMat = new THREE.MeshBasicMaterial({color: '#ffd98f'});
const caseMat = lookToon({color: '#c93a32'});
const caseLMat = lookToon({color: '#dd5548'});
const caseDMat = lookToon({color: '#9c2a26'});
const liningMat = lookToon({color: '#6e2430'});
const darkMat = lookToon({color: '#33302e'});
const strapMat = lookToon({color: '#1f8a76'});
const strapDMat = lookToon({color: '#176b5c'});
const buckleMat = lookToon({color: '#f2ead6'});
const pillowMat = lookToon({color: '#f4ead2'});
const pillowTrimMat = lookToon({color: '#2f9aa6'});
const sockMat = lookToon({color: '#f6f2e8'});
const sockStripeMat = lookToon({color: '#c93a32'});
const ballMat = lookToon({color: '#e8823a'});
const goldMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const CLOTH = ['#2f9aa6', '#e88bb0', '#f2ead6', '#4a6a9a', '#e8823a', '#7ec8b8'].map((c) => lookToon({color: c}));

/** silinder antara dua titik (tali ditarik, gagang) */
const Tube: React.FC<{a: V3; b: V3; r: number; mat: THREE.Material}> = ({a, b, r, mat}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va), len = dir.length();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <mesh material={mat} position={mid} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 8]} />
    </mesh>
  );
};

const Porch: React.FC = () => (<>
  {/* lantai teras abu-biru berubin + karpet + taman foreground */}
  <mesh material={grassMat} position={[0, -0.1, 10.2]}><boxGeometry args={[30, 0.06, 7]} /></mesh>
  <mesh material={floorMat} receiveShadow position={[0, -0.03, 6.1]}><boxGeometry args={[18, 0.06, 5.4]} /></mesh>
  {[-3.6, -2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7, 3.6].map((x) => (
    <mesh key={x} material={floorDMat} position={[x, 0.004, 6.1]}><boxGeometry args={[0.05, 0.008, 5.4]} /></mesh>
  ))}
  {[4.6, 5.5, 6.4, 7.3, 8.2].map((z) => (
    <mesh key={z} material={floorDMat} position={[0, 0.004, z]}><boxGeometry args={[18, 0.008, 0.05]} /></mesh>
  ))}
  <mesh material={rugMat} position={[0, 0.012, 6.0]}><boxGeometry args={[3.9, 0.024, 1.9]} /></mesh>
  <mesh material={rug2Mat} position={[0, 0.026, 6.0]}><boxGeometry args={[3.55, 0.006, 1.58]} /></mesh>
  <mesh material={rugMat} position={[0, 0.03, 6.0]}><boxGeometry args={[3.25, 0.006, 1.32]} /></mesh>
  {/* dinding rumah krem-sage */}
  <mesh material={wallMat} position={[0, 1.7, 3.6]}><boxGeometry args={[10.5, 3.4, 0.2]} /></mesh>
  <mesh material={sageMat} position={[0, 0.35, 3.72]}><boxGeometry args={[10.5, 0.7, 0.06]} /></mesh>
  <mesh material={trimMat} position={[0, 0.72, 3.74]}><boxGeometry args={[10.5, 0.07, 0.06]} /></mesh>
  {/* atap teras miring + lis */}
  <group position={[0, 3.32, 4.15]} rotation={[0.32, 0, 0]}>
    <mesh material={roofMat} castShadow><boxGeometry args={[10.5, 0.1, 1.7]} /></mesh>
    {[-4.5, -3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, 4.5].map((x) => (
      <mesh key={x} material={roofDMat} position={[x, 0.06, 0]}><boxGeometry args={[0.14, 0.05, 1.7]} /></mesh>
    ))}
  </group>
  {/* tiang teras */}
  {[-2.62, 2.62].map((x) => (
    <group key={x} position={[x, 0, 4.67]}>
      <mesh material={trimMat} castShadow position={[0, 1.55, 0]}><cylinderGeometry args={[0.11, 0.13, 3.1, 12]} /></mesh>
      <mesh material={sageMat} position={[0, 0.18, 0]}><boxGeometry args={[0.36, 0.36, 0.36]} /></mesh>
      <mesh material={sageMat} position={[0, 2.95, 0]}><boxGeometry args={[0.34, 0.18, 0.34]} /></mesh>
    </group>
  ))}
  {/* jendela hangat barat + tirai */}
  <group position={[-1.85, 1.85, 3.72]}>
    <mesh material={trimMat}><boxGeometry args={[1.3, 1.5, 0.08]} /></mesh>
    <mesh material={winMat} position={[0, 0, 0.05]}><planeGeometry args={[1.1, 1.3]} /></mesh>
    <mesh material={trimMat} position={[0, 0, 0.07]}><boxGeometry args={[0.06, 1.3, 0.03]} /></mesh>
    <mesh material={trimMat} position={[0, 0, 0.07]}><boxGeometry args={[1.1, 0.06, 0.03]} /></mesh>
    <mesh material={CLOTH[1]} position={[-0.42, 0.18, 0.08]}><boxGeometry args={[0.26, 0.95, 0.03]} /></mesh>
    <mesh material={CLOTH[1]} position={[0.42, 0.18, 0.08]}><boxGeometry args={[0.26, 0.95, 0.03]} /></mesh>
    <mesh material={potMat} position={[0, -0.85, 0.12]}><boxGeometry args={[1.15, 0.18, 0.24]} /></mesh>
    {[-0.35, 0, 0.35].map((x) => (
      <mesh key={x} material={leafMat} position={[x, -0.68, 0.12]} scale={[1.2, 0.8, 0.9]}>
        <sphereGeometry args={[0.17, 12, 10]} /></mesh>
    ))}
  </group>
  {/* pintu teal timur + kaca hangat + keset */}
  <group position={[2.05, 0, 3.72]}>
    <mesh material={trimMat} position={[0, 1.15, 0]}><boxGeometry args={[1.05, 2.3, 0.08]} /></mesh>
    <mesh material={doorMat} position={[0, 1.12, 0.05]}><boxGeometry args={[0.88, 2.16, 0.06]} /></mesh>
    <mesh material={winMat} position={[0, 1.62, 0.09]}><planeGeometry args={[0.52, 0.72]} /></mesh>
    <mesh material={bulbMat} position={[0.32, 1.05, 0.11]}><sphereGeometry args={[0.05, 10, 8]} /></mesh>
  </group>
  {/* jendela kecil tengah-atas + lampu dinding */}
  <group position={[0.15, 2.55, 3.72]}>
    <mesh material={trimMat}><boxGeometry args={[0.85, 0.65, 0.08]} /></mesh>
    <mesh material={winMat} position={[0, 0, 0.05]}><planeGeometry args={[0.68, 0.48]} /></mesh>
  </group>
  <group position={[1.15, 2.35, 3.85]}>
    <mesh material={darkMat}><boxGeometry args={[0.16, 0.26, 0.16]} /></mesh>
    <mesh material={bulbMat} position={[0, 0, 0.05]}><sphereGeometry args={[0.075, 12, 10]} /></mesh>
  </group>
  {/* lampu string sepanjang teras */}
  {Array.from({length: 11}, (_, i) => {
    const x = -2.6 + i * 0.52, y = 2.88 - 0.13 * Math.sin((i / 10) * Math.PI);
    return <mesh key={i} material={bulbMat} position={[x, y, 4.72]}><sphereGeometry args={[0.045, 10, 8]} /></mesh>;
  })}
  {/* pot tanaman + semak sisi */}
  {([[-2.35, 5.15], [2.4, 5.2], [-3.3, 4.6], [3.35, 4.65]] as [number, number][]).map(([x, z], i) => (
    <group key={i} position={[x, 0, z]}>
      <mesh material={potMat} castShadow position={[0, 0.22, 0]}><cylinderGeometry args={[0.24, 0.17, 0.44, 12]} /></mesh>
      <mesh material={i % 2 ? leafDMat : leafMat} castShadow position={[0, 0.68, 0]} scale={[1.15, 0.95, 1]}>
        <sphereGeometry args={[0.38, 16, 12]} /></mesh>
      <mesh material={leafMat} position={[0.22, 0.92, 0.05]} scale={[1, 0.85, 1]}>
        <sphereGeometry args={[0.24, 14, 10]} /></mesh>
    </group>
  ))}
  {/* bangku teras barat + tas belanja kecil (detail rumah) */}
  <group position={[-2.5, 0, 4.35]}>
    <mesh material={woodMat} castShadow position={[0, 0.45, 0]}><boxGeometry args={[1.0, 0.08, 0.4]} /></mesh>
    <mesh material={woodMat} position={[-0.42, 0.22, 0]}><boxGeometry args={[0.08, 0.44, 0.36]} /></mesh>
    <mesh material={woodMat} position={[0.42, 0.22, 0]}><boxGeometry args={[0.08, 0.44, 0.36]} /></mesh>
    <mesh material={CLOTH[5]} position={[0.15, 0.62, 0]} rotation={[0, 0, 0.12]}><boxGeometry args={[0.42, 0.3, 0.18]} /></mesh>
  </group>
</>);

export const SetBefore: React.FC<P> = () => (<Porch />);

const MOUND: [number, number, number, number, number][] = [
  // x, y, z, r, clothIdx — gunungan baju di dalam koper
  [-0.62, 0.72, 0.02, 0.34, 0], [-0.25, 0.82, -0.08, 0.38, 1], [0.18, 0.78, 0.08, 0.36, 2],
  [0.58, 0.7, -0.05, 0.32, 3], [-0.45, 0.95, -0.12, 0.3, 4], [0.02, 0.98, -0.02, 0.33, 5],
  [0.42, 0.92, 0.14, 0.28, 0], [-0.78, 0.66, 0.16, 0.26, 2], [0.8, 0.64, 0.12, 0.25, 1],
];

const Shirt: React.FC<{pos: V3; rotZ: number; rotX: number; mat: THREE.Material}> = ({pos, rotZ, rotX, mat}) => (
  <group position={pos} rotation={[rotX, 0, rotZ]}>
    <mesh material={mat} castShadow><boxGeometry args={[0.44, 0.52, 0.11]} /></mesh>
    <mesh material={mat} position={[-0.32, 0.14, 0]} rotation={[0, 0, 0.7]}><boxGeometry args={[0.3, 0.16, 0.1]} /></mesh>
    <mesh material={mat} position={[0.32, 0.14, 0]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.3, 0.16, 0.1]} /></mesh>
    <mesh material={sockMat} position={[0, 0.28, 0.02]}><boxGeometry args={[0.2, 0.07, 0.12]} /></mesh>
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  const bandTopY = 0.62 + Math.sin(Math.max(0, ps.lid)) * 0.42 + 0.3;
  return (<>
    {/* ===== koper merah besar ===== */}
    <group position={ps.casePos} rotation={[0, 0, ps.caseRotZ]}>
      {/* badan bawah */}
      <mesh material={caseMat} castShadow position={[0, 0.37, 0]}><boxGeometry args={[1.95, 0.5, 0.78]} /></mesh>
      <mesh material={caseLMat} position={[0, 0.38, 0.4]}><boxGeometry args={[1.68, 0.34, 0.03]} /></mesh>
      <mesh material={caseDMat} position={[0, 0.14, 0]}><boxGeometry args={[1.98, 0.09, 0.81]} /></mesh>
      <mesh material={liningMat} position={[0, 0.63, 0]}><boxGeometry args={[1.8, 0.05, 0.66]} /></mesh>
      {/* roda + pelindung sudut */}
      {([[-0.78, 0.26], [0.78, 0.26], [-0.78, -0.26], [0.78, -0.26]] as [number, number][]).map(([x, z], i) => (
        <mesh key={i} material={darkMat} position={[x, 0.07, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.07, 14]} /></mesh>
      ))}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} material={caseDMat} position={[x, 0.55, 0.38]}><boxGeometry args={[0.09, 0.22, 0.09]} /></mesh>
      ))}
      {/* gagang depan + stiker perjalanan */}
      <Tube a={[-0.22, 0.42, 0.44]} b={[-0.22, 0.42, 0.56]} r={0.03} mat={darkMat} />
      <Tube a={[0.22, 0.42, 0.44]} b={[0.22, 0.42, 0.56]} r={0.03} mat={darkMat} />
      <Tube a={[-0.22, 0.42, 0.56]} b={[0.22, 0.42, 0.56]} r={0.035} mat={darkMat} />
      {([[-0.62, 0.45, CLOTH[5]], [0.66, 0.3, CLOTH[4]], [-0.7, 0.26, CLOTH[1]]] as [number, number, THREE.Material][]).map(([x, y, m], i) => (
        <mesh key={i} material={m} position={[x, y, 0.42]} rotation={[0, 0, i * 0.5]}>
          <circleGeometry args={[0.09, 18]} /></mesh>
      ))}
      {/* gunungan baju */}
      <group scale={[1, ps.moundK, 1]}>
        {MOUND.map(([x, y, z, r, ci], i) => (
          <mesh key={i} material={CLOTH[ci]} castShadow position={[x, y, z]} scale={[1.25, 0.72, 1]}>
            <sphereGeometry args={[r, 18, 14]} /></mesh>
        ))}
        <mesh material={CLOTH[3]} position={[-0.1, 1.08, 0.1]} rotation={[0.2, 0.3, 0.25]}>
          <boxGeometry args={[0.55, 0.16, 0.4]} /></mesh>
      </group>
      {/* baju menyembul celah samping/depan saat ditekan */}
      {ps.bulgeK > 0.02 && (<>
        <mesh material={CLOTH[1]} position={[-1.02, 0.62, 0.12]} scale={[ps.bulgeK, ps.bulgeK * 0.8, ps.bulgeK]}>
          <sphereGeometry args={[0.24, 16, 12]} /></mesh>
        <mesh material={CLOTH[0]} position={[1.02, 0.6, 0.05]} scale={[ps.bulgeK, ps.bulgeK * 0.8, ps.bulgeK]}>
          <sphereGeometry args={[0.23, 16, 12]} /></mesh>
        <mesh material={CLOTH[2]} position={[0.35, 0.6, 0.44]} scale={[ps.bulgeK * 1.2, ps.bulgeK * 0.65, ps.bulgeK * 0.7]}>
          <sphereGeometry args={[0.22, 16, 12]} /></mesh>
      </>)}
      {/* tutup berengsel belakang */}
      <group position={[0, 0.62, -0.37]} rotation={[-ps.lid, 0, 0]}>
        <mesh material={caseMat} castShadow position={[0, 0.14, 0.37]}><boxGeometry args={[1.95, 0.28, 0.78]} /></mesh>
        <mesh material={caseLMat} position={[0, 0.29, 0.37]}><boxGeometry args={[1.68, 0.03, 0.56]} /></mesh>
        <mesh material={liningMat} position={[0, 0.005, 0.37]}><boxGeometry args={[1.8, 0.03, 0.66]} /></mesh>
        <mesh material={liningMat} position={[-0.45, -0.02, 0.37]}><boxGeometry args={[0.62, 0.03, 0.46]} /></mesh>
        <mesh material={buckleMat} position={[-0.45, -0.04, 0.37]}><boxGeometry args={[0.5, 0.02, 0.05]} /></mesh>
        {/* gigi resleting tepi depan tutup */}
        {Array.from({length: 15}, (_, i) => (
          <mesh key={i} material={buckleMat} position={[-0.84 + i * 0.12, 0.01, 0.77]}>
            <boxGeometry args={[0.06, 0.05, 0.04]} /></mesh>
        ))}
        <mesh material={darkMat} position={[0.55, -0.04, 0.8]} rotation={[0.5, 0, 0.3]}>
          <boxGeometry args={[0.07, 0.16, 0.03]} /></mesh>
      </group>
      {/* gigi resleting tepi badan */}
      {Array.from({length: 15}, (_, i) => (
        <mesh key={i} material={buckleMat} position={[-0.84 + i * 0.12, 0.64, 0.4]}>
          <boxGeometry args={[0.06, 0.05, 0.04]} /></mesh>
      ))}
      {/* tali pengikat melilit koper (twist) */}
      {ps.strap.wrapK > 0.02 && [-0.55, 0.55].map((x) => (
        <group key={x} scale={[1, ps.strap.wrapK, 1]}>
          <mesh material={strapMat} position={[x, bandTopY / 2, 0.43]}><boxGeometry args={[0.17, bandTopY, 0.05]} /></mesh>
          <mesh material={strapMat} position={[x, bandTopY, 0]}><boxGeometry args={[0.17, 0.05, 0.9]} /></mesh>
          <mesh material={strapDMat} position={[x, bandTopY / 2, -0.43]}><boxGeometry args={[0.17, bandTopY, 0.05]} /></mesh>
          <mesh material={buckleMat} position={[x, 0.52, 0.47]}><boxGeometry args={[0.22, 0.16, 0.04]} /></mesh>
          <mesh material={strapDMat} position={[x, 0.52, 0.49]}><boxGeometry args={[0.12, 0.07, 0.02]} /></mesh>
        </group>
      ))}
    </group>
    {/* ujung tali ditarik Goldman */}
    {ps.strap.tailTo && (<>
      <Tube a={[0.62, bandTopY - 0.1, 6.18]} b={[(0.62 + ps.strap.tailTo[0]) / 2, 0.78, 6.24]} r={0.035} mat={strapMat} />
      <Tube a={[(0.62 + ps.strap.tailTo[0]) / 2, 0.78, 6.24]} b={ps.strap.tailTo} r={0.035} mat={strapMat} />
    </>)}
    {/* gulungan tali pengikat di lantai (terlihat sejak hook) */}
    {ps.strap.coil && (
      <group position={STRAP_COIL}>
        <mesh material={strapMat} castShadow rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.27, 0.05, 10, 36]} /></mesh>
        <mesh material={strapDMat} position={[0.02, 0.05, 0]} rotation={[Math.PI / 2, 0, 0.4]}>
          <torusGeometry args={[0.19, 0.045, 10, 32]} /></mesh>
        <mesh material={strapMat} position={[-0.42, 0.01, 0.12]} rotation={[0, 0.35, 0]}>
          <boxGeometry args={[0.55, 0.035, 0.13]} /></mesh>
        <mesh material={buckleMat} position={[0.1, 0.09, 0.18]} rotation={[0.3, 0.4, 0]}>
          <boxGeometry args={[0.2, 0.05, 0.15]} /></mesh>
      </group>
    )}
    {/* bantal besar */}
    <group position={ps.pillow.pos} rotation={[0, 0, ps.pillow.rotZ]} scale={[1, ps.pillow.squash, 1]}>
      <mesh material={pillowMat} castShadow scale={[0.88, 0.72, 0.32]}><sphereGeometry args={[0.46, 24, 18]} /></mesh>
      <mesh material={pillowTrimMat} scale={[0.89, 0.73, 0.2]}><torusGeometry args={[0.46, 0.028, 8, 40]} /></mesh>
      <mesh material={pillowTrimMat} position={[0, 0, 0.15]}><circleGeometry args={[0.07, 16]} /></mesh>
      <mesh material={CLOTH[1]} position={[-0.24, 0.12, 0.14]} rotation={[0, 0, 0.4]}>
        <circleGeometry args={[0.06, 14]} /></mesh>
      <mesh material={CLOTH[4]} position={[0.26, -0.1, 0.14]} rotation={[0, 0, -0.3]}>
        <circleGeometry args={[0.055, 14]} /></mesh>
    </group>
    {/* baju + bola terlontar / berserakan */}
    <Shirt pos={ps.shirts[0].pos} rotZ={ps.shirts[0].rotZ} rotX={ps.shirts[0].rotX} mat={CLOTH[0]} />
    <Shirt pos={ps.shirts[1].pos} rotZ={ps.shirts[1].rotZ} rotX={ps.shirts[1].rotX} mat={CLOTH[1]} />
    <group position={ps.ball}>
      <mesh material={ballMat} castShadow><sphereGeometry args={[0.14, 18, 14]} /></mesh>
      <mesh material={sockMat} rotation={[0.6, 0.4, 0]}><torusGeometry args={[0.14, 0.03, 8, 28]} /></mesh>
    </group>
    {/* kaus kaki menyembul celah depan */}
    {ps.sock.k > 0.02 && (
      <group position={ps.sock.pos} rotation={[1.05, 0, ps.sock.rotZ]} scale={[ps.sock.k * 1.45, ps.sock.k * 1.45, ps.sock.k * 1.45]}>
        <mesh material={sockMat} castShadow position={[0, 0.14, 0]}><cylinderGeometry args={[0.075, 0.07, 0.34, 12]} /></mesh>
        <mesh material={sockStripeMat} position={[0, 0.27, 0]}><cylinderGeometry args={[0.08, 0.08, 0.05, 12]} /></mesh>
        <mesh material={sockStripeMat} position={[0, 0.19, 0]}><cylinderGeometry args={[0.08, 0.08, 0.04, 12]} /></mesh>
        <mesh material={sockMat} position={[0.07, -0.05, 0]} rotation={[0, 0, Math.PI / 2.4]}>
          <cylinderGeometry args={[0.07, 0.065, 0.26, 12]} /></mesh>
        <mesh material={sockStripeMat} position={[0.17, -0.11, 0]} scale={[1, 0.8, 1]}>
          <sphereGeometry args={[0.07, 12, 10]} /></mesh>
      </group>
    )}
    {/* kilau klik terkunci */}
    {ps.sparkleK > 0.02 && Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <mesh key={i} material={goldMat}
          position={[Math.cos(a) * 1.05, 1.05 + Math.sin(a) * 0.35, 6.15]}
          rotation={[0, 0, a]} scale={[ps.sparkleK, ps.sparkleK, ps.sparkleK]}>
          <octahedronGeometry args={[0.09]} /></mesh>
      );
    })}
  </>);
};

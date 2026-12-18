// SET: "Terjebak di Pintu Putar!". Pintu masuk mall dari
// dalam, sore hangat (set custom): drum pintu putar kaca
// besar tengah-kiri — kanopi koral, rangka navy, lengkung
// kaca timur+barat dengan celah keluar SELATAN menghadap
// kamera + celah utara ke luar (terbaca sejak hook), 4 sayap
// kaca berputar (tepi koral + bar dorong navy) membagi
// kompartemen Arza/Goldman sebelah. Fasad kaca + cahaya
// oranye luar di belakang, lantai kotak krem-koral, papan
// direktori + pot tanaman + lampu gantung bulat kanan.
// Garis gerak melingkar saat putaran kencang, kilau ding
// celah keluar + payoff.
// AUDIO.voice null (video track dulu; narasi Rehan seg1..8
// menyusul, audio-stitch.py siap mux).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, DOOR_C, DOOR_R, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#f0dfc8'});
const coralMat = lookToon({color: '#e4572e'});
const coralDMat = lookToon({color: '#c2431f'});
const navyMat = lookToon({color: '#22304a'});
const navyDMat = lookToon({color: '#182238'});
const creamMat = lookToon({color: '#f7efdd'});
const floorMat = lookToon({color: '#efe3cb'});
const tileMat = lookToon({color: '#e8a07a'});
const tealMat = lookToon({color: '#1f7a7d'});
const whiteMat = lookToon({color: '#f7f3e8'});
const darkMat = lookToon({color: '#33302e'});
const potMat = lookToon({color: '#b06a44'});
const leafMat = lookToon({color: '#4a7a3e'});
const goldMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const bulbMat = new THREE.MeshBasicMaterial({color: '#ffe2a0'});
const glowMat = new THREE.MeshBasicMaterial({color: '#f6a83c'});
const sunMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const glassMat = new THREE.MeshBasicMaterial({color: '#a8d8e8', transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide});
const wingGlassMat = new THREE.MeshBasicMaterial({color: '#bfe4f2', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide});
const facadeGlassMat = new THREE.MeshBasicMaterial({color: '#f2b879', transparent: true, opacity: 0.55, depthWrite: false});
const motionMat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false});
const shopMats = ['#e88bb0', '#4a6a9a', '#7ec8b8', '#b9a0d8'].map((c) => lookToon({color: c}));
const CX = DOOR_C[0], CZ = DOOR_C[1];

/** satu sayap pintu: kaca + tepi koral + bar dorong, radial +Z lokal */
const Wing: React.FC<{angle: number}> = ({angle}) => (
  <group position={[CX, 0, CZ]} rotation={[0, angle, 0]}>
    <mesh material={wingGlassMat} position={[0, 1.45, DOOR_R / 2 + 0.02]}>
      <boxGeometry args={[0.035, 2.55, DOOR_R - 0.06]} /></mesh>
    {/* tepi luar koral (terbaca saat muter) + rel atas/bawah navy */}
    <mesh material={coralMat} castShadow position={[0, 1.45, DOOR_R - 0.03]}>
      <boxGeometry args={[0.09, 2.62, 0.09]} /></mesh>
    <mesh material={navyMat} position={[0, 2.74, DOOR_R / 2]}>
      <boxGeometry args={[0.07, 0.09, DOOR_R]} /></mesh>
    <mesh material={navyMat} position={[0, 0.16, DOOR_R / 2]}>
      <boxGeometry args={[0.07, 0.09, DOOR_R]} /></mesh>
    {/* bar dorong horizontal */}
    <mesh material={navyMat} position={[0.07, 1.08, DOOR_R / 2 + 0.05]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.035, 0.035, DOOR_R - 0.35, 10]} /></mesh>
    <mesh material={navyMat} position={[-0.07, 1.08, DOOR_R / 2 + 0.05]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.035, 0.035, DOOR_R - 0.35, 10]} /></mesh>
  </group>
);

/** lengkung kaca drum + tiang jamb celah */
const DrumArc: React.FC<{start: number; len: number}> = ({start, len}) => (
  <group position={[CX, 0, CZ]}>
    <mesh material={glassMat} position={[0, 1.45, 0]}>
      <cylinderGeometry args={[DOOR_R, DOOR_R, 2.62, 40, 1, true, start, len]} /></mesh>
    {[start, start + len].map((a) => (
      <mesh key={a} material={navyMat} castShadow
        position={[DOOR_R * Math.sin(a), 1.45, DOOR_R * Math.cos(a)]}>
        <cylinderGeometry args={[0.065, 0.065, 2.9, 12]} /></mesh>
    ))}
    {/* rel lengkung atas/bawah */}
    {[2.78, 0.12].map((y) => (
      <mesh key={y} material={navyMat} position={[0, y, 0]}>
        <cylinderGeometry args={[DOOR_R + 0.02, DOOR_R + 0.02, 0.09, 40, 1, true, start, len]} /></mesh>
    ))}
  </group>
);

const MallEntrance: React.FC = () => (<>
  {/* lantai kotak krem-koral */}
  <mesh material={floorMat} receiveShadow position={[0, -0.03, 8.5]}><boxGeometry args={[20, 0.06, 14]} /></mesh>
  {Array.from({length: 9}, (_, i) => Array.from({length: 5}, (_, j) =>
    (i + j) % 2 === 0 ? (
      <mesh key={`${i}-${j}`} material={tileMat}
        position={[-4.8 + i * 1.2, 0.004, 4.9 + j * 1.2]}>
        <boxGeometry args={[1.14, 0.008, 1.14]} /></mesh>
    ) : null))}
  {/* jalur teal menuju pintu putar */}
  <mesh material={tealMat} position={[CX, 0.006, 7.9]}><boxGeometry args={[1.7, 0.008, 2.6]} /></mesh>
  {/* cahaya sore luar di belakang celah utara drum */}
  <mesh material={glowMat} position={[CX, 2.4, 4.30]}><planeGeometry args={[2.9, 4.8]} /></mesh>
  <mesh material={sunMat} position={[CX - 0.7, 3.3, 4.32]}><circleGeometry args={[0.42, 24]} /></mesh>
  {[[-1.85, 1.1, 0.55], [-0.15, 0.8, 0.45], [0.35, 1.35, 0.6]].map(([x, h, w], i) => (
    <mesh key={i} material={navyDMat} position={[x, h / 2, 4.34]}><boxGeometry args={[w, h, 0.05]} /></mesh>
  ))}
  {/* fasad barat + timur: dinding peach + kaca etalase sore */}
  {([[-4.3, 4.4], [3.55, 5.9]] as [number, number][]).map(([x, w], s) => (
    <group key={s}>
      <mesh material={wallMat} position={[x, 3.1, 4.57]}><boxGeometry args={[w, 6.2, 0.26]} /></mesh>
      {[-0.32, 0, 0.32].map((fr, i) => (
        <group key={i} position={[x + fr * w, 0, 4.72]}>
          <mesh material={whiteMat} position={[0, 1.55, 0]}><boxGeometry args={[w * 0.27, 3.1, 0.08]} /></mesh>
          <mesh material={facadeGlassMat} position={[0, 1.55, 0.05]}><planeGeometry args={[w * 0.23, 2.9]} /></mesh>
          <mesh material={shopMats[(i + s) % shopMats.length]} position={[0, 0.75, 0.07]}>
            <boxGeometry args={[w * 0.16, 0.9, 0.04]} /></mesh>
          <mesh material={bulbMat} position={[w * 0.05, 2.35, 0.07]}><circleGeometry args={[0.16, 18]} /></mesh>
        </group>
      ))}
    </group>
  ))}
  {/* pita tanda koral di atas fasad + titik logo putih */}
  <mesh material={coralMat} position={[0, 4.75, 4.66]}><boxGeometry args={[13, 0.85, 0.18]} /></mesh>
  {[-3.6, -2.7, -1.8, 0.9, 1.8, 2.7, 3.6].map((x) => (
    <mesh key={x} material={whiteMat} position={[x, 4.75, 4.76]}><circleGeometry args={[0.21, 20]} /></mesh>
  ))}
  <mesh material={navyMat} position={[0, 4.22, 4.66]}><boxGeometry args={[13, 0.16, 0.18]} /></mesh>
  {/* papan direktori timur */}
  <group position={[2.80, 0, 5.25]}>
    <mesh material={navyMat} castShadow position={[0, 1.15, 0]}><boxGeometry args={[0.55, 1.7, 0.10]} /></mesh>
    <mesh material={whiteMat} position={[0, 1.72, 0.06]}><boxGeometry args={[0.42, 0.34, 0.03]} /></mesh>
    {shopMats.map((m, i) => (
      <mesh key={i} material={m} position={[0, 1.32 - i * 0.30, 0.06]}>
        <boxGeometry args={[0.38, 0.17, 0.03]} /></mesh>
    ))}
    {[-0.18, 0.18].map((x) => (
      <mesh key={x} material={darkMat} position={[x, 0.15, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.3, 8]} /></mesh>
    ))}
  </group>
  {/* lampu gantung bulat */}
  {([-3.4, -0.2, 3.0] as number[]).map((x) => (
    <group key={x} position={[x, 0, 6.4]}>
      <mesh material={darkMat} position={[0, 5.3, 0]}><cylinderGeometry args={[0.018, 0.018, 1.4, 6]} /></mesh>
      <mesh material={bulbMat} position={[0, 4.45, 0]}><sphereGeometry args={[0.24, 18, 14]} /></mesh>
      <mesh material={coralDMat} position={[0, 4.68, 0]}><cylinderGeometry args={[0.10, 0.16, 0.16, 12]} /></mesh>
    </group>
  ))}
  {/* pot tanaman dua sisi pintu */}
  {([[-2.95, 6.7], [2.65, 7.0]] as [number, number][]).map(([x, z], i) => (
    <group key={i} position={[x, 0, z]}>
      <mesh material={potMat} castShadow position={[0, 0.26, 0]}><cylinderGeometry args={[0.30, 0.21, 0.52, 14]} /></mesh>
      <mesh material={leafMat} castShadow position={[0, 0.85, 0]} scale={[1.15, 1.0, 1]}>
        <sphereGeometry args={[0.46, 18, 14]} /></mesh>
      <mesh material={leafMat} position={[0.28, 1.14, 0.05]}><sphereGeometry args={[0.29, 14, 10]} /></mesh>
    </group>
  ))}
  {/* bangku barat */}
  <group position={[-3.3, 0, 5.6]}>
    <mesh material={tealMat} castShadow position={[0, 0.46, 0]}><boxGeometry args={[1.5, 0.10, 0.45]} /></mesh>
    <mesh material={tealMat} position={[0, 0.82, -0.20]}><boxGeometry args={[1.5, 0.55, 0.08]} /></mesh>
    {[-0.6, 0.6].map((x) => (
      <mesh key={x} material={darkMat} position={[x, 0.21, 0]}><boxGeometry args={[0.08, 0.42, 0.4]} /></mesh>
    ))}
  </group>
</>);

export const SetBefore: React.FC<P> = () => (<MallEntrance />);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  const motionK = Math.min(1, Math.max(0, (ps.omega - 0.85) / 1.3));
  motionMat.opacity = 0.55 * motionK;
  return (<>
    {/* alas + kanopi drum */}
    <mesh material={navyMat} position={[CX, 0.03, CZ]}><cylinderGeometry args={[1.44, 1.48, 0.06, 40]} /></mesh>
    <mesh material={creamMat} position={[CX, 0.065, CZ]}><cylinderGeometry args={[1.30, 1.30, 0.015, 40]} /></mesh>
    <mesh material={coralMat} castShadow position={[CX, 3.04, CZ]}><cylinderGeometry args={[1.50, 1.54, 0.20, 40]} /></mesh>
    <mesh material={navyMat} position={[CX, 2.90, CZ]}><cylinderGeometry args={[1.46, 1.46, 0.09, 40]} /></mesh>
    {[-0.8, -0.4, 0, 0.4, 0.8].map((dx) => (
      <mesh key={dx} material={whiteMat}
        position={[CX + dx, 3.04, CZ + Math.sqrt(Math.max(0.1, 1.52 * 1.52 - dx * dx))]}>
        <circleGeometry args={[0.11, 16]} /></mesh>
    ))}
    {/* tiang pusat */}
    <mesh material={navyMat} castShadow position={[CX, 1.45, CZ]}>
      <cylinderGeometry args={[0.075, 0.075, 2.9, 14]} /></mesh>
    {/* lengkung kaca timur + barat (celah selatan + utara terbuka) */}
    <DrumArc start={0.55} len={Math.PI - 1.10} />
    <DrumArc start={Math.PI + 0.55} len={Math.PI - 1.10} />
    {/* 4 sayap kaca berputar: kompartemen Arza di theta,
        Goldman di theta+pi, sayap di theta-pi/4+k*pi/2 */}
    {[0, 1, 2, 3].map((k) => (
      <Wing key={k} angle={ps.theta - Math.PI / 4 + k * Math.PI / 2} />
    ))}
    {/* garis gerak melingkar saat putaran kencang */}
    {motionK > 0.03 && [1.55, 2.25].map((y, i) => (
      <mesh key={y} material={motionMat} position={[CX, y, CZ]}
        rotation={[Math.PI / 2, 0, -ps.theta + i * 2.1]}>
        <torusGeometry args={[1.58, 0.028, 8, 40, 1.15]} /></mesh>
    ))}
    {/* kilau ding celah keluar + payoff */}
    {ps.sparkleK > 0.02 && Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <mesh key={i} material={goldMat}
          position={[0.35 + Math.cos(a) * 0.95, 1.35 + Math.sin(a) * 0.45, 7.15]}
          rotation={[0, 0, a]} scale={[ps.sparkleK, ps.sparkleK, ps.sparkleK]}>
          <octahedronGeometry args={[0.09]} /></mesh>
      );
    })}
  </>);
};

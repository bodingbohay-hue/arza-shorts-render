// SET: "Kipasnya Meniup Semua!". Ruang tamu siang dinding
// biru muda (custom): jendela kanan terbuka + gorden berkibar
// sejak hook (twist adil), kipas berdiri BESAR kiri (sangkar
// navy, baling-baling koral berputar blur) meniup ke kanan,
// garis angin putih + kertas putih beterbangan melintasi
// frame, meja + tumpukan kertas, kursi bergeser ditahan
// Amira, sofa teal latar, bantal lantai payoff. Sesudah
// twist kepala kipas berputar menghadap jendela, garis angin
// berbelok keluar, kertas tersedot keluar, tinggal sepoi.
// AUDIO.voice null (video track dulu; narasi Rehan seg1..8
// menyusul, audio-stitch.py siap mux).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, FAN, WINDOW, TABLE_X, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#a9c9e2'});
const wallLowMat = lookToon({color: '#e8dfc8'});
const floorMat = lookToon({color: '#c08b5a'});
const floorDMat = lookToon({color: '#a87444'});
const rugMat = lookToon({color: '#d96a57'});
const rugDMat = lookToon({color: '#b84e3e'});
const navyMat = lookToon({color: '#26324e'});
const tealMat = lookToon({color: '#1f7a7d'});
const tealDMat = lookToon({color: '#176163'});
const coralMat = lookToon({color: '#e86a4e'});
const whiteMat = lookToon({color: '#fbf7ee'});
const paperMat = new THREE.MeshBasicMaterial({color: '#ffffff', side: THREE.DoubleSide});
const woodMat = lookToon({color: '#8a5a32'});
const woodDMat = lookToon({color: '#6e4525'});
const skyMat = new THREE.MeshBasicMaterial({color: '#cfeef7'});
const leafMat = lookToon({color: '#4a7a3e'});
const potMat = lookToon({color: '#b06a44'});
const capMat = lookToon({color: '#2f5f9a'});
const goldMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const windMat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.85});
const blurMat = new THREE.MeshBasicMaterial({color: '#f2a18c', transparent: true, opacity: 0.35, side: THREE.DoubleSide});
const frac = (x: number) => x - Math.floor(x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const Room: React.FC<{t: number; windK: number}> = ({t, windK}) => (<>
  {/* lantai kayu + karpet */}
  <mesh material={floorMat} receiveShadow position={[0, -0.03, 8.2]}><boxGeometry args={[20, 0.06, 14]} /></mesh>
  {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => (
    <mesh key={x} material={floorDMat} position={[x, 0.004, 6.6]}><boxGeometry args={[0.06, 0.008, 8]} /></mesh>
  ))}
  <mesh material={rugMat} position={[0.35, 0.012, 6.45]}><boxGeometry args={[4.6, 0.025, 2.1]} /></mesh>
  <mesh material={rugDMat} position={[0.35, 0.026, 6.45]}><boxGeometry args={[4.25, 0.006, 1.8]} /></mesh>
  {/* dinding biru muda + lis krem */}
  <mesh material={wallMat} position={[0, 2.6, 4.58]}><boxGeometry args={[16, 5.2, 0.24]} /></mesh>
  <mesh material={wallLowMat} position={[0, 0.45, 4.72]}><boxGeometry args={[16, 0.9, 0.06]} /></mesh>
  <mesh material={whiteMat} position={[0, 0.93, 4.73]}><boxGeometry args={[16, 0.07, 0.07]} /></mesh>
  {/* jendela kanan terbuka sejak hook + gorden berkibar */}
  <group position={[WINDOW[0], WINDOW[1], 4.72]}>
    <mesh material={skyMat} position={[0, 0, -0.02]}><planeGeometry args={[1.55, 1.95]} /></mesh>
    <mesh material={whiteMat} position={[0, 1.02, 0.03]}><boxGeometry args={[1.75, 0.12, 0.1]} /></mesh>
    <mesh material={whiteMat} position={[0, -1.02, 0.06]}><boxGeometry args={[1.85, 0.12, 0.18]} /></mesh>
    <mesh material={whiteMat} position={[-0.83, 0, 0.03]}><boxGeometry args={[0.12, 2.1, 0.1]} /></mesh>
    <mesh material={whiteMat} position={[0.83, 0, 0.03]}><boxGeometry args={[0.12, 2.1, 0.1]} /></mesh>
    <mesh material={whiteMat} position={[0, 0, 0.02]}><boxGeometry args={[0.07, 1.95, 0.06]} /></mesh>
    <mesh material={whiteMat} position={[0, 0.1, 0.02]}><boxGeometry args={[1.55, 0.07, 0.06]} /></mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} material={coralMat} castShadow
        position={[s * (0.98 + 0.10 * windK * Math.sin(t * 6 + s)), 0.05, 0.14]}
        rotation={[0, s * 0.25 * windK * Math.sin(t * 5.2), s * (0.10 + 0.16 * windK * Math.sin(t * 7 + s * 2))]}>
        <boxGeometry args={[0.34, 2.15, 0.05]} /></mesh>
    ))}
    <mesh material={woodDMat} position={[0, 1.18, 0.12]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.035, 0.035, 2.5, 10]} /></mesh>
  </group>
  {/* lukisan + jam dinding kiri-tengah */}
  <group position={[-0.55, 2.75, 4.74]}>
    <mesh material={woodDMat}><boxGeometry args={[1.15, 0.85, 0.06]} /></mesh>
    <mesh material={lookToon({color: '#f2c230'})} position={[0, 0, 0.04]}><planeGeometry args={[0.98, 0.68]} /></mesh>
    <mesh material={coralMat} position={[-0.22, 0.08, 0.05]}><circleGeometry args={[0.17, 20]} /></mesh>
    <mesh material={tealMat} position={[0.15, -0.18, 0.05]} rotation={[0, 0, 0.5]}><boxGeometry args={[0.62, 0.16, 0.02]} /></mesh>
  </group>
  <group position={[0.85, 3.05, 4.74]}>
    <mesh material={navyMat}><circleGeometry args={[0.30, 24]} /></mesh>
    <mesh material={whiteMat} position={[0, 0, 0.03]}><circleGeometry args={[0.25, 24]} /></mesh>
    <mesh material={navyMat} position={[0.05, 0.06, 0.05]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.04, 0.20, 0.02]} /></mesh>
    <mesh material={coralMat} position={[-0.06, 0.02, 0.05]} rotation={[0, 0, 1.1]}><boxGeometry args={[0.035, 0.16, 0.02]} /></mesh>
  </group>
  {/* sofa teal latar + bantal */}
  <group position={[-0.85, 0, 5.18]}>
    <mesh material={tealDMat} castShadow position={[0, 0.62, -0.28]}><boxGeometry args={[2.5, 0.95, 0.32]} /></mesh>
    <mesh material={tealMat} castShadow position={[0, 0.34, 0.05]}><boxGeometry args={[2.5, 0.42, 0.72]} /></mesh>
    {[-1.28, 1.28].map((x) => (
      <mesh key={x} material={tealDMat} castShadow position={[x, 0.52, 0.02]}><boxGeometry args={[0.30, 0.72, 0.78]} /></mesh>
    ))}
    <mesh material={coralMat} position={[-0.62, 0.62, -0.05]} rotation={[0, 0, 0.18]}><boxGeometry args={[0.44, 0.44, 0.16]} /></mesh>
    <mesh material={lookToon({color: '#f2c230'})} position={[0.62, 0.62, -0.05]} rotation={[0, 0, -0.15]}><boxGeometry args={[0.44, 0.44, 0.16]} /></mesh>
  </group>
  {/* pot tanaman pojok kanan + lampu lantai kiri */}
  <group position={[3.45, 0, 5.35]}>
    <mesh material={potMat} castShadow position={[0, 0.26, 0]}><cylinderGeometry args={[0.30, 0.21, 0.52, 14]} /></mesh>
    <mesh material={leafMat} castShadow position={[0, 0.88, 0]} scale={[1.1, 1.15, 1]}><sphereGeometry args={[0.44, 18, 14]} /></mesh>
    <mesh material={leafMat} position={[0.28, 1.18, 0.05]}><sphereGeometry args={[0.28, 14, 10]} /></mesh>
  </group>
  <group position={[-3.35, 0, 5.3]}>
    <mesh material={navyMat} position={[0, 0.05, 0]}><cylinderGeometry args={[0.26, 0.30, 0.1, 16]} /></mesh>
    <mesh material={navyMat} position={[0, 0.95, 0]}><cylinderGeometry args={[0.04, 0.04, 1.85, 10]} /></mesh>
    <mesh material={lookToon({color: '#f6d98a'})} position={[0, 2.0, 0]}><coneGeometry args={[0.42, 0.55, 18, 1, true]} /></mesh>
  </group>
  {/* bantal lantai payoff */}
  {([[0.55, 6.20], [1.42, 6.82]] as [number, number][]).map(([x, z], i) => (
    <mesh key={x} material={i ? tealMat : coralMat} castShadow position={[x, 0.09, z]}>
      <cylinderGeometry args={[0.34, 0.38, 0.16, 20]} /></mesh>
  ))}
</>);

/** kipas berdiri besar: sangkar + baling-baling berputar */
const Fan: React.FC<{yaw: number; blade: number; windK: number}> = ({yaw, blade, windK}) => (<>
  <mesh material={navyMat} castShadow position={[FAN[0], 0.07, FAN[2]]}>
    <cylinderGeometry args={[0.46, 0.54, 0.14, 20]} /></mesh>
  <mesh material={navyMat} position={[FAN[0], 0.78, FAN[2]]}>
    <cylinderGeometry args={[0.07, 0.09, 1.35, 12]} /></mesh>
  <group position={FAN} rotation={[0, yaw, 0]}>
    {/* blur baling-baling + 3 bilah koral berputar */}
    <mesh material={blurMat} position={[0, 0, 0.02]}><circleGeometry args={[0.66, 28]} /></mesh>
    <group position={[0, 0, 0.05]} rotation={[0, 0, blade]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} material={coralMat} castShadow
          position={[Math.cos(i * 2.094) * 0.34, Math.sin(i * 2.094) * 0.34, 0]}
          rotation={[0.5, 0, i * 2.094 + 0.7]} scale={[1, 1.55, 0.28]}>
          <sphereGeometry args={[0.30, 16, 12]} /></mesh>
      ))}
    </group>
    {/* sangkar: ring luar/dalam + jeruji */}
    {[0.74, 0.55, 0.36].map((r) => (
      <mesh key={r} material={navyMat} position={[0, 0, 0.14]}>
        <torusGeometry args={[r, 0.028, 8, 36]} /></mesh>
    ))}
    {Array.from({length: 8}, (_, i) => (
      <mesh key={i} material={navyMat} position={[0, 0, 0.14]} rotation={[0, 0, i * Math.PI / 8]}>
        <boxGeometry args={[1.46, 0.022, 0.022]} /></mesh>
    ))}
    <mesh material={tealMat} position={[0, 0, 0.17]}><sphereGeometry args={[0.15, 16, 12]} /></mesh>
    <mesh material={navyMat} position={[0, 0, -0.16]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.20, 0.24, 0.34, 16]} /></mesh>
  </group>
  {/* garis angin putih melintasi frame */}
  {Array.from({length: 6}, (_, i) => {
    const speed = 0.55 + 0.5 * windK;
    const s = frac(i / 6 + i * 0.173 + blade * 0.012 * speed);
    const x = lerp(-1.55, 3.1, s);
    const y = [0.52, 1.48, 2.05][i % 3] + 0.13 * Math.sin(s * 9 + i * 2.1);
    return (
      <mesh key={i} material={windMat}
        position={[x, y, 5.82 - (i % 2) * 0.18]}
        rotation={[0, 0, 0.10 * Math.sin(s * 7 + i)]}
        scale={[0.35 + windK * 0.85, 1, 1]}>
        <boxGeometry args={[0.62, 0.045, 0.02]} /></mesh>
    );
  })}
</>);

/** kertas beterbangan: kuat melintasi ruangan, sesudah twist keluar jendela */
const Papers: React.FC<{t: number; windK: number; toWindow: number}> = ({t, windK, toWindow}) => (<>
  {Array.from({length: 9}, (_, i) => {
    const s = frac(i / 9 + t * (0.10 + 0.16 * windK) * (1 + (i % 3) * 0.22));
    let x = lerp(-1.7, 3.2, s);
    let y = 0.85 + (i % 4) * 0.42 + 0.38 * Math.sin(t * 2.6 + i * 1.9 + s * 6);
    let z = 6.15 + (i % 3) * 0.28;
    // tersedot keluar jendela sesudah twist
    x = lerp(x, WINDOW[0] + 0.5 * s, toWindow * 0.85);
    y = lerp(y, WINDOW[1] + 0.3 * Math.sin(i * 2.4), toWindow * 0.8);
    z = lerp(z, 4.95, toWindow * 0.85);
    const sc = 1 - toWindow * 0.45 * s;
    return (
      <mesh key={i} material={paperMat} castShadow position={[x, y, z]}
        rotation={[t * (2 + i % 3) + i, t * 1.7 + i * 2, t * 2.4 + i * 1.3]}
        scale={[sc, sc, sc]}>
        <planeGeometry args={[0.30, 0.40]} /></mesh>
    );
  })}
</>);

const Chair: React.FC<{x: number; z: number; mat: THREE.Material}> = ({x, z, mat}) => (
  <group position={[x, 0, z]}>
    <mesh material={mat} castShadow position={[0, 0.46, 0]}><boxGeometry args={[0.52, 0.07, 0.50]} /></mesh>
    <mesh material={mat} castShadow position={[0.25, 0.82, 0]}><boxGeometry args={[0.07, 0.78, 0.50]} /></mesh>
    <mesh material={woodDMat} position={[0.25, 1.02, 0]}><boxGeometry args={[0.09, 0.10, 0.54]} /></mesh>
    {[[-0.21, -0.20], [0.21, -0.20], [-0.21, 0.20], [0.21, 0.20]].map(([dx, dz], i) => (
      <mesh key={i} material={woodDMat} position={[dx, 0.22, dz]}><cylinderGeometry args={[0.035, 0.035, 0.44, 8]} /></mesh>
    ))}
  </group>
);

export const SetBefore: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return <Room t={ps.t} windK={ps.windK} />;
};

export const SetAfter: React.FC<P> = ({f, st}) => {
  const ps = propState(f);
  const arza = st.people[0].p;
  return (<>
    <Fan yaw={ps.fanYaw} blade={ps.blade} windK={ps.windK} />
    <Papers t={ps.t} windK={ps.windK} toWindow={ps.toWindow} />
    {/* meja + tumpukan kertas berkibar */}
    <group position={[TABLE_X, 0, 5.42]}>
      <mesh material={woodMat} castShadow position={[0, 0.72, 0]}><boxGeometry args={[1.35, 0.08, 0.78]} /></mesh>
      {[[-0.58, -0.30], [0.58, -0.30], [-0.58, 0.30], [0.58, 0.30]].map(([dx, dz], i) => (
        <mesh key={i} material={woodDMat} position={[dx, 0.35, dz]}><cylinderGeometry args={[0.045, 0.045, 0.70, 8]} /></mesh>
      ))}
      <mesh material={paperMat} position={[-0.25, 0.79, 0]} rotation={[-Math.PI / 2, 0, 0.12]}>
        <planeGeometry args={[0.34, 0.44]} /></mesh>
      <mesh material={paperMat} position={[-0.22, 0.82 + 0.03 * ps.windK * Math.sin(ps.t * 9), 0.02]}
        rotation={[-Math.PI / 2 + 0.35 * ps.windK * Math.sin(ps.t * 8), 0, 0.3]}>
        <planeGeometry args={[0.34, 0.44]} /></mesh>
      <mesh material={coralMat} position={[0.38, 0.84, 0.1]}><cylinderGeometry args={[0.09, 0.07, 0.17, 14]} /></mesh>
    </group>
    {/* kursi bergeser ditahan Amira + kursi diam kiri */}
    <Chair x={ps.chairX} z={5.98} mat={woodMat} />
    {/* topi biru prop terbang / mendarat */}
    {ps.capOn && (
      <group position={ps.cap} scale={[1.3, 1.3, 1.3]} rotation={[0.4 * Math.sin(ps.capRot), 0, ps.capRot]}>
        <mesh material={capMat} castShadow scale={[1, 0.72, 1]}><sphereGeometry args={[0.21, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={whiteMat} position={[0, -0.015, 0]}><cylinderGeometry args={[0.215, 0.215, 0.045, 18]} /></mesh>
        <mesh material={capMat} position={[0.24, -0.03, 0]} scale={[1.25, 0.22, 1]}><sphereGeometry args={[0.15, 14, 10]} /></mesh>
      </group>
    )}
    {/* kertas nempel di wajah Arza */}
    {ps.paperFace && (
      <mesh material={paperMat} position={[arza[0] + 0.07, arza[1] + 0.90, arza[2] + 0.17]}
        rotation={[0.15 * Math.sin(ps.t * 7), 0.2, 0.32 + 0.08 * Math.sin(ps.t * 9)]}>
        <planeGeometry args={[0.32, 0.42]} /></mesh>
    )}
    {/* kilau saat topi mendarat tepat di kepala */}
    {ps.sparkleK > 0.02 && Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <mesh key={i} material={goldMat}
          position={[arza[0] + Math.cos(a) * 0.55, arza[1] + 1.18 + Math.sin(a) * 0.34, arza[2] + 0.25]}
          rotation={[0, 0, a]} scale={[ps.sparkleK, ps.sparkleK, ps.sparkleK]}>
          <octahedronGeometry args={[0.075]} /></mesh>
      );
    })}
  </>);
};

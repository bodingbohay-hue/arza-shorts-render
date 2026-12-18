// SET: "Eskalatornya Melawan, Lari-lari Nggak Sampai!".
// Dalam mall terang (set custom): lantai bawah krem-teal
// berubin, dinding toko dua lantai + balkon + lampu gantung +
// bunting, lantai atas kanan pagar kaca. Dua eskalator
// diagonal besar kiri-bawah ke kanan-atas: DEPAN panel teal
// anak tangga + chevron MERAH bergerak TURUN melawan Arza
// (terbaca frame 1), BELAKANG panel hijau chevron HIJAU
// bergerak NAIK (yang benar). Papan arah panah merah turun /
// hijau naik di kiri bawah SEJAK HOOK (twist adil). Garis
// gerak di belakang Arza saat lari di tempat.
// AUDIO.voice null (video track dulu; narasi Rehan seg1..8
// menyusul, audio-stitch.py siap mux).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, slopeY, ESC_X0, ESC_X1, Z_SALAH, Z_BENAR, UPPER_Y, SIGN, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#e8e0cc'});
const wall2Mat = lookToon({color: '#d8cdb2'});
const tealMat = lookToon({color: '#1f7a7d'});
const tealDMat = lookToon({color: '#176163'});
const greenMat = lookToon({color: '#2e8b57'});
const greenDMat = lookToon({color: '#22703f'});
const silverMat = lookToon({color: '#c8ccd2'});
const silverDMat = lookToon({color: '#9aa0a8'});
const stepMat = lookToon({color: '#7e868f'});
const stepDMat = lookToon({color: '#5f666f'});
const stripeMat = lookToon({color: '#f2c230'});
const railMat = lookToon({color: '#2b2f36'});
const redMat = lookToon({color: '#d53a30'});
const whiteMat = lookToon({color: '#f7f3e8'});
const creamMat = lookToon({color: '#efe6d0'});
const floorMat = lookToon({color: '#e3d9c2'});
const floorTMat = lookToon({color: '#7fb5b2'});
const darkMat = lookToon({color: '#33302e'});
const potMat = lookToon({color: '#b06a44'});
const leafMat = lookToon({color: '#4a7a3e'});
const goldMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const bulbMat = new THREE.MeshBasicMaterial({color: '#ffe2a0'});
const glassMat = new THREE.MeshBasicMaterial({color: '#bfe8ef', transparent: true, opacity: 0.10, depthWrite: false});
const shopMats = ['#e88bb0', '#4a6a9a', '#e8823a', '#7ec8b8', '#b9a0d8'].map((c) => lookToon({color: c}));
const ANG = Math.atan2(2.08, 3.2); // sudut diagonal eskalator
const frac = (x: number) => x - Math.floor(x);

/** silinder antara dua titik (handrail) */
const Tube: React.FC<{a: V3; b: V3; r: number; mat: THREE.Material}> = ({a, b, r, mat}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va), len = dir.length();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <mesh material={mat} position={mid} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 10]} />
    </mesh>
  );
};

/** panah datar menghadap kamera, menunjuk sudut rotZ (0 = kanan) */
const Arrow: React.FC<{pos: V3; rotZ: number; scale: number; mat: THREE.Material}> = ({pos, rotZ, scale, mat}) => (
  <group position={pos} rotation={[0, 0, rotZ]} scale={[scale, scale, scale]}>
    <mesh material={mat} position={[-0.09, 0, 0]}><boxGeometry args={[0.30, 0.13, 0.05]} /></mesh>
    <mesh material={mat} position={[0.16, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
      <coneGeometry args={[0.17, 0.26, 4]} /></mesh>
  </group>
);

/** chevron arah gerak di panel eskalator */
const Chevron: React.FC<{pos: V3; rotZ: number; mat: THREE.Material}> = ({pos, rotZ, mat}) => (
  <group position={pos} rotation={[0, 0, rotZ]}>
    <mesh material={mat} position={[0, 0.10, 0]} rotation={[0, 0, 0.72]}><boxGeometry args={[0.30, 0.10, 0.04]} /></mesh>
    <mesh material={mat} position={[0, -0.10, 0]} rotation={[0, 0, -0.72]}><boxGeometry args={[0.30, 0.10, 0.04]} /></mesh>
  </group>
);

/** satu eskalator diagonal: anak tangga bergerak + panel + kaca + handrail */
const Escalator: React.FC<{z: number; phase: number; up: boolean; panel: THREE.Material; panelD: THREE.Material; chev: THREE.Material; chevYOff: number; railH: number; yOff?: number}> =
({z, phase, up, panel, panelD, chev, chevYOff, railH, yOff = 0}) => {
  const midX = -0.2, midY = slopeY(midX) + yOff;
  return (<>
    {/* panel samping depan + belakang (truss) */}
    <mesh material={panel} castShadow position={[midX, midY - 0.68, z + 0.50]} rotation={[0, 0, ANG]}>
      <boxGeometry args={[4.05, 0.72, 0.09]} /></mesh>
    <mesh material={panelD} position={[midX, midY - 0.68, z - 0.50]} rotation={[0, 0, ANG]}>
      <boxGeometry args={[4.05, 0.72, 0.09]} /></mesh>
    <mesh material={silverMat} position={[midX, midY - 0.34, z + 0.51]} rotation={[0, 0, ANG]}>
      <boxGeometry args={[4.05, 0.10, 0.10]} /></mesh>
    {/* anak tangga bergerak (fase loop) + garis tepi kuning */}
    {Array.from({length: 15}, (_, i) => {
      const s = frac(i / 15 + phase);
      const x = ESC_X0 + s * (ESC_X1 - ESC_X0), y = slopeY(x) + yOff - 0.045;
      return (
        <group key={i} position={[x, y, z]}>
          <mesh material={i % 2 ? stepMat : stepDMat} castShadow><boxGeometry args={[0.34, 0.09, 0.84]} /></mesh>
          <mesh material={stripeMat} position={[-0.15, 0.01, 0]}><boxGeometry args={[0.055, 0.10, 0.84]} /></mesh>
          {[-0.24, 0, 0.24].map((dz) => (
            <mesh key={dz} material={stepDMat} position={[0.03, 0.048, dz]}><boxGeometry args={[0.24, 0.012, 0.05]} /></mesh>
          ))}
        </group>
      );
    })}
    {/* balustrade kaca + handrail hitam dua sisi */}
    {[z + 0.50, z - 0.50].map((zz) => (
      <group key={zz}>
        <mesh material={glassMat} position={[midX, midY + railH / 2, zz]} rotation={[0, 0, ANG]}>
          <boxGeometry args={[3.95, railH - 0.12, 0.04]} /></mesh>
        <Tube a={[ESC_X0 - 0.32, slopeY(ESC_X0) + yOff + railH, zz]} b={[ESC_X1 + 0.32, slopeY(ESC_X1) + yOff + railH, zz]} r={0.058} mat={railMat} />
        <mesh material={railMat} position={[ESC_X0 - 0.32, slopeY(ESC_X0) + yOff + railH - 0.08, zz]}><sphereGeometry args={[0.11, 14, 10]} /></mesh>
        <mesh material={railMat} position={[ESC_X1 + 0.32, slopeY(ESC_X1) + yOff + railH - 0.08, zz]}><sphereGeometry args={[0.11, 14, 10]} /></mesh>
        <mesh material={silverDMat} position={[ESC_X0 - 0.32, slopeY(ESC_X0) + yOff + 0.38, zz]}><boxGeometry args={[0.20, 0.78, 0.14]} /></mesh>
        <mesh material={silverDMat} position={[ESC_X1 + 0.32, slopeY(ESC_X1) + yOff + 0.38, zz]}><boxGeometry args={[0.20, 0.78, 0.14]} /></mesh>
      </group>
    ))}
    {/* chevron arah gerak, ikut fase anak tangga */}
    {Array.from({length: 6}, (_, i) => {
      const s = frac(i / 6 + phase);
      const x = ESC_X0 + s * (ESC_X1 - ESC_X0);
      return <Chevron key={i} pos={[x, slopeY(x) + yOff + chevYOff, z + 0.57]}
        rotZ={up ? ANG + Math.PI : ANG} mat={chev} />;
    })}
    {/* pelat pendaratan bawah + atas */}
    <mesh material={silverDMat} position={[ESC_X0 - 0.32, 0.035 + yOff, z]}><boxGeometry args={[0.72, 0.07, 1.06]} /></mesh>
    <mesh material={silverDMat} position={[ESC_X1 + 0.32, UPPER_Y + yOff - 0.035, z]}><boxGeometry args={[0.72, 0.07, 1.06]} /></mesh>
  </>);
};

const Mall: React.FC = () => (<>
  {/* lantai bawah berubin krem-teal */}
  <mesh material={floorMat} receiveShadow position={[0, -0.03, 8.5]}><boxGeometry args={[20, 0.06, 14]} /></mesh>
  {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => (
    <mesh key={x} material={floorTMat} position={[x, 0.004, 6.4]}><boxGeometry args={[0.07, 0.008, 7.5]} /></mesh>
  ))}
  {[4.2, 5.7, 7.2, 8.7].map((z) => (
    <mesh key={z} material={floorTMat} position={[0, 0.004, z]}><boxGeometry args={[20, 0.008, 0.07]} /></mesh>
  ))}
  {/* dinding toko belakang dua lantai */}
  <mesh material={wallMat} position={[0, 4.4, 3.48]}><boxGeometry args={[16, 8.8, 0.24]} /></mesh>
  <mesh material={tealMat} position={[0, UPPER_Y - 0.14, 3.66]}><boxGeometry args={[16, 0.28, 0.14]} /></mesh>
  {/* etalase toko lantai bawah + awning */}
  {([-4.1, -1.4, 1.4, 4.1] as number[]).map((x, i) => (
    <group key={x} position={[x, 0, 3.66]}>
      <mesh material={whiteMat} position={[0, 1.05, 0]}><boxGeometry args={[2.1, 2.1, 0.10]} /></mesh>
      <mesh material={shopMats[i % shopMats.length]} position={[0, 1.02, 0.07]}><planeGeometry args={[1.8, 1.8]} /></mesh>
      <mesh material={whiteMat} position={[0, 1.02, 0.10]}><boxGeometry args={[0.07, 1.8, 0.04]} /></mesh>
      <mesh material={shopMats[(i + 2) % shopMats.length]} position={[0, 2.28, 0.22]} rotation={[0.42, 0, 0]}>
        <boxGeometry args={[2.3, 0.07, 0.62]} /></mesh>
      <mesh material={bulbMat} position={[-0.55, 1.45, 0.12]}><circleGeometry args={[0.17, 20]} /></mesh>
      <mesh material={whiteMat} position={[0.5, 0.62, 0.12]}><boxGeometry args={[0.62, 0.5, 0.05]} /></mesh>
    </group>
  ))}
  {/* etalase lantai atas + balkon latar + pagar */}
  {([-4.1, -1.4, 1.4, 4.1] as number[]).map((x, i) => (
    <group key={x} position={[x, UPPER_Y, 3.66]}>
      <mesh material={whiteMat} position={[0, 1.0, 0]}><boxGeometry args={[2.1, 2.0, 0.10]} /></mesh>
      <mesh material={shopMats[(i + 1) % shopMats.length]} position={[0, 0.98, 0.07]}><planeGeometry args={[1.8, 1.7]} /></mesh>
      <mesh material={bulbMat} position={[0.5, 1.35, 0.12]}><circleGeometry args={[0.15, 20]} /></mesh>
      <mesh material={whiteMat} position={[-0.45, 0.55, 0.12]}><boxGeometry args={[0.55, 0.45, 0.05]} /></mesh>
    </group>
  ))}
  <mesh material={wall2Mat} position={[0, UPPER_Y - 0.10, 4.05]}><boxGeometry args={[16, 0.20, 0.95]} /></mesh>
  <mesh material={glassMat} position={[0, UPPER_Y + 0.42, 4.48]}><boxGeometry args={[16, 0.66, 0.04]} /></mesh>
  <mesh material={railMat} position={[0, UPPER_Y + 0.78, 4.48]}><boxGeometry args={[16, 0.07, 0.09]} /></mesh>
  {/* lantai atas kanan (tempat Amira/Goldman + payoff) */}
  <mesh material={creamMat} receiveShadow position={[2.95, UPPER_Y - 0.13, 5.60]}>
    <boxGeometry args={[3.3, 0.26, 2.2]} /></mesh>
  <mesh material={tealMat} position={[2.95, UPPER_Y - 0.16, 6.72]}><boxGeometry args={[3.3, 0.32, 0.10]} /></mesh>
  <mesh material={floorTMat} position={[2.95, UPPER_Y + 0.004, 5.60]}><boxGeometry args={[3.3, 0.008, 0.07]} /></mesh>
  {/* pagar kaca tepi depan lantai atas, segmen kanan saja */}
  <mesh material={glassMat} position={[3.95, UPPER_Y + 0.40, 6.62]}><boxGeometry args={[1.7, 0.68, 0.04]} /></mesh>
  <mesh material={railMat} position={[3.95, UPPER_Y + 0.77, 6.62]}><boxGeometry args={[1.7, 0.07, 0.09]} /></mesh>
  {/* kolom atrium */}
  {[-4.15, 4.75].map((x) => (
    <group key={x} position={[x, 0, 4.5]}>
      <mesh material={creamMat} castShadow position={[0, 2.8, 0]}><cylinderGeometry args={[0.21, 0.24, 5.6, 16]} /></mesh>
      <mesh material={tealMat} position={[0, 1.15, 0]}><cylinderGeometry args={[0.255, 0.255, 0.34, 16]} /></mesh>
      <mesh material={tealMat} position={[0, 4.55, 0]}><cylinderGeometry args={[0.255, 0.255, 0.34, 16]} /></mesh>
    </group>
  ))}
  {/* lampu gantung + bunting atrium */}
  {([-3.2, -1.1, 1.1, 3.2] as number[]).map((x) => (
    <group key={x} position={[x, 0, 5.6]}>
      <mesh material={darkMat} position={[0, 5.55, 0]}><cylinderGeometry args={[0.018, 0.018, 1.1, 6]} /></mesh>
      <mesh material={tealDMat} position={[0, 4.95, 0]}><coneGeometry args={[0.30, 0.30, 18]} /></mesh>
      <mesh material={bulbMat} position={[0, 4.80, 0]}><sphereGeometry args={[0.13, 16, 12]} /></mesh>
    </group>
  ))}
  {Array.from({length: 13}, (_, i) => {
    const x = -3.9 + i * 0.65, y = 5.35 - 0.35 * Math.sin((i / 12) * Math.PI);
    return (
      <mesh key={i} material={shopMats[i % shopMats.length]} position={[x, y, 5.0]}
        rotation={[0, 0, Math.PI]}><coneGeometry args={[0.17, 0.36, 3]} /></mesh>
    );
  })}
  {/* pot tanaman lantai bawah */}
  {([[-3.55, 6.9], [3.9, 7.15]] as [number, number][]).map(([x, z], i) => (
    <group key={i} position={[x, 0, z]}>
      <mesh material={potMat} castShadow position={[0, 0.24, 0]}><cylinderGeometry args={[0.27, 0.19, 0.48, 14]} /></mesh>
      <mesh material={leafMat} castShadow position={[0, 0.78, 0]} scale={[1.15, 1.0, 1]}>
        <sphereGeometry args={[0.42, 18, 14]} /></mesh>
      <mesh material={leafMat} position={[0.26, 1.05, 0.05]}><sphereGeometry args={[0.27, 14, 10]} /></mesh>
    </group>
  ))}
</>);

export const SetBefore: React.FC<P> = () => (<Mall />);

export const SetAfter: React.FC<P> = ({f, st}) => {
  const ps = propState(f);
  const arza = st.people[0].p;
  const signScale = 1 + 0.07 * ps.signPulse;
  return (<>
    {/* eskalator BENAR belakang (naik) lalu SALAH depan (turun) */}
    <Escalator z={Z_BENAR} phase={ps.stepBenar} up panel={greenMat} panelD={greenDMat}
      chev={greenMat} chevYOff={0.44} railH={0.85} yOff={0.45} />
    <Escalator z={Z_SALAH} phase={ps.stepSalah} up={false} panel={tealMat} panelD={tealDMat}
      chev={redMat} chevYOff={-0.55} railH={0.62} />
    {/* papan arah: merah panah turun / hijau panah naik, sejak hook */}
    <group position={[SIGN[0], 0, SIGN[2]]}>
      <mesh material={darkMat} position={[0, 0.55, 0]}><cylinderGeometry args={[0.045, 0.055, 1.1, 10]} /></mesh>
      <mesh material={darkMat} position={[0, 0.04, 0]}><cylinderGeometry args={[0.24, 0.28, 0.08, 16]} /></mesh>
      <group position={[0, SIGN[1], 0]} scale={[signScale, signScale, 1]}>
        <mesh material={whiteMat} castShadow><boxGeometry args={[1.18, 0.88, 0.09]} /></mesh>
        <mesh material={redMat} position={[-0.29, 0, 0.055]}><boxGeometry args={[0.52, 0.74, 0.04]} /></mesh>
        <mesh material={greenMat} position={[0.29, 0, 0.055]}><boxGeometry args={[0.52, 0.74, 0.04]} /></mesh>
        <Arrow pos={[-0.29, 0.02, 0.11]} rotZ={-Math.PI / 2} scale={1.15} mat={whiteMat} />
        <Arrow pos={[0.29, -0.02, 0.11]} rotZ={Math.PI / 2} scale={1.15} mat={whiteMat} />
        {ps.signPulse > 0.05 && (
          <mesh material={goldMat} position={[0, 0, -0.02]} scale={[1.08, 1.12, 1]}>
            <boxGeometry args={[1.24, 0.94, 0.04]} /></mesh>
        )}
      </group>
    </group>
    {/* garis gerak lari di tempat di belakang Arza */}
    {ps.runK > 0.02 && Array.from({length: 3}, (_, i) => {
      const wob = 0.5 + 0.5 * Math.sin(f * 0.9 + i * 1.7);
      return (
        <mesh key={i} material={whiteMat}
          position={[arza[0] - 0.52 - 0.14 * wob, arza[1] + 0.38 + i * 0.22, arza[2] + 0.58]}>
          <boxGeometry args={[(0.36 + 0.28 * wob) * ps.runK, 0.05, 0.03]} /></mesh>
      );
    })}
    {/* kilau payoff di lantai atas */}
    {ps.sparkleK > 0.02 && Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <mesh key={i} material={goldMat}
          position={[2.5 + Math.cos(a) * 1.0, UPPER_Y + 1.15 + Math.sin(a) * 0.42, 6.15]}
          rotation={[0, 0, a]} scale={[ps.sparkleK, ps.sparkleK, ps.sparkleK]}>
          <octahedronGeometry args={[0.09]} /></mesh>
      );
    })}
  </>);
};

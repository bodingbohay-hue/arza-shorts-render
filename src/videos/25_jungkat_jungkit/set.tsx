// SET: "Jungkat-Jungkitnya Nggak Mau Turun!". Lapangan sore
// keemasan (set custom, beda dari depan toko perkakas sore 24/
// dalam toko pagi 23/bakery sore 22/taman siang 21): rumput
// hijau-keemasan bergaris, petak tanah di bawah jungkat-jungkit,
// pagar kayu + papan LAPANGAN, pohon kiri-kanan, bukit + matahari
// sore, tumpukan karung pasir timur. Jungkat-jungkit kayu besar:
// papan 3,3 m berputar di titik tumpu tengah, kursi + pegangan di
// kedua ujung. AUDIO.voice null (PROOF tahap 1: narasi Rehan
// BELUM dibuat, WORDS timing rencana di timeline.ts).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, PIVOT_Y, PIVOT_Z, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-jungkat-jungkit.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const grassMat = lookToon({color: '#7fae56'});
const grassDMat = lookToon({color: '#6f9c4a'});
const dirtMat = lookToon({color: '#c9a06b'});
const dirtDMat = lookToon({color: '#b28a55'});
const woodMat = lookToon({color: '#9a683c'});
const woodDMat = lookToon({color: '#75502c'});
const plankMat = lookToon({color: '#c98d4e'});
const plankDMat = lookToon({color: '#a9713a'});
const seatLMat = lookToon({color: '#c94f42'});
const seatRMat = lookToon({color: '#3e7ea6'});
const steelMat = lookToon({color: '#4c7a7a'});
const steelDMat = lookToon({color: '#38605f'});
const leafMat = lookToon({color: '#5f8f46'});
const leafDMat = lookToon({color: '#4c7838'});
const hillMat = lookToon({color: '#8aa86b'});
const sackMat = lookToon({color: '#d9ba82'});
const sackDMat = lookToon({color: '#a37f47'});
const creamMat = lookToon({color: '#fbf3df'});
const cloudMat = new THREE.MeshBasicMaterial({color: '#fff3e0'});
const sunMat = new THREE.MeshBasicMaterial({color: '#ffd98f'});

function textTex(lines: string[], bg: string, fg: string, w = 1024, h = 256): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 ${h * 0.46}px "Archivo Black", Impact, sans-serif`;
  lines.forEach((t, i) => g.fillText(t, w / 2, h * (i + 1) / (lines.length + 1) + 4));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** karung pasir goni: badan membulat + ikatan atas + tambalan. Origin tengah. */
const Sack: React.FC<{pos: [number, number, number]; rotZ?: number; scale?: number}> =
  ({pos, rotZ = 0, scale = 1}) => (
  <group position={pos} rotation={[0, 0, rotZ]} scale={[scale, scale, scale]}>
    <mesh material={sackMat} castShadow scale={[0.62, 0.5, 0.55]}>
      <sphereGeometry args={[0.5, 18, 14]} /></mesh>
    <mesh material={sackDMat} position={[0, -0.02, 0.24]}><boxGeometry args={[0.4, 0.09, 0.05]} /></mesh>
    <mesh material={sackDMat} position={[0.08, 0.05, 0.25]} rotation={[0, 0, 0.2]}>
      <boxGeometry args={[0.16, 0.14, 0.03]} /></mesh>
    <mesh material={sackDMat} position={[0, 0.26, 0]}><cylinderGeometry args={[0.09, 0.13, 0.12, 12]} /></mesh>
    <mesh material={sackMat} position={[0, 0.35, 0]} scale={[1, 0.75, 1]}>
      <sphereGeometry args={[0.1, 12, 10]} /></mesh>
  </group>
);

const Tree: React.FC<{cx: number; s?: number}> = ({cx, s = 1}) => (
  <group position={[cx, 0, 4.55]} scale={[s, s, s]}>
    <mesh material={woodDMat} castShadow position={[0, 1.15, 0]}>
      <cylinderGeometry args={[0.13, 0.19, 2.3, 10]} /></mesh>
    <mesh material={leafDMat} castShadow position={[0, 2.75, 0]} scale={[1.15, 0.95, 1]}>
      <sphereGeometry args={[0.95, 18, 14]} /></mesh>
    <mesh material={leafMat} castShadow position={[-0.62, 2.35, 0.15]} scale={[1, 0.85, 1]}>
      <sphereGeometry args={[0.62, 16, 12]} /></mesh>
    <mesh material={leafMat} castShadow position={[0.62, 2.42, 0.1]} scale={[1, 0.85, 1]}>
      <sphereGeometry args={[0.66, 16, 12]} /></mesh>
  </group>
);

const Lapangan: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['LAPANGAN'], '#38605f', '#fbf3df'), []);
  return (<>
    {/* rumput bergaris + petak tanah di bawah jungkat-jungkit */}
    <mesh material={grassMat} receiveShadow position={[0, -0.03, 6.2]}>
      <boxGeometry args={[16, 0.06, 8]} /></mesh>
    {[-6.3, -4.9, -3.5, -2.1, -0.7, 0.7, 2.1, 3.5, 4.9, 6.3].map((x, i) => (
      <mesh key={x} material={i % 2 ? grassDMat : grassMat} position={[x, 0.004, 6.2]}>
        <boxGeometry args={[1.4, 0.008, 8]} /></mesh>
    ))}
    <mesh material={dirtMat} receiveShadow position={[0, 0.012, PIVOT_Z]} scale={[2.35, 1, 1.05]}>
      <cylinderGeometry args={[1, 1, 0.025, 36]} /></mesh>
    <mesh material={dirtDMat} position={[0, 0.02, PIVOT_Z]} scale={[1.9, 1, 0.8]}>
      <cylinderGeometry args={[1, 1, 0.012, 36]} /></mesh>
    {/* bukit jauh + matahari sore + awan */}
    <mesh material={hillMat} position={[-4.6, -0.4, 2.7]} scale={[1.5, 0.55, 0.6]}>
      <sphereGeometry args={[2.2, 24, 16]} /></mesh>
    <mesh material={hillMat} position={[4.8, -0.55, 2.7]} scale={[1.6, 0.5, 0.6]}>
      <sphereGeometry args={[2.3, 24, 16]} /></mesh>
    <mesh material={sunMat} position={[-3.3, 2.95, 3.1]}><circleGeometry args={[0.42, 32]} /></mesh>
    {[[-1.6, 3.45], [2.4, 3.65]].map(([x, y]) => (
      <group key={x} position={[x, y, 3.05]}>
        <mesh material={cloudMat} scale={[1.5, 0.42, 0.4]}><sphereGeometry args={[0.5, 18, 12]} /></mesh>
        <mesh material={cloudMat} position={[0.45, 0.1, 0]} scale={[1.1, 0.4, 0.4]}>
          <sphereGeometry args={[0.42, 18, 12]} /></mesh>
      </group>
    ))}
    {/* pagar kayu utara */}
    <group position={[0, 0, 3.9]}>
      {[-5.5, -4.4, -3.3, -2.2, -1.1, 0, 1.1, 2.2, 3.3, 4.4, 5.5].map((x) => (
        <mesh key={x} material={woodMat} castShadow position={[x, 0.55, 0]}>
          <boxGeometry args={[0.14, 1.1, 0.09]} /></mesh>
      ))}
      {[0.32, 0.78].map((y) => (
        <mesh key={y} material={woodDMat} position={[0, y, 0.07]}>
          <boxGeometry args={[11.4, 0.13, 0.05]} /></mesh>
      ))}
      {[-4.95, -3.85, -2.75, -1.65, -0.55, 0.55, 1.65, 2.75, 3.85, 4.95].map((x) => (
        <mesh key={x} material={plankDMat} position={[x, 0.5, -0.03]}>
          <boxGeometry args={[0.09, 1.0, 0.05]} /></mesh>
      ))}
    </group>
    {/* papan LAPANGAN barat di atas pagar */}
    <group position={[-1.8, 0, 3.95]}>
      {[-0.52, 0.52].map((x) => (
        <mesh key={x} material={woodDMat} position={[x, 0.85, 0]}>
          <boxGeometry args={[0.09, 1.7, 0.09]} /></mesh>
      ))}
      <mesh material={steelDMat} position={[0, 1.38, 0]}><boxGeometry args={[1.35, 0.46, 0.07]} /></mesh>
      <mesh position={[0, 1.38, 0.045]}><planeGeometry args={[1.27, 0.38]} />
        <meshBasicMaterial map={signTex} /></mesh>
    </group>
    <Tree cx={-3.55} />
    <Tree cx={3.55} s={1.12} />
    {/* semak + bunga sepanjang pagar */}
    {[-2.9, -1.5, 0.2, 1.7, 2.95].map((x, i) => (
      <mesh key={x} material={i % 2 ? leafMat : leafDMat} castShadow
        position={[x, 0.3, 4.35]} scale={[1.25, 0.72, 0.9]}>
        <sphereGeometry args={[0.42, 16, 12]} /></mesh>
    ))}
    {[-2.2, -0.8, 0.9, 2.3].map((x) => (
      <mesh key={x} material={creamMat} position={[x, 0.16, 4.62]}>
        <sphereGeometry args={[0.07, 10, 8]} /></mesh>
    ))}
    {/* tumpukan karung pasir timur + ember */}
    <Sack pos={[2.52, 0.24, 5.72]} rotZ={0.1} />
    <Sack pos={[2.98, 0.24, 6.08]} rotZ={-0.12} />
    <Sack pos={[2.74, 0.64, 5.9]} rotZ={0.05} scale={0.92} />
    <group position={[2.28, 0, 6.72]}>
      <mesh material={seatRMat} castShadow position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.19, 0.14, 0.34, 16]} /></mesh>
      <mesh material={dirtMat} position={[0, 0.35, 0]} scale={[1, 0.35, 1]}>
        <sphereGeometry args={[0.16, 14, 10]} /></mesh>
    </group>
    {/* bola barat di rumput */}
    <group position={[-2.55, 0.19, 6.62]}>
      <mesh material={seatLMat} castShadow><sphereGeometry args={[0.19, 20, 16]} /></mesh>
      <mesh material={creamMat} rotation={[0.5, 0, 0.4]}>
        <torusGeometry args={[0.185, 0.035, 10, 28]} /></mesh>
    </group>
  </>);
};

export const SetBefore: React.FC<P> = () => (<Lapangan />);

/** jungkat-jungkit: rangka titik tumpu + papan berputar + kursi/pegangan */
const Seesaw: React.FC<{tilt: number}> = ({tilt}) => (<>
  {/* rangka A titik tumpu tengah */}
  <group position={[0, 0, PIVOT_Z]}>
    {[-0.3, 0.3].map((x) => (
      <mesh key={x} material={steelMat} castShadow position={[x, 0.42, 0]}
        rotation={[0, 0, x > 0 ? 0.36 : -0.36]}>
        <boxGeometry args={[0.11, 0.95, 0.34]} /></mesh>
    ))}
    {[-0.46, 0.46].map((x) => (
      <mesh key={x} material={steelDMat} position={[x, 0.05, 0]}>
        <boxGeometry args={[0.34, 0.1, 0.52]} /></mesh>
    ))}
    <mesh material={steelDMat} position={[0, PIVOT_Y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.075, 0.075, 0.56, 16]} /></mesh>
    {[-0.3, 0.3].map((z) => (
      <mesh key={z} material={woodDMat} position={[0, PIVOT_Y, z]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.05, 16]} /></mesh>
    ))}
  </group>
  {/* papan kayu berputar di titik tumpu */}
  <group position={[0, PIVOT_Y, PIVOT_Z]} rotation={[0, 0, -tilt]}>
    <mesh material={plankMat} castShadow receiveShadow>
      <boxGeometry args={[3.3, 0.09, 0.44]} /></mesh>
    <mesh material={plankDMat} position={[0, -0.065, 0]}>
      <boxGeometry args={[3.3, 0.04, 0.36]} /></mesh>
    {[-1.45, -0.75, 0, 0.75, 1.45].map((x) => (
      <mesh key={x} material={plankDMat} position={[x, 0.048, 0]}>
        <boxGeometry args={[0.05, 0.008, 0.44]} /></mesh>
    ))}
    {/* kursi ujung kiri merah (Arza) + kanan biru (Amira) */}
    <mesh material={seatLMat} castShadow position={[-1.32, 0.075, 0]}>
      <boxGeometry args={[0.54, 0.06, 0.5]} /></mesh>
    <mesh material={seatRMat} castShadow position={[1.32, 0.075, 0]}>
      <boxGeometry args={[0.54, 0.06, 0.5]} /></mesh>
    {/* pegangan menghadap tengah di depan tiap kursi */}
    {[-0.95, 1.05].map((x) => (
      <group key={x} position={[x, 0, 0]}>
        {[-0.17, 0.17].map((z) => (
          <mesh key={z} material={steelDMat} position={[0, 0.2, z]}>
            <cylinderGeometry args={[0.032, 0.032, 0.34, 10]} /></mesh>
        ))}
        <mesh material={steelMat} position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.44, 12]} /></mesh>
      </group>
    ))}
    {/* ujung papan membulat warna kursi */}
    <mesh material={seatLMat} position={[-1.66, 0, 0]} scale={[0.5, 1, 1]}>
      <sphereGeometry args={[0.11, 14, 10]} /></mesh>
    <mesh material={seatRMat} position={[1.66, 0, 0]} scale={[0.5, 1, 1]}>
      <sphereGeometry args={[0.11, 14, 10]} /></mesh>
  </group>
</>);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <Seesaw tilt={ps.tilt} />
    <Sack pos={ps.sack.pos} rotZ={ps.sack.rotZ} scale={0.85} />
  </>);
};

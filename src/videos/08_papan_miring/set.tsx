// SET: "Papan yang Miring". Props: papan tulis kapur berkaki kiri pintu
// (miring+tercoret beat1-5, tegak tercoret 6, bersih 7, ROTI SEGAR rapi 8-11),
// 1 kapur putih, 1 kain lembut, rak kecil samping pintu.
// Posisi/keadaan semua prop dari stage.propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final 58,000 dtk (public/narasi-papan-miring.mp3), tersambung 2026-12-09.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {propState, BOARD, type Stage, type V3, type BoardText} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-papan-miring.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const woodMat = lookToon({color: '#7a5230'});
const woodDMat = lookToon({color: '#5d3d22'});
const chalkMat = new THREE.MeshBasicMaterial({color: '#ffffff'});
const clothMat = lookToon({color: '#a8c8e0'});
const clothDMat = lookToon({color: '#7fa8c8'});

// --- tekstur permukaan papan per keadaan (canvas, di-cache) ---
const texCache = new Map<string, THREE.CanvasTexture>();
function boardTexture(text: BoardText, letters: number): THREE.CanvasTexture {
  const key = text + ':' + letters;
  const hit = texCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 624;
  const x = c.getContext('2d')!;
  x.fillStyle = '#2e3b34'; x.fillRect(0, 0, 512, 624);
  // debu kapur samar
  x.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 26; i++) x.fillRect((i * 173) % 512, (i * 211) % 624, 90, 26);
  const drawLine = (s: string, y: number, alpha: number, dx = 0) => {
    x.font = '900 118px Arial, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = `rgba(250,250,240,${alpha})`;
    x.fillText(s, 256 + dx, y);
  };
  if (text === 'neat' || text === 'smeared') {
    drawLine('ROTI', 205, 0.95);
    drawLine('SEGAR', 365, 0.95);
    x.strokeStyle = 'rgba(250,250,240,0.8)'; x.lineWidth = 7;
    x.beginPath(); x.moveTo(110, 472); x.lineTo(402, 472); x.stroke();
  }
  if (text === 'partial') {
    drawLine('ROTI'.slice(0, Math.min(letters, 4)), 205, 0.95);
    if (letters > 4) drawLine('SEGAR'.slice(0, letters - 4), 365, 0.95);
  }
  if (text === 'smeared') {
    // usapan telapak tangan: salinan bergeser + coretan horizontal
    drawLine('ROTI', 205, 0.35, 34);
    drawLine('SEGAR', 365, 0.35, -30);
    for (let i = 0; i < 15; i++) {
      x.fillStyle = `rgba(245,245,235,${0.16 + (i % 4) * 0.07})`;
      const y = 140 + i * 26;
      x.fillRect(52 + (i % 5) * 22, y, 380 - (i % 3) * 60, 13);
    }
    x.fillStyle = 'rgba(46,59,52,0.45)';
    for (let i = 0; i < 9; i++) x.fillRect(70 + (i % 4) * 40, 155 + i * 38, 300, 10);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

/** papan kapur berkaki: panel berbingkai kayu, kaki depan, kaki belakang A-frame, tepi bawah */
const ChalkBoard: React.FC<{tilt: number; text: BoardText; letters: number}> = ({tilt, text, letters}) => (
  <group position={[BOARD[0], 0, BOARD[1]]} rotation={[0, 0, tilt]}>
    {/* panel + permukaan tulis */}
    <mesh position={[0, 0.98, 0]} material={woodDMat} castShadow><boxGeometry args={[0.92, 1.12, 0.05]} /></mesh>
    <mesh position={[0, 0.98, 0.028]}>
      <planeGeometry args={[0.8, 0.98]} />
      <meshBasicMaterial map={boardTexture(text, letters)} />
    </mesh>
    {/* bingkai */}
    <mesh position={[0, 1.56, 0.01]} material={woodMat} castShadow><boxGeometry args={[0.98, 0.07, 0.07]} /></mesh>
    <mesh position={[0, 0.4, 0.01]} material={woodMat} castShadow><boxGeometry args={[0.98, 0.07, 0.07]} /></mesh>
    <mesh position={[-0.48, 0.98, 0.01]} material={woodMat} castShadow><boxGeometry args={[0.07, 1.2, 0.07]} /></mesh>
    <mesh position={[0.48, 0.98, 0.01]} material={woodMat} castShadow><boxGeometry args={[0.07, 1.2, 0.07]} /></mesh>
    {/* tepi bawah (tempat kapur+kain) */}
    <mesh position={[0, 0.47, 0.1]} material={woodMat} castShadow><boxGeometry args={[0.9, 0.04, 0.16]} /></mesh>
    {/* kaki depan */}
    <mesh position={[-0.4, 0.2, 0.02]} material={woodDMat} castShadow><boxGeometry args={[0.07, 0.42, 0.07]} /></mesh>
    <mesh position={[0.4, 0.2, 0.02]} material={woodDMat} castShadow><boxGeometry args={[0.07, 0.42, 0.07]} /></mesh>
    {/* kaki belakang A-frame */}
    <mesh position={[-0.4, 0.42, -0.24]} rotation={[0.42, 0, 0]} material={woodDMat} castShadow><boxGeometry args={[0.07, 0.95, 0.07]} /></mesh>
    <mesh position={[0.4, 0.42, -0.24]} rotation={[0.42, 0, 0]} material={woodDMat} castShadow><boxGeometry args={[0.07, 0.95, 0.07]} /></mesh>
  </group>
);

/** rak kecil samping pintu (asal kapur+kain beat1-4) */
const Shelf: React.FC = () => (
  <group position={[0.85, 0, 4.55]}>
    <mesh position={[0, 0.94, 0]} material={woodMat} castShadow><boxGeometry args={[0.55, 0.05, 0.34]} /></mesh>
    <mesh position={[-0.23, 0.46, 0]} material={woodDMat} castShadow><boxGeometry args={[0.06, 0.92, 0.3]} /></mesh>
    <mesh position={[0.23, 0.46, 0]} material={woodDMat} castShadow><boxGeometry args={[0.06, 0.92, 0.3]} /></mesh>
    <mesh position={[0, 0.3, 0]} material={woodMat}><boxGeometry args={[0.5, 0.04, 0.3]} /></mesh>
  </group>
);

const Chalk: React.FC<{pos: V3}> = ({pos}) => (
  <mesh position={pos} rotation={[Math.PI / 2, 0, 0.5]} material={chalkMat} castShadow>
    <cylinderGeometry args={[0.022, 0.022, 0.13, 10]} />
  </mesh>
);

const Cloth: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos} rotation={[0, 0.3, 0]}>
    <mesh material={clothMat} castShadow><boxGeometry args={[0.24, 0.06, 0.19]} /></mesh>
    <mesh position={[0, 0.045, 0]} material={clothDMat}><boxGeometry args={[0.2, 0.035, 0.15]} /></mesh>
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <Shelf />
    <ChalkBoard tilt={ps.tilt} text={ps.text} letters={ps.letters} />
    <Chalk pos={ps.chalk} />
    <Cloth pos={ps.cloth} />
  </>);
};

// SET: "Satu Kaleng Jatuh, Semua Ikut Roboh!". Dalam toko pagi
// (set custom interior, beda dari bakery sore 22/taman 21/workshop
// 20/halte 19): dinding mint pucat, papan TOKO PAGI terbaca, rak
// dinding penuh kaleng statis, lampu gantung, lantai ubin krem,
// counter panjang tengah (menara kaleng barat, barisan 13 kaleng
// domino warna-warni, kaleng raksasa display timur), krat kayu +
// karung beras sisi lorong. AUDIO.voice null: narasi Rehan belum
// generate (rute website ElevenLabs via parent).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, type Stage, type V3, type CanState} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-kaleng-domino.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#cfe3d4'});
const wallDMat = lookToon({color: '#a9c6ae'});
const trimMat = lookToon({color: '#2e6e5e'});
const woodMat = lookToon({color: '#9a683c'});
const woodDMat = lookToon({color: '#75502c'});
const floorMat = lookToon({color: '#e6dcc4'});
const floorDMat = lookToon({color: '#cbbd9c'});
const counterMat = lookToon({color: '#3f7d8c'});
const counterDMat = lookToon({color: '#2f5f6b'});
const creamMat = lookToon({color: '#fbf3df'});
const steelMat = lookToon({color: '#c8ccd0'});
const steelDMat = lookToon({color: '#9aa0a4'});
const ironMat = lookToon({color: '#4c443e'});
const sackMat = lookToon({color: '#e8dcc2'});
const leafMat = lookToon({color: '#7d9b57'});
const terraMat = lookToon({color: '#c96f4a'});
const paneMat = new THREE.MeshBasicMaterial({color: '#ffe9a8'});
const CAN_COLS = ['#d64541', '#1f9e8f', '#f08c2e', '#3a6fd8', '#58a83c', '#b84fd8'];
const canMats = CAN_COLS.map((c) => lookToon({color: c}));
const giantMat = lookToon({color: '#d64541'});
const giantBandMat = lookToon({color: '#f7c948'});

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

/** kaleng: badan warna + pita label krem + tutup/bawah perak. Origin tengah. */
const Can: React.FC<{s: CanState; ci: number; r?: number; h?: number}> = ({s, ci, r = 0.11, h = 0.32}) => {
  if (s.scale < 0.02) return null;
  const mat = canMats[ci % canMats.length];
  return (
    <group position={s.pos} rotation={[0, 0, s.rotZ]} scale={[s.scale, s.scale, s.scale]}>
      <mesh material={mat} castShadow><cylinderGeometry args={[r, r, h, 20]} /></mesh>
      <mesh material={creamMat}><cylinderGeometry args={[r * 1.015, r * 1.015, h * 0.42, 20, 1, true]} /></mesh>
      <mesh material={steelMat} position={[0, h / 2, 0]}><cylinderGeometry args={[r * 0.92, r * 0.92, 0.018, 20]} /></mesh>
      <mesh material={steelDMat} position={[0, -h / 2, 0]}><cylinderGeometry args={[r * 0.92, r * 0.92, 0.018, 20]} /></mesh>
      <mesh material={mat} position={[0, 0, r * 1.02]}><circleGeometry args={[r * 0.42, 16]} /></mesh>
    </group>
  );
};

/** kaleng raksasa display: label kuning tulisan RAKSASA */
const GiantCan: React.FC<{s: CanState}> = ({s}) => {
  const tex = React.useMemo(() => textTex(['RAKSASA'], '#f7c948', '#b8452f', 1024, 320), []);
  return (
    <group position={s.pos} rotation={[0, 0, s.rotZ]}>
      <mesh material={giantMat} castShadow><cylinderGeometry args={[0.34, 0.34, 0.9, 28]} /></mesh>
      <mesh material={giantBandMat}><cylinderGeometry args={[0.346, 0.346, 0.4, 28, 1, true]} /></mesh>
      <mesh material={steelMat} position={[0, 0.45, 0]}><cylinderGeometry args={[0.31, 0.31, 0.03, 28]} /></mesh>
      <mesh material={steelDMat} position={[0, -0.45, 0]}><cylinderGeometry args={[0.31, 0.31, 0.03, 28]} /></mesh>
      <mesh position={[0, 0, 0.348]}><planeGeometry args={[0.56, 0.18]} />
        <meshBasicMaterial map={tex} transparent /></mesh>
    </group>
  );
};

/** rak dinding statis penuh kaleng kecil dua sisi papan */
const WallShelves: React.FC = () => (<>
  {[-3.35, 3.35].map((cx) => (
    <group key={cx} position={[cx, 0, 4.52]}>
      <mesh material={woodDMat} position={[0, 1.75, 0]}><boxGeometry args={[2.5, 3.1, 0.1]} /></mesh>
      {[0.72, 1.42, 2.12, 2.82].map((y, si) => (
        <React.Fragment key={y}>
          <mesh material={woodMat} position={[0, y - 0.2, 0.16]}><boxGeometry args={[2.36, 0.06, 0.34]} /></mesh>
          {[-1.0, -0.66, -0.32, 0.02, 0.36, 0.7, 1.02].map((dx, i) => (
            <Can key={dx} ci={i + si * 2 + (cx > 0 ? 3 : 0)} r={0.1} h={0.3}
              s={{pos: [dx, y, 0.16], rotZ: 0, scale: 1}} />
          ))}
        </React.Fragment>
      ))}
    </group>
  ))}
</>);

const Interior: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['TOKO PAGI'], '#2e6e5e', '#fbf3df'), []);
  return (<>
    {/* lantai ubin krem + garis ubin */}
    <mesh material={floorMat} receiveShadow position={[0, -0.03, 7.2]}><boxGeometry args={[14, 0.06, 6.4]} /></mesh>
    {[-5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5].map((x) => (
      <mesh key={x} material={floorDMat} position={[x, 0.004, 7.2]}><boxGeometry args={[0.04, 0.008, 6.4]} /></mesh>
    ))}
    {[5.2, 6.5, 7.8, 9.1].map((z) => (
      <mesh key={z} material={floorDMat} position={[0, 0.004, z]}><boxGeometry args={[14, 0.008, 0.04]} /></mesh>
    ))}
    {/* dinding belakang mint + lis hijau tua */}
    <mesh material={wallMat} receiveShadow position={[0, 2.3, 4.25]}><boxGeometry args={[14, 4.6, 0.26]} /></mesh>
    <mesh material={trimMat} position={[0, 4.05, 4.42]}><boxGeometry args={[14, 0.3, 0.1]} /></mesh>
    <mesh material={wallDMat} position={[0, 0.28, 4.42]}><boxGeometry args={[14, 0.56, 0.08]} /></mesh>
    {/* papan TOKO PAGI utuh tengah-atas */}
    <mesh material={trimMat} position={[0, 3.42, 4.44]}><boxGeometry args={[3.4, 0.72, 0.08]} /></mesh>
    <mesh position={[0, 3.42, 4.49]}><planeGeometry args={[3.28, 0.62]} /><meshBasicMaterial map={signTex} /></mesh>
    {/* jendela pagi kiri-kanan papan: cahaya matahari masuk */}
    {[-2.15, 2.15].map((x) => (
      <group key={x} position={[x, 3.42, 4.42]}>
        <mesh material={woodDMat}><boxGeometry args={[0.95, 0.95, 0.07]} /></mesh>
        <mesh material={paneMat} position={[0, 0, 0.045]}><planeGeometry args={[0.8, 0.8]} /></mesh>
        <mesh material={woodDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.05, 0.8, 0.02]} /></mesh>
        <mesh material={woodDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.8, 0.05, 0.02]} /></mesh>
      </group>
    ))}
    <WallShelves />
    {/* lampu gantung lorong */}
    {[-2.2, 2.2].map((x) => (
      <group key={x} position={[x, 0, 6.1]}>
        <mesh material={ironMat} position={[0, 3.9, 0]}><cylinderGeometry args={[0.02, 0.02, 1.1, 8]} /></mesh>
        <mesh material={trimMat} position={[0, 3.32, 0]}><cylinderGeometry args={[0.09, 0.3, 0.26, 18, 1, true]} /></mesh>
        <mesh position={[0, 3.2, 0]}><sphereGeometry args={[0.11, 14, 10]} />
          <meshBasicMaterial color="#ffdf9e" /></mesh>
      </group>
    ))}
    {/* krat kayu + karung beras ujung lorong barat */}
    <group position={[-3.85, 0, 6.15]}>
      <mesh material={woodMat} castShadow position={[0, 0.3, 0]}><boxGeometry args={[0.85, 0.6, 0.7]} /></mesh>
      {[-0.14, 0.14].map((y) => (
        <mesh key={y} material={woodDMat} position={[0, 0.3 + y, 0.36]}><boxGeometry args={[0.85, 0.09, 0.03]} /></mesh>
      ))}
      <Can ci={1} s={{pos: [-0.2, 0.76, 0], rotZ: 0, scale: 1}} />
      <Can ci={3} s={{pos: [0.14, 0.76, 0.1], rotZ: 0, scale: 1}} />
      <group position={[0.42, 0.28, 0.08]}>
        <mesh material={sackMat} castShadow scale={[1, 1.2, 0.85]}><sphereGeometry args={[0.24, 14, 11]} /></mesh>
        <mesh material={creamMat} position={[0, 0.36, 0]}><cylinderGeometry args={[0.14, 0.18, 0.12, 12]} /></mesh>
      </group>
    </group>
    {/* pot tanaman + krat kaleng ujung lorong timur */}
    <group position={[3.55, 0, 6.3]}>
      <mesh material={terraMat} castShadow position={[-0.55, 0.26, 0]}>
        <cylinderGeometry args={[0.3, 0.23, 0.52, 14]} /></mesh>
      <mesh material={leafMat} castShadow position={[-0.55, 0.72, 0]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.36, 14, 10]} /></mesh>
      <mesh material={woodMat} castShadow position={[0.35, 0.3, 0]}><boxGeometry args={[0.85, 0.6, 0.7]} /></mesh>
      {[-0.14, 0.14].map((y) => (
        <mesh key={y} material={woodDMat} position={[0.35, 0.3 + y, 0.36]}><boxGeometry args={[0.85, 0.09, 0.03]} /></mesh>
      ))}
      <Can ci={0} s={{pos: [0.18, 0.76, 0], rotZ: 0, scale: 1}} />
      <Can ci={4} s={{pos: [0.52, 0.76, 0.08], rotZ: 0, scale: 1}} />
    </group>
  </>);
};

export const SetBefore: React.FC<P> = () => (<Interior />);

/** counter panjang tengah + panel depan + label harga */
const Counter: React.FC = () => (<>
  <group position={[0, 0, 5.75]}>
    <mesh material={counterMat} castShadow receiveShadow position={[0, 0.46, 0]}>
      <boxGeometry args={[5.5, 0.92, 0.66]} /></mesh>
    <mesh material={creamMat} position={[0, 0.945, 0]}><boxGeometry args={[5.56, 0.05, 0.72]} /></mesh>
    <mesh material={counterDMat} position={[0, 0.08, 0.34]}><boxGeometry args={[5.5, 0.16, 0.03]} /></mesh>
    {[-2.2, -1.1, 0, 1.1, 2.2].map((x) => (
      <mesh key={x} material={counterDMat} position={[x, 0.5, 0.34]}><boxGeometry args={[0.92, 0.62, 0.025]} /></mesh>
    ))}
    {/* label harga kecil di tepi counter */}
    {[-1.95, -0.65, 0.65, 1.95].map((x, i) => (
      <group key={x} position={[x, 1.0, 0.38]} rotation={[-0.25, 0, 0]}>
        <mesh material={creamMat}><boxGeometry args={[0.3, 0.16, 0.015]} /></mesh>
        <mesh material={canMats[i % canMats.length]} position={[0, 0.03, 0.01]}>
          <boxGeometry args={[0.22, 0.05, 0.005]} /></mesh>
        <mesh material={ironMat} position={[0, -0.035, 0.01]}><boxGeometry args={[0.16, 0.035, 0.005]} /></mesh>
      </group>
    ))}
    {/* alas display kaleng raksasa timur */}
    <mesh material={woodMat} position={[2.48, 0.985, 0]}><cylinderGeometry args={[0.44, 0.48, 0.05, 24]} /></mesh>
  </group>
</>);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <Counter />
    {/* menara kaleng barat (atas meluncur hook) */}
    {ps.tower.map((s, i) => <Can key={`t${i}`} s={s} ci={i + 2} />)}
    {/* barisan 13 kaleng domino -> piramida */}
    {ps.cans.map((s, i) => <Can key={`c${i}`} s={s} ci={i} />)}
    {/* kaleng bergelinding di lantai lorong */}
    {ps.rollers.map((s, i) => (
      <group key={`r${i}`} position={s.pos} rotation={[Math.PI / 2, 0, 0]} scale={[s.scale, s.scale, s.scale]}>
        {s.scale > 0.02 && <>
          <mesh material={canMats[(i + 1) % canMats.length]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.32, 20]} /></mesh>
          <mesh material={creamMat}><cylinderGeometry args={[0.112, 0.112, 0.13, 20, 1, true]} /></mesh>
          <mesh material={steelMat} position={[0, 0.16, 0]}><cylinderGeometry args={[0.1, 0.1, 0.018, 20]} /></mesh>
        </>}
      </group>
    ))}
    <GiantCan s={ps.giant} />
  </>);
};

// SET: "Lantainya Licin, Arza Meluncur Terus!". Dalam toko
// pagi (set custom interior, beda dari malam 26/lapangan
// 25/perkakas 24/lorong kaleng mint 23): dinding peach krem,
// papan TOKO SERBA ADA, rak dinding utara, lantai keramik
// cyan MENGKILAP habis dipel (kilau putih diagonal + genangan
// + papan peringatan LICIN! terbaca frame 1), tepi kering
// utara matte, rak barang timur goyang, ember pel terbalik,
// tumpukan keset/kardus barat yang dihampar jadi jalur kasar
// merah/oranye/teal/ungu kontras lawan keramik.
// AUDIO.voice = track SFX+music bed (tanpa narasi); parent
// mux narasi Rehan via audio-stitch.py -> ganti file ini.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, KESET_X0, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'sfx-bed-lantai-licin.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#f3e2c7'});
const wallDMat = lookToon({color: '#e3c9a2'});
const trimMat = lookToon({color: '#14666b'});
const woodMat = lookToon({color: '#9a683c'});
const woodDMat = lookToon({color: '#75502c'});
const floorMat = lookToon({color: '#79bfd4'});
const floorDMat = lookToon({color: '#4f96ad'});
const dryMat = lookToon({color: '#d9c8a8'});
const creamMat = lookToon({color: '#fbf3df'});
const steelMat = lookToon({color: '#c8ccd0'});
const bucketMat = lookToon({color: '#1f7fa8'});
const bucketDMat = lookToon({color: '#16607f'});
const mopMat = lookToon({color: '#e8e2d2'});
const cardboardMat = lookToon({color: '#c99a5e'});
const cardboardDMat = lookToon({color: '#a87c44'});
const warnMat = lookToon({color: '#f08c2e'});
const paneMat = new THREE.MeshBasicMaterial({color: '#ffe9a8'});
const shineMat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.9, depthWrite: false});
const shine2Mat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.6, depthWrite: false});
const wetMat = new THREE.MeshBasicMaterial({color: '#2e86a3', transparent: true, opacity: 0.45, depthWrite: false});
const CAN_COLS = ['#d64541', '#1f9e8f', '#f08c2e', '#3a6fd8', '#58a83c', '#b84fd8'];
const canMats = CAN_COLS.map((c) => lookToon({color: c}));
const KESET_COLS = ['#d64541', '#f08c2e', '#1f9e8f', '#b84fd8', '#d64541'];
const kesetMats = KESET_COLS.map((c) => lookToon({color: c}));

function textTex(lines: string[], bg: string, fg: string, w = 1024, h = 256): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 ${h * 0.33}px "Archivo Black", Impact, sans-serif`;
  lines.forEach((t, i) => g.fillText(t, w / 2, h * (i + 1) / (lines.length + 1) + 4));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

const Can: React.FC<{pos: V3; ci: number; r?: number; h?: number; rotZ?: number}> =
  ({pos, ci, r = 0.1, h = 0.3, rotZ = 0}) => (
    <group position={pos} rotation={[0, 0, rotZ]}>
      <mesh material={canMats[ci % canMats.length]} castShadow>
        <cylinderGeometry args={[r, r, h, 18]} /></mesh>
      <mesh material={creamMat}><cylinderGeometry args={[r * 1.015, r * 1.015, h * 0.42, 18, 1, true]} /></mesh>
      <mesh material={steelMat} position={[0, h / 2, 0]}><cylinderGeometry args={[r * 0.92, r * 0.92, 0.018, 18]} /></mesh>
    </group>
  );

/** rak dinding utara statis (latar, bukan rak yang digoyang) */
const WallShelves: React.FC = () => (<>
  {[-2.9, -0.95, 0.95].map((cx, gi) => (
    <group key={cx} position={[cx, 0, 4.55]}>
      <mesh material={woodDMat} position={[0, 1.55, 0]}><boxGeometry args={[1.8, 2.7, 0.1]} /></mesh>
      {[0.62, 1.28, 1.94, 2.6].map((y, si) => (
        <React.Fragment key={y}>
          <mesh material={woodMat} position={[0, y - 0.19, 0.15]}><boxGeometry args={[1.68, 0.06, 0.32]} /></mesh>
          {[-0.66, -0.33, 0, 0.33, 0.66].map((dx, i) => (
            (i + si + gi) % 4 === 3
              ? <mesh key={dx} material={cardboardMat} castShadow position={[dx, y + 0.02, 0.15]}>
                  <boxGeometry args={[0.27, 0.34, 0.26]} /></mesh>
              : <Can key={dx} ci={i + si * 2 + gi} pos={[dx, y, 0.15]} />
          ))}
        </React.Fragment>
      ))}
    </group>
  ))}
</>);

const Interior: React.FC<{t: number}> = ({t}) => {
  const signTex = React.useMemo(() => textTex(['TOKO SERBA ADA'], '#14666b', '#fbf3df'), []);
  const warnTex = React.useMemo(() => textTex(['LICIN!'], '#f08c2e', '#ffffff', 512, 320), []);
  const sparkle = 0.5 + 0.5 * Math.sin(t * 3.1);
  return (<>
    {/* lantai keramik cyan mengkilap + garis ubin */}
    <mesh material={floorMat} receiveShadow position={[0, -0.03, 7.2]}><boxGeometry args={[14, 0.06, 6.4]} /></mesh>
    {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => (
      <mesh key={x} material={floorDMat} position={[x, 0.004, 7.2]}><boxGeometry args={[0.045, 0.008, 6.4]} /></mesh>
    ))}
    {[5.1, 6.0, 6.9, 7.8, 8.7].map((z) => (
      <mesh key={z} material={floorDMat} position={[0, 0.004, z]}><boxGeometry args={[14, 0.008, 0.045]} /></mesh>
    ))}
    {/* genangan basah habis dipel di jalur luncur tengah */}
    <mesh material={wetMat} position={[0.15, 0.009, 6.08]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.9, 0.52, 1]}>
      <circleGeometry args={[1.55, 36]} /></mesh>
    {/* kilau putih diagonal di lantai: terbaca licin frame 1 */}
    {[[-1.7, 6.25, 1.5], [-0.35, 5.95, 1.9], [1.0, 6.3, 1.6], [0.3, 6.62, 1.25], [-1.15, 6.68, 1.1]].map(([x, z, len], i) => (
      <mesh key={i} material={i % 2 ? shine2Mat : shineMat}
        position={[x + 0.05 * Math.sin(t * 1.7 + i * 2.1), 0.013, z]}
        rotation={[-Math.PI / 2, 0, 0.62]}>
        <planeGeometry args={[len, 0.24]} /></mesh>
    ))}
    {/* bintang kilau kecil berkilap di lantai basah */}
    {[[-0.9, 6.0], [0.55, 6.35], [1.35, 5.9], [-1.85, 6.35]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.03 + 0.012 * Math.sin(t * 4 + i * 1.9), z]}
        rotation={[-Math.PI / 2, 0, t * 0.9 + i]} scale={[0.7 + 0.45 * sparkle, 0.7 + 0.45 * sparkle, 1]}>
        <planeGeometry args={[0.2, 0.045]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.75} depthWrite={false} /></mesh>
    ))}
    {/* tepi kering utara matte (jalur lari Dira, belakang Arza) */}
    <mesh material={dryMat} position={[0, 0.006, 5.18]}><boxGeometry args={[14, 0.012, 0.62]} /></mesh>
    <mesh material={trimMat} position={[0, 0.01, 5.5]}><boxGeometry args={[14, 0.014, 0.05]} /></mesh>
    {/* dinding belakang peach + lis teal */}
    <mesh material={wallMat} receiveShadow position={[0, 2.3, 4.25]}><boxGeometry args={[14, 4.6, 0.26]} /></mesh>
    <mesh material={trimMat} position={[0, 4.05, 4.42]}><boxGeometry args={[14, 0.3, 0.1]} /></mesh>
    <mesh material={wallDMat} position={[0, 0.28, 4.42]}><boxGeometry args={[14, 0.56, 0.08]} /></mesh>
    {/* papan TOKO SERBA ADA utuh tengah-atas */}
    <mesh material={trimMat} position={[0, 3.42, 4.44]}><boxGeometry args={[3.0, 0.72, 0.08]} /></mesh>
    <mesh position={[0, 3.42, 4.49]}><planeGeometry args={[2.9, 0.62]} /><meshBasicMaterial map={signTex} /></mesh>
    {/* jendela pagi kiri-kanan papan */}
    {[-2.6, 2.6].map((x) => (
      <group key={x} position={[x, 3.42, 4.42]}>
        <mesh material={woodDMat}><boxGeometry args={[0.95, 0.95, 0.07]} /></mesh>
        <mesh material={paneMat} position={[0, 0, 0.045]}><planeGeometry args={[0.8, 0.8]} /></mesh>
        <mesh material={woodDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.05, 0.8, 0.02]} /></mesh>
        <mesh material={woodDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.8, 0.05, 0.02]} /></mesh>
      </group>
    ))}
    <WallShelves />
    {/* lampu gantung lorong */}
    {[-2.4, 2.4].map((x) => (
      <group key={x} position={[x, 0, 6.0]}>
        <mesh material={trimMat} position={[0, 3.9, 0]}><cylinderGeometry args={[0.02, 0.02, 1.1, 8]} /></mesh>
        <mesh material={trimMat} position={[0, 3.66, 0]}><cylinderGeometry args={[0.09, 0.3, 0.26, 18, 1, true]} /></mesh>
        <mesh position={[0, 3.54, 0]}><sphereGeometry args={[0.11, 14, 10]} />
          <meshBasicMaterial color="#ffdf9e" /></mesh>
      </group>
    ))}
    {/* papan peringatan LICIN! oranye dekat ember (hook terbaca) */}
    <group position={[0.12, 0, 6.95]} rotation={[0, 0.18, 0]}>
      <mesh material={warnMat} castShadow position={[0, 0.34, 0]} rotation={[-0.16, 0, 0]}>
        <boxGeometry args={[0.52, 0.62, 0.04]} /></mesh>
      <mesh position={[0, 0.36, 0.035]} rotation={[-0.16, 0, 0]}>
        <planeGeometry args={[0.46, 0.3]} /><meshBasicMaterial map={warnTex} /></mesh>
      <mesh material={warnMat} position={[0, 0.3, -0.17]} rotation={[0.34, 0, 0]}>
        <boxGeometry args={[0.52, 0.62, 0.04]} /></mesh>
    </group>
    {/* tumpukan keset + kardus barat (sumber jalur kasar) */}
    <group position={[-2.17, 0, 6.2]}>
      {KESET_COLS.slice(0, 4).map((_, i) => (
        <mesh key={i} material={kesetMats[i]} castShadow
          position={[0.02 * (i % 2), 0.05 + i * 0.085, 0]} rotation={[0, 0.06 * (i - 1.5), 0]}>
          <boxGeometry args={[0.52, 0.08, 0.44]} /></mesh>
      ))}
      <mesh material={cardboardMat} castShadow position={[0.05, 0.52, -0.02]} rotation={[0, -0.14, 0]}>
        <boxGeometry args={[0.48, 0.3, 0.42]} /></mesh>
      <mesh material={cardboardDMat} position={[0.05, 0.68, -0.02]} rotation={[0, -0.14, 0]}>
        <boxGeometry args={[0.5, 0.035, 0.44]} /></mesh>
    </group>
  </>);
};

export const SetBefore: React.FC<P> = ({f}) => (<Interior t={f / 30} />);

/** rak barang timur yang digoyang Arza + kaleng bergeser */
const EastRack: React.FC<{wobble: number; canShift: number}> = ({wobble, canShift}) => (
  <group position={[2.02, 0, 5.7]} rotation={[0, 0, wobble]}>
    {[-0.38, 0.38].map((x) => (
      <mesh key={x} material={woodDMat} castShadow position={[x, 1.3, 0]}>
        <boxGeometry args={[0.08, 2.6, 0.52]} /></mesh>
    ))}
    <mesh material={woodDMat} position={[0, 2.62, 0]}><boxGeometry args={[0.86, 0.08, 0.56]} /></mesh>
    {[0.45, 1.12, 1.79, 2.42].map((y, si) => (
      <React.Fragment key={y}>
        <mesh material={woodMat} position={[0, y - 0.19, 0]}><boxGeometry args={[0.82, 0.06, 0.52]} /></mesh>
        {[-0.24, 0.02, 0.27].map((dx, i) => (
          <Can key={dx} ci={i + si * 3 + 1}
            pos={[dx + canShift * (si % 2 ? 1 : -0.7), y, 0.05]}
            rotZ={canShift * 1.4 * (i - 1)} />
        ))}
      </React.Fragment>
    ))}
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  const b = ps.bucket;
  return (<>
    <EastRack wobble={ps.rackWobble} canShift={ps.canShift} />
    {/* jalur keset+kardus terhampar barat->timur (twist) */}
    {ps.kesetK.map((k, i) => {
      if (k <= 0.02) return null;
      const cx = KESET_X0 + 0.19 + i * 0.36;
      const isCard = i === 1 || i === 3;
      return (
        <group key={i} position={[cx - (1 - k) * 0.3, 0.025 + 0.05 * Math.sin(k * Math.PI), 6.18]}
          rotation={[0, (i % 2 ? 0.05 : -0.04), 0]} scale={[Math.max(0.05, k), 1, 1]}>
          <mesh material={isCard ? cardboardMat : kesetMats[i]} castShadow receiveShadow>
            <boxGeometry args={[0.37, 0.045, 0.78]} /></mesh>
          {!isCard && [-0.24, 0, 0.24].map((dz) => (
            <mesh key={dz} material={creamMat} position={[0, 0.026, dz]}>
              <boxGeometry args={[0.34, 0.008, 0.07]} /></mesh>
          ))}
          {isCard && <mesh material={cardboardDMat} position={[0, 0.026, 0]}>
            <boxGeometry args={[0.05, 0.008, 0.74]} /></mesh>}
        </group>
      );
    })}
    {/* ember pel terbalik -> ditegakkan Dira + gagang pel */}
    <group position={b.pos} rotation={[b.rotX, 0, b.rotZ]}>
      <mesh material={bucketMat} castShadow><cylinderGeometry args={[0.27, 0.21, 0.5, 20, 1, true]} /></mesh>
      <mesh material={bucketDMat} position={[0, -0.25, 0]}><cylinderGeometry args={[0.21, 0.21, 0.03, 20]} /></mesh>
      <mesh material={bucketDMat} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.025, 8, 24]} /></mesh>
      <mesh material={wetMat} position={[0, 0.16, 0]}><cylinderGeometry args={[0.24, 0.24, 0.03, 20]} /></mesh>
    </group>
    {/* gagang pel bersandar dekat ember + kepala ijuk */}
    <group position={[-1.88, 0, 5.98]} rotation={[0, 0, ps.mopLean]}>
      <mesh material={woodMat} castShadow position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 1.45, 10]} /></mesh>
      <mesh material={mopMat} castShadow position={[0, 0.06, 0]} scale={[1, 0.75, 1]}>
        <sphereGeometry args={[0.15, 14, 10]} /></mesh>
    </group>
    {/* cipratan air kecil di sekitar ember terbalik */}
    {[[-1.28, 5.98], [-1.82, 5.7], [-1.42, 6.12]].map(([x, z], i) => (
      <mesh key={i} material={wetMat} position={[x, 0.012, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 0.6, 1]}>
        <circleGeometry args={[0.17, 20]} /></mesh>
    ))}
  </>);
};

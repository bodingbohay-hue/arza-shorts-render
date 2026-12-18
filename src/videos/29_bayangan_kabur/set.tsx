// SET: "Bayangan Arza Kabur Sendiri!". Halaman rumah SIANG
// terik (set custom): tanah krem terang, pagar kayu cokelat
// belakang, pohon besar kanan + bayangan pohon di tanah
// (tempat ngumpet, terlihat sejak hook), pagar kecil kiri yang
// dilompati bayangan, matahari kuning + titik terang tengah
// halaman (titik tepat di bawah matahari untuk twist), sudut
// rumah kiri, semak+bunga. Bayangan Arza = siluet hitam pekat
// bertopi miring rebah di tanah (pose lari/lompat/ngumpet/
// berkacak pinggang/menyusut/nari/jempol/melambai), bayangan
// Dira menempel di kakinya. AUDIO.voice null (video track
// dulu; narasi Rehan seg1..8 menyusul, audio-stitch.py siap).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {shadowState, diraShadowState, type ShadowState, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const groundMat = lookToon({color: '#e9d6a8'});
const dirtMat = lookToon({color: '#dbc391'});
const grassMat = lookToon({color: '#5f8a40'});
const grassDMat = lookToon({color: '#4c7030'});
const fenceMat = lookToon({color: '#8a5a34'});
const fenceDMat = lookToon({color: '#6b4426'});
const trunkMat = lookToon({color: '#6e4a2f'});
const leafMat = lookToon({color: '#3f7a34'});
const leafDMat = lookToon({color: '#2f6128'});
const leafLMat = lookToon({color: '#548f42'});
const houseMat = lookToon({color: '#f0c9a0'});
const roofMat = lookToon({color: '#b06044'});
const trimMat = lookToon({color: '#f7efdc'});
const stoneMat = lookToon({color: '#cbbfa5'});
const appleMat = lookToon({color: '#d64541'});
const sunMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const sunCoreMat = new THREE.MeshBasicMaterial({color: '#ffe98a'});
const cloudMat = new THREE.MeshBasicMaterial({color: '#ffffff'});
const spotMat = new THREE.MeshBasicMaterial({color: '#fff3c4', transparent: true, opacity: 0.75});
const treeShadeMat = new THREE.MeshBasicMaterial({color: '#54683f', transparent: true, opacity: 0.5});
const shadowMat = new THREE.MeshBasicMaterial({color: '#211d2b', transparent: true, opacity: 0.95});
const shadowSoftMat = new THREE.MeshBasicMaterial({color: '#3a3448', transparent: true, opacity: 0.45});
const goldMat = new THREE.MeshBasicMaterial({color: '#ffd23e'});
const FLOWER = ['#e88bb0', '#f2f2f2', '#e8823a', '#c95d8f'].map((c) => lookToon({color: c}));

const Yard: React.FC = () => (<>
  {/* tanah halaman krem terang + rumput belakang/depan */}
  <mesh material={groundMat} receiveShadow position={[0, -0.03, 9.5]}><boxGeometry args={[26, 0.06, 14]} /></mesh>
  <mesh material={grassMat} position={[0, -0.015, 3.75]}><boxGeometry args={[22, 0.05, 1.5]} /></mesh>
  <mesh material={grassDMat} position={[0, -0.015, 12.2]}><boxGeometry args={[26, 0.05, 8.6]} /></mesh>
  {/* bercak tanah + batu pijakan tengah */}
  {([[-1.6, 5.3, 1.1], [1.2, 7.3, 1.3], [-3.1, 6.9, 0.9], [3.2, 6.6, 1.0]] as [number, number, number][]).map(([x, z, r], i) => (
    <mesh key={i} material={dirtMat} position={[x, 0.004, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
      <circleGeometry args={[r, 24]} /></mesh>
  ))}
  {[-0.55, 0, 0.55].map((x, i) => (
    <mesh key={x} material={stoneMat} position={[x, 0.012, 7.15 + (i % 2) * 0.18]} scale={[1, 0.35, 0.7]}>
      <sphereGeometry args={[0.3, 16, 10]} /></mesh>
  ))}
  {/* titik terang tepat di bawah matahari (twist) */}
  <mesh material={spotMat} position={[0, 0.01, 6.15]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.62, 1]}>
    <circleGeometry args={[0.88, 32]} /></mesh>
  <mesh material={spotMat} position={[0, 0.012, 6.15]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.62, 1]}>
    <ringGeometry args={[0.92, 1.0, 32]} /></mesh>
  {/* bayangan pohon di tanah (tempat ngumpet) */}
  <mesh material={treeShadeMat} position={[1.82, 0.008, 5.82]} rotation={[-Math.PI / 2, 0, 0.25]} scale={[1, 0.58, 1]}>
    <circleGeometry args={[1.32, 32]} /></mesh>
  <mesh material={treeShadeMat} position={[2.3, 0.009, 5.25]} rotation={[-Math.PI / 2, 0, 0.5]} scale={[0.32, 1, 1]}>
    <circleGeometry args={[0.85, 24]} /></mesh>
  {/* pagar kayu belakang */}
  {Array.from({length: 25}, (_, i) => -5.04 + i * 0.42).map((x) => (
    <group key={x} position={[x, 0, 4.05]}>
      <mesh material={fenceMat} castShadow position={[0, 0.52, 0]}><boxGeometry args={[0.3, 1.04, 0.07]} /></mesh>
      <mesh material={fenceDMat} position={[0, 1.1, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.22, 0.22, 0.07]} /></mesh>
    </group>
  ))}
  <mesh material={fenceDMat} position={[0, 0.78, 4.12]}><boxGeometry args={[10.6, 0.11, 0.05]} /></mesh>
  <mesh material={fenceDMat} position={[0, 0.32, 4.12]}><boxGeometry args={[10.6, 0.11, 0.05]} /></mesh>
  {/* pagar kecil kiri (dilompati bayangan) */}
  <group position={[-2.15, 0, 6.05]}>
    {[-0.42, -0.21, 0, 0.21, 0.42].map((x) => (
      <group key={x} position={[x, 0, 0]}>
        <mesh material={fenceMat} castShadow position={[0, 0.27, 0]}><boxGeometry args={[0.15, 0.54, 0.06]} /></mesh>
        <mesh material={trimMat} position={[0, 0.58, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.11, 0.11, 0.06]} /></mesh>
      </group>
    ))}
    <mesh material={fenceDMat} position={[0, 0.42, 0.05]}><boxGeometry args={[1.06, 0.08, 0.04]} /></mesh>
    <mesh material={fenceDMat} position={[0, 0.16, 0.05]}><boxGeometry args={[1.06, 0.08, 0.04]} /></mesh>
  </group>
  {/* pohon besar kanan */}
  <group position={[2.35, 0, 4.75]}>
    <mesh material={trunkMat} castShadow position={[0, 1.05, 0]} rotation={[0, 0, 0.05]}>
      <cylinderGeometry args={[0.17, 0.26, 2.1, 12]} /></mesh>
    <mesh material={trunkMat} position={[-0.42, 1.95, 0]} rotation={[0, 0, 0.85]}>
      <cylinderGeometry args={[0.07, 0.11, 1.0, 10]} /></mesh>
    <mesh material={trunkMat} position={[0.45, 2.05, 0]} rotation={[0, 0, -0.8]}>
      <cylinderGeometry args={[0.07, 0.11, 1.05, 10]} /></mesh>
    {([[0, 2.95, 0, 1.12, leafMat], [-0.82, 2.55, 0.1, 0.78, leafDMat], [0.85, 2.62, -0.05, 0.82, leafMat],
       [-0.35, 3.45, -0.1, 0.72, leafLMat], [0.5, 3.42, 0.12, 0.68, leafDMat]] as [number, number, number, number, THREE.Material][]).map(
      ([x, y, z, r, m], i) => (
        <mesh key={i} material={m} castShadow position={[x, y, z]} scale={[1.12, 0.92, 0.9]}>
          <sphereGeometry args={[r, 20, 16]} /></mesh>
      ))}
    {([[-0.7, 2.8, 0.55], [0.25, 3.25, 0.6], [0.95, 2.9, 0.45], [-0.15, 2.55, 0.72], [0.65, 3.5, 0.4]] as [number, number, number][]).map(
      ([x, y, z], i) => (
        <mesh key={i} material={appleMat} position={[x, y, z]}><sphereGeometry args={[0.085, 12, 10]} /></mesh>
      ))}
  </group>
  {/* sudut rumah kiri */}
  <group position={[-3.75, 0, 4.45]}>
    <mesh material={houseMat} castShadow position={[0, 1.25, 0]}><boxGeometry args={[2.3, 2.5, 0.25]} /></mesh>
    <group position={[0, 2.72, 0.12]} rotation={[0.3, 0, 0]}>
      <mesh material={roofMat} castShadow><boxGeometry args={[2.7, 0.14, 1.15]} /></mesh>
    </group>
    <group position={[-0.35, 1.55, 0.15]}>
      <mesh material={trimMat}><boxGeometry args={[0.85, 1.0, 0.07]} /></mesh>
      <mesh material={new THREE.MeshBasicMaterial({color: '#bfe0f2'})} position={[0, 0, 0.05]}>
        <planeGeometry args={[0.68, 0.84]} /></mesh>
      <mesh material={trimMat} position={[0, 0, 0.07]}><boxGeometry args={[0.05, 0.84, 0.03]} /></mesh>
      <mesh material={trimMat} position={[0, 0, 0.07]}><boxGeometry args={[0.68, 0.05, 0.03]} /></mesh>
    </group>
    <mesh material={fenceDMat} position={[0.72, 0.75, 0.14]}><boxGeometry args={[0.62, 1.5, 0.08]} /></mesh>
    <mesh material={sunMat} position={[0.5, 0.78, 0.2]}><sphereGeometry args={[0.045, 10, 8]} /></mesh>
  </group>
  {/* semak + bunga sepanjang pagar */}
  {([-4.6, -3.1, -1.4, 0.4, 1.5, 3.7, 4.7] as number[]).map((x, i) => (
    <group key={x} position={[x, 0, 4.42]}>
      <mesh material={i % 2 ? leafDMat : leafMat} castShadow position={[0, 0.3, 0]} scale={[1.25, 0.8, 0.9]}>
        <sphereGeometry args={[0.42, 16, 12]} /></mesh>
      {[-0.25, 0.05, 0.3].map((dx, j) => (
        <mesh key={j} material={FLOWER[(i + j) % 4]} position={[dx, 0.48 + (j % 2) * 0.12, 0.3]}>
          <sphereGeometry args={[0.07, 10, 8]} /></mesh>
      ))}
    </group>
  ))}
  {/* awan */}
  {([[1.6, 4.15, 3.5, 1], [-3.4, 4.45, 3.5, 0.8], [4.3, 3.8, 3.5, 0.7]] as [number, number, number, number][]).map(
    ([x, y, z, s], i) => (
      <group key={i} position={[x, y, z]} scale={[s, s, s]}>
        <mesh material={cloudMat} scale={[1.5, 0.55, 0.4]}><sphereGeometry args={[0.42, 18, 12]} /></mesh>
        <mesh material={cloudMat} position={[0.42, 0.1, 0]} scale={[1.1, 0.6, 0.4]}>
          <sphereGeometry args={[0.34, 16, 12]} /></mesh>
        <mesh material={cloudMat} position={[-0.45, 0.06, 0]} scale={[1.05, 0.55, 0.4]}>
          <sphereGeometry args={[0.32, 16, 12]} /></mesh>
      </group>
    ))}
</>);

export const SetBefore: React.FC<P> = () => (<Yard />);

/** lengan siluet dua segmen dari bahu (sudut bahu + siku) */
const Arm: React.FC<{sh: [number, number]; a: number; e: number; mat: THREE.Material; thumb?: boolean}> =
  ({sh, a, e, mat, thumb}) => (
    <group position={[sh[0], sh[1], 0]} rotation={[0, 0, a]}>
      <mesh material={mat} position={[0, -0.17, 0]}><boxGeometry args={[0.11, 0.38, 0.05]} /></mesh>
      <group position={[0, -0.34, 0]} rotation={[0, 0, e]}>
        <mesh material={mat} position={[0, -0.15, 0]}><boxGeometry args={[0.1, 0.34, 0.05]} /></mesh>
        <mesh material={mat} position={[0, -0.34, 0]}><sphereGeometry args={[0.075, 12, 10]} /></mesh>
        {thumb && <mesh material={mat} position={[0.09, -0.42, 0]} rotation={[0, 0, -0.5]}>
          <boxGeometry args={[0.07, 0.2, 0.05]} /></mesh>}
      </group>
    </group>
  );
/** kaki siluet dua segmen dari pinggul */
const Leg: React.FC<{a: number; e: number; mat: THREE.Material}> = ({a, e, mat}) => (
  <group position={[0, 0.46, 0]} rotation={[0, 0, a]}>
    <mesh material={mat} position={[0, -0.14, 0]}><boxGeometry args={[0.14, 0.32, 0.05]} /></mesh>
    <group position={[0, -0.28, 0]} rotation={[0, 0, e]}>
      <mesh material={mat} position={[0, -0.13, 0]}><boxGeometry args={[0.12, 0.3, 0.05]} /></mesh>
      <mesh material={mat} position={[0.07, -0.29, 0]}><boxGeometry args={[0.24, 0.08, 0.05]} /></mesh>
    </group>
  </group>
);

/** siluet bayangan bertopi, rebah miring di tanah, +x = arah hadap */
const ShadowFigure: React.FC<{s: ShadowState; t: number; mat?: THREE.Material}> = ({s, t, mat = shadowMat}) => {
  const run = s.mode === 'run';
  const sw = Math.sin(t * 11.5);
  const dance = s.mode === 'dance';
  const dsw = Math.sin(t * 10.8);
  let armL: [number, number] = [0.14, -0.25], armR: [number, number] = [-0.14, -0.25];
  let legL: [number, number] = [0.1, -0.08], legR: [number, number] = [-0.1, -0.08];
  let lean = -0.06;
  if (run) {
    armL = [0.85 * sw, -0.85]; armR = [-0.85 * sw, -0.85];
    legL = [0.8 * sw, -0.55 - 0.45 * Math.max(0, -sw)];
    legR = [-0.8 * sw, -0.55 - 0.45 * Math.max(0, sw)];
    lean = -0.3;
  } else if (s.mode === 'taunt') {
    armL = [1.0, -2.0]; armR = [-1.0, 2.0];   // berkacak pinggang
    legL = [0.32, -0.05]; legR = [-0.32, -0.05];
    lean = 0.08;
  } else if (dance) {
    armL = [2.7 + 0.55 * dsw, -0.3]; armR = [-2.7 + 0.55 * dsw, -0.3];
    legL = [0.42 * dsw, -0.3]; legR = [-0.42 * dsw, -0.3];
    lean = 0.1 * dsw;
  } else if (s.mode === 'wave') {
    armL = [2.95 + 0.5 * Math.sin(t * 9.5), -0.25]; armR = [-0.2, -0.3];
    lean = -0.04;
  } else if (s.mode === 'thumb') {
    armL = [2.75, -0.35]; armR = [-1.0, 2.0];
    legL = [0.3, -0.05]; legR = [-0.3, -0.05];
    lean = 0.05;
  }
  if (s.mode === 'hide') {
    // cuma ujung kepala + topi menyembul dari bayangan pohon
    const hy = 0.1 + s.squashY * 0.75;
    return (
      <group position={s.pos} scale={[s.dir, 1, 1]}>
        <mesh material={mat} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.6, 1]}>
          <circleGeometry args={[0.34, 24]} /></mesh>
        <group position={[0, hy, 0]} rotation={[-0.35, 0, 0]}>
          <mesh material={mat}><sphereGeometry args={[0.19, 20, 16]} /></mesh>
          <mesh material={mat} position={[0.02, 0.13, 0]} scale={[1.05, 0.55, 1]}>
            <sphereGeometry args={[0.2, 20, 12]} /></mesh>
          <mesh material={mat} position={[0.24, 0.1, 0]} rotation={[0, 0, -0.12]}>
            <boxGeometry args={[0.3, 0.055, 0.2]} /></mesh>
          <mesh material={mat} position={[-0.12, -0.2, 0]} rotation={[0, 0, 0.5]}>
            <boxGeometry args={[0.34, 0.16, 0.05]} /></mesh>
        </group>
      </group>
    );
  }
  return (
    <group position={s.pos}>
      {/* alas gelap di tanah + garis kecepatan */}
      <mesh material={shadowSoftMat} position={[0, 0.012 - s.pos[1], 0]} rotation={[-Math.PI / 2, 0, 0]}
        scale={[1.15 * s.scale, 0.62 * s.scale, 1]}>
        <circleGeometry args={[0.42, 24]} /></mesh>
      {s.streak > 0.05 && [0.22, 0.48, 0.74].map((y, i) => (
        <mesh key={i} material={shadowSoftMat}
          position={[-s.dir * (0.55 + i * 0.14) * s.streak, y, -0.04]}>
          <boxGeometry args={[0.75 * s.streak, 0.045, 0.03]} /></mesh>
      ))}
      <group scale={[s.dir * s.scale, s.scale * s.squashY, s.scale]} rotation={[-0.82, 0, 0]}>
        <Leg a={legL[0]} e={legL[1]} mat={mat} />
        <Leg a={legR[0]} e={legR[1]} mat={mat} />
        <group position={[0, 0.46, 0]} rotation={[0, 0, lean]}>
          <mesh material={mat} position={[0, 0.24, 0]}><boxGeometry args={[0.3, 0.52, 0.06]} /></mesh>
          <Arm sh={[0.1, 0.44]} a={armL[0]} e={armL[1]} mat={mat} thumb={s.mode === 'thumb'} />
          <Arm sh={[-0.1, 0.44]} a={armR[0]} e={armR[1]} mat={mat} />
          {/* kepala + topi berparuh (siluet Arza) */}
          <group position={[0.05, 0.68, 0]}>
            <mesh material={mat}><sphereGeometry args={[0.2, 20, 16]} /></mesh>
            <mesh material={mat} position={[0.01, 0.14, 0]} scale={[1.05, 0.55, 1]}>
              <sphereGeometry args={[0.21, 20, 12]} /></mesh>
            <mesh material={mat} position={[0.26, 0.11, 0]} rotation={[0, 0, -0.12]}>
              <boxGeometry args={[0.32, 0.055, 0.22]} /></mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  const sh = shadowState(f);
  const dsh = diraShadowState(f);
  return (<>
    {/* matahari + sinar berputar pelan */}
    <group position={[-1.7, 3.8, 3.55]}>
      <group rotation={[0, 0, t * 0.12]}>
        {Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} material={sunMat}
              position={[Math.cos(a) * 0.62, Math.sin(a) * 0.62, -0.02]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.34, 0.09, 0.03]} /></mesh>
          );
        })}
      </group>
      <mesh material={sunMat}><circleGeometry args={[0.44, 36]} /></mesh>
      <mesh material={sunCoreMat} position={[0, 0, 0.01]}><circleGeometry args={[0.34, 36]} /></mesh>
    </group>
    {/* daun jatuh dekat pohon */}
    {Array.from({length: 5}, (_, i) => {
      const k = ((t * 0.14 + i * 0.23) % 1);
      return (
        <mesh key={i} material={i % 2 ? leafLMat : leafMat}
          position={[1.7 + i * 0.32 + Math.sin(t * 2 + i * 2.1) * 0.14, 2.7 - k * 2.55, 5.35]}
          rotation={[t * 2.2 + i, i, t * 1.7]}>
          <boxGeometry args={[0.13, 0.02, 0.09]} /></mesh>
      );
    })}
    {/* bayangan Dira menempel + bayangan Arza yang kabur */}
    <mesh material={shadowSoftMat} position={[dsh.pos[0] - 0.12, 0.014, dsh.pos[2] + 0.05]}
        rotation={[-Math.PI / 2, 0, 0.35]} scale={[1.25, 0.55, 1]}>
        <circleGeometry args={[0.4, 24]} /></mesh>
    <ShadowFigure s={sh} t={t} />
    {/* kilau titik matahari saat menyusut/menempel */}
    {sh.sparkleK > 0.02 && Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2 + t * 0.8;
      return (
        <mesh key={i} material={goldMat}
          position={[Math.cos(a) * 0.72, 0.42 + Math.sin(a) * 0.3, 6.18]}
          rotation={[0, 0, a]} scale={[sh.sparkleK, sh.sparkleK, sh.sparkleK]}>
          <octahedronGeometry args={[0.085]} /></mesh>
      );
    })}
  </>);
};

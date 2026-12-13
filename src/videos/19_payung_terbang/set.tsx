// SET: "Payungnya Terbang, Arza Kehujanan!". Halte/trotoar hujan deras
// sore: bangku halte barat, papan HALTE timur (payung nyangkut di sana),
// payung merah besar (kanopi kerucut 8 panel + tiang + gagang J) bergerak
// terbang terbalik -> nyangkut -> tenda, anak kucing oranye prop, genangan
// besar + cipratan lompatan, hujan partikel rapat miring angin.
// Adaptasi set 17 Bus: bus/pemilik/Dira/jeruk/kantong dihilangkan.
// AUDIO.voice: narasi Rehan final 15,000 dtk + SFX angin/hujan/cipratan/meong.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {propState, BENCH, SIGN, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-payung-terbang.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} />
</>);

const tealMat = lookToon({color: '#2f7f86'});
const tealDMat = lookToon({color: '#1f5a63'});
const woodMat = lookToon({color: '#8a5a34'});
const inkMat = lookToon({color: '#241726'});
const redMat = lookToon({color: '#d92626'});
const redDMat = lookToon({color: '#a81616'});
const redUnderMat = new THREE.MeshToonMaterial({color: '#7e1010', side: THREE.DoubleSide});
const shaftMat = lookToon({color: '#3a3f4a'});
const catMat = lookToon({color: '#e67e22'});
const catDMat = lookToon({color: '#b85c14'});
const catCreamMat = lookToon({color: '#fdebd0'});
const catNoseMat = lookToon({color: '#d96a7a'});
const puddleMat = new THREE.MeshBasicMaterial({color: '#9fc0dc', transparent: true, opacity: 0.55, depthWrite: false});
const dropMat = new THREE.MeshBasicMaterial({color: '#cfe6f7', transparent: true, opacity: 0.65, depthWrite: false});

const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

function textTex(lines: string[], bg: string, fg: string, w = 512, h = 256): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const fs = lines.length > 1 ? h / (lines.length + 0.9) : h * 0.52;
  g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
  lines.forEach((t, i) => g.fillText(t, w / 2, h * (i + 1) / (lines.length + 1) + 4));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** halte: bangku kayu timur + tiang/papan HALTE barat (payung nyangkut). */
const Halte: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['HALTE'], '#f4ead6', '#1f5a63', 512, 320), []);
  return (<>
    <group position={[BENCH[0], 0, BENCH[1]]}>
      {[-0.16, 0, 0.16].map((dz) => (
        <mesh key={dz} material={woodMat} castShadow position={[0, 0.46, dz]}><boxGeometry args={[1.55, 0.07, 0.14]} /></mesh>
      ))}
      {[-0.68, 0.68].map((dx) => (
        <React.Fragment key={dx}>
          <mesh material={tealDMat} castShadow position={[dx, 0.22, -0.17]}><boxGeometry args={[0.09, 0.44, 0.09]} /></mesh>
          <mesh material={tealDMat} castShadow position={[dx, 0.22, 0.17]}><boxGeometry args={[0.09, 0.44, 0.09]} /></mesh>
          <mesh material={tealDMat} position={[dx, 0.06, 0]}><boxGeometry args={[0.12, 0.06, 0.48]} /></mesh>
        </React.Fragment>
      ))}
    </group>
    <mesh material={tealDMat} castShadow position={[SIGN[0], 1.3, SIGN[1]]}><cylinderGeometry args={[0.045, 0.055, 2.6, 12]} /></mesh>
    <mesh material={tealDMat} position={[SIGN[0], 2.28, SIGN[1]]}><boxGeometry args={[0.86, 0.56, 0.04]} /></mesh>
    {[0, Math.PI].map((ry) => (
      <mesh key={ry} position={[SIGN[0], 2.28, SIGN[1] + (ry === 0 ? 0.025 : -0.025)]} rotation={[0, ry, 0]}>
        <planeGeometry args={[0.82, 0.52]} />
        <meshBasicMaterial map={signTex} />
      </mesh>
    ))}
    {/* lampu halte hangat menyala di hujan sore */}
    <mesh material={tealDMat} position={[SIGN[0], 2.66, SIGN[1]]}><cylinderGeometry args={[0.03, 0.03, 0.14, 8]} /></mesh>
    <mesh position={[SIGN[0], 2.78, SIGN[1]]}><sphereGeometry args={[0.07, 14, 10]} />
      <meshBasicMaterial color="#ffe9a8" /></mesh>
  </>);
};

/** payung merah besar. Origin = tengah kanopi; kanopi kerucut 8 panel
 *  radius 0,95, tiang turun 0,95 ke gagang J. rotZ besar = terbalik. */
const Payung: React.FC<{pos: V3; rot: V3}> = ({pos, rot}) => (
  <group position={pos} rotation={rot}>
    {/* kanopi: kerucut 8 sisi + panel gelap selang-seling (wedge tipis) */}
    <mesh material={redMat} castShadow position={[0, 0.1, 0]}>
      <coneGeometry args={[0.95, 0.44, 8, 1, true]} />
    </mesh>
    <mesh material={redUnderMat} position={[0, 0.085, 0]}>
      <coneGeometry args={[0.93, 0.42, 8, 1, true]} />
    </mesh>
    {/* tepi bergelombang: bola kecil di ujung rusuk */}
    {Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <mesh key={i} material={redDMat} position={[Math.cos(a) * 0.95, -0.12, Math.sin(a) * 0.95]}>
        <sphereGeometry args={[0.045, 10, 8]} /></mesh>;
    })}
    {/* rusuk bawah kanopi */}
    {Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <mesh key={i} material={shaftMat} position={[Math.cos(a) * 0.46, -0.02, Math.sin(a) * 0.46]}
          rotation={[Math.sin(a) * 0.44, -a, -Math.cos(a) * 0.44]}>
          <boxGeometry args={[0.92, 0.018, 0.018]} />
        </mesh>
      );
    })}
    {/* puncak + ferrule */}
    <mesh material={redDMat} position={[0, 0.34, 0]}><sphereGeometry args={[0.055, 12, 10]} /></mesh>
    <mesh material={shaftMat} position={[0, 0.44, 0]}><cylinderGeometry args={[0.012, 0.02, 0.16, 8]} /></mesh>
    {/* tiang + gagang J */}
    <mesh material={shaftMat} castShadow position={[0, -0.42, 0]}><cylinderGeometry args={[0.024, 0.024, 0.95, 10]} /></mesh>
    <mesh material={redDMat} position={[0.09, -0.9, 0]} rotation={[0, 0, Math.PI]}>
      <torusGeometry args={[0.09, 0.026, 10, 18, Math.PI]} />
    </mesh>
  </group>
);

/** anak kucing oranye sederhana (adaptasi prop 16, skala anak): badan oval
 *  duduk, kepala bulat, telinga segitiga, ekor melengkung. Origin alas.
 *  shake = gemetar kedinginan. */
const Cat: React.FC<{pos: V3; f: number; shake: number; walk: number}> = ({pos, f, shake, walk}) => {
  const wag = Math.sin(f / 6) * 0.18;
  const sh = Math.sin(f * 2.3) * 0.01 * shake;
  const step = Math.sin(f / 2.2) * 0.55 * walk;
  const bob = Math.abs(Math.sin(f / 2.2)) * 0.03 * walk;
  return (
    <group position={[pos[0] + sh, pos[1] + bob, pos[2]]} rotation={[0, -1.15, 0]} scale={[0.82, 0.82, 0.82]}>
      <group position={[0.17, 0.05, -0.06]} rotation={[0, 0, -0.5 + wag * 0.4]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} material={i % 2 ? catDMat : catMat} castShadow
            position={[Math.sin(i * 0.5) * 0.075, i * 0.062, 0]} scale={[1, 1.3, 1]}>
            <sphereGeometry args={[0.052 - i * 0.005, 12, 10]} />
          </mesh>
        ))}
      </group>
      <mesh material={catMat} castShadow position={[0, 0.17, 0]} scale={[1, 1.18, 0.88]}>
        <sphereGeometry args={[0.165, 22, 16]} />
      </mesh>
      <mesh material={catCreamMat} position={[0, 0.15, 0.105]} scale={[0.72, 1.05, 0.55]}>
        <sphereGeometry args={[0.125, 18, 14]} />
      </mesh>
      {[-0.075, 0.075].map((dx, li) => (
        <React.Fragment key={dx}>
          <mesh material={catMat} castShadow position={[dx, 0.09, 0.115 + (li ? step : -step) * 0.07]} rotation={[(li ? step : -step), 0, 0]}>
            <cylinderGeometry args={[0.038, 0.042, 0.18, 12]} />
          </mesh>
          <mesh material={catCreamMat} position={[dx, 0.022, 0.145]} scale={[1, 0.55, 1.25]}>
            <sphereGeometry args={[0.045, 14, 10]} />
          </mesh>
        </React.Fragment>
      ))}
      {[-0.145, 0.145].map((dx) => (
        <mesh key={dx} material={catMat} castShadow position={[dx, 0.075, 0.03]} scale={[0.62, 0.9, 1.05]}>
          <sphereGeometry args={[0.105, 16, 12]} />
        </mesh>
      ))}
      <group position={[0, 0.415, 0.02]}>
        {[-0.085, 0.085].map((dx) => (
          <React.Fragment key={dx}>
            <mesh material={catMat} castShadow position={[dx, 0.115, -0.01]} rotation={[0, 0, dx > 0 ? -0.22 : 0.22]}>
              <coneGeometry args={[0.055, 0.13, 4]} />
            </mesh>
            <mesh material={catNoseMat} position={[dx, 0.105, 0.028]} rotation={[0, 0, dx > 0 ? -0.22 : 0.22]}>
              <coneGeometry args={[0.028, 0.075, 4]} />
            </mesh>
          </React.Fragment>
        ))}
        <mesh material={catMat} castShadow scale={[1.08, 0.95, 0.92]}>
          <sphereGeometry args={[0.135, 24, 18]} />
        </mesh>
        <mesh material={catCreamMat} position={[0, -0.045, 0.095]} scale={[1.15, 0.72, 0.7]}>
          <sphereGeometry args={[0.075, 18, 14]} />
        </mesh>
        <mesh material={catNoseMat} position={[0, -0.018, 0.148]} scale={[1.25, 0.8, 0.6]}>
          <sphereGeometry args={[0.018, 12, 10]} />
        </mesh>
        {[-0.058, 0.058].map((dx) => (
          <React.Fragment key={dx}>
            <mesh material={inkMat} position={[dx, 0.028, 0.112]} scale={[0.85, 1.15, 0.55]}>
              <sphereGeometry args={[0.026, 14, 12]} />
            </mesh>
            <mesh material={catCreamMat} position={[dx + 0.009, 0.042, 0.128]}>
              <sphereGeometry args={[0.008, 8, 8]} />
            </mesh>
          </React.Fragment>
        ))}
      </group>
    </group>
  );
};

/** cipratan genangan: tetesan melengkung + cincin riak di titik pendaratan */
const Splash: React.FC<{f: number; k: number}> = ({f, k}) => {
  if (k < 0.03) return null;
  const spots: [number, number][] = [[-0.72, 7.05], [-0.94, 7.65]];
  return (<>
    {spots.map(([x, z], si) => (
      <React.Fragment key={si}>
        {[0.22, 0.4].map((r, ri) => (
          <mesh key={ri} position={[x, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
            <ringGeometry args={[r * (0.7 + k * 0.6), r * (0.7 + k * 0.6) + 0.035, 28]} />
            <meshBasicMaterial color="#dff0fc" transparent opacity={0.75 * k} depthWrite={false} />
          </mesh>
        ))}
        {Array.from({length: 14}, (_, i) => {
          const a = hash(si * 31 + i * 7) * Math.PI * 2;
          const ph = (f / 9 + hash(i * 13 + si)) % 1;
          const rr = 0.1 + ph * 0.42;
          const y = 0.04 + Math.sin(ph * Math.PI) * (0.22 + hash(i * 3) * 0.2) * k;
          return <mesh key={i} material={dropMat}
            position={[x + Math.cos(a) * rr, y, z + Math.sin(a) * rr * 0.6]} scale={[0.7, 1.5, 0.7]}>
            <sphereGeometry args={[0.016, 8, 6]} /></mesh>;
        })}
      </React.Fragment>
    ))}
  </>);
};

/** tetesan basah kuyup jatuh dari badan/topi Arza */
const WetDrips: React.FC<{f: number; k: number; at: V3}> = ({f, k, at}) => {
  if (k < 0.05) return null;
  return (<>
    {Array.from({length: 12}, (_, i) => {
      const ph = (f / 14 + hash(i * 17)) % 1;
      const dx = (hash(i * 5) - 0.5) * 0.44;
      const dz = (hash(i * 9) - 0.5) * 0.3;
      const y = at[1] + 1.02 - ph * 0.95;
      return <mesh key={i} material={dropMat} position={[at[0] + dx, y, at[2] + dz]} scale={[0.6, 1.8, 0.6]}>
        <sphereGeometry args={[0.013 * k + 0.005, 8, 6]} /></mesh>;
    })}
  </>);
};

const RAIN_N = 950;
export const SetAfter: React.FC<P> = ({f, st}) => {
  const ps = propState(f);
  const rainPos = React.useMemo(() => {
    const arr = new Float32Array(RAIN_N * 6);
    for (let i = 0; i < RAIN_N; i++) {
      const x = -7.5 + hash(i * 3 + 1) * 16;
      const z = 4.2 + hash(i * 3 + 2) * 10.5;
      const sp = 0.42 + hash(i * 3 + 3) * 0.1;
      const y = 7.5 - ((hash(i * 7 + 5) * 7.5 + f * sp) % 7.5);
      arr[i * 6] = x; arr[i * 6 + 1] = y; arr[i * 6 + 2] = z;
      arr[i * 6 + 3] = x + 0.1; arr[i * 6 + 4] = y - 0.42; arr[i * 6 + 5] = z;
    }
    return arr;
  }, [f]);
  const arza = st.people[0]?.p ?? [2.3, 0, 7.05] as V3;
  return (<>
    <Halte />
    <Payung pos={ps.payung} rot={ps.payungRot} />
    <Cat pos={ps.cat} f={f} shake={ps.catShake} walk={ps.catWalk} />
    <Splash f={f} k={ps.splash} />
    <WetDrips f={f} k={ps.wet} at={arza} />
    {/* hujan deras miring angin */}
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[rainPos, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#d4e4f2" transparent opacity={0.68} depthWrite={false} />
    </lineSegments>
    {/* genangan: besar di jalur lompat + sebaran trotoar/jalan */}
    {[[-1.25, 7.3, 1.55], [0.9, 7.9, 0.8], [-3.9, 6.7, 0.65], [2.6, 7.3, 0.7], [-0.6, 12.6, 1.15], [4.6, 11.8, 0.95], [-2.2, 8.6, 0.75]].map(([x, z, s], i) => (
      <mesh key={i} material={puddleMat} position={[x, 0.015, z]} rotation={[-Math.PI / 2, 0, i * 0.7]} scale={[s, s * 0.45, 1]}>
        <circleGeometry args={[0.55, 24]} />
      </mesh>
    ))}
    {/* riak hujan di genangan besar */}
    {Array.from({length: 7}, (_, i) => {
      const ph = (f / 22 + hash(i * 23)) % 1;
      const x = -1.25 + (hash(i * 11) - 0.5) * 1.3;
      const z = 7.3 + (hash(i * 19) - 0.5) * 0.55;
      return <mesh key={i} position={[x, 0.022, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
        <ringGeometry args={[0.05 + ph * 0.16, 0.065 + ph * 0.16, 20]} />
        <meshBasicMaterial color="#e8f4fc" transparent opacity={0.55 * (1 - ph)} depthWrite={false} />
      </mesh>;
    })}
  </>);
};

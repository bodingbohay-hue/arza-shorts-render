// SET: "Bola-Bolanya Kabur Semua!". Taman siang cerah custom (Town/
// grocery frontal TIDAK dipakai, bukan halte hujan 19 / DINER 18):
// rumput hijau + trotoar krem, pohon rindang, bangku taman, papan
// TAMAN, pagar rendah, bunga, lampu taman, awan. Prop: kotak mainan
// tumpah label MAINAN, 6 bola warna-warni bergaris putih (merah, biru,
// hijau, ungu, oranye, pink), fedora overlay Goldman yang miring kena
// bola, anak kecil figuran prop teal tertawa.
// AUDIO.voice: narasi Rehan final 32,000 dtk + SFX bola pantul/tangkap/topi.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, BENCH, SIGN, BOX, CHILD, BALL_R, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-bola-kabur.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const grassMat = lookToon({color: '#466b3e'});
const grassDMat = lookToon({color: '#3d5f35'});
const pathMat = lookToon({color: '#eadfc4'});
const pathDMat = lookToon({color: '#d8c8a4'});
const trunkMat = new THREE.MeshBasicMaterial({color: '#6b4630'});
const leafMat = lookToon({color: '#2c5c38'});
const leafDMat = lookToon({color: '#244e2e'});
const leafLMat = lookToon({color: '#356b40'});
const woodMat = new THREE.MeshBasicMaterial({color: '#8a5f36'});
const woodDMat = new THREE.MeshBasicMaterial({color: '#6e4a28'});
const ironMat = lookToon({color: '#2f4a3e'});
const signMat = lookToon({color: '#2e7d4f'});
const creamMat = lookToon({color: '#f7efdc'});
const inkMat = lookToon({color: '#241726'});
const crateMat = new THREE.MeshBasicMaterial({color: '#b98a52'});
const crateDMat = new THREE.MeshBasicMaterial({color: '#96703f'});
const hatMat = new THREE.MeshBasicMaterial({color: '#5d4632'});
const hatBandMat = new THREE.MeshBasicMaterial({color: '#241a12'});
const skinMat = lookToon({color: '#fdf9f6'});
const hairMat = new THREE.MeshBasicMaterial({color: '#241a14'});
const tealMat = lookToon({color: '#1f9e8f'});
const tealDMat = lookToon({color: '#14665c'});
const cheekMat = lookToon({color: '#f2a0a8'});
const mouthMat = lookToon({color: '#7a2a30'});
const cloudMat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.92});
const BALL_MATS = ['#d92626', '#2470d8', '#2fa84f', '#8a4fd0', '#f07d1e', '#ef6aa5']
  .map((c) => lookToon({color: c}));
const stripeMat = lookToon({color: '#ffffff'});

const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

function textTex(text: string, bg: string, fg: string, w = 512, h = 256): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 ${h * 0.5}px "Archivo Black", Impact, sans-serif`;
  g.fillText(text, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

const Tree: React.FC<{x: number; z: number; s?: number}> = ({x, z, s = 1}) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <mesh material={trunkMat} castShadow position={[0, 1.15, 0]}><cylinderGeometry args={[0.13, 0.19, 2.3, 10]} /></mesh>
    <mesh material={trunkMat} castShadow position={[0.32, 1.95, 0]} rotation={[0, 0, -0.6]}>
      <cylinderGeometry args={[0.06, 0.09, 0.95, 8]} /></mesh>
    <mesh material={trunkMat} castShadow position={[-0.3, 2.05, 0.05]} rotation={[0, 0, 0.65]}>
      <cylinderGeometry args={[0.05, 0.08, 0.85, 8]} /></mesh>
    {[[0, 3.05, 0, 1.05, leafMat], [-0.72, 2.62, 0.12, 0.72, leafDMat], [0.74, 2.7, -0.08, 0.78, leafLMat],
      [0.1, 3.62, -0.15, 0.68, leafLMat], [-0.25, 2.45, 0.42, 0.55, leafMat]].map(([dx, dy, dz, r, m], i) => (
      <mesh key={i} material={m as THREE.Material} castShadow position={[dx as number, dy as number, dz as number]}
        scale={[1, 0.86, 1]}><sphereGeometry args={[r as number, 20, 14]} /></mesh>
    ))}
    {/* buah/apel merah kecil di tajuk */}
    {Array.from({length: 7}, (_, i) => {
      const a = hash(x * 10 + i * 3) * Math.PI * 2;
      return <mesh key={i} material={BALL_MATS[0]} position={[Math.cos(a) * 0.85, 2.75 + hash(i * 7 + x) * 0.7, 0.55 + Math.sin(a) * 0.3]}>
        <sphereGeometry args={[0.055, 10, 8]} /></mesh>;
    })}
  </group>
);

const Park: React.FC = () => {
  const signTex = React.useMemo(() => textTex('TAMAN', '#2e7d4f', '#f7efdc', 640, 300), []);
  return (<>
    {/* rumput + jalur potong bergaris */}
    <mesh material={grassMat} receiveShadow position={[1, -0.02, 6.4]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[44, 20]} /></mesh>
    {[-6, -3, 0, 3, 6].map((x) => (
      <mesh key={x} material={grassDMat} receiveShadow position={[x + 1, -0.012, 3.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 5.4]} /></mesh>
    ))}
    {/* trotoar krem jalur lari */}
    <mesh material={pathMat} receiveShadow position={[1, 0.015, 7.2]}>
      <boxGeometry args={[30, 0.05, 2.05]} /></mesh>
    {Array.from({length: 22}, (_, i) => (
      <mesh key={i} material={pathDMat} position={[-12 + i * 1.25, 0.045, 7.2]}>
        <boxGeometry args={[0.045, 0.012, 2.0]} /></mesh>
    ))}
    {[6.12, 8.28].map((z) => (
      <mesh key={z} material={pathDMat} position={[1, 0.05, z]}>
        <boxGeometry args={[30, 0.1, 0.14]} /></mesh>
    ))}
    {/* pagar rendah latar */}
    {Array.from({length: 33}, (_, i) => (
      <mesh key={i} material={creamMat} castShadow position={[-8 + i * 0.55, 0.32, 5.05]}>
        <boxGeometry args={[0.09, 0.64, 0.045]} /></mesh>
    ))}
    {[0.22, 0.5].map((y) => (
      <mesh key={y} material={creamMat} position={[0.8, y, 5.03]}>
        <boxGeometry args={[18.4, 0.07, 0.04]} /></mesh>
    ))}
    {/* pohon + semak */}
    <Tree x={-4.2} z={4.8} s={1.05} /><Tree x={0.5} z={4.7} s={0.92} />
    <Tree x={3.3} z={4.8} s={1.1} /><Tree x={7.2} z={4.85} s={1.0} />
    <Tree x={-7.6} z={4.9} s={0.95} /><Tree x={10.4} z={4.9} s={1.05} />
    {[-5.8, -2.4, 1.9, 4.6, 6.3, 8.8].map((x, i) => (
      <mesh key={x} material={i % 2 ? leafDMat : leafMat} castShadow position={[x, 0.3, 5.42]} scale={[1.25, 0.62, 0.8]}>
        <sphereGeometry args={[0.5, 18, 12]} /></mesh>
    ))}
    {/* bunga di rumput utara + selatan */}
    {Array.from({length: 46}, (_, i) => {
      const x = -7.5 + hash(i * 3 + 1) * 17;
      const z = i % 3 === 0 ? 8.7 + hash(i * 5) * 1.1 : 5.55 + hash(i * 5) * 0.45;
      const cols = ['#ef6aa5', '#ffd23f', '#ffffff', '#f07d1e'];
      return <mesh key={i} position={[x, 0.09, z]}>
        <sphereGeometry args={[0.045, 8, 6]} />
        <meshBasicMaterial color={cols[i % 4]} /></mesh>;
    })}
    {/* bangku taman */}
    <group position={[BENCH[0], 0, BENCH[1]]}>
      {[-0.16, 0, 0.16].map((dz) => (
        <mesh key={dz} material={woodMat} castShadow position={[0, 0.46, dz]}><boxGeometry args={[1.6, 0.07, 0.14]} /></mesh>
      ))}
      {[0.7, 0.9].map((y) => (
        <mesh key={y} material={woodMat} castShadow position={[0, y, -0.27]} rotation={[-0.14, 0, 0]}>
          <boxGeometry args={[1.6, 0.15, 0.055]} /></mesh>
      ))}
      {[-0.7, 0.7].map((dx) => (
        <React.Fragment key={dx}>
          <mesh material={ironMat} castShadow position={[dx, 0.23, 0.16]}><boxGeometry args={[0.09, 0.46, 0.09]} /></mesh>
          <mesh material={ironMat} castShadow position={[dx, 0.45, -0.24]} rotation={[-0.14, 0, 0]}>
            <boxGeometry args={[0.09, 0.95, 0.09]} /></mesh>
          <mesh material={ironMat} position={[dx, 0.62, 0.02]}><boxGeometry args={[0.07, 0.05, 0.52]} /></mesh>
        </React.Fragment>
      ))}
    </group>
    {/* papan TAMAN */}
    {[SIGN[0] - 0.42, SIGN[0] + 0.42].map((x) => (
      <mesh key={x} material={woodDMat} castShadow position={[x, 0.95, SIGN[1]]}>
        <cylinderGeometry args={[0.05, 0.06, 1.9, 10]} /></mesh>
    ))}
    <mesh material={signMat} castShadow position={[SIGN[0], 1.9, SIGN[1]]}>
      <boxGeometry args={[1.34, 0.64, 0.06]} /></mesh>
    {[0, Math.PI].map((ry) => (
      <mesh key={ry} position={[SIGN[0], 1.9, SIGN[1] + (ry === 0 ? 0.035 : -0.035)]} rotation={[0, ry, 0]}>
        <planeGeometry args={[1.28, 0.58]} /><meshBasicMaterial map={signTex} /></mesh>
    ))}
    <mesh material={woodDMat} castShadow position={[SIGN[0], 2.3, SIGN[1]]} rotation={[0, 0, 0]}>
      <boxGeometry args={[1.5, 0.09, 0.3]} /></mesh>
    {/* lampu taman */}
    {[-1.7, 6.9].map((x) => (
      <group key={x} position={[x, 0, 5.62]}>
        <mesh material={ironMat} castShadow position={[0, 1.35, 0]}><cylinderGeometry args={[0.04, 0.055, 2.7, 10]} /></mesh>
        <mesh position={[0, 2.82, 0]}><sphereGeometry args={[0.14, 16, 12]} />
          <meshBasicMaterial color="#fff6d8" /></mesh>
        <mesh material={ironMat} position={[0, 2.98, 0]}><coneGeometry args={[0.2, 0.14, 12]} /></mesh>
      </group>
    ))}
    {/* awan */}
    {[[-5.5, 6.2, 1.5, 1.1], [2.2, 6.8, 0.8, 1.35], [8.6, 6.0, 1.8, 0.95]].map(([x, y, z, s], i) => (
      <group key={i} position={[x, y, z]} scale={[s, s * 0.55, s]}>
        {[[-0.7, 0, 0, 0.55], [0, 0.16, 0, 0.75], [0.72, 0.02, 0, 0.58]].map(([dx, dy, dz, r], j) => (
          <mesh key={j} material={cloudMat} position={[dx, dy, dz]}><sphereGeometry args={[r, 18, 12]} /></mesh>
        ))}
      </group>
    ))}
  </>);
};

export const SetBefore: React.FC<P> = () => (<Park />);

/** kotak mainan kayu tumpah miring ke timur, label MAINAN di sisi selatan */
const ToyBox: React.FC = () => {
  const labelTex = React.useMemo(() => textTex('MAINAN', '#f7efdc', '#75604a', 512, 220), []);
  return (
    <group position={[BOX[0], 0.4, BOX[1]]} rotation={[0, 0.12, -1.08]}>
      {/* alas + dinding */}
      <mesh material={crateDMat} castShadow position={[0, -0.34, 0]}><boxGeometry args={[0.86, 0.07, 0.8]} /></mesh>
      {[0.375, -0.375].map((z) => (
        <mesh key={z} material={crateMat} castShadow position={[0, 0, z]}><boxGeometry args={[0.86, 0.68, 0.055]} /></mesh>
      ))}
      {[0.4, -0.4].map((x) => (
        <mesh key={x} material={crateMat} castShadow position={[x, 0, 0]}><boxGeometry args={[0.055, 0.68, 0.7]} /></mesh>
      ))}
      {/* bilah + bibir atas */}
      {[-0.2, 0.02, 0.24].map((y) => (
        <mesh key={y} material={crateDMat} position={[0, y, 0.408]}><boxGeometry args={[0.88, 0.055, 0.02]} /></mesh>
      ))}
      <mesh material={crateDMat} castShadow position={[0, 0.36, 0.375]}><boxGeometry args={[0.92, 0.07, 0.09]} /></mesh>
      <mesh material={crateDMat} castShadow position={[0, 0.36, -0.375]}><boxGeometry args={[0.92, 0.07, 0.09]} /></mesh>
      <mesh position={[0, -0.02, 0.412]}><planeGeometry args={[0.62, 0.27]} />
        <meshBasicMaterial map={labelTex} /></mesh>
      {/* bola cadangan masih di dalam mulut kotak */}
      <mesh material={BALL_MATS[4]} castShadow position={[-0.18, 0.3, 0.14]}><sphereGeometry args={[0.15, 20, 14]} /></mesh>
      <mesh material={BALL_MATS[5]} castShadow position={[0.16, 0.32, -0.16]}><sphereGeometry args={[0.14, 20, 14]} /></mesh>
    </group>
  );
};

/** bola bergaris putih, berputar mengikuti arah gelinding timur */
const Ball: React.FC<{pos: V3; i: number}> = ({pos, i}) => {
  const r = BALL_R[i];
  return (
    <group position={pos} rotation={[0.4, i * 0.9, -pos[0] / r]}>
      <mesh material={BALL_MATS[i]} castShadow><sphereGeometry args={[r, 24, 18]} /></mesh>
      <mesh material={stripeMat} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[r * 0.985, r * 0.17, 10, 28]} /></mesh>
      <mesh material={stripeMat} position={[r * 0.62, r * 0.62, r * 0.42]}>
        <sphereGeometry args={[r * 0.3, 12, 10]} /></mesh>
    </group>
  );
};

/** fedora overlay Goldman: menutupi fedora asli, miring sesudah kena bola */
const Fedora: React.FC<{pos: V3; tilt: number}> = ({pos, tilt}) => (
  <group position={pos} rotation={[0.05, 0, tilt]}>
    <mesh material={hatMat} castShadow><cylinderGeometry args={[0.37, 0.38, 0.035, 24]} /></mesh>
    <mesh material={hatMat} castShadow position={[0, 0.11, 0]}><cylinderGeometry args={[0.2, 0.235, 0.2, 24]} /></mesh>
    <mesh material={hatBandMat} position={[0, 0.05, 0]}><cylinderGeometry args={[0.24, 0.245, 0.075, 24]} /></mesh>
    <mesh material={hatMat} position={[0, 0.21, 0]} scale={[1, 0.35, 1]}><sphereGeometry args={[0.2, 20, 12]} /></mesh>
  </group>
);

/** bintang benturan kuning di fedora saat bola ungu kena */
const Impact: React.FC<{pos: V3; k: number}> = ({pos, k}) => {
  if (k < 0.04) return null;
  return (
    <group position={[pos[0] + 0.36, pos[1] + 0.16, pos[2] + 0.32]} scale={[k*1.7, k*1.7, k*1.7]}>
      {Array.from({length: 6}, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0]}
          rotation={[0, 0, a - Math.PI / 2]}>
          <coneGeometry args={[0.045, 0.2, 6]} /><meshBasicMaterial color="#ffd23f" /></mesh>;
      })}
      <mesh><sphereGeometry args={[0.07, 12, 10]} /><meshBasicMaterial color="#fff3b0" /></mesh>
    </group>
  );
};

/** adik kecil figuran: prop teal lebih pendek dari Arza, tertawa,
 *  tepuk tangan / lempar bola / melambai. Menghadap selatan (kamera),
 *  menoleh ke barat saat main lempar. */
const Child: React.FC<{f: number; laugh: number; arm: string; shot: string}> = ({f, laugh, arm, shot}) => {
  const hopY = Math.abs(Math.sin(f / 4.2)) * 0.055 * laugh;
  const yaw = shot === 'payoff' ? -0.65 : shot === 'twist' ? -0.35 : 0;
  let aL: [number, number, number] = [0, 0, 0.28 + Math.sin(f / 9) * 0.06];
  let aR: [number, number, number] = [0, 0, -0.28 - Math.cos(f / 9) * 0.06];
  if (arm === 'clap') {
    const c = Math.sin(f / 2.4) * 0.38;
    aL = [-1.15, 0, 0.55 + c]; aR = [-1.15, 0, -0.55 - c];
  } else if (arm === 'throw') {
    const t = Math.sin(f / 9.5);
    aR = [-0.5 - t * 0.9, 0, -0.9 - t * 0.7]; aL = [-0.4, 0, 0.75];
  } else if (arm === 'wave') {
    aR = [0, 0, -2.75 + Math.sin(f / 3.1) * 0.5]; aL = [0, 0, 0.3];
  }
  const Arm: React.FC<{side: 1 | -1; rot: [number, number, number]}> = ({side, rot}) => (
    <group position={[side * 0.185, 0.54, 0]} rotation={rot}>
      <mesh material={tealMat} castShadow position={[side * 0.02, -0.07, 0]} scale={[1, 1.15, 1]}>
        <sphereGeometry args={[0.075, 14, 10]} /></mesh>
      <mesh material={inkMat} castShadow position={[side * 0.035, -0.2, 0]} rotation={[0, 0, side * 0.12]}>
        <cylinderGeometry args={[0.032, 0.03, 0.26, 8]} /></mesh>
      <mesh material={skinMat} castShadow position={[side * 0.055, -0.35, 0]}>
        <sphereGeometry args={[0.052, 12, 10]} /></mesh>
    </group>
  );
  return (
    <group position={[CHILD[0], hopY, CHILD[1]]} rotation={[0, yaw, 0]} scale={[0.82, 0.82, 0.82]}>
      {/* kaki + sepatu */}
      {[-0.085, 0.085].map((dx) => (
        <React.Fragment key={dx}>
          <mesh material={tealDMat} castShadow position={[dx, 0.16, 0]}><cylinderGeometry args={[0.052, 0.058, 0.3, 10]} /></mesh>
          <mesh material={inkMat} castShadow position={[dx, 0.035, 0.045]} scale={[1, 0.55, 1.5]}>
            <sphereGeometry args={[0.062, 12, 10]} /></mesh>
        </React.Fragment>
      ))}
      {/* badan kaos teal + garis krem */}
      <mesh material={tealMat} castShadow position={[0, 0.46, 0]} scale={[1, 1.12, 0.82]}>
        <sphereGeometry args={[0.2, 20, 14]} /></mesh>
      <mesh material={creamMat} position={[0, 0.42, 0.145]}><boxGeometry args={[0.3, 0.055, 0.045]} /></mesh>
      <Arm side={1} rot={aR} /><Arm side={-1} rot={aL} />
      {/* kepala bola putih + rambut hitam */}
      <group position={[0, 0.78, 0]} rotation={[0, 0, Math.sin(f / 5) * 0.05 * (0.4 + laugh)]}>
        <mesh material={skinMat} castShadow scale={[1, 0.97, 0.94]}><sphereGeometry args={[0.185, 24, 18]} /></mesh>
        <mesh material={hairMat} castShadow position={[0, 0.055, -0.035]} scale={[1.02, 0.88, 1.0]}>
          <sphereGeometry args={[0.188, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52]} /></mesh>
        <mesh material={hairMat} position={[0.05, 0.17, 0.09]} rotation={[0.5, 0, -0.4]} scale={[1, 0.5, 1]}>
          <sphereGeometry args={[0.07, 12, 8]} /></mesh>
        {[-0.062, 0.062].map((dx) => (
          <React.Fragment key={dx}>
            <mesh material={inkMat} position={[dx, 0.015, 0.168]} scale={[0.8, 1.15, 0.5]}>
              <sphereGeometry args={[0.024, 12, 10]} /></mesh>
            <mesh material={cheekMat} position={[dx * 1.75, -0.055, 0.145]} scale={[1, 0.7, 0.4]}>
              <sphereGeometry args={[0.038, 12, 8]} /></mesh>
          </React.Fragment>
        ))}
        {/* mulut tertawa terbuka, membesar saat laugh */}
        <mesh material={mouthMat} position={[0, -0.075, 0.158]}
          scale={[0.9, 0.45 + laugh * 0.75, 0.45]}>
          <sphereGeometry args={[0.052, 14, 10]} /></mesh>
        {laugh > 0.25 && <mesh material={cheekMat} position={[0, -0.098, 0.168]} scale={[0.8, 0.4, 0.4]}>
          <sphereGeometry args={[0.032, 10, 8]} /></mesh>}
      </group>
    </group>
  );
};

export const SetAfter: React.FC<P> = ({f, st}) => {
  const ps = propState(f);
  void st;
  // nama beat dari frame (8 beat x 120 frame)
  const names = ['hook', 'kejar', 'pantul', 'topi', 'tangkap', 'twist', 'payoff', 'cta'];
  const shotName = names[Math.min(7, Math.floor(f / 120))];
  return (<>
    <ToyBox />
    {ps.balls.map((pos, i) => <Ball key={i} pos={pos} i={i} />)}
    {ps.hatOn && <Fedora pos={ps.hatPos} tilt={ps.hatTilt} />}
    <Impact pos={ps.hatPos} k={ps.impact} />
    <Child f={f} laugh={ps.childLaugh} arm={ps.childArm} shot={shotName} />
  </>);
};

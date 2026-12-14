// SET: "Magnetnya Menarik Semua Benda Besi!". Depan toko perkakas
// sore (set custom, beda dari dalam toko pagi 23/bakery sore 22/
// taman 21): fasad krem-mustard, papan PERKAKAS terbaca, awning
// garis slate-krem, pegboard perkakas kiri-kanan, jendela hangat,
// trotoar + tepi jalan, meja kerja panjang (magnet tapal kuda merah
// raksasa tengah, kotak kayu barat, papan kayu), rak pipa besi
// timur, krat + pot tanaman. AUDIO.voice narasi-magnet-raksasa.mp3
// (Rehan 8 segmen website ElevenLabs + SFX magnet, 36,000 dtk).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, BOX_X, BENCH_Z, type Stage, type ItemState} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-magnet-raksasa.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#eed9a8'});
const wallDMat = lookToon({color: '#d9bc7e'});
const slateMat = lookToon({color: '#33566b'});
const slateDMat = lookToon({color: '#26424f'});
const woodMat = lookToon({color: '#9a683c'});
const woodDMat = lookToon({color: '#75502c'});
const boardMat = lookToon({color: '#c99a5e'});
const floorMat = lookToon({color: '#cbb9a0'});
const floorDMat = lookToon({color: '#b09a7d'});
const roadMat = lookToon({color: '#6e6a66'});
const creamMat = lookToon({color: '#fbf3df'});
const steelMat = lookToon({color: '#c8ccd0'});
const steelDMat = lookToon({color: '#8f979e'});
const ironMat = lookToon({color: '#4c443e'});
const magnetMat = lookToon({color: '#d63a2e'});
const magnetDMat = lookToon({color: '#a82a20'});
const leafMat = lookToon({color: '#7d9b57'});
const terraMat = lookToon({color: '#c96f4a'});
const paneMat = new THREE.MeshBasicMaterial({color: '#ffd98f'});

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

/** pegboard perkakas statis: siluet palu/kunci/gunting/gregaji di papan */
const Pegboard: React.FC<{cx: number}> = ({cx}) => (
  <group position={[cx, 0, 4.52]}>
    <mesh material={woodDMat} position={[0, 1.8, 0]}><boxGeometry args={[2.3, 2.9, 0.1]} /></mesh>
    <mesh material={boardMat} position={[0, 1.8, 0.06]}><boxGeometry args={[2.14, 2.74, 0.04]} /></mesh>
    {[-0.72, -0.24, 0.24, 0.72].map((dx, i) => (
      <group key={dx} position={[dx, 2.55, 0.14]}>
        <mesh material={woodMat} position={[0, -0.28, 0]}><boxGeometry args={[0.07, 0.62, 0.05]} /></mesh>
        <mesh material={i % 2 ? steelDMat : ironMat} position={[0, 0.08, 0]}>
          <boxGeometry args={[0.34, 0.14, 0.07]} /></mesh>
      </group>
    ))}
    {[-0.72, -0.24, 0.24, 0.72].map((dx, i) => (
      <group key={dx} position={[dx, 1.55, 0.14]} rotation={[0, 0, i % 2 ? 0.18 : -0.14]}>
        <mesh material={steelMat} position={[0, -0.2, 0]}><boxGeometry args={[0.08, 0.55, 0.045]} /></mesh>
        <mesh material={steelDMat} position={[0, 0.16, 0]}><torusGeometry args={[0.11, 0.045, 8, 16]} /></mesh>
      </group>
    ))}
    {[-0.6, 0, 0.6].map((dx) => (
      <group key={dx} position={[dx, 0.72, 0.14]}>
        <mesh material={steelMat}><boxGeometry args={[0.5, 0.13, 0.04]} /></mesh>
        <mesh material={woodDMat} position={[-0.32, -0.05, 0]}><boxGeometry args={[0.16, 0.26, 0.06]} /></mesh>
      </group>
    ))}
  </group>
);

const Facade: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['PERKAKAS'], '#33566b', '#fbf3df'), []);
  return (<>
    {/* trotoar + tepi jalan selatan */}
    <mesh material={floorMat} receiveShadow position={[0, -0.03, 6.6]}><boxGeometry args={[14, 0.06, 5.2]} /></mesh>
    {[-5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5].map((x) => (
      <mesh key={x} material={floorDMat} position={[x, 0.004, 6.6]}><boxGeometry args={[0.04, 0.008, 5.2]} /></mesh>
    ))}
    <mesh material={roadMat} position={[0, -0.045, 9.6]}><boxGeometry args={[14, 0.05, 1.6]} /></mesh>
    <mesh material={creamMat} position={[0, 0.004, 9.05]}><boxGeometry args={[14, 0.008, 0.09]} /></mesh>
    {/* dinding fasad krem-mustard + lis slate */}
    <mesh material={wallMat} receiveShadow position={[0, 2.3, 4.25]}><boxGeometry args={[14, 4.6, 0.26]} /></mesh>
    <mesh material={slateMat} position={[0, 4.05, 4.42]}><boxGeometry args={[14, 0.3, 0.1]} /></mesh>
    <mesh material={wallDMat} position={[0, 0.28, 4.42]}><boxGeometry args={[14, 0.56, 0.08]} /></mesh>
    {/* papan PERKAKAS utuh tengah-atas */}
    <mesh material={slateMat} position={[0, 3.42, 4.44]}><boxGeometry args={[3.6, 0.72, 0.08]} /></mesh>
    <mesh position={[0, 3.42, 4.49]}><planeGeometry args={[3.48, 0.62]} /><meshBasicMaterial map={signTex} /></mesh>
    {/* jendela sore kiri-kanan papan */}
    {[-2.35, 2.35].map((x) => (
      <group key={x} position={[x, 3.42, 4.42]}>
        <mesh material={slateDMat}><boxGeometry args={[0.95, 0.95, 0.07]} /></mesh>
        <mesh material={paneMat} position={[0, 0, 0.045]}><planeGeometry args={[0.8, 0.8]} /></mesh>
        <mesh material={slateDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.05, 0.8, 0.02]} /></mesh>
        <mesh material={slateDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.8, 0.05, 0.02]} /></mesh>
      </group>
    ))}
    {/* awning garis slate-krem di atas meja kerja */}
    <group position={[0, 3.02, 5.05]} rotation={[0.42, 0, 0]}>
      {[-2.75, -2.2, -1.65, -1.1, -0.55, 0, 0.55, 1.1, 1.65, 2.2, 2.75].map((x, i) => (
        <mesh key={x} material={i % 2 ? creamMat : slateMat} position={[x, 0, 0]}>
          <boxGeometry args={[0.56, 0.04, 1.05]} /></mesh>
      ))}
    </group>
    <Pegboard cx={-3.6} />
    <Pegboard cx={3.6} />
    {/* rak pipa besi timur */}
    <group position={[3.15, 0, 5.6]}>
      {[-0.55, 0.55].map((dx) => (
        <mesh key={dx} material={ironMat} position={[dx, 0.75, 0]}><boxGeometry args={[0.07, 1.5, 0.07]} /></mesh>
      ))}
      {[0.35, 0.85, 1.35].map((y, i) => (
        <mesh key={y} material={i % 2 ? steelDMat : steelMat} position={[0, y, 0]}
          rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.055, 0.055, 1.35, 12]} /></mesh>
      ))}
    </group>
    {/* krat + pot tanaman barat */}
    <group position={[-3.5, 0, 6.2]}>
      <mesh material={woodMat} castShadow position={[0, 0.3, 0]}><boxGeometry args={[0.85, 0.6, 0.7]} /></mesh>
      {[-0.14, 0.14].map((y) => (
        <mesh key={y} material={woodDMat} position={[0, 0.3 + y, 0.36]}><boxGeometry args={[0.85, 0.09, 0.03]} /></mesh>
      ))}
      <mesh material={terraMat} castShadow position={[0.85, 0.26, 0.1]}>
        <cylinderGeometry args={[0.3, 0.23, 0.52, 14]} /></mesh>
      <mesh material={leafMat} castShadow position={[0.85, 0.72, 0.1]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.36, 14, 10]} /></mesh>
    </group>
  </>);
};

export const SetBefore: React.FC<P> = () => (<Facade />);

/** meja kerja panjang + kaki + laci */
const Bench: React.FC = () => (<>
  <group position={[0, 0, BENCH_Z]}>
    <mesh material={woodMat} castShadow receiveShadow position={[0, 0.92, 0]}>
      <boxGeometry args={[5.5, 0.08, 0.76]} /></mesh>
    <mesh material={woodDMat} position={[0, 0.72, 0.3]}><boxGeometry args={[5.3, 0.32, 0.05]} /></mesh>
    {[-1.8, 0, 1.8].map((x) => (
      <group key={x} position={[x, 0.72, 0.34]}>
        <mesh material={boardMat}><boxGeometry args={[1.3, 0.24, 0.03]} /></mesh>
        <mesh material={ironMat} position={[0, 0, 0.03]}><boxGeometry args={[0.3, 0.045, 0.03]} /></mesh>
      </group>
    ))}
    {[-2.55, 2.55].map((x) => [-0.28, 0.28].map((z) => (
      <mesh key={`${x}${z}`} material={ironMat} position={[x, 0.44, z]}>
        <boxGeometry args={[0.09, 0.88, 0.09]} /></mesh>
    )))}
    <mesh material={woodDMat} position={[0, 0.22, 0]}><boxGeometry args={[5.1, 0.05, 0.6]} /></mesh>
  </group>
</>);

/** magnet tapal kuda merah raksasa, kutub perak di bawah. Origin tengah. */
const Magnet: React.FC<{pos: [number, number, number]; scale: number}> = ({pos, scale}) => (
  <group position={pos} scale={[scale, scale, scale]}>
    <mesh material={magnetMat} castShadow position={[0, 0.28, 0]}>
      <torusGeometry args={[0.34, 0.145, 14, 28, Math.PI]} /></mesh>
    {[-0.34, 0.34].map((x) => (
      <group key={x} position={[x, 0, 0]}>
        <mesh material={magnetMat} castShadow position={[0, -0.05, 0]}>
          <boxGeometry args={[0.29, 0.72, 0.27]} /></mesh>
        <mesh material={magnetDMat} position={[0, 0.16, 0.14]}><boxGeometry args={[0.29, 0.1, 0.02]} /></mesh>
        <mesh material={steelMat} position={[0, -0.47, 0]}><boxGeometry args={[0.29, 0.14, 0.27]} /></mesh>
      </group>
    ))}
  </group>
);

/** benda besi kecil per jenis. Origin tengah, muka selatan. */
const Item: React.FC<{s: ItemState}> = ({s}) => (
  <group position={s.pos} rotation={[0, 0, s.rotZ]}>
    {s.kind === 'spoon' && <>
      <mesh material={steelMat} position={[0, -0.1, 0]}><boxGeometry args={[0.045, 0.3, 0.02]} /></mesh>
      <mesh material={steelMat} position={[0, 0.12, 0]} scale={[1, 1.35, 0.35]}>
        <sphereGeometry args={[0.075, 14, 10]} /></mesh>
    </>}
    {s.kind === 'fork' && <>
      <mesh material={steelMat} position={[0, -0.12, 0]}><boxGeometry args={[0.045, 0.28, 0.02]} /></mesh>
      {[-0.045, 0, 0.045].map((x) => (
        <mesh key={x} material={steelMat} position={[x, 0.12, 0]}><boxGeometry args={[0.025, 0.2, 0.02]} /></mesh>
      ))}
    </>}
    {s.kind === 'key' && <>
      <mesh material={steelDMat} position={[0, 0.12, 0]}><torusGeometry args={[0.07, 0.025, 8, 18]} /></mesh>
      <mesh material={steelDMat} position={[0, -0.08, 0]}><boxGeometry args={[0.05, 0.28, 0.025]} /></mesh>
      <mesh material={steelDMat} position={[0.05, -0.18, 0]}><boxGeometry args={[0.09, 0.045, 0.025]} /></mesh>
    </>}
    {s.kind === 'bolt' && <>
      <mesh material={steelDMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.085, 0.085, 0.09, 6]} /></mesh>
      <mesh material={steelMat} position={[0, -0.13, 0]}><cylinderGeometry args={[0.04, 0.04, 0.18, 10]} /></mesh>
    </>}
    {s.kind === 'can' && <>
      <mesh material={steelMat} castShadow><cylinderGeometry args={[0.11, 0.11, 0.3, 18]} /></mesh>
      <mesh material={slateMat}><cylinderGeometry args={[0.113, 0.113, 0.13, 18, 1, true]} /></mesh>
    </>}
    {s.kind === 'scissors' && <>
      {[-0.16, 0.16].map((r) => (
        <group key={r} rotation={[0, 0, r]}>
          <mesh material={steelMat} position={[0, 0.14, 0]}><boxGeometry args={[0.035, 0.3, 0.018]} /></mesh>
          <mesh material={magnetDMat} position={[0, -0.14, 0]}><torusGeometry args={[0.055, 0.02, 8, 16]} /></mesh>
        </group>
      ))}
    </>}
    {s.kind === 'wrench' && <>
      <mesh material={steelDMat} position={[0, -0.1, 0]}><boxGeometry args={[0.07, 0.34, 0.035]} /></mesh>
      <mesh material={steelDMat} position={[0, 0.16, 0]}><torusGeometry args={[0.095, 0.045, 8, 18]} /></mesh>
    </>}
    {s.kind === 'hammer' && <>
      <mesh material={woodMat} position={[0, -0.12, 0]}><boxGeometry args={[0.06, 0.4, 0.05]} /></mesh>
      <mesh material={ironMat} position={[0, 0.14, 0]}><boxGeometry args={[0.34, 0.13, 0.11]} /></mesh>
    </>}
  </group>
);

/** kacamata prop terpisah Goldman */
const Glasses: React.FC<{pos: [number, number, number]; rotZ: number; scale: number}> = ({pos, rotZ, scale}) => {
  if (scale < 0.02) return null;
  return (
    <group position={pos} rotation={[0, 0, rotZ]} scale={[scale, scale, scale]}>
      {[-0.11, 0.11].map((x) => (
        <mesh key={x} material={ironMat} position={[x, 0, 0]}>
          <torusGeometry args={[0.085, 0.018, 8, 22]} /></mesh>
      ))}
      <mesh material={ironMat}><boxGeometry args={[0.08, 0.025, 0.025]} /></mesh>
      {[-0.24, 0.24].map((x) => (
        <mesh key={x} material={ironMat} position={[x, 0.03, -0.08]} rotation={[0, x > 0 ? 0.5 : -0.5, 0]}>
          <boxGeometry args={[0.025, 0.025, 0.2]} /></mesh>
      ))}
    </group>
  );
};

/** kotak kayu + tutup berengsel belakang */
const WoodBox: React.FC<{lidRotX: number}> = ({lidRotX}) => (
  <group position={[BOX_X, 0.96, BENCH_Z]}>
    <mesh material={woodDMat} position={[0, 0.03, 0]}><boxGeometry args={[0.92, 0.06, 0.72]} /></mesh>
    <mesh material={woodMat} position={[0, 0.3, 0.34]}><boxGeometry args={[0.92, 0.56, 0.05]} /></mesh>
    <mesh material={woodMat} position={[0, 0.3, -0.34]}><boxGeometry args={[0.92, 0.56, 0.05]} /></mesh>
    {[-0.44, 0.44].map((x) => (
      <mesh key={x} material={woodMat} position={[x, 0.3, 0]}><boxGeometry args={[0.05, 0.56, 0.72]} /></mesh>
    ))}
    {[-0.12, 0.14].map((y) => (
      <mesh key={y} material={woodDMat} position={[0, 0.3 + y, 0.375]}><boxGeometry args={[0.92, 0.08, 0.03]} /></mesh>
    ))}
    <group position={[0, 0.58, -0.36]} rotation={[lidRotX, 0, 0]}>
      <mesh material={boardMat} castShadow position={[0, 0.03, 0.36]}>
        <boxGeometry args={[0.96, 0.06, 0.76]} /></mesh>
      <mesh material={woodDMat} position={[0, 0.08, 0.36]}><boxGeometry args={[0.96, 0.04, 0.12]} /></mesh>
    </group>
  </group>
);

/** troli besi kecil: keranjang kawat + pegangan + roda */
const Trolley: React.FC<{pos: [number, number, number]; wheel: number}> = ({pos, wheel}) => (
  <group position={pos}>
    <group position={[0, 0.62, 0]}>
      <mesh material={steelDMat} position={[0, -0.28, 0]}><boxGeometry args={[0.95, 0.05, 0.62]} /></mesh>
      {[-0.46, 0.46].map((x) => (
        <mesh key={x} material={steelDMat} position={[x, 0, 0]}><boxGeometry args={[0.04, 0.56, 0.62]} /></mesh>
      ))}
      {[-0.29, 0.29].map((z) => (
        <mesh key={z} material={steelDMat} position={[0, 0, z]}><boxGeometry args={[0.95, 0.56, 0.04]} /></mesh>
      ))}
      {[-0.3, -0.1, 0.1, 0.3].map((x) => (
        <mesh key={x} material={steelMat} position={[x, 0, 0.31]}><boxGeometry args={[0.03, 0.52, 0.02]} /></mesh>
      ))}
      <mesh material={ironMat} position={[0.58, 0.32, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.05, 0.62, 0.05]} /></mesh>
      <mesh material={ironMat} position={[0.72, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.56, 10]} /></mesh>
      {/* muatan besi di troli */}
      <mesh material={steelMat} position={[-0.2, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.6, 14]} /></mesh>
      <mesh material={ironMat} position={[0.22, 0.02, 0.1]}><boxGeometry args={[0.34, 0.24, 0.3]} /></mesh>
    </group>
    {[-0.38, 0.38].map((x) => [-0.24, 0.24].map((z) => (
      <group key={`${x}${z}`} position={[x, 0.14, z]} rotation={[0, 0, wheel]}>
        <mesh material={ironMat} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.06, 18]} /></mesh>
        <mesh material={steelMat} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.075, 12]} /></mesh>
      </group>
    )))}
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <Bench />
    <WoodBox lidRotX={ps.lidRotX} />
    <Magnet pos={ps.magnet.pos} scale={ps.magnet.scale} />
    {/* papan kayu: sandar -> diselipkan -> alas barisan */}
    <group position={ps.board.pos} rotation={[ps.board.rotX, 0, ps.board.rotZ]}>
      <mesh material={boardMat} castShadow><boxGeometry args={[1.7, 0.66, 0.05]} /></mesh>
      {[-0.24, 0, 0.24].map((y) => (
        <mesh key={y} material={woodDMat} position={[0, y, 0.032]}><boxGeometry args={[1.7, 0.035, 0.015]} /></mesh>
      ))}
    </group>
    {ps.items.map((s, i) => <Item key={i} s={s} />)}
    <Glasses pos={ps.glasses.pos} rotZ={ps.glasses.rotZ} scale={ps.glasses.scale} />
    <Trolley pos={ps.trolley.pos} wheel={ps.trolley.wheel} />
  </>);
};

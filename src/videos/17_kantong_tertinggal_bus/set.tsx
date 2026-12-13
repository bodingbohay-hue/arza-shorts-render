// SET: "Kantong Tertinggal, Busnya Sudah Datang". Halte sisi jalan golden
// + gerimis ringan: bangku/atap halte teal, tanda HALTE BUS, bus kota
// teal/krem besar tanpa merek di lane curb (pintu geser terbuka sisi
// trotoar, lampu menyala beat panggil, berangkat beat payoff), backdrop
// DINER/BOOKS sisi jauh (Town kit), genangan gerimis. Beda set/warna
// dominan dari Kucing (fasad BAKERY pink/krem). Posisi/keadaan prop dari
// stage.propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final tersambung + SFX bus (stitch 2026-12-13).
// proof lolos cek Pain dulu sebelum narasi/render).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import {propState, BENCH, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-kantong-tertinggal-bus.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} />
</>);

const tealMat = lookToon({color: '#2f7f86'});
const tealDMat = lookToon({color: '#1f5a63'});
const creamMat = lookToon({color: '#f4ead6'});
const stripeMat = lookToon({color: '#e8762a'});
const glassMat = new THREE.MeshToonMaterial({color: '#2a4258', transparent: true, opacity: 0.88});
const glassLitMat = new THREE.MeshToonMaterial({color: '#7a5a34', transparent: true, opacity: 0.92});
const inkMat = lookToon({color: '#241726'});
const tyreMat = lookToon({color: '#26242c'});
const hubMat = lookToon({color: '#d8d2c4'});
const interiorMat = lookToon({color: '#3a2e28'});
const seatMat = lookToon({color: '#7a4a3a'});
const lampOnMat = new THREE.MeshBasicMaterial({color: '#ffe9a8'});
const lampOffMat = lookToon({color: '#e8dcc0'});
const tailMat = new THREE.MeshBasicMaterial({color: '#c83a2e'});
const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const paperMat = lookToon({color: '#c89a62'});
const paperDMat = lookToon({color: '#a87c48'});
const breadMat = lookToon({color: '#d99a4e'});
const leafMat = lookToon({color: '#4d8f4a'});
const leafDMat = lookToon({color: '#35703a'});
const orangeMat = lookToon({color: '#e8762a'});
const bottleMat = lookToon({color: '#3f7a8c'});
const puddleMat = new THREE.MeshBasicMaterial({color: '#a8c4dc', transparent: true, opacity: 0.45, depthWrite: false});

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

/** bus kota teal/krem tanpa merek. Origin = tengah bus di tanah, depan -x,
 *  pintu geser sisi -z (trotoar) di x lokal -3,05. doorOpen 1=terbuka. */
const Bus: React.FC<{busX: number; doorOpen: number; lights: number; f: number}> = ({busX, doorOpen, lights, f}) => {
  const sideTex = React.useMemo(() => textTex(['BUS KOTA'], '#f4ead6', '#1f5a63', 1024, 128), []);
  const destTex = React.useMemo(() => textTex(['KOTA'], '#241726', '#f6c453', 512, 128), []);
  const bob = busX < 0 ? Math.sin(f / 3.1) * 0.012 : Math.sin(f / 17) * 0.004;
  const doorSlide = doorOpen * 0.72; // panel geser menyamping saat terbuka (lubang pintu lebih lebar, terbaca di hook)
  const winX = [-1.75, -0.55, 0.65, 1.85, 3.0];
  return (
    <group position={[1.6 + busX, bob, 10.55]}>
      {/* badan utama + interior gelap di balik pintu/jendela */}
      <mesh material={interiorMat} position={[0, 1.55, 0.12]}><boxGeometry args={[7.7, 2.45, 2.0]} /></mesh>
      {[[-3.74, 0.32], [0.69, 6.42]].map(([cx, w]) => (
        <React.Fragment key={cx}>
          <mesh material={tealMat} castShadow position={[cx, 0.62, -1.13]}><boxGeometry args={[w, 0.62, 0.08]} /></mesh>
          <mesh material={creamMat} castShadow position={[cx, 1.22, -1.13]}><boxGeometry args={[w, 0.58, 0.08]} /></mesh>
          <mesh material={stripeMat} position={[cx, 0.96, -1.18]}><boxGeometry args={[w, 0.13, 0.03]} /></mesh>
          <mesh material={tealMat} castShadow position={[cx, 2.52, -1.13]}><boxGeometry args={[w, 0.55, 0.08]} /></mesh>
        </React.Fragment>
      ))}
      {/* sisi jauh + belakang + depan */}
      <mesh material={tealMat} position={[0, 1.55, 1.13]}><boxGeometry args={[7.8, 2.5, 0.08]} /></mesh>
      <mesh material={creamMat} position={[0, 1.22, 1.18]}><boxGeometry args={[7.8, 0.58, 0.03]} /></mesh>
      <mesh material={tealDMat} castShadow position={[3.92, 1.55, 0]}><boxGeometry args={[0.08, 2.5, 2.3]} /></mesh>
      <mesh material={tealMat} castShadow position={[-3.92, 1.05, 0]}><boxGeometry args={[0.08, 1.5, 2.3]} /></mesh>
      <mesh material={tealMat} castShadow position={[-3.92, 2.62, 0]}><boxGeometry args={[0.08, 0.45, 2.3]} /></mesh>
      {/* atap krem membulat + pod AC */}
      <mesh material={creamMat} castShadow position={[0, 2.88, 0]} scale={[1, 0.32, 1]}>
        <cylinderGeometry args={[1.18, 1.18, 7.7, 20]} />
      </mesh>
      <mesh material={hubMat} position={[0.9, 3.12, 0]}><boxGeometry args={[2.2, 0.18, 1.1]} /></mesh>
      {/* pilar jendela sisi trotoar (lubang pintu x -3,58..-2,52 dibiarkan) */}
      {[-3.72, -2.42, -1.18, 0.02, 1.22, 2.42, 3.62].map((x) => (
        <mesh key={x} material={tealMat} position={[x, 1.9, -1.13]}><boxGeometry args={[0.16, 0.82, 0.08]} /></mesh>
      ))}
      {/* jendela penumpang + kaca sopir */}
      {winX.map((x) => (
        <React.Fragment key={x}>
          <mesh material={lights > 0.5 ? glassLitMat : glassMat} position={[x, 1.9, -1.12]}><boxGeometry args={[1.04, 0.78, 0.04]} /></mesh>
          <mesh material={creamMat} position={[x, 1.9, -1.15]} rotation={[0, 0, 0.5]}><boxGeometry args={[0.07, 0.85, 0.015]} /></mesh>
        </React.Fragment>
      ))}
      <mesh material={glassMat} position={[-3.72, 1.9, -0.55]}><boxGeometry args={[0.04, 0.78, 0.95]} /></mesh>
      {/* kaca depan + tanda tujuan + lampu depan */}
      <mesh material={glassMat} position={[-3.94, 1.98, 0]}><boxGeometry args={[0.04, 0.85, 1.95]} /></mesh>
      <mesh position={[-3.97, 2.62, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.25, 0.32]} />
        <meshBasicMaterial map={destTex} />
      </mesh>
      {[-0.78, 0.78].map((z) => (
        <React.Fragment key={z}>
          <mesh material={lights > 0.05 ? lampOnMat : lampOffMat} position={[-3.98, 0.82, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 0.06, 18]} />
          </mesh>
          <mesh material={tailMat} position={[3.98, 0.9, z]}><boxGeometry args={[0.05, 0.28, 0.16]} /></mesh>
        </React.Fragment>
      ))}
      {lights > 0.05 && (
        <mesh position={[-4.75, 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.95, 1.7, 20, 1, true]} />
          <meshBasicMaterial color="#ffe9a8" transparent opacity={0.16 * lights} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      )}
      {/* grille + bumper + spion */}
      <mesh material={inkMat} position={[-3.97, 0.55, 0]}><boxGeometry args={[0.05, 0.3, 0.9]} /></mesh>
      <mesh material={hubMat} position={[-4.0, 0.3, 0]}><boxGeometry args={[0.14, 0.18, 2.25]} /></mesh>
      <mesh material={hubMat} position={[4.0, 0.3, 0]}><boxGeometry args={[0.14, 0.18, 2.25]} /></mesh>
      <mesh material={inkMat} position={[-3.85, 2.15, -1.32]}><boxGeometry args={[0.06, 0.34, 0.2]} /></mesh>
      {/* tulisan sisi */}
      <mesh position={[1.15, 1.22, -1.185]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.7, 0.34]} />
        <meshBasicMaterial map={sideTex} transparent />
      </mesh>
      {/* interior pintu terang + bingkai oranye: lubang pintu terbaca sejak hook */}
      <mesh position={[-3.05, 1.28, -0.78]}><boxGeometry args={[1.02, 1.92, 0.04]} />
        <meshBasicMaterial color="#ffdf9e" /></mesh>
      {[-3.62, -2.48].map((x) => (
        <mesh key={x} material={stripeMat} position={[x, 1.28, -1.19]}><boxGeometry args={[0.09, 2.0, 0.05]} /></mesh>
      ))}
      <mesh material={stripeMat} position={[-3.05, 2.32, -1.19]}><boxGeometry args={[1.23, 0.09, 0.05]} /></mesh>
      <mesh position={[-3.05, 0.24, -1.24]}><boxGeometry args={[1.05, 0.06, 0.05]} />
        <meshBasicMaterial color="#ffe9a8" /></mesh>
      {/* pintu geser dua panel + tangga + pegangan */}
      {[-1, 1].map((s) => (
        <group key={s} position={[-3.05 + s * (0.27 + doorSlide), 1.28, -1.1]}>
          <mesh material={tealDMat} castShadow><boxGeometry args={[0.52, 1.95, 0.06]} /></mesh>
          <mesh material={glassMat} position={[0, 0.55, -0.04]}><boxGeometry args={[0.4, 0.7, 0.03]} /></mesh>
          <mesh material={stripeMat} position={[0, -0.35, -0.04]}><boxGeometry args={[0.52, 0.12, 0.03]} /></mesh>
        </group>
      ))}
      <mesh material={hubMat} position={[-3.05, 0.3, -1.02]}><boxGeometry args={[1.0, 0.09, 0.42]} /></mesh>
      <mesh material={hubMat} position={[-3.05, 0.12, -1.22]}><boxGeometry args={[1.0, 0.09, 0.3]} /></mesh>
      <mesh material={stripeMat} position={[-2.48, 1.35, -1.02]}><cylinderGeometry args={[0.03, 0.03, 1.5, 10]} /></mesh>
      {/* kursi + siluet sopir di dalam */}
      {[-1.2, 0.1, 1.4, 2.7].map((x) => (
        <mesh key={x} material={seatMat} position={[x, 1.05, -0.55]}><boxGeometry args={[0.75, 0.95, 0.5]} /></mesh>
      ))}
      <group position={[-3.35, 0, 0.52]}>
        <mesh material={tealDMat} position={[0, 1.15, 0]}><boxGeometry args={[0.42, 0.75, 0.4]} /></mesh>
        <mesh material={lookToon({color: '#e8c8a8'})} position={[0, 1.78, 0]}><sphereGeometry args={[0.19, 18, 14]} /></mesh>
        <mesh material={inkMat} position={[-0.02, 1.95, 0]}><cylinderGeometry args={[0.2, 0.21, 0.09, 18]} /></mesh>
        <mesh material={inkMat} position={[-0.38, 1.25, 0]} rotation={[0, Math.PI / 2, 0.5]}>
          <torusGeometry args={[0.24, 0.035, 8, 24]} />
        </mesh>
      </group>
      {/* roda sisi trotoar + jauh */}
      {[[-2.75, -1.08], [2.65, -1.08], [-2.75, 1.08], [2.65, 1.08]].map(([x, z], i) => (
        <group key={i} position={[x, 0.42, z]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={tyreMat} castShadow><cylinderGeometry args={[0.42, 0.42, 0.26, 24]} /></mesh>
          <mesh material={hubMat} position={[0, z < 0 ? -0.14 : 0.14, 0]}><cylinderGeometry args={[0.19, 0.19, 0.03, 18]} /></mesh>
        </group>
      ))}
      {[-2.75, 2.65].map((x) => (
        <mesh key={x} material={inkMat} position={[x, 0.78, -1.14]}><boxGeometry args={[1.0, 0.3, 0.04]} /></mesh>
      ))}
    </group>
  );
};

/** halte: bangku kayu tanpa sandaran (tidak menutup kantong/anak), tiang +
 *  atap teal, lampu hangat, tanda HALTE BUS dua sisi. */
const Halte: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['HALTE', 'BUS'], '#f4ead6', '#1f5a63', 512, 512), []);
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
    <mesh material={tealDMat} castShadow position={[4.85, 1.3, 7.9]}><cylinderGeometry args={[0.045, 0.055, 2.6, 12]} /></mesh>
    {[0, Math.PI].map((ry) => (
      <mesh key={ry} position={[4.85, 2.28, 7.9]} rotation={[0, ry, 0]}>
        <planeGeometry args={[0.62, 0.62]} />
        <meshBasicMaterial map={signTex} side={THREE.DoubleSide} />
      </mesh>
    ))}
    <mesh material={tealDMat} position={[4.85, 2.28, 7.9]}><boxGeometry args={[0.66, 0.66, 0.04]} /></mesh>
  </>);
};

/** kantong belanjaan penuh: kantong kertas besar + roti panjang, sayur
 *  hijau, jeruk, botol menyembul. Origin = alas bawah tengah. */
const Bag: React.FC<{pos: V3; rot: V3}> = ({pos, rot}) => (
  <group position={pos} rotation={rot} scale={[0.8, 0.8, 0.8]}>
    <mesh material={paperMat} castShadow position={[0, 0.27, 0]}><boxGeometry args={[0.52, 0.54, 0.38]} /></mesh>
    <mesh material={paperDMat} position={[0, 0.55, 0]}><boxGeometry args={[0.56, 0.07, 0.42]} /></mesh>
    <mesh material={paperDMat} position={[0, 0.27, -0.2]}><boxGeometry args={[0.4, 0.34, 0.02]} /></mesh>
    <mesh material={stripeMat} position={[0, 0.3, -0.215]}><boxGeometry args={[0.3, 0.09, 0.015]} /></mesh>
    {[-0.15, 0.15].map((dx) => (
      <mesh key={dx} material={paperDMat} position={[dx, 0.62, 0]} rotation={[0, 0, dx > 0 ? -0.25 : 0.25]}>
        <torusGeometry args={[0.09, 0.018, 8, 18, Math.PI]} />
      </mesh>
    ))}
    {/* isi menyembul: roti panjang miring, sayur, jeruk, botol */}
    <group position={[-0.14, 0.72, -0.05]} rotation={[0, 0, 0.55]}>
      <mesh material={breadMat} castShadow scale={[1, 2.6, 1]}><sphereGeometry args={[0.075, 14, 10]} /></mesh>
    </group>
    <mesh material={leafMat} castShadow position={[0.13, 0.66, 0.06]} scale={[1, 0.8, 1]}><sphereGeometry args={[0.13, 14, 10]} /></mesh>
    <mesh material={leafDMat} position={[0.02, 0.72, -0.1]} scale={[1, 0.75, 1]}><sphereGeometry args={[0.1, 12, 10]} /></mesh>
    <mesh material={orangeMat} position={[0.17, 0.62, -0.12]}><sphereGeometry args={[0.075, 14, 10]} /></mesh>
    <group position={[-0.02, 0.68, 0.13]}>
      <mesh material={bottleMat}><cylinderGeometry args={[0.05, 0.055, 0.24, 12]} /></mesh>
      <mesh material={bottleMat} position={[0, 0.16, 0]}><cylinderGeometry args={[0.02, 0.04, 0.1, 10]} /></mesh>
      <mesh material={stripeMat} position={[0, 0.22, 0]}><cylinderGeometry args={[0.024, 0.024, 0.04, 10]} /></mesh>
    </group>
  </group>
);

const Jeruk: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <mesh material={orangeMat} castShadow><sphereGeometry args={[0.085, 18, 14]} /></mesh>
    <mesh material={leafDMat} position={[0.02, 0.09, 0]} rotation={[0, 0, -0.5]} scale={[1, 0.35, 0.55]}>
      <sphereGeometry args={[0.05, 12, 8]} />
    </mesh>
  </group>
);

const RAIN_N = 240;
export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  const rainPos = React.useMemo(() => {
    const arr = new Float32Array(RAIN_N * 6);
    for (let i = 0; i < RAIN_N; i++) {
      const x = -7 + hash(i * 3 + 1) * 15;
      const z = 4.5 + hash(i * 3 + 2) * 10;
      const sp = 0.3 + hash(i * 3 + 3) * 0.07;
      const y = 7 - ((hash(i * 7 + 5) * 7 + f * sp) % 7);
      arr[i * 6] = x; arr[i * 6 + 1] = y; arr[i * 6 + 2] = z;
      arr[i * 6 + 3] = x - 0.05; arr[i * 6 + 4] = y - 0.34; arr[i * 6 + 5] = z;
    }
    return arr;
  }, [f]);
  return (<>
    <Bus busX={ps.busX} doorOpen={ps.doorOpen} lights={ps.lights} f={f} />
    <Halte />
    <Bag pos={ps.bag} rot={ps.bagRot} />
    {ps.jeruk.map((p, i) => <Jeruk key={i} pos={p} />)}
    {/* gerimis ringan */}
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[rainPos, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#c8d8e8" transparent opacity={0.4} depthWrite={false} />
    </lineSegments>
    {/* genangan di trotoar + jalan */}
    {[[1.2, 7.9, 0.85], [3.9, 6.7, 0.65], [-1.6, 8.5, 0.75], [-3.4, 7.4, 0.6], [0.6, 12.6, 1.15], [-4.6, 11.8, 0.95]].map(([x, z, s], i) => (
      <mesh key={i} material={puddleMat} position={[x, 0.015, z]} rotation={[-Math.PI / 2, 0, i * 0.7]} scale={[s, s * 0.45, 1]}>
        <circleGeometry args={[0.55, 24]} />
      </mesh>
    ))}
  </>);
};

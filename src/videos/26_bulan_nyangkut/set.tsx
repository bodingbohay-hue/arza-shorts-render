// SET: "Bulannya Nyangkut di Pohon!". Depan toko MALAM hari
// (set custom; kit belum punya Tod night -> grade golden = lampu
// hangat toko, malam dibangun di sini): backdrop langit biru tua
// berbintang menutup sky cylinder, fasad toko gelap + sign GROCERY
// menyala + jendela hangat + awning + lampu gantung, pohon besar
// timur dengan bulan purnama RAKSASA krem nyangkut di ranting
// (ternyata balon dekorasi: simpul + pita di bawahnya), tangga
// sandar, sapu panjang, daun jatuh, confetti payoff.
// AUDIO.voice null (PROOF: narasi Rehan BELUM dibuat; stitch siap
// di audio-stitch.py, tinggal pasang seg1..8.mp3).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, leafAt, confettiAt, MOON_R, POP_T, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-bulan-nyangkut.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#3a4a6b'});
const wallDMat = lookToon({color: '#2c3a56'});
const trimMat = lookToon({color: '#8a6a48'});
const awningMat = lookToon({color: '#1f6a72'});
const awning2Mat = lookToon({color: '#e8dcc0'});
const paveMat = lookToon({color: '#46536e'});
const paveDMat = lookToon({color: '#39465f'});
const roadMat = lookToon({color: '#2a3448'});
const barkMat = lookToon({color: '#2e2622'});
const barkDMat = lookToon({color: '#241c18'});
const leafMat = lookToon({color: '#1e4028'});
const leafDMat = lookToon({color: '#17331f'});
const leafFallMat = lookToon({color: '#4a8a52'});
const woodMat = lookToon({color: '#d9a45c'});
const woodDMat = lookToon({color: '#7d5627'});
const ropeMat = lookToon({color: '#e0cfa4'});
const moonMat = new THREE.MeshBasicMaterial({color: '#f7eed3'});
const craterMat = new THREE.MeshBasicMaterial({color: '#e3d3ac'});
const knotMat = lookToon({color: '#d0532f'});
const ribbonMat = lookToon({color: '#2f9aa6'});
const winMat = new THREE.MeshBasicMaterial({color: '#ffb85c'});
const win2Mat = new THREE.MeshBasicMaterial({color: '#ffc978'});
const bulbMat = new THREE.MeshBasicMaterial({color: '#ffd98f'});
const glowMat = new THREE.MeshBasicMaterial({color: '#ffbe6e', transparent: true, opacity: 0.08, depthWrite: false});
const moonGlowMat = new THREE.MeshBasicMaterial({color: '#fff3cf', transparent: true, opacity: 0.12, depthWrite: false});
const doorMat = lookToon({color: '#1f4a52'});
const crateMat = lookToon({color: '#8a6a48'});

function skyTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#101f42'); grad.addColorStop(0.55, '#1b3060'); grad.addColorStop(1, '#2c4472');
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 260; i++) {
    const x = rnd() * 1024, y = rnd() * 400, r = 0.8 + rnd() * 1.9;
    g.fillStyle = `rgba(255,246,220,${0.45 + rnd() * 0.55})`;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    if (r > 2.2) { g.fillRect(x - r * 2.6, y - 0.7, r * 5.2, 1.4); g.fillRect(x - 0.7, y - r * 2.6, 1.4, r * 5.2); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function signTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#274b57'; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = '#ffd98f'; g.lineWidth = 10; g.strokeRect(14, 14, 996, 228);
  g.fillStyle = '#ffe9b8'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 138px "Archivo Black", Impact, sans-serif';
  g.fillText('GROCERY', 512, 136);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** silinder antara dua titik (tali, gagang sapu, ranting) */
const Tube: React.FC<{a: V3; b: V3; r: number; mat: THREE.Material}> = ({a, b, r, mat}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va), len = dir.length();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <mesh material={mat} position={mid} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 8]} />
    </mesh>
  );
};

const NightShop: React.FC = () => {
  const sky = React.useMemo(skyTex, []);
  const sign = React.useMemo(signTex, []);
  return (<>
    {/* langit malam berbintang menutup sky cylinder golden */}
    <mesh position={[0, 4.2, 2.3]}><planeGeometry args={[40, 22]} />
      <meshBasicMaterial map={sky} /></mesh>
    {/* tanah: trotoar + jalan gelap foreground + kolam cahaya hangat */}
    <mesh material={roadMat} position={[0, -0.07, 9.5]}>
      <boxGeometry args={[40, 0.05, 16]} /></mesh>
    <mesh material={paveMat} receiveShadow position={[0, -0.03, 5.9]}>
      <boxGeometry args={[20, 0.06, 5.2]} /></mesh>
    {[-3.6, -1.8, 0, 1.8, 3.6].map((x) => (
      <mesh key={x} material={paveDMat} position={[x, 0.004, 5.9]}>
        <boxGeometry args={[0.07, 0.008, 5.2]} /></mesh>
    ))}
    <mesh material={paveDMat} position={[0, -0.02, 8.55]}>
      <boxGeometry args={[20, 0.04, 0.22]} /></mesh>
    <mesh material={glowMat} position={[-0.6, 0.012, 5.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.6, 0.62, 1]}>
      <circleGeometry args={[2.3, 36]} /></mesh>
    <mesh material={awning2Mat} position={[0, 0.006, 7.9]}>
      <boxGeometry args={[20, 0.012, 0.14]} /></mesh>
    {[[-1.7, 8.6, 1.15], [1.35, 9.3, 1.5], [3.1, 8.35, 0.85]].map(([x, z, r], i) => (
      <group key={i} position={[x, 0.008, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh scale={[1.5, 0.55, 1]}><circleGeometry args={[r * 0.55, 28]} />
          <meshBasicMaterial color="#42557c" transparent opacity={0.55} /></mesh>
        <mesh position={[0.1, 0, 0.01]} scale={[1.1, 0.22, 1]}><circleGeometry args={[r * 0.4, 24]} />
          <meshBasicMaterial color="#ffb85c" transparent opacity={0.28} /></mesh>
      </group>
    ))}
    {/* fasad toko gelap */}
    <mesh material={wallMat} position={[0, 1.65, 3.55]}><boxGeometry args={[9.2, 3.3, 0.2]} /></mesh>
    <mesh material={wallDMat} position={[0, 3.42, 3.55]}><boxGeometry args={[9.2, 0.26, 0.3]} /></mesh>
    <mesh material={trimMat} position={[0, 0.16, 3.66]}><boxGeometry args={[9.2, 0.32, 0.06]} /></mesh>
    {/* sign GROCERY menyala barat (tidak ketutup bulan) */}
    <mesh position={[-1.5, 2.82, 3.68]}><planeGeometry args={[2.2, 0.55]} />
      <meshBasicMaterial map={sign} /></mesh>
    <mesh material={glowMat} position={[-1.5, 2.82, 3.7]} scale={[1.5, 0.5, 1]}>
      <circleGeometry args={[1.15, 32]} /></mesh>
    {/* jendela hangat + kusen */}
    {[[-2.85, winMat], [-1.55, win2Mat], [0.15, winMat]].map(([x, m], i) => (
      <group key={i} position={[x as number, 1.18, 3.67]}>
        <mesh material={m as THREE.Material}><planeGeometry args={[1.05, 1.35]} /></mesh>
        <mesh material={wallDMat} position={[0, 0, 0.012]}><boxGeometry args={[0.06, 1.35, 0.02]} /></mesh>
        <mesh material={wallDMat} position={[0, 0.1, 0.012]}><boxGeometry args={[1.05, 0.06, 0.02]} /></mesh>
        <mesh material={glowMat} position={[0, 0, 0.03]} scale={[0.85, 1.05, 1]}>
          <circleGeometry args={[0.85, 28]} /></mesh>
      </group>
    ))}
    {/* awning belang miring di atas jendela */}
    <group position={[-1.35, 2.06, 3.98]} rotation={[0.42, 0, 0]}>
      {[-1.65, -1.1, -0.55, 0, 0.55, 1.1, 1.65].map((x, i) => (
        <mesh key={x} material={i % 2 ? awning2Mat : awningMat} castShadow position={[x, 0, 0]}>
          <boxGeometry args={[0.55, 0.05, 0.85]} /></mesh>
      ))}
    </group>
    {/* pintu timur kaca hangat (arah Goldman cameo) */}
    <group position={[2.85, 0, 3.67]}>
      <mesh material={doorMat} position={[0, 1.02, 0]}><boxGeometry args={[0.92, 2.04, 0.07]} /></mesh>
      <mesh material={win2Mat} position={[0, 1.42, 0.045]}><planeGeometry args={[0.62, 0.95]} /></mesh>
      <mesh material={bulbMat} position={[0.34, 1.0, 0.07]}><sphereGeometry args={[0.045, 10, 8]} /></mesh>
      <mesh material={glowMat} position={[0, 1.3, 0.06]} scale={[0.8, 1.2, 1]}>
        <circleGeometry args={[0.8, 28]} /></mesh>
    </group>
    {/* lampu gantung sepanjang awning + ke pohon */}
    {[-3.0, -2.45, -1.9, -1.35, -0.8, -0.25, 0.3].map((x, i) => (
      <mesh key={x} material={bulbMat} position={[x, 1.86 - 0.05 * Math.sin(i * 1.4), 4.32]}>
        <sphereGeometry args={[0.05, 10, 8]} /></mesh>
    ))}
    {/* tiang lampu jalan barat (depth foreground tepi) */}
    <group position={[-2.95, 0, 5.1]}>
      <mesh material={wallDMat} castShadow position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.045, 0.06, 2.7, 10]} /></mesh>
      <mesh material={bulbMat} position={[0, 2.82, 0]}><sphereGeometry args={[0.14, 14, 10]} /></mesh>
      <mesh material={glowMat} position={[0, 2.82, 0.05]}><circleGeometry args={[0.5, 28]} /></mesh>
    </group>
    {/* peti + barel barat */}
    <group position={[-2.1, 0, 5.2]}>
      <mesh material={crateMat} castShadow position={[0, 0.25, 0]}><boxGeometry args={[0.52, 0.5, 0.52]} /></mesh>
      <mesh material={woodDMat} position={[0, 0.25, 0.27]}><boxGeometry args={[0.56, 0.08, 0.03]} /></mesh>
      <mesh material={crateMat} castShadow position={[0.12, 0.68, -0.05]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.42, 0.36, 0.42]} /></mesh>
    </group>
    <mesh material={awningMat} castShadow position={[3.35, 0.34, 4.6]}>
      <cylinderGeometry args={[0.27, 0.27, 0.68, 16]} /></mesh>
  </>);
};

const BigTree: React.FC = () => (<>
  {/* batang besar timur + ranting menggapai bulan */}
  <mesh material={barkMat} castShadow position={[1.58, 1.45, 4.82]}>
    <cylinderGeometry args={[0.17, 0.27, 2.9, 12]} /></mesh>
  <mesh material={barkDMat} position={[1.58, 0.14, 4.82]} scale={[1.5, 0.4, 1.5]}>
    <sphereGeometry args={[0.34, 14, 10]} /></mesh>
  <Tube a={[1.58, 2.5, 4.82]} b={[0.85, 3.55, 4.78]} r={0.085} mat={barkMat} />
  <Tube a={[1.58, 2.75, 4.82]} b={[2.45, 3.7, 4.7]} r={0.075} mat={barkMat} />
  <Tube a={[1.05, 3.3, 4.8]} b={[0.25, 3.95, 4.72]} r={0.05} mat={barkDMat} />
  {/* kanopi gelap di belakang/atas bulan: bulan krem pop di depannya */}
  {([[2.05, 4.05, 4.62, 1.05], [1.05, 4.45, 4.58, 0.92], [2.95, 3.6, 4.66, 0.8],
     [0.15, 4.2, 4.6, 0.72], [2.6, 4.5, 4.55, 0.78]] as [number, number, number, number][]).map(([x, y, z, r], i) => (
    <mesh key={i} material={i % 2 ? leafMat : leafDMat} castShadow position={[x, y, z]} scale={[1.18, 0.88, 0.9]}>
      <sphereGeometry args={[r, 20, 14]} /></mesh>
  ))}
  {/* semak kaki pohon */}
  <mesh material={leafDMat} castShadow position={[2.25, 0.3, 5.15]} scale={[1.3, 0.75, 0.9]}>
    <sphereGeometry args={[0.42, 16, 12]} /></mesh>
</>);

export const SetBefore: React.FC<P> = () => (<><NightShop /><BigTree /></>);

const CONFETTI_COLORS = ['#ff5a76', '#ffd23e', '#3ec6e0', '#7ee06a', '#c792ff', '#ff9a3e'];
const confettiMats = CONFETTI_COLORS.map((c) => new THREE.MeshBasicMaterial({color: c, side: THREE.DoubleSide}));

export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  const ps = propState(f);
  const m = ps.moon;
  // tali melengkung (bezier kuadrat, sag di tengah)
  const ropePts: V3[] = [];
  for (let i = 0; i <= 5; i++) {
    const u = i / 5;
    ropePts.push([
      ps.ropeA[0] + (ps.ropeB[0] - ps.ropeA[0]) * u,
      ps.ropeA[1] + (ps.ropeB[1] - ps.ropeA[1]) * u - ps.ropeSag * 4 * u * (1 - u),
      ps.ropeA[2] + (ps.ropeB[2] - ps.ropeA[2]) * u,
    ]);
  }
  const popU = t - POP_T;
  return (<>
    {/* tangga sandar pohon (goyang saat dipanjat/didorong) */}
    <group position={[2.08, 0, 5.72]} rotation={[-0.24, 0, ps.ladderWobble]}>
      {[-0.21, 0.21].map((x) => (
        <mesh key={x} material={woodMat} castShadow position={[x, 1.38, 0]}>
          <boxGeometry args={[0.07, 2.76, 0.05]} /></mesh>
      ))}
      {[0.32, 0.64, 0.96, 1.28, 1.6, 1.92, 2.24, 2.56].map((y) => (
        <mesh key={y} material={woodDMat} position={[0, y, 0.01]}>
          <boxGeometry args={[0.46, 0.055, 0.045]} /></mesh>
      ))}
    </group>
    {/* sapu panjang: gagang grip->tip + kepala ijuk di ujung */}
    <Tube a={ps.broomGrip} b={ps.broomTip} r={0.045} mat={woodMat} />
    <group position={ps.broomTip}>
      <mesh material={woodDMat} castShadow><boxGeometry args={[0.42, 0.13, 0.11]} /></mesh>
      {[-0.11, -0.04, 0.04, 0.11].map((x) => (
        <mesh key={x} material={ropeMat} position={[x, 0.12, 0]} rotation={[0, 0, x * 1.6]}>
          <boxGeometry args={[0.06, 0.24, 0.08]} /></mesh>
      ))}
    </group>
    {/* tali balon ke tangan Arza */}
    {m.visible && ropePts.slice(0, 5).map((a, i) => (
      <Tube key={i} a={a} b={ropePts[i + 1]} r={0.022} mat={ropeMat} />
    ))}
    {/* bulan raksasa krem + kawah + halo + simpul balon berpita */}
    {m.visible && (
      <group position={m.pos} rotation={[0, 0, m.rotZ]}>
        <mesh material={moonGlowMat} position={[0, 0, -0.25]}><circleGeometry args={[MOON_R * 1.2, 40]} /></mesh>
        <mesh castShadow scale={[1 / Math.sqrt(m.squash), m.squash, 1 / Math.sqrt(m.squash)]}>
          <sphereGeometry args={[MOON_R, 36, 26]} />
          <meshBasicMaterial color="#f7eed3" />
        </mesh>
        {([[-0.34, 0.3, 0.24], [0.3, 0.48, 0.17], [0.42, -0.18, 0.21], [-0.18, -0.42, 0.15], [0.05, 0.05, 0.13]] as [number, number, number][]).map(([x, y, r], i) => (
          <mesh key={i} material={craterMat}
            position={[x / Math.sqrt(m.squash), y * m.squash, Math.sqrt(Math.max(0.05, MOON_R * MOON_R - x * x - y * y)) * 0.99]}
            scale={[1, 1, 0.32]}>
            <sphereGeometry args={[r, 18, 12]} /></mesh>
        ))}
        {/* simpul balon + pita: petunjuk twist sejak awal, terbaca saat mendarat */}
        <group position={[-0.2, -MOON_R * m.squash - 0.03, 0.42]}>
          <mesh material={knotMat} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.11, 0.2, 12]} /></mesh>
          <mesh material={ribbonMat} position={[-0.13, -0.12, 0]} rotation={[0, 0, 0.7]}>
            <boxGeometry args={[0.07, 0.3, 0.02]} /></mesh>
          <mesh material={knotMat} position={[0.13, -0.12, 0]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.07, 0.3, 0.02]} /></mesh>
        </group>
      </group>
    )}
    {/* cincin letusan sesaat saat balon meletus */}
    {popU >= 0 && popU < 0.7 && (
      <mesh position={[0.45, 1.3, 5.55]} scale={[1 + popU * 3.2, 1 + popU * 3.2, 1]}>
        <torusGeometry args={[0.55, 0.035, 10, 40]} />
        <meshBasicMaterial color="#ffe9b8" transparent opacity={0.85 * (1 - popU / 0.7)} />
      </mesh>
    )}
    {/* daun jatuh dari kanopi saat usaha tarik/tangga/sapu */}
    {Array.from({length: 16}, (_, i) => {
      const lf = leafAt(i, t);
      return lf.visible ? (
        <mesh key={i} material={leafFallMat} position={lf.pos} rotation={[lf.rot, lf.rot * 0.7, 0]} scale={[1, 0.55, 1]}>
          <sphereGeometry args={[0.11, 10, 8]} /></mesh>
      ) : null;
    })}
    {/* confetti payoff/cta, warna kontras lawan malam */}
    {t >= POP_T && Array.from({length: 170}, (_, i) => {
      const cf = confettiAt(i, t);
      return (
        <mesh key={i} material={confettiMats[i % confettiMats.length]} position={cf.pos} rotation={cf.rot}>
          <planeGeometry args={[0.14, 0.085]} /></mesh>
      );
    })}
  </>);
};

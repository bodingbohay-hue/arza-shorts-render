// SET: "Gerobak Esnya Meluncur Sendiri, Kejar!". Jalan turunan siang
// custom (Town kit datar tidak dipakai): jalan menurun 14% ke barat,
// lembah, tanjakan 11% ke pasar; fasad jauh bertingkat mengikuti
// kemiringan dengan DINER teal/krem menonjol di tengah, lapak pasar
// + banner PASAR di barat, antrean anak figuran warna redup.
// Gerobak es prop besar: kotak es mint/krem bertanda ES KRIM, rak
// es loli warna-warni, roda besar berjari-jari berputar, pegangan
// belakang + bel, payung garis pink, tutup berengsel dibuka payoff,
// tuas rem merah lepas beat rem. Posisi/keadaan dari stage.propState.
// AUDIO.voice: narasi Rehan final 40,000 dtk + SFX roda/bel/es/rem/pasar.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, slopeY, slopePitch, QUEUE, queueHand, type Stage, type V3, type IceState} from './stage';
import {shotAt} from '../../engine/core/clock';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-gerobak-es-meluncur.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const inkMat = lookToon({color: '#241726'});
const creamMat = lookToon({color: '#f7efdc'});
const mintMat = lookToon({color: '#7fc8bc'});
const mintDMat = lookToon({color: '#4a9a8c'});
const pinkMat = lookToon({color: '#e86a8a'});
const redMat = lookToon({color: '#c83a2e'});
const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const tyreMat = lookToon({color: '#26242c'});
const hubMat = lookToon({color: '#d8d2c4'});
const goldMat = lookToon({color: '#e8b23a'});
const glassMat = new THREE.MeshToonMaterial({color: '#a8d4e8', transparent: true, opacity: 0.55});
const skinMat = lookToon({color: '#f8e6d6'});
const leafMat = lookToon({color: '#4d7a44'});
const leafDMat = lookToon({color: '#3a6334'});
const trunkMat = lookToon({color: '#6b4a2e'});
const asphaltMat = lookToon({color: '#626a76'});
const walkMat = lookToon({color: '#e3d5b8'});
const curbMat = lookToon({color: '#c9b48e'});
const grassMat = lookToon({color: '#7aa05e'});
const dashMat = lookToon({color: '#f2e3a0'});
const whiteMat = lookToon({color: '#ffffff'});
const sweatMat = new THREE.MeshBasicMaterial({color: '#5ab5d6', transparent: true, opacity: 0.9});
const dustMat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false});

const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const matCache = new Map<string, THREE.Material>();
const colMat = (c: string) => { if (!matCache.has(c)) matCache.set(c, lookToon({color: c})); return matCache.get(c)!; };

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const signTex = (text: string, bg: string, fg: string) => canvasTex(1024, 256, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(14, 14, 996, 228);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 ${text.length > 5 ? 118 : 150}px "Archivo Black", Impact, sans-serif`;
  g.fillText(text, 512, 136);
});
const stripeTex = (a: string, b: string, n = 10) => {
  const t = canvasTex(512, 128, (g) => {
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 512 / n, 0, 512 / n + 1, 128); }
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
};
/** sisi gerobak: papan ES KRIM + gambar cone es krim besar.
 *  Proof fix 2026-12-13: roda besar (x-0,32, r0,425, di depan papan)
 *  dulu menutup "KRIM". Teks digeser ke timur + diperkecil sedikit
 *  dan papan digeser x+0,16 (lihat Cart) supaya ES KRIM utuh di
 *  kanan roda; cone di barat sebagian di belakang roda (wajar). */
const cartSideTex = () => canvasTex(1024, 512, (g) => {
  g.fillStyle = '#f7efdc'; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = '#e86a8a'; g.lineWidth = 22; g.strokeRect(16, 16, 992, 480);
  // cone
  g.fillStyle = '#d99a4e';
  g.beginPath(); g.moveTo(105, 255); g.lineTo(265, 255); g.lineTo(185, 465); g.closePath(); g.fill();
  g.strokeStyle = '#a86a2e'; g.lineWidth = 8;
  for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(185 + i * 38, 257); g.lineTo(185 + i * 11, 450); g.stroke(); }
  // scoops
  const scoop = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  scoop(185, 192, 84, '#e86a8a'); scoop(120, 232, 52, '#7fc8bc'); scoop(252, 232, 52, '#f7efdc');
  g.fillStyle = '#c83a2e'; g.beginPath(); g.arc(185, 104, 24, 0, 7); g.fill();
  g.fillStyle = '#2f6f73'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 150px "Archivo Black", Impact, sans-serif';
  g.fillText('ES', 500, 152);
  g.font = '900 110px "Archivo Black", Impact, sans-serif';
  g.fillStyle = '#e86a8a';
  g.fillText('KRIM', 500, 332);
});
const bannerTex = () => canvasTex(1024, 192, (g) => {
  g.fillStyle = '#c83a2e'; g.fillRect(0, 0, 1024, 192);
  g.strokeStyle = '#f7efdc'; g.lineWidth = 10; g.strokeRect(10, 10, 1004, 172);
  g.fillStyle = '#f7efdc'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 110px "Archivo Black", Impact, sans-serif';
  g.fillText('PASAR', 512, 102);
});
const skyTex = () => canvasTex(64, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#2f6fd0'); gr.addColorStop(0.45, '#5f9ae2');
  gr.addColorStop(0.78, '#a9cdf0'); gr.addColorStop(1, '#e3eef6');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
});

/** strip permukaan mengikuti kemiringan antara x0..x1 */
const SlopeStrip: React.FC<{x0: number; x1: number; z0: number; z1: number; y?: number; mat: THREE.Material; th?: number}> =
({x0, x1, z0, z1, y = 0, mat, th = 0.14}) => {
  const mx = (x0 + x1) / 2, len = Math.hypot(x1 - x0, slopeY(x1) - slopeY(x0)) + 0.25;
  return (
    <mesh material={mat} receiveShadow position={[mx, slopeY(mx) + y - th / 2, (z0 + z1) / 2]}
      rotation={[0, 0, Math.atan2(slopeY(x1) - slopeY(x0), x1 - x0)]}>
      <boxGeometry args={[len, th, z1 - z0]} />
    </mesh>
  );
};

const Ground: React.FC = () => (<>
  {/* dua segmen: turunan timur (14..-12) + tanjakan barat (-12..-28) */}
  {([[14, -12], [-12, -28]] as [number, number][]).map(([x0, x1], i) => (
    <React.Fragment key={i}>
      <SlopeStrip x0={x0} x1={x1} z0={8.6} z1={13.4} mat={asphaltMat} th={0.16} />
      <SlopeStrip x0={x0} x1={x1} z0={13.4} z1={16.25} y={0.13} mat={walkMat} th={0.26} />
      {/* FIX 3: trotoar selatan dipersempit+digelapkan (bahu jalan) supaya foreground beige kosong menyusut */}
      <SlopeStrip x0={x0} x1={x1} z0={7.1} z1={8.6} y={0.13} mat={asphaltMat} th={0.26} />
      <SlopeStrip x0={x0} x1={x1} z0={13.28} z1={13.52} y={0.15} mat={curbMat} th={0.3} />
      <SlopeStrip x0={x0} x1={x1} z0={8.48} z1={8.72} y={0.15} mat={curbMat} th={0.3} />
      <SlopeStrip x0={x0} x1={x1} z0={-2} z1={7.1} y={0.02} mat={asphaltMat} th={0.2} />
      <SlopeStrip x0={x0} x1={x1} z0={16.25} z1={24} y={0.1} mat={grassMat} th={0.2} />
    </React.Fragment>
  ))}
  {/* garis tengah jalan mengikuti turunan */}
  {Array.from({length: 19}, (_, i) => 12 - i * 2.2).map((x) => (
    <mesh key={x} material={dashMat} position={[x, slopeY(x) + 0.012, 11.0]} rotation={[0, 0, slopePitch(x)]}>
      <boxGeometry args={[1.25, 0.02, 0.14]} />
    </mesh>
  ))}
  {/* PROOF FIX 2: garis tepi jalan menerus mengikuti turunan +
      panah chevron cat jalan menunjuk arah turun (barat) tiap 3,2 m,
      supaya kemiringan terbaca tanpa suara */}
  {([[14, -12], [-12, -28]] as [number, number][]).map(([x0, x1], i) => (
    <React.Fragment key={`edge${i}`}>
      <SlopeStrip x0={x0} x1={x1} z0={8.82} z1={8.98} y={0.012} mat={dashMat} th={0.02} />
      <SlopeStrip x0={x0} x1={x1} z0={13.02} z1={13.18} y={0.012} mat={dashMat} th={0.02} />
    </React.Fragment>
  ))}
  {Array.from({length: 8}, (_, i) => 9.5 - i * 3.2).map((x) => (
    <group key={`chev${x}`} position={[x, slopeY(x) + 0.016, 9.55]} rotation={[0, 0, slopePitch(x)]}>
      <mesh material={dashMat} position={[-0.14, 0, -0.22]} rotation={[0, 0.72, 0]}><boxGeometry args={[0.62, 0.018, 0.13]} /></mesh>
      <mesh material={dashMat} position={[-0.14, 0, 0.22]} rotation={[0, -0.72, 0]}><boxGeometry args={[0.62, 0.018, 0.13]} /></mesh>
    </group>
  ))}
  {/* zebra cross dekat pasar */}
  {[9.3, 10.15, 11.0, 11.85, 12.7].map((z) => (
    <mesh key={z} material={colMat('#d8dce2')} position={[-14.6, slopeY(-14.6) + 0.006, z]} rotation={[0, 0, slopePitch(-14.6)]}>
      <boxGeometry args={[0.5, 0.012, 0.5]} />
    </mesh>
  ))}
  {/* sambungan trotoar: garis paving tiap 2 m (penanda turunan terbaca) */}
  {Array.from({length: 20}, (_, i) => 12 - i * 2).map((x) => (
    <React.Fragment key={x}>
      <mesh material={curbMat} position={[x, slopeY(x) + 0.145, 14.8]} rotation={[0, 0, slopePitch(x)]}>
        <boxGeometry args={[0.07, 0.02, 2.8]} />
      </mesh>
      <mesh material={curbMat} position={[x, slopeY(x) + 0.145, 7.85]} rotation={[0, 0, slopePitch(x)]}>
        <boxGeometry args={[0.07, 0.02, 1.45]} />
      </mesh>
    </React.Fragment>
  ))}
</>);

type Bldg = {x0: number; x1: number; h: number; col: string; trim: string; sign: string; signBg: string; signFg: string; awn: [string, string]};
const BUILDINGS: Bldg[] = [
  {x0: 5.5, x1: 11.5, h: 6.4, col: '#d8c8a8', trim: '#8a7a5a', sign: 'HOTEL', signBg: '#3a4a5a', signFg: '#f2e3c0', awn: ['#3a4a5a', '#f2e3c0']},
  {x0: -0.5, x1: 5.5, h: 5.4, col: '#e8d8b8', trim: '#a87c48', sign: 'KOPI', signBg: '#7a3b22', signFg: '#fbf3e0', awn: ['#a85a2a', '#fbf3e0']},
  {x0: -5.2, x1: -0.5, h: 5.0, col: '#3f8a86', trim: '#f4ead6', sign: 'DINER', signBg: '#e8483a', signFg: '#fbf3e0', awn: ['#e8483a', '#fbf3e0']},
  {x0: -10.5, x1: -5.2, h: 6.0, col: '#b8a8c8', trim: '#6a5a7a', sign: 'BUKU', signBg: '#2e5a4a', signFg: '#f6e7b4', awn: ['#2e5a4a', '#f6e7b4']},
  {x0: -15.5, x1: -10.5, h: 5.2, col: '#e0b0a0', trim: '#8a5a4a', sign: 'TOKO', signBg: '#8a3a5a', signFg: '#fbf3e0', awn: ['#d0607a', '#fbf3e0']},
  {x0: -21.5, x1: -15.5, h: 5.6, col: '#efe0c0', trim: '#b2391f', sign: 'PASAR', signBg: '#b2391f', signFg: '#fbf3e0', awn: ['#c8432a', '#fbf3e0']},
  {x0: -27, x1: -21.5, h: 6.6, col: '#a8c0d0', trim: '#5a7a8a', sign: 'SALON', signBg: '#5a3a5a', signFg: '#f2c23a', awn: ['#5a3a5a', '#f2c23a']},
];
const Facade: React.FC<{b: Bldg; i: number}> = ({b, i}) => {
  const cx = (b.x0 + b.x1) / 2, w = b.x1 - b.x0, base = slopeY(cx) - 0.55;
  const sign = React.useMemo(() => signTex(b.sign, b.signBg, b.signFg), [b]);
  const awn = React.useMemo(() => stripeTex(b.awn[0], b.awn[1], 12), [b]);
  const cols = Math.max(3, Math.floor(w / 1.25));
  const rows = Math.max(1, Math.floor((b.h - 3.1) / 1.7));
  return (
    <group position={[cx, base, 0]}>
      <mesh material={colMat(b.col)} castShadow receiveShadow position={[0, b.h / 2, 18.1]}>
        <boxGeometry args={[w, b.h, 3.8]} />
      </mesh>
      <mesh material={colMat(b.trim)} position={[0, b.h + 0.14, 18.1]}><boxGeometry args={[w + 0.24, 0.3, 4.0]} /></mesh>
      <mesh material={colMat(b.trim)} position={[0, 0.62, 16.16]}><boxGeometry args={[w, 0.22, 0.1]} /></mesh>
      {/* papan nama */}
      <mesh position={[0, 3.35, 16.14]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[Math.min(w - 0.7, 4.4), 0.82]} />
        <meshBasicMaterial map={sign} />
      </mesh>
      {/* awning garis */}
      <mesh position={[0, 2.72, 15.72]} rotation={[0.52, 0, 0]} castShadow>
        <boxGeometry args={[w - 0.5, 0.05, 1.15]} />
        <meshToonMaterial map={awn} />
      </mesh>
      {/* jendela lantai atas */}
      {Array.from({length: rows}, (_, r) => Array.from({length: cols}, (_, c) => {
        const x = -w / 2 + (c + 0.5) * w / cols, y = 4.15 + r * 1.7;
        if (y > b.h - 0.55) return null;
        return (
          <React.Fragment key={`${r}-${c}`}>
            <mesh material={creamMat} position={[x, y, 16.17]}><boxGeometry args={[0.74, 1.06, 0.06]} /></mesh>
            <mesh material={hash(i * 31 + r * 7 + c) > 0.72 ? colMat('#f2d8a0') : colMat('#2a4258')}
              position={[x, y, 16.13]}><boxGeometry args={[0.6, 0.92, 0.06]} /></mesh>
          </React.Fragment>
        );
      }))}
      {/* etalase + pintu lantai dasar */}
      {Array.from({length: cols}, (_, c) => {
        const x = -w / 2 + (c + 0.5) * w / cols;
        const isDoor = c === Math.floor(cols / 2);
        return isDoor ? (
          <React.Fragment key={c}>
            <mesh material={colMat(b.trim)} position={[x, 1.28, 16.15]}><boxGeometry args={[0.92, 2.3, 0.08]} /></mesh>
            <mesh material={colMat('#2a4258')} position={[x, 1.62, 16.1]}><boxGeometry args={[0.66, 1.15, 0.06]} /></mesh>
            <mesh material={goldMat} position={[x + 0.3, 1.12, 16.06]}><sphereGeometry args={[0.05, 10, 8]} /></mesh>
          </React.Fragment>
        ) : (
          <React.Fragment key={c}>
            <mesh material={creamMat} position={[x, 1.5, 16.17]}><boxGeometry args={[0.98, 1.85, 0.06]} /></mesh>
            <mesh material={colMat('#7ab5c8')} position={[x, 1.5, 16.13]}><boxGeometry args={[0.84, 1.7, 0.06]} /></mesh>
            <mesh material={creamMat} position={[x, 1.5, 16.1]} rotation={[0, 0, 0.45]}><boxGeometry args={[0.07, 1.6, 0.03]} /></mesh>
          </React.Fragment>
        );
      })}
    </group>
  );
};

const Tree: React.FC<{x: number; z: number; s?: number}> = ({x, z, s = 1}) => (
  <group position={[x, slopeY(x) + 0.13, z]} scale={[s, s, s]}>
    <mesh material={trunkMat} castShadow position={[0, 0.85, 0]}><cylinderGeometry args={[0.09, 0.14, 1.7, 10]} /></mesh>
    <mesh material={leafMat} castShadow position={[0, 2.25, 0]}><sphereGeometry args={[0.95, 18, 14]} /></mesh>
    <mesh material={leafDMat} castShadow position={[-0.62, 1.85, 0.18]}><sphereGeometry args={[0.62, 16, 12]} /></mesh>
    <mesh material={leafMat} castShadow position={[0.6, 1.95, -0.15]}><sphereGeometry args={[0.68, 16, 12]} /></mesh>
  </group>
);
const Lamp: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, slopeY(x) + 0.13, z]}>
    <mesh material={inkMat} castShadow position={[0, 1.7, 0]}><cylinderGeometry args={[0.045, 0.065, 3.4, 10]} /></mesh>
    <mesh material={inkMat} position={[0, 3.42, -0.32]} rotation={[Math.PI / 2.6, 0, 0]}><cylinderGeometry args={[0.035, 0.035, 0.75, 8]} /></mesh>
    <mesh material={creamMat} position={[0, 3.32, -0.62]}><sphereGeometry args={[0.14, 14, 10]} /></mesh>
  </group>
);

const Sky: React.FC = () => {
  const tex = React.useMemo(skyTex, []);
  return (<>
    <mesh position={[-8, 42, 11]}>
      <cylinderGeometry args={[170, 170, 130, 40, 1, true]} />
      <meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} />
    </mesh>
    {/* matahari siang + awan pipih */}
    <mesh position={[-52, 44, 78]}><sphereGeometry args={[5.5, 24, 18]} />
      <meshBasicMaterial color="#fff3b0" fog={false} /></mesh>
    {[[-38, 30, 62, 7], [-8, 36, 72, 9], [24, 31, 66, 6.5], [-58, 26, 40, 5.5]].map(([x, y, z, s], i) => (
      <group key={i} position={[x, y, z]}>
        {[0, -0.55, 0.55].map((dx, j) => (
          <mesh key={j} position={[dx * s, j === 0 ? 0.5 : 0, 0]} scale={[1, 0.42, 0.6]}>
            <sphereGeometry args={[s * (j === 0 ? 0.62 : 0.45), 18, 12]} />
            <meshBasicMaterial color="#ffffff" fog={false} transparent opacity={0.92} />
          </mesh>
        ))}
      </group>
    ))}
    {/* bukit penutup vista barat */}
    <mesh material={colMat('#6a8a7a')} position={[-40, -2, 24]} scale={[1, 0.55, 1]}><sphereGeometry args={[17, 24, 16]} /></mesh>
    <mesh material={colMat('#7a9a86')} position={[-36, -3, -2]} scale={[1, 0.5, 1]}><sphereGeometry args={[14, 24, 16]} /></mesh>
    <mesh material={colMat('#8aa88e')} position={[26, -4, 34]} scale={[1, 0.5, 1]}><sphereGeometry args={[16, 24, 16]} /></mesh>
  </>);
};

export const SetBefore: React.FC<P> = () => (<>
  <Sky />
  <Ground />
  {BUILDINGS.map((b, i) => <Facade key={b.sign} b={b} i={i} />)}
  <Tree x={6.8} z={14.8} s={0.9} /><Tree x={-6.9} z={14.8} s={0.85} /><Tree x={-9.8} z={14.8} s={0.8} />
  <Tree x={8.5} z={7.3} s={0.85} /><Tree x={-24.5} z={14.7} s={0.9} />
  <Lamp x={6.5} z={14.3} /><Lamp x={-6.5} z={14.3} /><Lamp x={-18.5} z={14.3} />
</>);

/** lapak pasar: meja + peti buah + tiang + kanopi garis / payung */
const Stall: React.FC<{cx: number; z: number; face: 1 | -1; cols: [string, string]; goods: string[]; umbrella?: boolean; wobble?: number}> =
({cx, z, face, cols, goods, umbrella, wobble = 0}) => {
  const y = slopeY(cx) + 0.13;
  const canopy = React.useMemo(() => stripeTex(cols[0], cols[1], 10), [cols]);
  return (
    <group position={[cx, y, z]}>
      <mesh material={woodMat} castShadow receiveShadow position={[0, 0.52, 0]}><boxGeometry args={[1.7, 0.1, 0.85]} /></mesh>
      <mesh material={woodDMat} position={[0, 0.26, 0]}><boxGeometry args={[1.55, 0.44, 0.72]} /></mesh>
      {/* peti + buah */}
      {[-0.52, 0, 0.52].map((dx, i) => (
        <React.Fragment key={dx}>
          <mesh material={woodMat} castShadow position={[dx, 0.66, 0]}><boxGeometry args={[0.46, 0.18, 0.6]} /></mesh>
          {[0, 1, 2, 3, 4, 5].map((j) => (
            <mesh key={j} material={colMat(goods[(i + j) % goods.length])} castShadow
              position={[dx - 0.14 + (j % 3) * 0.14, 0.8 + Math.floor(j / 3) * 0.11, -0.14 + Math.floor(j / 3) * 0.26]}>
              <sphereGeometry args={[0.085, 12, 10]} />
            </mesh>
          ))}
        </React.Fragment>
      ))}
      {umbrella ? (
        <group rotation={[0, 0, wobble]}>
          <mesh material={woodDMat} position={[0.55, 1.35, 0]}><cylinderGeometry args={[0.035, 0.035, 2.2, 8]} /></mesh>
          <mesh position={[0.55, 2.52, 0]} castShadow>
            <coneGeometry args={[1.35, 0.5, 20, 1, true]} />
            <meshToonMaterial map={canopy} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ) : (<>
        {[[-0.8, -0.42], [0.8, -0.42], [-0.8, 0.42], [0.8, 0.42]].map(([dx, dz], i) => (
          <mesh key={i} material={woodDMat} castShadow position={[dx, 1.25, dz]}><cylinderGeometry args={[0.04, 0.04, 2.5, 8]} /></mesh>
        ))}
        <mesh position={[0, 2.62, 0]} rotation={[face * 0.16, 0, wobble]} castShadow>
          <boxGeometry args={[2.05, 0.06, 1.35]} />
          <meshToonMaterial map={canopy} />
        </mesh>
      </>)}
    </group>
  );
};

const Banner: React.FC = () => {
  const tex = React.useMemo(bannerTex, []);
  const x = -24.5, y = slopeY(x);
  return (<>
    {[6.5, 15.7].map((z) => (
      <mesh key={z} material={woodDMat} castShadow position={[x, slopeY(x) + 1.85, z]}>
        <cylinderGeometry args={[0.06, 0.08, 3.7, 10]} />
      </mesh>
    ))}
    <mesh position={[x, y + 3.25, 11.1]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[9.2, 0.85]} />
      <meshBasicMaterial map={tex} side={THREE.DoubleSide} />
    </mesh>
    {/* bunting segitiga warna-warni di bawah banner */}
    {Array.from({length: 13}, (_, i) => 7.1 + i * 0.66).map((z, i) => (
      <mesh key={z} material={colMat(['#e86a8a', '#5ab5d6', '#f2a03d', '#4ab58a'][i % 4])}
        position={[x, y + 2.68 - Math.sin(i / 12 * Math.PI) * 0.22, z]} rotation={[0, Math.PI / 2, Math.PI]}>
        <coneGeometry args={[0.17, 0.42, 3]} />
      </mesh>
    ))}
  </>);
};

/** es loli: stik + badan warna, origin di tengah badan */
const Popsicle: React.FC<{pos: V3; rot?: V3; col: string; s?: number}> = ({pos, rot = [0, 0, 0], col, s = 1}) => (
  <group position={pos} rotation={rot} scale={[s, s, s]}>
    <mesh material={colMat('#e8c898')} position={[0, -0.17, 0]}><cylinderGeometry args={[0.022, 0.022, 0.17, 8]} /></mesh>
    <mesh material={colMat(col)} castShadow position={[0, 0.05, 0]}><boxGeometry args={[0.13, 0.3, 0.07]} /></mesh>
    <mesh material={colMat(col)} position={[0, 0.2, 0]} scale={[1, 0.62, 0.54]}><sphereGeometry args={[0.065, 12, 10]} /></mesh>
    <mesh material={whiteMat} position={[-0.032, 0.1, -0.038]}><boxGeometry args={[0.028, 0.2, 0.012]} /></mesh>
  </group>
);
const IceProp: React.FC<{ice: IceState; s?: number}> = ({ice, s = 0.95}) =>
  ice.visible ? <Popsicle pos={ice.pos} rot={ice.rot} col={ice.col} s={s} /> : null;

/** gerobak es besar. Origin tanah tengah, depan -x (barat). */
const Cart: React.FC<{f: number}> = ({f}) => {
  const ps = propState(f);
  const side = React.useMemo(cartSideTex, []);
  const umb = React.useMemo(() => stripeTex('#e86a8a', '#f7efdc', 14), []);
  const rackCols = ['#e86a8a', '#5ab5d6', '#f2a03d', '#9a6ad6', '#e84a4a', '#4ab58a', '#f2d24a'];
  return (
    <group position={[ps.cart[0], ps.cartY, ps.cart[1]]} rotation={[0, ps.yaw, ps.pitch]} rotation-order="YZX">
      {/* badan kotak es */}
      <mesh material={mintMat} castShadow receiveShadow position={[0, 0.8, 0]}><boxGeometry args={[1.7, 0.74, 0.92]} /></mesh>
      <mesh material={mintDMat} position={[0, 0.45, 0]}><boxGeometry args={[1.76, 0.12, 0.98]} /></mesh>
      <mesh material={creamMat} position={[0, 1.2, 0]}><boxGeometry args={[1.78, 0.09, 1.0]} /></mesh>
      <mesh material={pinkMat} position={[0, 0.52, -0.475]}><boxGeometry args={[1.7, 0.09, 0.03]} /></mesh>
      {/* papan ES KRIM sisi kamera + sisi jauh (digeser timur x+0,16
          + dinaikkan supaya teks lepas dari roda besar x-0,32) */}
      {[[-0.485, Math.PI], [0.485, 0]].map(([z, ry], i) => (
        <mesh key={i} position={[0.16, 0.9, z]} rotation={[0, ry, 0]}>
          <planeGeometry args={[1.36, 0.58]} />
          <meshBasicMaterial map={side} />
        </mesh>
      ))}
      {/* interior + tumpukan es (menyusut saat dibagikan) */}
      <mesh material={colMat('#3a4a52')} position={[0, 1.16, 0]}><boxGeometry args={[1.56, 0.1, 0.8]} /></mesh>
      {ps.pileK > 0.03 && (
        <group scale={[1, ps.pileK, 1]} position={[0, 1.18, 0]}>
          {[[-0.5, -0.18], [-0.18, 0.16], [0.14, -0.14], [0.46, 0.14], [-0.34, 0.02], [0.3, -0.02]].map(([dx, dz], i) => (
            <mesh key={i} material={colMat(['#ffffff', '#ffd8e8', '#c8ecf8'][i % 3])} castShadow position={[dx, 0.07, dz]}>
              <sphereGeometry args={[0.17, 14, 10]} />
            </mesh>
          ))}
        </group>
      )}
      {/* tutup berengsel tepi timur, dibuka Dira beat payoff */}
      <group position={[0.84, 1.26, 0]} rotation={[0, 0, -ps.lidOpen * 0.95]}>
        <mesh material={mintDMat} castShadow position={[-0.84, 0.035, 0]}><boxGeometry args={[1.68, 0.07, 0.94]} /></mesh>
        <mesh material={colMat('#7fd4c4')} position={[-0.84, 0.09, 0]}><boxGeometry args={[1.5, 0.04, 0.78]} /></mesh>
        <mesh material={pinkMat} position={[-1.58, 0.1, 0]}><boxGeometry args={[0.16, 0.06, 0.3]} /></mesh>
      </group>
      {/* rak es loli di tepi belakang atas */}
      <mesh material={woodMat} position={[0.66, 1.3, 0]}><boxGeometry args={[0.14, 0.1, 0.86]} /></mesh>
      {rackCols.map((c, i) => i < ps.rackCount && (
        <Popsicle key={i} pos={[0.66, 1.52, -0.36 + i * 0.12]} rot={[0.1, 0, -0.14]} col={c} s={0.92} />
      ))}
      {/* kaca etalase depan */}
      <mesh material={glassMat} position={[-0.87, 0.92, 0]}><boxGeometry args={[0.04, 0.5, 0.72]} /></mesh>
      <mesh material={mintDMat} position={[-0.87, 1.2, 0]}><boxGeometry args={[0.06, 0.08, 0.8]} /></mesh>
      {/* roda besar berjari-jari */}
      {[-0.53, 0.53].map((z) => (
        <group key={z} position={[-0.32, 0.42, z]}>
          <group rotation={[0, 0, ps.wheelSpin]}>
            <mesh material={tyreMat} castShadow>
              <torusGeometry args={[0.37, 0.055, 12, 28]} />
            </mesh>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} material={hubMat} rotation={[0, 0, i * Math.PI / 4]}>
                <boxGeometry args={[0.72, 0.035, 0.03]} />
              </mesh>
            ))}
            <mesh material={pinkMat} position={[0.37, 0, z < 0 ? -0.045 : 0.045]}><sphereGeometry args={[0.055, 10, 8]} /></mesh>
          </group>
          <mesh material={hubMat} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.09, 14]} /></mesh>
        </group>
      ))}
      {/* roda kecil depan + garpu */}
      <group position={[-0.8, 0.17, 0]}>
        <mesh material={tyreMat} castShadow><torusGeometry args={[0.13, 0.04, 10, 20]} /></mesh>
        <mesh material={hubMat} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.07, 12]} /></mesh>
      </group>
      <mesh material={mintDMat} position={[-0.8, 0.36, 0]}><cylinderGeometry args={[0.035, 0.035, 0.34, 8]} /></mesh>
      {/* kaki penyangga belakang (terlipat saat meluncur, turun saat berhenti) */}
      {[-0.34, 0.34].map((z) => (
        <mesh key={z} material={mintDMat} castShadow
          position={[0.78, 0.24, z]} rotation={[0, 0, ps.speed > 0.2 ? -0.85 : -0.12]}>
          <cylinderGeometry args={[0.032, 0.032, 0.52, 8]} />
        </mesh>
      ))}
      {/* pegangan dorong belakang + bel */}
      {[-0.32, 0.32].map((z) => (
        <mesh key={z} material={woodMat} castShadow position={[1.02, 0.92, z]} rotation={[0, 0, 1.38]}>
          <cylinderGeometry args={[0.035, 0.035, 0.5, 10]} />
        </mesh>
      ))}
      <mesh material={woodDMat} castShadow position={[1.24, 0.98, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.78, 10]} />
      </mesh>
      <group position={[1.24, 1.06, -0.3]} rotation={[ps.bellWobble, 0, ps.bellWobble * 0.6]}>
        <mesh material={goldMat} castShadow scale={[1, 0.72, 1]}><sphereGeometry args={[0.085, 16, 12]} /></mesh>
        <mesh material={inkMat} position={[0, -0.045, 0]}><cylinderGeometry args={[0.09, 0.1, 0.03, 16]} /></mesh>
      </group>
      {/* payung garis pink */}
      <group position={[0.5, 1.18, 0.24]} rotation={[0.05, 0, ps.umbrellaWobble - 0.05]}>
        <mesh material={woodDMat} castShadow position={[0, 0.62, 0]}><cylinderGeometry args={[0.032, 0.038, 1.3, 10]} /></mesh>
        <mesh position={[0, 1.32, 0]} castShadow>
          <coneGeometry args={[0.98, 0.44, 24, 1, true]} />
          <meshToonMaterial map={umb} side={THREE.DoubleSide} />
        </mesh>
        <mesh material={pinkMat} position={[0, 1.58, 0]}><sphereGeometry args={[0.055, 12, 10]} /></mesh>
      </group>
      {/* debu kecepatan di belakang roda */}
      {ps.speed > 0.25 && [0, 1, 2, 3].map((i) => {
        const u = ((f / 9 + i * 0.27) % 1);
        return (
          <mesh key={i} material={dustMat} position={[0.75 + u * 1.15, 0.16 + u * 0.34, -0.42 + (i % 2) * 0.5]}
            scale={[1 + u * 1.6, 0.55 + u * 0.5, 0.8]}>
            <sphereGeometry args={[0.13, 12, 10]} />
          </mesh>
        );
      })}
    </group>
  );
};

/** tuas rem merah (menempel gerobak, ditarik, lalu lepas jatuh) */
const Lever: React.FC<{f: number}> = ({f}) => {
  const ps = propState(f);
  return (
    <group position={ps.lever.pos} rotation={ps.lever.rot} scale={[1.05, 1.05, 1.05]}>
      <mesh material={inkMat} castShadow position={[0, 0.2, 0]}><cylinderGeometry args={[0.032, 0.032, 0.55, 10]} /></mesh>
      <mesh material={redMat} castShadow position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.22, 12]} />
      </mesh>
      <mesh material={goldMat} position={[0, -0.08, 0]}><sphereGeometry args={[0.055, 12, 10]} /></mesh>
    </group>
  );
};

/** anak figuran antrean: ball-head, warna redup, keringat -> es -> lambai */
const QueueKid: React.FC<{i: number; f: number}> = ({i, f}) => {
  const q = QUEUE[i], shot = shotAt(f).name;
  const received = f >= 810 + 58 + i * 28;
  const celebrate = ['moral', 'cta'].includes(shot);
  const fan = Math.sin(f / 3.4 + q.seed * 2.1);
  const wave = Math.sin(f / 4.2 + q.seed * 1.6);
  const bounce = celebrate ? Math.abs(Math.sin(f / 6.5 + q.seed * 1.9)) * 0.055 : 0;
  const s = q.sc / 0.62;
  return (
    <group position={[q.x, slopeY(q.x) + 0.13 + bounce, q.z]} rotation={[0, 0.42, 0]} scale={[s, s, s]}>
      {/* kaki stik + sepatu */}
      {[-0.09, 0.09].map((dx) => (
        <React.Fragment key={dx}>
          <mesh material={inkMat} position={[dx, 0.17, 0]}><cylinderGeometry args={[0.028, 0.028, 0.34, 8]} /></mesh>
          <mesh material={inkMat} position={[dx, 0.025, -0.045]}><boxGeometry args={[0.09, 0.05, 0.17]} /></mesh>
        </React.Fragment>
      ))}
      {/* badan */}
      <mesh material={colMat(q.col)} castShadow position={[0, 0.52, 0]} scale={[1, 1.18, 0.78]}>
        <sphereGeometry args={[0.21, 18, 14]} />
      </mesh>
      <mesh material={creamMat} position={[0, 0.58, -0.145]}><boxGeometry args={[0.2, 0.07, 0.03]} /></mesh>
      {/* lengan kiri turun, kanan: kipas-kipas kepanasan / pegang es / lambai */}
      <group position={[-0.2, 0.66, 0]} rotation={[0, 0, 0.5]}>
        <mesh material={inkMat} position={[0, -0.17, 0]}><cylinderGeometry args={[0.026, 0.026, 0.36, 8]} /></mesh>
        <mesh material={skinMat} position={[0, -0.37, 0]}><sphereGeometry args={[0.045, 10, 8]} /></mesh>
      </group>
      <group position={[0.2, 0.66, 0]}
        rotation={[0, 0, celebrate ? -2.45 + wave * 0.4 : received ? 0.95 : -2.1 + fan * 0.55]}>
        <mesh material={inkMat} position={[0, -0.17, 0]}><cylinderGeometry args={[0.026, 0.026, 0.36, 8]} /></mesh>
        <mesh material={skinMat} position={[0, -0.37, 0]}><sphereGeometry args={[0.045, 10, 8]} /></mesh>
      </group>
      {/* kepala + wajah + topi kubah redup */}
      <mesh material={skinMat} castShadow position={[0, 0.98, 0]}><sphereGeometry args={[0.215, 20, 16]} /></mesh>
      {[-0.075, 0.075].map((dx) => (
        <mesh key={dx} material={inkMat} position={[dx, 1.0, -0.2]} scale={[1, 1.35, 0.4]}>
          <sphereGeometry args={[0.026, 10, 8]} />
        </mesh>
      ))}
      <mesh material={inkMat} position={[0, celebrate || received ? 0.9 : 0.885, -0.205]}
        rotation={[0, 0, celebrate || received ? 0 : 0.5]} scale={[1.6, 0.45, 0.4]}>
        <sphereGeometry args={[0.032, 10, 8]} />
      </mesh>
      {[-0.13, 0.13].map((dx) => (
        <mesh key={dx} material={colMat('#e89aa8')} position={[dx, 0.92, -0.175]} scale={[1, 0.7, 0.35]}>
          <sphereGeometry args={[0.045, 10, 8]} />
        </mesh>
      ))}
      <mesh material={colMat(q.hat)} castShadow position={[0, 1.13, 0.015]} scale={[1, 0.62, 1]}>
        <sphereGeometry args={[0.225, 18, 12]} />
      </mesh>
      <mesh material={colMat(q.hat)} position={[0, 1.09, -0.1]} scale={[1, 1, 0.72]}>
        <cylinderGeometry args={[0.24, 0.25, 0.035, 20]} />
      </mesh>
      {/* keringat kepanasan sebelum dapat es */}
      {!received && (
        <group position={[0.27, 1.02 + Math.sin(f / 5 + q.seed) * 0.035, -0.1]}>
          <mesh material={sweatMat} scale={[0.75, 1.25, 0.75]}><sphereGeometry args={[0.04, 10, 8]} /></mesh>
        </group>
      )}
    </group>
  );
};

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <Stall cx={-13.2} z={15.0} face={-1} cols={['#c8432a', '#fbf3e0']} goods={['#e8762a', '#c83a2e', '#f2b234']} wobble={ps.umbrellaWobble * 0.5} />
    <Stall cx={-16.2} z={15.0} face={-1} cols={['#2f7f86', '#fbf3e0']} goods={['#4ab58a', '#a8d05a', '#e86a8a']} wobble={-ps.umbrellaWobble * 0.4} />
    <Stall cx={-10.2} z={15.0} face={-1} cols={['#f2a03d', '#fbf3e0']} goods={['#e84a4a', '#f2d24a', '#9a6ad6']} umbrella wobble={ps.umbrellaWobble * 1.6} />
    <Banner />
    <Cart f={f} />
    <Lever f={f} />
    {ps.falling.map((ice, i) => <IceProp key={'fall' + i} ice={ice} />)}
    {QUEUE.map((q, i) => <QueueKid key={i} i={i} f={f} />)}
    {/* proof fix: es payoff 1,05 -> 1,55 supaya terbaca di Shorts */}
    {ps.payoffIce.map((ice, i) => <IceProp key={'pay' + i} ice={ice} s={1.55} />)}
    {/* bangku + peti dekat antrean */}
    <group position={[-21.2, slopeY(-21.2) + 0.13, 9.0]}>
      <mesh material={woodMat} castShadow position={[0, 0.42, 0]}><boxGeometry args={[1.3, 0.08, 0.42]} /></mesh>
      {[-0.52, 0.52].map((dx) => (
        <mesh key={dx} material={woodDMat} position={[dx, 0.2, 0]}><boxGeometry args={[0.09, 0.42, 0.36]} /></mesh>
      ))}
    </group>
    <mesh material={woodMat} castShadow position={[-18.1, slopeY(-18.1) + 0.32, 14.6]} rotation={[0, 0.4, 0]}>
      <boxGeometry args={[0.55, 0.4, 0.55]} />
    </mesh>
  </>);
};

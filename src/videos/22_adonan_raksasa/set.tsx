// SET: "Adonannya Mengembang Jadi Raksasa!". Depan BAKERY sore (set
// custom, beda dari workshop 20/taman 21/halte 19): fasad krem +
// terracotta, papan BAKERY terbaca, awning garis merah-krem, jendela
// display roti hangat, pintu kaca timur, trotoar ubin + tepi jalan,
// meja adonan tengah (mangkuk + label RAGI x2), blob adonan membesar
// meluber, sendok kayu jatuh, kursi + keranjang roti terdorong,
// pisau + potongan mengembang, loyang berjajar roti mini keemasan,
// oven display trotoar timur, bangku loyang + karung tepung barat.
// AUDIO.voice: narasi Rehan final 36,000 dtk + SFX adonan/sendok/kursi/potong/desis/loyang/ding.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, BOWL, LABEL, PIECE, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-adonan-raksasa.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const facadeMat = lookToon({color: '#f0dcba'});
const facadeDMat = lookToon({color: '#dfc294'});
const terraMat = lookToon({color: '#c96f4a'});
const terraDMat = lookToon({color: '#a85636'});
const creamMat = lookToon({color: '#fbf3df'});
const redMat = lookToon({color: '#b8452f'});
const woodMat = lookToon({color: '#9a683c'});
const woodDMat = lookToon({color: '#75502c'});
const paveMat = lookToon({color: '#cbb59a'});
const paveDMat = lookToon({color: '#b39a7c'});
const roadMat = lookToon({color: '#6e6259'});
const ironMat = lookToon({color: '#4c443e'});
const steelMat = lookToon({color: '#9aa0a4'});
const doughMat = lookToon({color: '#f3d492'});
const doughDMat = lookToon({color: '#dfb468'});
const bakedMat = lookToon({color: '#d99a3d'});
const bakedDMat = lookToon({color: '#b87a28'});
const bowlMat = lookToon({color: '#a85636'});
const bowlDMat = lookToon({color: '#84422a'});
const sackMat = lookToon({color: '#e8dcc2'});
const leafMat = lookToon({color: '#7d9b57'});
const inkMat = lookToon({color: '#3a2a20'});
const paneMat = new THREE.MeshBasicMaterial({color: '#ffd98f'});
const glassMat = new THREE.MeshBasicMaterial({color: '#ffe9bd', transparent: true, opacity: 0.35, depthWrite: false});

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

/** roti mini: badan oval + garis belahan atas. Origin tengah. */
const MiniBread: React.FC<{pos: V3; s: number; baked: number}> = ({pos, s, baked}) => {
  if (s < 0.01) return null;
  const body = baked > 0.5 ? bakedMat : doughMat;
  const dark = baked > 0.5 ? bakedDMat : doughDMat;
  return (
    <group position={pos} scale={[s, s * 0.72, s * 0.85]}>
      <mesh material={body} castShadow><sphereGeometry args={[1, 18, 14]} /></mesh>
      <mesh material={dark} position={[0, 0.82, 0]} rotation={[0, 0, 0.12]}>
        <boxGeometry args={[1.15, 0.22, 0.3]} /></mesh>
    </group>
  );
};

/** roti panjang display (baguette-ish) */
const Loaf: React.FC<{pos: V3; s?: number; rot?: number}> = ({pos, s = 1, rot = 0}) => (
  <group position={pos} rotation={[0, rot, 0]} scale={[s, s, s]}>
    <mesh material={bakedMat} castShadow scale={[1, 0.62, 0.72]}><sphereGeometry args={[0.3, 16, 12]} /></mesh>
    {[-0.16, 0, 0.16].map((dx) => (
      <mesh key={dx} material={bakedDMat} position={[dx, 0.16, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.05, 0.05, 0.3]} /></mesh>
    ))}
  </group>
);

const Facade: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['BAKERY'], '#5a3520', '#ffe9bd'), []);
  return (<>
    {/* trotoar ubin + tepi jalan selatan */}
    <mesh material={paveMat} receiveShadow position={[0, -0.03, 7.3]}><boxGeometry args={[14, 0.06, 6.0]} /></mesh>
    {[-5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5].map((x) => (
      <mesh key={x} material={paveDMat} position={[x, 0.004, 7.3]}><boxGeometry args={[0.04, 0.008, 6.0]} /></mesh>
    ))}
    {[5.3, 6.6, 7.9].map((z) => (
      <mesh key={z} material={paveDMat} position={[0, 0.004, z]}><boxGeometry args={[14, 0.008, 0.04]} /></mesh>
    ))}
    <mesh material={roadMat} receiveShadow position={[0, -0.06, 11.1]}><boxGeometry args={[14, 0.06, 1.6]} /></mesh>
    <mesh material={creamMat} position={[0, 0.005, 10.32]}><boxGeometry args={[14, 0.02, 0.12]} /></mesh>
    {/* dinding fasad + lis terracotta */}
    <mesh material={facadeMat} receiveShadow position={[0, 2.3, 4.25]}><boxGeometry args={[14, 4.6, 0.26]} /></mesh>
    <mesh material={terraMat} position={[0, 4.02, 4.42]}><boxGeometry args={[14, 0.34, 0.1]} /></mesh>
    <mesh material={terraDMat} position={[0, 0.3, 4.42]}><boxGeometry args={[14, 0.6, 0.08]} /></mesh>
    {[-4.6, 4.6].map((x) => (
      <mesh key={x} material={facadeDMat} position={[x, 2.3, 4.4]}><boxGeometry args={[0.5, 4.6, 0.06]} /></mesh>
    ))}
    {/* papan BAKERY utuh tengah-atas */}
    <mesh material={woodDMat} position={[0, 3.42, 4.44]}><boxGeometry args={[3.3, 0.72, 0.08]} /></mesh>
    <mesh position={[0, 3.42, 4.49]}><planeGeometry args={[3.18, 0.62]} /><meshBasicMaterial map={signTex} /></mesh>
    {/* jendela atas kecil */}
    {[-3.2, 3.2].map((x) => (
      <group key={x} position={[x, 3.42, 4.42]}>
        <mesh material={woodDMat}><boxGeometry args={[1.15, 0.95, 0.07]} /></mesh>
        <mesh material={paneMat} position={[0, 0, 0.045]}><planeGeometry args={[0.98, 0.78]} /></mesh>
        <mesh material={woodDMat} position={[0, 0, 0.055]}><boxGeometry args={[0.06, 0.78, 0.02]} /></mesh>
      </group>
    ))}
    {/* awning garis merah-krem miring di atas display+pintu */}
    <group position={[-0.4, 2.62, 4.78]} rotation={[0.42, 0, 0]}>
      {Array.from({length: 12}, (_, i) => (
        <mesh key={i} material={i % 2 ? creamMat : redMat} castShadow
          position={[-3.3 + i * 0.6, 0, 0]}><boxGeometry args={[0.6, 0.05, 1.05]} /></mesh>
      ))}
      <mesh material={redMat} position={[0, -0.16, 0.5]}><boxGeometry args={[7.2, 0.3, 0.04]} /></mesh>
    </group>
    {/* jendela display barat-tengah: rak roti hangat */}
    <group position={[-1.55, 1.45, 4.42]}>
      <mesh material={woodDMat}><boxGeometry args={[3.1, 1.85, 0.09]} /></mesh>
      <mesh material={paneMat} position={[0, 0, 0.05]}><planeGeometry args={[2.9, 1.65]} /></mesh>
      {[0.42, -0.08, -0.58].map((y, si) => (
        <React.Fragment key={y}>
          <mesh material={woodMat} position={[0, y - 0.22, 0.09]}><boxGeometry args={[2.8, 0.06, 0.12]} /></mesh>
          {[-1.05, -0.38, 0.3, 0.98].map((dx, i) => (
            <Loaf key={dx} pos={[dx, y, 0.12]} s={0.82} rot={(i + si) % 2 ? 0.16 : -0.1} />
          ))}
        </React.Fragment>
      ))}
      <mesh material={glassMat} position={[0, 0, 0.2]}><planeGeometry args={[2.9, 1.65]} /></mesh>
    </group>
    {/* pintu kaca timur + gagang */}
    <group position={[2.15, 1.28, 4.42]}>
      <mesh material={terraDMat}><boxGeometry args={[1.15, 2.56, 0.09]} /></mesh>
      <mesh material={paneMat} position={[0, 0.28, 0.05]}><planeGeometry args={[0.92, 1.7]} /></mesh>
      <mesh material={woodDMat} position={[0, -0.92, 0.05]}><boxGeometry args={[0.92, 0.62, 0.03]} /></mesh>
      <mesh material={ironMat} position={[0.4, 0, 0.09]}><boxGeometry args={[0.05, 0.42, 0.05]} /></mesh>
    </group>
    {/* lampu dinding sore + pot tanaman */}
    {[-3.9, 3.55].map((x) => (
      <group key={x} position={[x, 2.5, 4.55]}>
        <mesh material={ironMat}><boxGeometry args={[0.08, 0.3, 0.08]} /></mesh>
        <mesh position={[0, -0.05, 0.12]}><sphereGeometry args={[0.11, 14, 10]} />
          <meshBasicMaterial color="#ffdf9e" /></mesh>
      </group>
    ))}
    {[-4.15, 4.15].map((x) => (
      <group key={x} position={[x, 0, 5.15]}>
        <mesh material={terraMat} castShadow position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.3, 0.23, 0.52, 14]} /></mesh>
        <mesh material={leafMat} castShadow position={[0, 0.72, 0]} scale={[1, 0.8, 1]}>
          <sphereGeometry args={[0.36, 14, 10]} /></mesh>
        <mesh material={leafMat} castShadow position={[0.22, 0.58, 0.1]}>
          <sphereGeometry args={[0.24, 12, 9]} /></mesh>
      </group>
    ))}
    {/* bangku loyang + karung tepung barat */}
    <group position={[-2.9, 0, 5.35]}>
      <mesh material={woodMat} castShadow receiveShadow position={[0, 0.78, 0]}>
        <boxGeometry args={[0.95, 0.08, 0.7]} /></mesh>
      {[-0.4, 0.4].map((dx) => [-0.28, 0.28].map((dz) => (
        <mesh key={`${dx}-${dz}`} material={woodDMat} position={[dx, 0.38, dz]}>
          <boxGeometry args={[0.08, 0.76, 0.08]} /></mesh>
      )))}
      <mesh material={steelMat} position={[-0.18, 0.86, 0]} rotation={[0, 0.14, 0]}>
        <boxGeometry args={[0.62, 0.05, 0.44]} /></mesh>
      <group position={[0.28, 1.02, -0.05]}>
        <mesh material={sackMat} castShadow scale={[1, 1.15, 0.85]}><sphereGeometry args={[0.21, 14, 11]} /></mesh>
        <mesh material={terraMat} position={[0, 0.05, 0.17]}><boxGeometry args={[0.24, 0.14, 0.02]} /></mesh>
      </group>
      <group position={[-0.62, 0.3, 0.42]}>
        <mesh material={sackMat} castShadow scale={[1, 1.2, 0.85]}><sphereGeometry args={[0.26, 14, 11]} /></mesh>
        <mesh material={creamMat} position={[0, 0.34, 0]}><cylinderGeometry args={[0.13, 0.17, 0.12, 12]} /></mesh>
      </group>
    </group>
    {/* oven display trotoar timur: kaca + rak roti + glow */}
    <group position={[2.9, 0, 5.38]}>
      <mesh material={terraDMat} castShadow receiveShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.1, 0.84, 0.85]} /></mesh>
      <mesh material={paneMat} position={[0, 1.28, -0.3]}><planeGeometry args={[0.96, 0.82]} /></mesh>
      {[1.06, 1.42].map((y) => (
        <React.Fragment key={y}>
          <mesh material={steelMat} position={[0, y - 0.16, 0]}><boxGeometry args={[0.96, 0.04, 0.62]} /></mesh>
          {[-0.3, 0.05, 0.36].map((dx) => (
            <MiniBread key={dx} pos={[dx, y, 0.05]} s={0.15} baked={1} />
          ))}
        </React.Fragment>
      ))}
      <mesh material={glassMat} position={[0, 1.28, 0.4]}><planeGeometry args={[1.02, 0.9]} /></mesh>
      {[-0.53, 0.53].map((dx) => (
        <mesh key={dx} material={ironMat} position={[dx, 1.28, 0.4]}><boxGeometry args={[0.06, 0.94, 0.06]} /></mesh>
      ))}
      <mesh material={ironMat} position={[0, 1.76, 0]}><boxGeometry args={[1.16, 0.08, 0.9]} /></mesh>
      <mesh material={redMat} position={[-0.32, 0.55, 0.44]}><cylinderGeometry args={[0.07, 0.07, 0.05, 14]} /></mesh>
      <mesh material={ironMat} position={[0.18, 0.55, 0.44]}><boxGeometry args={[0.42, 0.1, 0.03]} /></mesh>
    </group>
  </>);
};

export const SetBefore: React.FC<P> = () => (<Facade />);

/** meja adonan + mangkuk + label ragi + talenan */
const TableBowl: React.FC<{labelPulse: number}> = ({labelPulse}) => {
  const labelTex = React.useMemo(() => textTex(['RAGI x2'], '#fbf3df', '#b8452f', 512, 256), []);
  return (<>
    <group position={[0, 0, 5.75]}>
      <mesh material={woodMat} castShadow receiveShadow position={[0, 0.92, 0]}>
        <boxGeometry args={[2.3, 0.09, 0.84]} /></mesh>
      <mesh material={creamMat} position={[0, 0.975, 0]}><boxGeometry args={[2.34, 0.025, 0.88]} /></mesh>
      {[-1.02, 1.02].map((dx) => [-0.32, 0.32].map((dz) => (
        <mesh key={`${dx}-${dz}`} material={woodDMat} position={[dx, 0.45, dz]}>
          <boxGeometry args={[0.09, 0.9, 0.09]} /></mesh>
      )))}
      <mesh material={woodDMat} position={[0, 0.22, 0]}><boxGeometry args={[2.05, 0.06, 0.66]} /></mesh>
      {/* karung tepung kecil + botol susu di rak bawah meja */}
      <mesh material={sackMat} position={[-0.7, 0.42, 0]} scale={[1, 1.15, 0.85]}>
        <sphereGeometry args={[0.2, 14, 11]} /></mesh>
      <mesh material={creamMat} position={[0.55, 0.45, 0.05]}><cylinderGeometry args={[0.09, 0.11, 0.42, 12]} /></mesh>
      <mesh material={redMat} position={[0.55, 0.7, 0.05]}><cylinderGeometry args={[0.06, 0.06, 0.08, 12]} /></mesh>
      {/* talenan timur untuk potongan */}
      <mesh material={woodMat} position={[0.98, 0.99, 0.45]} rotation={[0, -0.12, 0]}>
        <boxGeometry args={[0.52, 0.035, 0.4]} /></mesh>
    </group>
    {/* mangkuk besar tengah meja */}
    <group position={BOWL}>
      <mesh material={bowlMat} castShadow><cylinderGeometry args={[0.42, 0.27, 0.3, 24, 1, true]} /></mesh>
      <mesh material={bowlDMat} position={[0, -0.145, 0]}><cylinderGeometry args={[0.27, 0.27, 0.035, 24]} /></mesh>
      <mesh material={bowlDMat} position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.032, 10, 28]} /></mesh>
      <mesh material={creamMat} position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.365, 0.022, 8, 28]} /></mesh>
    </group>
    {/* label ragi dobel di sisi selatan mangkuk (ditunjuk twist) */}
    <group position={LABEL} rotation={[-0.18, 0.22, 0]} scale={[labelPulse, labelPulse, 1]}>
      <mesh material={creamMat}><boxGeometry args={[0.52, 0.29, 0.02]} /></mesh>
      <mesh position={[0, 0, 0.013]}><planeGeometry args={[0.5, 0.27]} />
        <meshBasicMaterial map={labelTex} /></mesh>
    </group>
  </>);
};

/** blob adonan membesar + lobus meluber + gelembung permukaan */
const DoughBlob: React.FC<{f: number}> = ({f}) => {
  const ps = propState(f);
  if (ps.doughScale[0] < 0.01) return null;
  const [sx, sy, sz] = ps.doughScale;
  return (<>
    <mesh material={doughMat} castShadow receiveShadow position={ps.dough} scale={[sx, sy, sz]}>
      <sphereGeometry args={[1, 28, 22]} /></mesh>
    {/* lobus meluber ke tepi meja (tumbuh/dorong) */}
    {ps.spill > 0.03 && [[-0.82, 1.0, 5.95, 0.3], [0.85, 1.0, 5.6, 0.34], [-0.45, 0.99, 6.08, 0.26], [0.5, 0.99, 6.1, 0.28]].map(([x, y, z, r], i) => (
      <mesh key={i} material={i % 2 ? doughDMat : doughMat} castShadow
        position={[x, y, z]} scale={[r * ps.spill + 0.01, r * 0.42 * ps.spill + 0.01, r * 0.8 * ps.spill + 0.01]}>
        <sphereGeometry args={[1, 18, 14]} /></mesh>
    ))}
    {/* gelembung ragi di permukaan blob */}
    {[[-0.4, 0.78, 0.25], [0.3, 0.88, -0.2], [0.05, 0.95, 0.35], [-0.15, 0.85, -0.45], [0.55, 0.62, 0.3]].map(([dx, dy, dz], i) => (
      <mesh key={i} material={doughDMat}
        position={[ps.dough[0] + dx * sx, ps.dough[1] + dy * sy, ps.dough[2] + dz * sz]}
        scale={[0.09 * sx + 0.02, 0.06 * sy + 0.015, 0.09 * sz + 0.02]}>
        <sphereGeometry args={[1, 12, 9]} /></mesh>
    ))}
  </>);
};

/** kursi kayu barat (terdorong adonan) */
const Chair: React.FC<{x: number; tilt: number}> = ({x, tilt}) => (
  <group position={[x, 0, 6.05]} rotation={[0, 0.5, tilt]}>
    <mesh material={woodMat} castShadow position={[0, 0.48, 0]}><boxGeometry args={[0.46, 0.06, 0.44]} /></mesh>
    {[-0.19, 0.19].map((dx) => [-0.18, 0.18].map((dz) => (
      <mesh key={`${dx}-${dz}`} material={woodDMat} position={[dx, 0.24, dz]}>
        <boxGeometry args={[0.06, 0.48, 0.06]} /></mesh>
    )))}
    {[-0.19, 0.19].map((dx) => (
      <mesh key={dx} material={woodDMat} position={[dx, 0.78, -0.2]}><boxGeometry args={[0.06, 0.66, 0.06]} /></mesh>
    ))}
    {[0.72, 0.95].map((y) => (
      <mesh key={y} material={woodMat} position={[0, y, -0.2]}><boxGeometry args={[0.44, 0.11, 0.05]} /></mesh>
    ))}
  </group>
);

/** keranjang roti timur (terdorong adonan) */
const Basket: React.FC<{x: number}> = ({x}) => (
  <group position={[x, 0, 6.02]} rotation={[0, -0.3, 0]}>
    <mesh material={woodDMat} castShadow position={[0, 0.3, 0]}><boxGeometry args={[0.62, 0.06, 0.48]} /></mesh>
    {[-0.29, 0.29].map((dx) => [-0.22, 0.22].map((dz) => (
      <mesh key={`${dx}-${dz}`} material={woodDMat} position={[dx, 0.15, dz]}>
        <boxGeometry args={[0.06, 0.3, 0.06]} /></mesh>
    )))}
    <mesh material={woodMat} castShadow position={[0, 0.52, 0]}>
      <cylinderGeometry args={[0.34, 0.26, 0.34, 16, 1, true]} /></mesh>
    <mesh material={woodDMat} position={[0, 0.36, 0]}><cylinderGeometry args={[0.26, 0.26, 0.04, 16]} /></mesh>
    <mesh material={woodDMat} position={[0, 0.69, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.34, 0.028, 8, 22]} /></mesh>
    <Loaf pos={[-0.13, 0.74, 0.02]} s={0.78} rot={0.4} />
    <Loaf pos={[0.15, 0.76, -0.06]} s={0.78} rot={-0.5} />
    <MiniBread pos={[0.02, 0.78, 0.14]} s={0.14} baked={1} />
  </group>
);

/** loyang berjajar 3 di meja depan + roti mini terisi -> keemasan */
const Trays: React.FC<{f: number}> = ({f}) => {
  const ps = propState(f);
  if (ps.trayIn < 0.02) return null;
  const total = 24, shown = Math.round(ps.trayFill * total);
  let idx = 0;
  return (<>
    {[-0.74, 0, 0.74].map((cx) => (
      <group key={cx} position={[cx, 0.985 + (1 - ps.trayIn) * 0.12, 6.13]} scale={[ps.trayIn, 1, ps.trayIn]}>
        <mesh material={steelMat} castShadow receiveShadow><boxGeometry args={[0.66, 0.035, 0.42]} /></mesh>
        {[-0.32, 0.32].map((dx) => (
          <mesh key={dx} material={ironMat} position={[dx, 0.035, 0]}><boxGeometry args={[0.03, 0.07, 0.42]} /></mesh>
        ))}
        {[-0.2, 0.2].map((dz) => (
          <mesh key={dz} material={ironMat} position={[0, 0.035, dz]}><boxGeometry args={[0.66, 0.07, 0.03]} /></mesh>
        ))}
        {[-0.23, -0.08, 0.08, 0.23].map((dx) => [-0.1, 0.1].map((dz) => {
          const on = idx++ < shown;
          return on ? <MiniBread key={`${dx}-${dz}`} pos={[dx, 0.085, dz]} s={0.13} baked={ps.baked} /> : null;
        }))}
      </group>
    ))}
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <TableBowl labelPulse={ps.labelPulse} />
    <DoughBlob f={f} />
    {/* potongan kecil mengembang jadi roti mini di talenan */}
    <MiniBread pos={[PIECE[0], PIECE[1] + ps.pieceScale * 0.5, PIECE[2]]} s={ps.pieceScale} baked={0} />
    {/* pisau potong Amira (beat potong) */}
    {ps.knifeOn > 0.03 && (
      <group position={ps.knife} rotation={[0, -0.35, -0.5]} scale={[ps.knifeOn, ps.knifeOn, ps.knifeOn]}>
        <mesh material={steelMat} castShadow position={[-0.14, 0, 0]}><boxGeometry args={[0.34, 0.09, 0.015]} /></mesh>
        <mesh material={woodDMat} position={[0.12, 0.01, 0]}><boxGeometry args={[0.18, 0.045, 0.035]} /></mesh>
      </group>
    )}
    {/* sendok kayu terdorong jatuh */}
    <group position={ps.spoon} rotation={ps.spoonRot}>
      <mesh material={woodMat} castShadow position={[0, 0, 0]}><cylinderGeometry args={[0.022, 0.022, 0.52, 10]} /></mesh>
      <mesh material={woodMat} castShadow position={[0, 0.33, 0]} scale={[1, 1.35, 0.45]}>
        <sphereGeometry args={[0.075, 14, 10]} /></mesh>
    </group>
    <Chair x={ps.chairX} tilt={ps.chairTilt} />
    <Basket x={ps.basketX} />
    <Trays f={f} />
    {/* roti mini keemasan dipegang masing-masing (payoff/cta) */}
    <MiniBread pos={[-1.1, 0.55, 6.8]} s={0.15 * ps.holdBread} baked={1} />
    <MiniBread pos={[1.14, 0.55, 6.8]} s={0.15 * ps.holdBread} baked={1} />
    {/* taburan tepung di meja + trotoar depan meja */}
    {[[-0.55, 6.12], [0.4, 5.5], [-0.2, 6.55], [0.65, 6.6]].map(([x, z], i) => (
      <mesh key={i} material={creamMat} position={[x, i < 2 ? 0.995 : 0.012, z]}
        rotation={[-Math.PI / 2, 0, i]} scale={[1, 0.6, 1]}>
        <circleGeometry args={[0.16, 18]} /></mesh>
    ))}
  </>);
};

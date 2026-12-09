// SET: "Label Harga Nempel di Punggung Dira". Fasad BAKERY pink/krem pagi day (Town kit),
// rak display roti baru di depan toko + dua label harga besar "10"/"12"
// (angka sederhana konsisten), crates roti foreground kiri/kanan bawah
// (tidak menutup subjek), roti pembeli ke keranjangnya.
// Posisi/keadaan prop dari stage.propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final tersambung (stitch 2026-12-10).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {propState, RACK, LABEL10_SLOT, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-label-nempel.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const breadMat = lookToon({color: '#d99a4e'});
const breadDMat = lookToon({color: '#b97a34'});
const crustMat = lookToon({color: '#e8b96a'});
const cardMat = lookToon({color: '#fbf3e0'});

// --- tekstur label harga (canvas, di-cache): angka besar konsisten ---
const texCache = new Map<string, THREE.CanvasTexture>();
function labelTexture(num: string): THREE.CanvasTexture {
  const hit = texCache.get(num);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 384; c.height = 288;
  const x = c.getContext('2d')!;
  x.fillStyle = '#fff8e8'; x.fillRect(0, 0, 384, 288);
  x.strokeStyle = '#c0392b'; x.lineWidth = 22; x.strokeRect(14, 14, 356, 260);
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = '#8a3a5a'; x.font = '900 52px Arial, sans-serif';
  x.fillText('ROTI', 192, 62);
  x.fillStyle = '#241726'; x.font = '900 150px Arial, sans-serif';
  x.fillText(num, 192, 185);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(num, t);
  return t;
}

/** label harga besar: kartu krem tepi merah, angka terbaca dari jauh */
const PriceLabel: React.FC<{pos: V3; rot: V3; num: string}> = ({pos, rot, num}) => (
  <group position={pos} rotation={rot}>
    <mesh material={cardMat} castShadow><boxGeometry args={[0.50, 0.38, 0.03]} /></mesh>
    <mesh position={[0, 0, 0.017]}>
      <planeGeometry args={[0.48, 0.36]} />
      <meshBasicMaterial map={labelTexture(num)} />
    </mesh>
    <mesh position={[0, 0, -0.017]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[0.48, 0.36]} />
      <meshBasicMaterial map={labelTexture(num)} />
    </mesh>
  </group>
);

/** roti loaf sederhana gaya kit: ellipsoid keemasan + garis sayat */
const Loaf: React.FC<{pos: V3; s?: number; ry?: number}> = ({pos, s = 1, ry = 0}) => (
  <group position={pos} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <mesh material={breadMat} castShadow scale={[1, 0.62, 0.72]}>
      <sphereGeometry args={[0.21, 20, 14]} />
    </mesh>
    {[-0.09, 0, 0.09].map((dx, i) => (
      <mesh key={i} position={[dx, 0.115, 0]} rotation={[0, 0, 0.5]} material={crustMat}>
        <boxGeometry args={[0.035, 0.02, 0.16]} />
      </mesh>
    ))}
  </group>
);

/** rak display roti depan toko: rangka kayu, dua tingkat, roti berbaris */
const BreadRack: React.FC = () => (
  <group position={[RACK[0], 0, RACK[1]]}>
    {/* kaki + tiang samping */}
    {[-0.82, 0.82].map((dx) => (
      <React.Fragment key={dx}>
        <mesh position={[dx, 0.62, 0.22]} material={woodDMat} castShadow><boxGeometry args={[0.07, 1.24, 0.07]} /></mesh>
        <mesh position={[dx, 0.62, -0.22]} material={woodDMat} castShadow><boxGeometry args={[0.07, 1.24, 0.07]} /></mesh>
        <mesh position={[dx, 1.26, 0]} material={woodMat} castShadow><boxGeometry args={[0.07, 0.06, 0.52]} /></mesh>
      </React.Fragment>
    ))}
    {/* papan tingkat atas + bawah + bibir depan */}
    <mesh position={[0, 1.06, 0]} material={woodMat} castShadow><boxGeometry args={[1.74, 0.06, 0.56]} /></mesh>
    <mesh position={[0, 0.56, 0]} material={woodMat} castShadow><boxGeometry args={[1.74, 0.06, 0.56]} /></mesh>
    <mesh position={[0, 1.13, 0.27]} material={woodDMat}><boxGeometry args={[1.74, 0.09, 0.04]} /></mesh>
    <mesh position={[0, 0.63, 0.27]} material={woodDMat}><boxGeometry args={[1.74, 0.09, 0.04]} /></mesh>
    {/* punggung rendah */}
    <mesh position={[0, 0.82, -0.26]} material={woodDMat}><boxGeometry args={[1.74, 0.56, 0.04]} /></mesh>
    {/* roti tingkat atas (roti tamu terpisah di x=-6.45 dunia = +0.6 lokal) */}
    <Loaf pos={[-0.65, 1.2, 0]} ry={0.15} />
    <Loaf pos={[-0.3, 1.2, 0.02]} ry={-0.1} />
    <Loaf pos={[0.05, 1.2, -0.02]} ry={0.08} />
    {/* roti tingkat bawah */}
    <Loaf pos={[-0.6, 0.7, 0]} s={0.92} ry={-0.12} />
    <Loaf pos={[-0.2, 0.7, 0.02]} s={0.92} ry={0.1} />
    <Loaf pos={[0.2, 0.7, -0.02]} s={0.92} ry={-0.06} />
    <Loaf pos={[0.6, 0.7, 0]} s={0.92} ry={0.14} />
  </group>
);

/** crates roti foreground: kotak slat kayu + roti di atas, rendah di tepi frame */
const Crate: React.FC<{pos: V3; ry?: number; bread?: boolean}> = ({pos, ry = 0, bread = true}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <mesh material={woodDMat} castShadow><boxGeometry args={[0.78, 0.34, 0.56]} /></mesh>
    {[0.1, -0.02, -0.14].map((dy, i) => (
      <mesh key={i} position={[0, dy, 0.29]} material={woodMat}><boxGeometry args={[0.82, 0.07, 0.03]} /></mesh>
    ))}
    <mesh position={[0, 0.18, 0]} material={woodMat}><boxGeometry args={[0.84, 0.05, 0.62]} /></mesh>
    {bread && <>
      <Loaf pos={[-0.18, 0.3, 0]} s={0.85} ry={0.2} />
      <Loaf pos={[0.2, 0.3, 0.05]} s={0.85} ry={-0.15} />
    </>}
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <BreadRack />
    <PriceLabel pos={LABEL10_SLOT} rot={[0, 0, 0]} num="10" />
    <PriceLabel pos={ps.label12} rot={ps.label12Rot} num="12" />
    <Crate pos={[-8.55, 0.19, 7.05]} ry={0.18} />
    <Crate pos={[-8.48, 0.56, 7.1]} ry={-0.08} />
    <Crate pos={[-3.25, 0.19, 7.9]} ry={-0.22} />
    <Loaf pos={ps.loaf} ry={0.1} />
  </>);
};

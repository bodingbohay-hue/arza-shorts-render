// SET: "Keranjang Nyangkut di Pintu". Grocery front sudut samping arah
// HATS siang day (Town kit + grocery Set), cart kit beroda (sc 1,25,
// fill belanjaan) di ambang pintu, tali plastik merah besar melilit roda
// depan, bin sampah teal arah HATS, crates foreground tepi, kantong belanjaan tamu, jeruk
// bergeser di keranjang atas. Posisi/keadaan prop dari
// stage.cartState/propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final 43,000 dtk + SFX halus (public/narasi-keranjang-nyangkut.mp3), tersambung 2026-12-10.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, Cart, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {cartState, propState, BIN, CART_SC, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-keranjang-nyangkut.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const taliMat = lookToon({color: '#e8483a'});
const taliDMat = lookToon({color: '#c0392b'});
const binMat = lookToon({color: '#2f6f73'});
const binLidMat = lookToon({color: '#f2e3c0'});
const bagMat = lookToon({color: '#ddd6c4'});
const bagDMat = lookToon({color: '#b8ae96'});
const orangeMat = lookToon({color: '#f2992a'});
const leafMat = lookToon({color: '#4d8f5a'});

/** bin sampah teal + lid krem (lid memantul sesudah ditepuk) */
const Bin: React.FC<{lidBounce: number}> = ({lidBounce}) => (
  <group position={[BIN[0], 0, BIN[1]]}>
    <mesh position={[0, 0.31, 0]} material={binMat} castShadow>
      <cylinderGeometry args={[0.27, 0.23, 0.62, 18]} />
    </mesh>
    {[0.14, 0.48].map((y) => (
      <mesh key={y} position={[0, y, 0]} material={woodDMat}>
        <cylinderGeometry args={[0.275, 0.275, 0.035, 18]} />
      </mesh>
    ))}
    <mesh position={[0, 0.66 + lidBounce, 0]} rotation={[lidBounce * 1.4, 0, lidBounce]} material={binLidMat} castShadow>
      <cylinderGeometry args={[0.3, 0.3, 0.06, 18]} />
    </mesh>
    <mesh position={[0, 0.72 + lidBounce, 0]} material={woodDMat}>
      <sphereGeometry args={[0.05, 12, 9]} />
    </mesh>
  </group>
);

/** tali plastik besar: tiga lilitan tebal + ekor strip panjang menjuntai.
 *  Diperbesar dari proof pertama (terbaca hanya sebagai gumpalan merah di
 *  thumbnail): radius/tube +35%, ekor lebih panjang dan tebal, satu lilitan
 *  gelap di belakang sebagai outline supaya merahnya pop di lantai terang. */
const Tali: React.FC<{pos: V3; scale: number; stretch: number}> = ({pos, scale, stretch}) => (
  <group position={pos} scale={[scale, scale, scale]}>
    <mesh position={[-0.015, -0.01, -0.025]} rotation={[0.1, -0.2, 0.2]} material={taliDMat} castShadow>
      <torusGeometry args={[0.128, 0.048, 10, 24]} />
    </mesh>
    <mesh rotation={[0.1, -0.2, 0.2]} material={taliMat} castShadow>
      <torusGeometry args={[0.12, 0.044, 10, 24]} />
    </mesh>
    <mesh position={[0.04, 0.03, 0.04]} rotation={[-0.2, 0.5, -0.4]} material={taliDMat} castShadow>
      <torusGeometry args={[0.095, 0.038, 10, 22]} />
    </mesh>
    {/* ekor tali: memanjang ke arah Dira saat meregang */}
    <mesh position={[0.17 + stretch * 0.18, -0.03, 0.08 + stretch * 0.09]}
      rotation={[0, -0.5, -0.35 - stretch * 0.3]} material={taliMat} castShadow>
      <boxGeometry args={[0.27 + stretch * 0.38, 0.052, 0.016]} />
    </mesh>
    <mesh position={[0.13, -0.1, 0.1]} rotation={[0, -0.35, 0.55]} material={taliDMat} castShadow>
      <boxGeometry args={[0.19, 0.042, 0.014]} />
    </mesh>
  </group>
);

/** crates foreground tepi frame (depth, tidak menutup subjek) */
const Crate: React.FC<{pos: V3; ry?: number}> = ({pos, ry = 0}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <mesh material={woodDMat} castShadow><boxGeometry args={[0.78, 0.34, 0.56]} /></mesh>
    {[0.1, -0.02, -0.14].map((dy, i) => (
      <mesh key={i} position={[0, dy, 0.29]} material={woodMat}><boxGeometry args={[0.82, 0.07, 0.03]} /></mesh>
    ))}
    <mesh position={[0, 0.18, 0]} material={woodMat}><boxGeometry args={[0.84, 0.05, 0.62]} /></mesh>
    {[-0.18, 0.05, 0.24].map((dx, i) => (
      <mesh key={i} position={[dx, 0.3, i % 2 ? 0.06 : -0.05]} material={orangeMat} castShadow>
        <sphereGeometry args={[0.085, 14, 11]} />
      </mesh>
    ))}
  </group>
);

/** kantong belanjaan kertas tamu */
const Bag: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <mesh material={bagMat} castShadow><boxGeometry args={[0.24, 0.3, 0.17]} /></mesh>
    <mesh position={[0, 0.17, 0]} material={bagDMat}><boxGeometry args={[0.26, 0.04, 0.19]} /></mesh>
    <mesh position={[-0.04, 0.22, 0]} material={orangeMat}><sphereGeometry args={[0.07, 12, 9]} /></mesh>
    <mesh position={[0.06, 0.21, 0.03]} material={leafMat}><sphereGeometry args={[0.065, 12, 9]} /></mesh>
  </group>
);

export const SetAfter: React.FC<P> = ({d, f}) => {
  const cs = cartState(f);
  const ps = propState(f);
  // jeruk longgar di keranjang atas cart: posisi lokal mengikuti cart
  const oranges: V3[] = [[-0.07, 0.73, 0.04], [0.03, 0.75, -0.05], [0.11, 0.72, 0.06]];
  return (<>
    {/* papan hook dihapus: terpotong tepi kiri pada proof beat1; hook = cart+tali+caption */}
    <Bin lidBounce={ps.lidBounce} />
    {/* cart kit: wrapper tilt (roda depan terangkat) di atas posisi stage;
        offset y visual kecil saat miring supaya roda belakang tidak tenggelam */}
    <group position={[cs.p[0], Math.abs(cs.tilt) * 0.18, cs.p[2]]} rotation={[0, cs.ry, 0]}>
      <group rotation={[0, 0, cs.tilt]}>
        <Cart m={d} c={{p: [0, 0, 0], ry: 0, sc: CART_SC, fill: cs.fill, spin: cs.spin, wheels: 1, b1: 1, b2: 1}} f={f} />
        {oranges.map((o, i) => (
          <mesh key={i} position={[o[0] + ps.orangeShift * (i - 1), o[1], o[2]]} material={orangeMat} castShadow>
            <sphereGeometry args={[0.055, 14, 11]} />
          </mesh>
        ))}
      </group>
    </group>
    <Tali pos={ps.tali} scale={ps.taliScale} stretch={ps.taliStretch} />
    {/* foreground crates: kiri bertumpuk + kanan rendah, tepi frame saja */}
    <Crate pos={[-2.75, 0.19, 6.95]} ry={0.18} />
    <Crate pos={[-2.68, 0.56, 7.0]} ry={-0.08} />
    <Crate pos={[3.55, 0.19, 6.7]} ry={-0.22} />
    <Bag pos={ps.bag} />
  </>);
};

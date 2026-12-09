// SET: "Telur Retak, Jalan Pulang Penuh Rintangan". Interior grocery
// aisle kit (rak kaleng/kotak/botol dua sisi, pendant indoor) + prop
// episode: telur besar retak terbaca (zigzag gelap di muka telur),
// karung di lantai jalur, kotak kardus yang digeser Dira, crate + wadah
// beralas kain di ujung aisle (kain melipat membungkus telur di payoff),
// keranjang kit beroda meluncur di jalur kanan. TANPA papan teks fisik
// (cek Pain 2026-12-10: papan menetap terasa template/gimmick; hook cukup
// telur retak besar + caption). Posisi/keadaan prop dari
// stage.propState/cartState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final tersambung (stitch 2026-12-10).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, Cart, type Mats} from '../../engine/kits/grocery/store';
import {cartState, propState, SACK, WADAH, CART_SC, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-telur-rintangan.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);

const eggMat = new THREE.MeshBasicMaterial({color: '#fdeed3'});
const crackMat = new THREE.MeshBasicMaterial({color: '#40260f'});
const sackMat = new THREE.MeshBasicMaterial({color: '#a97c46'});
const sackDMat = new THREE.MeshBasicMaterial({color: '#7d5a30'});
const boxMat = new THREE.MeshBasicMaterial({color: '#c49a62'});
const boxDMat = lookToon({color: '#a87f4c'});
const tapeMat = lookToon({color: '#e8dcc0'});
const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const bowlMat = lookToon({color: '#c8432a'});
const clothMat = lookToon({color: '#e8d9b8'});
const clothLMat = lookToon({color: '#b2391f'});

/** telur besar retak: badan krem + retakan zigzag gelap tebal di muka
 *  telur (menghadap kamera) + cabang retak ke bawah. Terbaca thumbnail. */
const CRACK: [number, number][] = [[-0.095, 0.030], [-0.052, -0.016], [-0.012, 0.033], [0.027, -0.019], [0.065, 0.027], [0.098, -0.010]];
const BRANCH: [number, number][] = [[0.027, -0.019], [0.044, -0.078], [0.017, -0.124]];
const crackSegs = (pts: [number, number][]) => pts.slice(0, -1).map((a, i) => {
  const b = pts[i + 1];
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const z = 0.118 * Math.sqrt(Math.max(0.05, 1 - (mx / 0.118) ** 2 - (my / 0.148) ** 2)) + 0.004;
  return {p: [mx, my, z] as V3, len: Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.012, rz: Math.atan2(b[1] - a[1], b[0] - a[0])};
});
const EggScaled: React.FC<{pos: V3; tilt: number}> = ({pos, tilt}) => (
  <group position={pos} rotation={[0, 0, tilt]}>
    <mesh scale={[0.118, 0.148, 0.118]} material={eggMat} castShadow>
      <sphereGeometry args={[1, 28, 22]} />
    </mesh>
    {[...crackSegs(CRACK), ...crackSegs(BRANCH)].map((s, i) => (
      <mesh key={i} position={s.p} rotation={[0, 0, s.rz]} material={crackMat}>
        <boxGeometry args={[s.len, 0.015, 0.014]} />
      </mesh>
    ))}
  </group>
);

/** karung goni menghalangi jalur: badan gembung + ikatan atas + tambalan */
const Sack: React.FC = () => (
  <group position={[SACK[0], 0, SACK[1]]}>
    <mesh position={[0, 0.17, 0]} scale={[0.30, 0.19, 0.24]} material={sackMat} castShadow>
      <sphereGeometry args={[1, 20, 15]} />
    </mesh>
    <mesh position={[0, 0.40, 0]} material={sackDMat} castShadow>
      <cylinderGeometry args={[0.085, 0.13, 0.13, 14]} />
    </mesh>
    <mesh position={[0, 0.475, 0]} rotation={[0, 0, 0.25]} material={sackMat} castShadow>
      <coneGeometry args={[0.075, 0.13, 14]} />
    </mesh>
    <mesh position={[0.02, 0.18, 0.232]} rotation={[0.1, 0, -0.06]} material={sackDMat}>
      <boxGeometry args={[0.20, 0.15, 0.015]} />
    </mesh>
    <mesh position={[0, 0.345, 0]} rotation={[Math.PI / 2, 0, 0]} material={woodDMat}>
      <torusGeometry args={[0.115, 0.016, 8, 20]} />
    </mesh>
  </group>
);

/** kotak kardus yang digeser Dira dari jalur ke rak kiri */
const Box: React.FC<{pos: [number, number]; ry: number}> = ({pos, ry}) => (
  <group position={[pos[0], 0, pos[1]]} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.21, 0]} material={boxMat} castShadow>
      <boxGeometry args={[0.46, 0.42, 0.42]} />
    </mesh>
    <mesh position={[0, 0.425, 0]} material={tapeMat}>
      <boxGeometry args={[0.47, 0.015, 0.11]} />
    </mesh>
    <mesh position={[0, 0.21, 0.213]} material={tapeMat}>
      <boxGeometry args={[0.11, 0.42, 0.012]} />
    </mesh>
    <mesh position={[0, 0.40, 0.213]} material={boxDMat}>
      <boxGeometry args={[0.46, 0.03, 0.012]} />
    </mesh>
    <mesh position={[-0.12, 0.16, 0.214]} material={boxDMat}>
      <boxGeometry args={[0.16, 0.11, 0.01]} />
    </mesh>
  </group>
);

/** crate + wadah beralas kain di ujung aisle; kain dua lipatan melipat
 *  membungkus telur saat cloth 0 -> 1 (payoff) */
const Wadah: React.FC<{cloth: number}> = ({cloth}) => {
  const foldL = -1.25 + (0.50 + 1.25) * cloth;
  const foldR = 1.25 + (-0.50 - 1.25) * cloth;
  return (
    <group position={[WADAH[0], 0, WADAH[1]]}>
      <mesh position={[0, 0.21, 0]} material={woodDMat} castShadow>
        <boxGeometry args={[0.56, 0.42, 0.50]} />
      </mesh>
      {[0.09, 0.21, 0.33].map((y) => (
        <mesh key={y} position={[0, y, 0.26]} material={woodMat}>
          <boxGeometry args={[0.60, 0.07, 0.03]} />
        </mesh>
      ))}
      <mesh position={[0, 0.435, 0]} material={woodMat}>
        <boxGeometry args={[0.62, 0.04, 0.56]} />
      </mesh>
      {/* wadah merah + rim + alas kain krem */}
      <mesh position={[0, 0.50, 0]} material={bowlMat} castShadow>
        <cylinderGeometry args={[0.24, 0.17, 0.12, 22]} />
      </mesh>
      <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]} material={bowlMat}>
        <torusGeometry args={[0.24, 0.02, 10, 26]} />
      </mesh>
      <mesh position={[0, 0.55, 0]} material={clothMat}>
        <cylinderGeometry args={[0.22, 0.22, 0.025, 22]} />
      </mesh>
      {/* lipatan kain kiri/kanan */}
      <group position={[-0.22, 0.56, 0]} rotation={[0, 0, foldL]}>
        <mesh position={[0.15, 0, 0]} material={clothMat} castShadow>
          <boxGeometry args={[0.30, 0.03, 0.38]} />
        </mesh>
        <mesh position={[0.26, 0.02, 0]} material={clothLMat}>
          <boxGeometry args={[0.06, 0.014, 0.38]} />
        </mesh>
      </group>
      <group position={[0.22, 0.56, 0]} rotation={[0, 0, foldR]}>
        <mesh position={[-0.15, 0, 0]} material={clothMat} castShadow>
          <boxGeometry args={[0.30, 0.03, 0.38]} />
        </mesh>
        <mesh position={[-0.26, 0.02, 0]} material={clothLMat}>
          <boxGeometry args={[0.06, 0.014, 0.38]} />
        </mesh>
      </group>
    </group>
  );
};

export const SetAfter: React.FC<P> = ({d, f}) => {
  const cs = cartState(f);
  const ps = propState(f);
  return (<>
    <Sack />
    <Box pos={ps.box} ry={ps.boxRy} />
    <Wadah cloth={ps.cloth} />
    {/* keranjang kit jalur kanan: parkir di belakang sejak hook, meluncur
        lewat di belakang Arza beat keranjang, berhenti di rak kanan */}
    <Cart m={d} c={{p: cs.p, ry: cs.ry, sc: CART_SC, fill: cs.fill, spin: cs.spin, wheels: 1, b1: 1, b2: 1}} f={f} />
    <EggScaled pos={ps.egg} tilt={ps.eggTilt} />
  </>);
};

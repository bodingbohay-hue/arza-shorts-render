// SET: "Uang Menempel di Tangan Arza". Interior grocery kit (Set saja,
// tanpa Town eksterior): counter+register, rak kaleng dinding kiri,
// pendant hangat. Prop baru: dua lembar uang kertas besar polos hijau
// (tanpa nominal asli), struk kaku besar, koin besar, ledge rendah +
// nampan kembalian di ujung timur counter, basket foreground tepi.
// Posisi/keadaan prop dari stage.propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final tersambung (stitch 2026-12-10).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {propState, TRAY, type Stage, type V3, type BillState} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-uang-menempel.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);

const billMat = lookToon({color: '#3f9e5f'});
const billMatB = lookToon({color: '#57b877'});
const billInMat = lookToon({color: '#cdeed3'});
const billDotMat = lookToon({color: '#1f6b3a'});
const inkMat = lookToon({color: '#22301f'});
const strukMat = lookToon({color: '#fdfaf0'});
const strukLineMat = lookToon({color: '#9aa3ad'});
const strukEdgeMat = lookToon({color: '#e8483a'});
const coinMat = lookToon({color: '#f2b234'});
const coinInMat = lookToon({color: '#ffd97a'});
const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const trayMat = lookToon({color: '#2f6f73'});
const trayInMat = lookToon({color: '#f2e3c0'});
const orangeMat = lookToon({color: '#f2992a'});
const counterMat = lookToon({color: '#7a3b22'});
const counterTopMat = lookToon({color: '#4a2416'});
const counterPMat = lookToon({color: '#8d4a2a'});
const brassMat = lookToon({color: '#c9a24a'});
const leafMat = lookToon({color: '#4d8f5a'});

/** lembar uang besar polos: hijau + bingkai krem + lingkaran tengah,
 *  tanpa nominal. Selalu menghadap kamera (ry dari posisi kamera)
 *  supaya terbaca menempel di permukaan badan. */
const Bill: React.FC<{b: BillState; cam: THREE.Vector3; alt?: boolean}> = ({b, cam, alt}) => {
  const ry = Math.atan2(cam.x - b.p[0], cam.z - b.p[2]);
  return (
    <group position={b.p} rotation={[b.rx, ry, b.rz, 'YXZ']} scale={[b.sc, b.sc, b.sc]}>
      <mesh position={[0, 0, -0.006]} material={inkMat}><boxGeometry args={[0.375, 0.235, 0.008]} /></mesh>
      <mesh material={alt ? billMatB : billMat} castShadow><boxGeometry args={[0.36, 0.22, 0.01]} /></mesh>
      <mesh position={[0, 0, 0.007]} material={billInMat}><boxGeometry args={[0.315, 0.175, 0.004]} /></mesh>
      <mesh position={[0, 0, 0.011]} rotation={[Math.PI / 2, 0, 0]} material={alt ? billMat : billMatB}>
        <cylinderGeometry args={[0.052, 0.052, 0.006, 24]} />
      </mesh>
      <mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]} material={billDotMat}>
        <cylinderGeometry args={[0.026, 0.026, 0.006, 18]} />
      </mesh>
      {[[-0.135, 0.065], [0.135, 0.065], [-0.135, -0.065], [0.135, -0.065]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.011]} rotation={[Math.PI / 2, 0, 0]} material={billDotMat}>
          <cylinderGeometry args={[0.016, 0.016, 0.006, 12]} />
        </mesh>
      ))}
    </group>
  );
};

/** struk kaku besar: putih, garis abu, tepi merah (alat pemisah terbaca) */
const Struk: React.FC<{b: BillState; cam: THREE.Vector3}> = ({b, cam}) => {
  const ry = Math.atan2(cam.x - b.p[0], cam.z - b.p[2]);
  return (
    <group position={b.p} rotation={[b.rx, ry, b.rz, 'YXZ']} scale={[b.sc, b.sc, b.sc]}>
      <mesh position={[0, 0, -0.005]} material={inkMat}><boxGeometry args={[0.165, 0.445, 0.008]} /></mesh>
      <mesh material={strukMat} castShadow><boxGeometry args={[0.15, 0.43, 0.01]} /></mesh>
      <mesh position={[0, 0.195, 0.007]} material={strukEdgeMat}><boxGeometry args={[0.15, 0.04, 0.004]} /></mesh>
      {[-0.13, -0.05, 0.03, 0.11].map((y, i) => (
        <mesh key={i} position={[0, y, 0.007]} material={strukLineMat}><boxGeometry args={[0.105, 0.016, 0.004]} /></mesh>
      ))}
    </group>
  );
};

const Coin: React.FC<{p: V3; sc: number; cam: THREE.Vector3}> = ({p, sc, cam}) => {
  const ry = Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (
    <group position={p} rotation={[0, ry, 0]} scale={[sc, sc, sc]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={inkMat}><cylinderGeometry args={[0.062, 0.062, 0.012, 24]} /></mesh>
      <mesh position={[0, 0, 0.004]} rotation={[Math.PI / 2, 0, 0]} material={coinMat} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.014, 24]} />
      </mesh>
      <mesh position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]} material={coinInMat}>
        <cylinderGeometry args={[0.034, 0.034, 0.006, 20]} />
      </mesh>
    </group>
  );
};

/** ledge rendah ujung timur counter + nampan kembalian kosong */
const LedgeTray: React.FC = () => (
  <group>
    <mesh position={[0.60, 0.60, 1.64]} material={woodDMat} castShadow><boxGeometry args={[0.72, 0.05, 0.24]} /></mesh>
    <mesh position={[0.34, 0.42, 1.70]} material={woodMat}><boxGeometry args={[0.05, 0.32, 0.05]} /></mesh>
    <mesh position={[0.86, 0.42, 1.70]} material={woodMat}><boxGeometry args={[0.05, 0.32, 0.05]} /></mesh>
    <group position={[TRAY[0], 0.645, TRAY[2]]}>
      <mesh material={trayMat} castShadow><cylinderGeometry args={[0.17, 0.13, 0.05, 22]} /></mesh>
      <mesh position={[0, 0.028, 0]} material={trayInMat}><cylinderGeometry args={[0.145, 0.145, 0.012, 22]} /></mesh>
    </group>
  </group>
);

/** meja kasir di belakang subjek (counter kit asli di barat luar frame
 *  kamera aisle; prop ini anchor interior counter yang terbaca) */
const CheckoutCounter: React.FC = () => (
  <group>
    <mesh position={[0.35, 0.45, 2.05]} material={counterMat} castShadow><boxGeometry args={[1.7, 0.9, 0.65]} /></mesh>
    <mesh position={[0.35, 1.015, 2.05]} material={counterTopMat} castShadow><boxGeometry args={[1.82, 0.07, 0.77]} /></mesh>
    <mesh position={[0.35, 0.04, 2.05]} material={woodDMat}><boxGeometry args={[1.74, 0.08, 0.69]} /></mesh>
    {[-0.55, -0.15, 0.25, 0.65, 1.05].map((x) => (
      <mesh key={x} position={[x, 0.46, 1.715]} material={counterPMat}><boxGeometry args={[0.3, 0.62, 0.03]} /></mesh>
    ))}
    {/* register sederhana di atas counter */}
    <group position={[-0.18, 1.05, 2.08]}>
      <mesh position={[0, 0.11, 0]} material={brassMat} castShadow><boxGeometry args={[0.46, 0.22, 0.4]} /></mesh>
      <mesh position={[0, 0.30, -0.02]} material={brassMat}><boxGeometry args={[0.4, 0.16, 0.32]} /></mesh>
      <mesh position={[0, 0.30, -0.19]} material={strukMat}><boxGeometry args={[0.3, 0.1, 0.02]} /></mesh>
      <mesh position={[0, 0.42, -0.02]} material={brassMat}><boxGeometry args={[0.34, 0.05, 0.18]} /></mesh>
      <mesh position={[0.23, 0.34, -0.08]} material={strukEdgeMat}><sphereGeometry args={[0.035, 12, 9]} /></mesh>
    </group>
    {/* toples permen di counter */}
    {[0.62, 0.84].map((x, i) => (
      <group key={x} position={[x, 1.05, 2.12]}>
        <mesh position={[0, 0.09, 0]} material={strukMat}><cylinderGeometry args={[0.075, 0.075, 0.18, 16]} /></mesh>
        <mesh position={[0, 0.20, 0]} material={i ? leafMat : strukEdgeMat}><cylinderGeometry args={[0.08, 0.08, 0.04, 16]} /></mesh>
      </group>
    ))}
  </group>
);

/** basket belanja foreground tepi kanan-bawah (depth, tidak menutup subjek) */
const Basket: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos} rotation={[0, 0.4, 0]}>
    <mesh material={woodMat} castShadow><boxGeometry args={[0.46, 0.26, 0.34]} /></mesh>
    <mesh position={[0, 0.15, 0]} material={woodDMat}><boxGeometry args={[0.5, 0.05, 0.38]} /></mesh>
    {[[-0.12, 0.02], [0.02, -0.05], [0.14, 0.04]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.24, z]} material={orangeMat} castShadow><sphereGeometry args={[0.075, 14, 11]} /></mesh>
    ))}
    <mesh position={[0.02, 0.32, -0.05]} material={leafMat}><sphereGeometry args={[0.045, 10, 8]} /></mesh>
  </group>
);

export const SetAfter: React.FC<P> = ({f, cam}) => {
  const ps = propState(f);
  return (<>
    <CheckoutCounter />
    <LedgeTray />
    <Basket pos={[1.02, 0.14, -0.62]} />
    <Bill b={ps.billB} cam={cam} alt />
    <Bill b={ps.billA} cam={cam} />
    <Struk b={ps.struk} cam={cam} />
    <Coin p={ps.coin} sc={ps.coinSc} cam={cam} />
  </>);
};

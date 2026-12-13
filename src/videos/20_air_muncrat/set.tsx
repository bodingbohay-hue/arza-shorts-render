// SET: "Airnya Muncrat, Lantai Toko Jadi Kolam!". Workshop belakang
// toko pagi (set custom, Town/grocery frontal TIDAK dipakai): dinding
// pegboard teal-abu + papan BENGKEL TOKO, jendela pagi terang, meja
// kerja + rak perkakas, pipa dinding, keran kecil barat, keran utama
// timur di balik kotak besar, selang oranye menyusuri lantai beton,
// semburan air partikel + kerucut kabut, ember biru melayang/tumpah,
// ember merah terisi, genangan besar + riak, sapu payoff.
// AUDIO.voice null: PROOF staging, belum narasi Rehan.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {propState, FAUCET, MAIN_VALVE, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-air-muncrat.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const wallMat = lookToon({color: '#7fa3a0'});
const wallDMat = lookToon({color: '#5d8280'});
const pegMat = lookToon({color: '#c9a86a'});
const floorMat = lookToon({color: '#a8adb0'});
const floorDMat = lookToon({color: '#8b9296'});
const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const crateMat = lookToon({color: '#b07f45'});
const crateDMat = lookToon({color: '#8a5f30'});
const ironMat = lookToon({color: '#4a5058'});
const pipeMat = lookToon({color: '#7d8894'});
const brassMat = lookToon({color: '#c9a13b'});
const redMat = lookToon({color: '#c83a2e'});
const hoseMat = lookToon({color: '#e8762a'});
const hoseDMat = lookToon({color: '#c25a18'});
const bucketMat = lookToon({color: '#2a7fc9'});
const bucketDMat = lookToon({color: '#1d5f99'});
const inkMat = lookToon({color: '#241726'});
const creamMat = lookToon({color: '#f7efdc'});
const tyreMat = lookToon({color: '#2c2c34'});
const strawMat = lookToon({color: '#d9b45c'});
const puddleMat = new THREE.MeshBasicMaterial({color: '#4f97c9', transparent: true, opacity: 0.78, depthWrite: false});
const waterMat = new THREE.MeshBasicMaterial({color: '#a8d4f0', transparent: true, opacity: 0.9, depthWrite: false});
const dropMat = new THREE.MeshBasicMaterial({color: '#cfe9fa', transparent: true, opacity: 0.85, depthWrite: false});
const mistMat = new THREE.MeshBasicMaterial({color: '#d8effc', transparent: true, opacity: 0.3, depthWrite: false});
const paneMat = new THREE.MeshBasicMaterial({color: '#fff3c4'});

const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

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

/** silinder antara dua titik */
const Tube: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const len = va.distanceTo(vb);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.sub(va).normalize());
  return <mesh material={m} castShadow position={mid} quaternion={q}><cylinderGeometry args={[r, r, len, 10]} /></mesh>;
};

/** roda keran merah: torus + jari-jari, menghadap selatan (+z) */
const Wheel: React.FC<{pos: V3; rot: number; r?: number}> = ({pos, rot, r = 0.27}) => (
  <group position={pos} rotation={[0, 0, rot]}>
    <mesh material={redMat} castShadow><torusGeometry args={[r, 0.038, 10, 28]} /></mesh>
    {[0, Math.PI / 3, 2 * Math.PI / 3].map((a) => (
      <mesh key={a} material={redMat} rotation={[0, 0, a]}><boxGeometry args={[r * 2, 0.045, 0.045]} /></mesh>
    ))}
    <mesh material={brassMat} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.06, 0.06, 0.12, 12]} /></mesh>
  </group>
);

/** ember: badan kerucut terbuka + bibir + gagang + air di dalam.
 *  Origin = tengah badan. */
const Bucket: React.FC<{pos: V3; rot: V3; water: number; body: THREE.Material; dark: THREE.Material}> =
  ({pos, rot, water, body, dark}) => (
  <group position={pos} rotation={rot} scale={[0.82, 0.82, 0.82]}>
    <mesh material={body} castShadow><cylinderGeometry args={[0.27, 0.2, 0.46, 20, 1, true]} /></mesh>
    <mesh material={dark} position={[0, -0.225, 0]}><cylinderGeometry args={[0.2, 0.2, 0.03, 20]} /></mesh>
    <mesh material={dark} position={[0, 0.23, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.27, 0.028, 10, 24]} /></mesh>
    <mesh material={ironMat} position={[0, 0.24, 0]} rotation={[0, 0, 0]}><torusGeometry args={[0.26, 0.018, 8, 22, Math.PI]} /></mesh>
    {water > 0.02 && (
      <mesh material={waterMat} position={[0, -0.18 + water * 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.2 + water * 0.05, 20]} /></mesh>
    )}
  </group>
);

const Workshop: React.FC = () => {
  const signTex = React.useMemo(() => textTex(['BENGKEL TOKO'], '#27493f', '#f6e7b4'), []);
  return (<>
    {/* lantai beton + garis ubin */}
    <mesh material={floorMat} receiveShadow position={[0, -0.03, 6.9]}><boxGeometry args={[13.5, 0.06, 5.6]} /></mesh>
    {[-4, -2, 0, 2, 4].map((x) => (
      <mesh key={x} material={floorDMat} position={[x, 0.004, 6.9]}><boxGeometry args={[0.035, 0.008, 5.6]} /></mesh>
    ))}
    {[5.4, 7.0, 8.6].map((z) => (
      <mesh key={z} material={floorDMat} position={[0, 0.004, z]}><boxGeometry args={[13.5, 0.008, 0.035]} /></mesh>
    ))}
    {/* dinding utara + panel bawah gelap */}
    <mesh material={wallMat} receiveShadow position={[0, 3.1, 4.26]}><boxGeometry args={[13.5, 6.2, 0.24]} /></mesh>
    <mesh material={woodDMat} position={[0, 3.86, 4.45]}><boxGeometry args={[13.5, 0.22, 0.1]} /></mesh>
    <mesh material={wallDMat} position={[0, 0.42, 4.4]}><boxGeometry args={[13.5, 0.84, 0.05]} /></mesh>
    {/* papan nama */}
    <mesh material={woodDMat} position={[0.1, 3.28, 4.42]}><boxGeometry args={[3.1, 0.62, 0.06]} /></mesh>
    <mesh position={[0.1, 3.28, 4.46]}><planeGeometry args={[3.0, 0.54]} /><meshBasicMaterial map={signTex} /></mesh>
    {/* jendela pagi terang tengah-atas */}
    <group position={[0.15, 2.52, 4.42]}>
      <mesh material={woodDMat}><boxGeometry args={[1.9, 1.06, 0.07]} /></mesh>
      {[-0.46, 0.46].map((dx) => [-0.25, 0.25].map((dy) => (
        <mesh key={`${dx}-${dy}`} material={paneMat} position={[dx, dy, 0.045]}><planeGeometry args={[0.8, 0.42]} /></mesh>
      )))}
    </group>
    {/* pegboard perkakas barat-tengah */}
    <group position={[-1.05, 1.95, 4.43]}>
      <mesh material={pegMat}><boxGeometry args={[1.7, 1.15, 0.05]} /></mesh>
      {/* kunci inggris, palu, gergaji, obeng: siluet sederhana */}
      <group position={[-0.58, 0.12, 0.06]} rotation={[0, 0, 0.25]}>
        <mesh material={ironMat}><boxGeometry args={[0.07, 0.52, 0.04]} /></mesh>
        <mesh material={ironMat} position={[0, 0.32, 0]}><torusGeometry args={[0.09, 0.035, 8, 16]} /></mesh>
      </group>
      <group position={[-0.18, 0.05, 0.06]} rotation={[0, 0, -0.18]}>
        <mesh material={woodMat}><boxGeometry args={[0.06, 0.5, 0.04]} /></mesh>
        <mesh material={ironMat} position={[0, 0.3, 0]}><boxGeometry args={[0.3, 0.11, 0.06]} /></mesh>
      </group>
      <group position={[0.32, 0.18, 0.06]} rotation={[0, 0, 0.5]}>
        <mesh material={pipeMat}><boxGeometry args={[0.62, 0.13, 0.03]} /></mesh>
        <mesh material={woodDMat} position={[-0.38, 0, 0]}><boxGeometry args={[0.16, 0.2, 0.05]} /></mesh>
      </group>
      {[0.62, 0.78].map((dx, i) => (
        <group key={dx} position={[dx - 0.7 + 0.55, -0.28, 0.06]}>
          <mesh material={i ? redMat : bucketMat}><boxGeometry args={[0.07, 0.2, 0.05]} /></mesh>
          <mesh material={ironMat} position={[0, -0.2, 0]}><boxGeometry args={[0.03, 0.22, 0.03]} /></mesh>
        </group>
      ))}
    </group>
    {/* meja kerja barat + perkakas di atasnya */}
    <group position={[-3.9, 0, 4.85]}>
      <mesh material={woodMat} castShadow receiveShadow position={[0, 0.92, 0]}><boxGeometry args={[1.35, 0.09, 0.85]} /></mesh>
      {[-0.58, 0.58].map((dx) => [-0.33, 0.33].map((dz) => (
        <mesh key={`${dx}-${dz}`} material={woodDMat} position={[dx, 0.45, dz]}><boxGeometry args={[0.09, 0.9, 0.09]} /></mesh>
      )))}
      <mesh material={ironMat} position={[-0.35, 1.08, 0]}><boxGeometry args={[0.34, 0.24, 0.3]} /></mesh>
      <mesh material={redMat} position={[0.3, 1.06, 0.1]}><boxGeometry args={[0.42, 0.2, 0.24]} /></mesh>
      <mesh material={brassMat} position={[0.32, 1.2, 0.1]}><boxGeometry args={[0.2, 0.05, 0.06]} /></mesh>
    </group>
    {/* rak barat + timur dengan kaleng/kotak */}
    {([-5.18, 4.6] as number[]).map((cx) => (
      <group key={cx} position={[cx, 0, 4.72]}>
        {[-0.42, 0.42].map((dx) => (
          <mesh key={dx} material={ironMat} position={[dx, 1.1, 0]}><boxGeometry args={[0.07, 2.2, 0.5]} /></mesh>
        ))}
        {[0.45, 1.1, 1.75].map((y, si) => (
          <React.Fragment key={y}>
            <mesh material={woodMat} position={[0, y, 0]}><boxGeometry args={[0.95, 0.06, 0.55]} /></mesh>
            {[-0.28, 0.02, 0.3].map((dx, i) => (
              <mesh key={dx} material={[redMat, bucketMat, strawMat][(i + si) % 3]} castShadow
                position={[dx, y + 0.17, 0]}><cylinderGeometry args={[0.11, 0.11, 0.28, 14]} /></mesh>
            ))}
          </React.Fragment>
        ))}
      </group>
    ))}
    {/* pipa dinding horizontal + vertikal ke keran kecil & utama */}
    <Tube a={[-3.4, 2.08, 4.5]} b={[3.6, 2.08, 4.5]} r={0.055} m={pipeMat} />
    <Tube a={[FAUCET[0], 2.08, 4.5]} b={[FAUCET[0], 0.55, 4.5]} r={0.05} m={pipeMat} />
    <Tube a={[MAIN_VALVE[0], 2.08, 4.5]} b={[MAIN_VALVE[0], 0.3, 4.5]} r={0.06} m={pipeMat} />
    {/* keran kecil barat: leher + corong ke selatan */}
    <Tube a={[FAUCET[0], 0.98, 4.5]} b={[FAUCET[0], 0.98, 4.86]} r={0.045} m={brassMat} />
    <Tube a={[FAUCET[0], 0.98, 4.86]} b={[FAUCET[0], 0.78, 4.9]} r={0.04} m={brassMat} />
    <mesh material={ironMat} position={[FAUCET[0], 1.14, 4.52]}><boxGeometry args={[0.16, 0.14, 0.14]} /></mesh>
    {/* kotak statis penopang di samping keran utama */}
    <group position={[3.72, 0.32, 4.95]} rotation={[0, 0.12, 0]}>
      <mesh material={crateDMat} castShadow><boxGeometry args={[0.66, 0.64, 0.66]} /></mesh>
      <mesh material={woodDMat} position={[0, 0.1, 0.34]}><boxGeometry args={[0.7, 0.08, 0.03]} /></mesh>
    </group>
    {/* ban bertumpuk barat + tangga timur */}
    {[0.16, 0.46].map((y) => (
      <mesh key={y} material={tyreMat} castShadow position={[-3.15, y, 5.55]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.14, 12, 24]} /></mesh>
    ))}
    <group position={[4.05, 0, 5.5]} rotation={[0, -0.35, 0.16]}>
      {[-0.22, 0.22].map((dx) => (
        <mesh key={dx} material={woodMat} position={[dx, 1.15, 0]}><boxGeometry args={[0.06, 2.3, 0.05]} /></mesh>
      ))}
      {[0.35, 0.8, 1.25, 1.7, 2.1].map((y) => (
        <mesh key={y} material={woodDMat} position={[0, y, 0]}><boxGeometry args={[0.5, 0.05, 0.05]} /></mesh>
      ))}
    </group>
    {/* dekor dinding atas: jam + poster hemat air + pipa tinggi */}
    <group position={[-3.6, 3.05, 4.44]}>
      <mesh material={creamMat}><circleGeometry args={[0.34, 24]} /></mesh>
      <mesh material={inkMat}><torusGeometry args={[0.34, 0.035, 8, 24]} /></mesh>
      <mesh material={inkMat} position={[0.07, 0.09, 0.02]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.04, 0.26, 0.02]} /></mesh>
      <mesh material={redMat} position={[-0.1, 0.05, 0.02]} rotation={[0, 0, 1.15]}><boxGeometry args={[0.035, 0.2, 0.02]} /></mesh>
    </group>
    <group position={[3.55, 3.0, 4.44]}>
      <mesh material={creamMat}><boxGeometry args={[1.05, 1.3, 0.04]} /></mesh>
      <mesh material={bucketMat} position={[0, 0.28, 0.035]}><circleGeometry args={[0.24, 20]} /></mesh>
      <mesh material={wallDMat} position={[0, -0.28, 0.035]}><boxGeometry args={[0.8, 0.13, 0.02]} /></mesh>
      <mesh material={wallDMat} position={[0, -0.48, 0.035]}><boxGeometry args={[0.62, 0.11, 0.02]} /></mesh>
    </group>
    <Tube a={[-6.2, 3.62, 4.5]} b={[6.2, 3.62, 4.5]} r={0.045} m={pipeMat} />
    {/* lampu gantung tengah */}
    <Tube a={[0.1, 3.7, 5.9]} b={[0.1, 3.08, 5.9]} r={0.018} m={inkMat} />
    <mesh material={wallDMat} position={[0.1, 2.98, 5.9]}><coneGeometry args={[0.34, 0.26, 20, 1, true]} /></mesh>
    <mesh position={[0.1, 2.88, 5.9]}><sphereGeometry args={[0.075, 14, 10]} /><meshBasicMaterial color="#ffe9a8" /></mesh>
    {/* saluran air lantai */}
    <mesh material={ironMat} position={[0.85, 0.012, 6.85]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.21, 20]} /></mesh>
    {[-0.1, 0, 0.1].map((dx) => (
      <mesh key={dx} material={inkMat} position={[0.85 + dx, 0.02, 6.85]}><boxGeometry args={[0.035, 0.012, 0.3]} /></mesh>
    ))}
  </>);
};

export const SetBefore: React.FC<P> = () => (<Workshop />);

/** selang oranye: dari keran kecil turun, menyusuri lantai ke timur
 *  sampai keran utama (jalur yang diikuti Amira+Dira). */
const Hose: React.FC<{nozzle: V3; dir: V3}> = ({nozzle, dir}) => {
  const geo = React.useMemo(() => {
    const pts: V3[] = [
      [-2.2, 0.82, 4.92], [-2.14, 0.3, 5.18], [-1.82, 0.1, 5.42],
      [-1.15, 0.07, 5.78], [-0.35, 0.07, 5.5], [0.45, 0.07, 5.88],
      [1.25, 0.07, 5.52], [2.0, 0.07, 5.86], [2.62, 0.07, 5.42],
      [2.95, 0.32, 5.02], [2.95, 0.72, 4.68],
    ];
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, 90, 0.052, 10, false);
  }, []);
  const tip: V3 = [nozzle[0] + dir[0] * 0.16, nozzle[1] + dir[1] * 0.16, nozzle[2] + dir[2] * 0.16];
  return (<>
    <mesh geometry={geo} material={hoseMat} castShadow receiveShadow />
    {/* ujung selang bebas yang menyemprot (bergerak/berputar) */}
    <Tube a={[-1.82, 0.1, 5.42]} b={nozzle} r={0.052} m={hoseDMat} />
    <Tube a={nozzle} b={tip} r={0.062} m={brassMat} />
  </>);
};

/** semburan: kerucut kabut + 5 aliran tetesan parabola + cipratan
 *  di titik jatuh. Power 0 = berhenti. */
const Spray: React.FC<{f: number; origin: V3; dir: V3; power: number}> = ({f, origin, dir, power}) => {
  if (power < 0.04) return null;
  const d = new THREE.Vector3(...dir).normalize();
  const len = 2.55 * power;
  const coneQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
  const conePos = new THREE.Vector3(...origin).addScaledVector(d, len / 2);
  const land: V3 = [origin[0] + d.x * len * 0.92, 0.05, origin[2] + d.z * len * 0.92];
  return (<>
    <mesh material={mistMat} position={conePos} quaternion={coneQ}>
      <coneGeometry args={[0.62 * power, len, 18, 1, true]} /></mesh>
    {Array.from({length: 5}, (_, si) => {
      const spread = (si - 2) * 0.13;
      const sd = d.clone();
      sd.x += spread; sd.z += (hash(si * 7) - 0.5) * 0.22; sd.y += (hash(si * 11) - 0.5) * 0.16;
      sd.normalize();
      return Array.from({length: 30}, (_, i) => {
        const ph = (f / 15 + hash(si * 31 + i * 7)) % 1;
        const dist = ph * len;
        const x = origin[0] + sd.x * dist + (hash(i * 3 + si) - 0.5) * 0.14 * ph;
        const y = Math.max(0.04, origin[1] + sd.y * dist - 1.55 * ph * ph * power);
        const z = origin[2] + sd.z * dist + (hash(i * 5 + si) - 0.5) * 0.14 * ph;
        const s = (0.026 + ph * 0.03) * Math.min(1, power + 0.25);
        return <mesh key={`${si}-${i}`} material={dropMat} position={[x, y, z]} scale={[0.75, 1.6, 0.75]}>
          <sphereGeometry args={[s, 8, 6]} /></mesh>;
      });
    })}
    {/* cipratan + riak di titik jatuh */}
    {Array.from({length: 16}, (_, i) => {
      const a = hash(i * 13) * Math.PI * 2;
      const ph = (f / 10 + hash(i * 17)) % 1;
      const rr = 0.08 + ph * 0.4 * power;
      return <mesh key={i} material={dropMat}
        position={[land[0] + Math.cos(a) * rr, 0.05 + Math.sin(ph * Math.PI) * 0.3 * power, land[2] + Math.sin(a) * rr * 0.65]}
        scale={[0.7, 1.5, 0.7]}><sphereGeometry args={[0.018, 8, 6]} /></mesh>;
    })}
    {[0.3, 0.52].map((r, ri) => {
      const ph = (f / 24 + ri * 0.5) % 1;
      return <mesh key={ri} position={[land[0], 0.025, land[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.6, 1]}>
        <ringGeometry args={[r * (0.6 + ph * 0.8), r * (0.6 + ph * 0.8) + 0.04, 26]} />
        <meshBasicMaterial color="#dff0fc" transparent opacity={0.6 * (1 - ph) * Math.min(1, power)} depthWrite={false} />
      </mesh>;
    })}
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    {/* roda keran kecil + utama (berputar sesuai beat) */}
    <Wheel pos={[FAUCET[0], FAUCET[1], 4.66]} rot={ps.faucetWheel} r={0.24} />
    <Wheel pos={[MAIN_VALVE[0], MAIN_VALVE[1], 4.68]} rot={ps.mainWheel} r={0.3} />
    {/* kotak besar penutup keran utama (digeser saat twist) */}
    <group position={[ps.crateX, 0.68, 4.98]} rotation={[0, 0.05, 0]}>
      <mesh material={crateMat} castShadow receiveShadow><boxGeometry args={[1.08, 1.36, 0.82]} /></mesh>
      {[-0.42, 0, 0.42].map((dy) => (
        <mesh key={dy} material={crateDMat} position={[0, dy, 0.425]}><boxGeometry args={[1.12, 0.09, 0.03]} /></mesh>
      ))}
      {[-0.48, 0.48].map((dx) => (
        <mesh key={dx} material={crateDMat} position={[dx, 0, 0.425]}><boxGeometry args={[0.09, 1.4, 0.03]} /></mesh>
      ))}
    </group>
    <Hose nozzle={ps.sprayOrigin} dir={ps.sprayDir} />
    <Spray f={f} origin={ps.sprayOrigin} dir={ps.sprayDir} power={ps.sprayPower} />
    {/* ember biru (melayang/tumpah) + ember merah timur terisi */}
    <Bucket pos={ps.bucket} rot={ps.bucketRot} water={ps.bucketWater} body={bucketMat} dark={bucketDMat} />
    <Bucket pos={[3.32, 0.24, 6.08]} rot={[0, 0.4, 0]} water={ps.redBucketWater} body={redMat} dark={crateDMat} />
    {/* cipratan ember tumpah */}
    {ps.splash > 0.04 && Array.from({length: 18}, (_, i) => {
      const a = hash(i * 19) * Math.PI * 2;
      const ph = (f / 9 + hash(i * 23)) % 1;
      return <mesh key={i} material={dropMat}
        position={[-0.48 + Math.cos(a) * ph * 0.55, 0.06 + Math.sin(ph * Math.PI) * 0.34 * ps.splash, 6.12 + Math.sin(a) * ph * 0.36]}
        scale={[0.7, 1.5, 0.7]}><sphereGeometry args={[0.02, 8, 6]} /></mesh>;
    })}
    {/* sapu: bersandar dinding barat -> dipakai Dira menyapu */}
    <group position={ps.broom} rotation={[ps.broomOn > 0 ? 0.5 : 0.32, 0, ps.broomRot + (ps.broomOn > 0 ? 0.18 : -0.12)]}>
      <mesh material={woodMat} castShadow position={[0, 0.42, 0]}><cylinderGeometry args={[0.028, 0.028, 1.25, 10]} /></mesh>
      <mesh material={woodDMat} position={[0, -0.24, 0]}><boxGeometry args={[0.42, 0.09, 0.09]} /></mesh>
      {[-0.16, -0.08, 0, 0.08, 0.16].map((dx) => (
        <mesh key={dx} material={strawMat} position={[dx, -0.42, 0]} rotation={[0, 0, dx * 0.7]}>
          <boxGeometry args={[0.055, 0.3, 0.07]} /></mesh>
      ))}
    </group>
    {/* genangan: kolam besar tengah-barat + sebaran timur */}
    <mesh material={puddleMat} position={[-0.55, 0.018, 6.25]} rotation={[-Math.PI / 2, 0, 0.25]}
      scale={[2.5 * ps.puddle + 0.4, 1.25 * ps.puddle + 0.25, 1]}><circleGeometry args={[0.62, 28]} /></mesh>
    <mesh material={puddleMat} position={[1.65, 0.016, 6.05]} rotation={[-Math.PI / 2, 0, -0.4]}
      scale={[1.7 * ps.puddle + 0.3, 0.95 * ps.puddle + 0.2, 1]}><circleGeometry args={[0.58, 26]} /></mesh>
    <mesh material={puddleMat} position={[0.55, 0.014, 7.35]} rotation={[-Math.PI / 2, 0, 0.7]}
      scale={[1.9 * ps.puddle + 0.3, 0.8 * ps.puddle + 0.18, 1]}><circleGeometry args={[0.55, 24]} /></mesh>
    {/* riak di genangan besar */}
    {Array.from({length: 6}, (_, i) => {
      const ph = (f / 26 + hash(i * 29)) % 1;
      const x = -0.55 + (hash(i * 11) - 0.5) * 1.9 * ps.puddle;
      const z = 6.25 + (hash(i * 13) - 0.5) * 0.85 * ps.puddle;
      return <mesh key={i} position={[x, 0.026, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
        <ringGeometry args={[0.05 + ph * 0.17, 0.068 + ph * 0.17, 20]} />
        <meshBasicMaterial color="#e8f4fc" transparent opacity={0.5 * (1 - ph)} depthWrite={false} />
      </mesh>;
    })}
  </>);
};

// "Arza dan Hujan Deras" set: grocery shop + downtown street, plus episode-C props:
// red ball (beats 1-3, 9-10, carried by Arza in beat 10), heavy rain + splashes +
// puddles + wet street (beats 3-10), dark storm clouds (beats 2-8), rainbow
// (beats 9-10), foggy rain-streaked window glass (beats 4-8), sun glow in the
// left window (beat 8), table + 3 chairs near the left window, 3 cups + steam
// (beats 6-8), 3 cream towels (Goldman's hands in beat 5, then on the chairs).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {charPts} from '../../engine/camera/camera';
import type {Stage} from './stage';
import {ballPos} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-episode-c.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** rain intensity 0..1: starts at beat 3 (f 330), stops during beat 8 (f 1260-1320) */
const rainAmt = (f: number) => f < 330 ? 0 : f < 360 ? sm((f - 330) / 30) : f < 1260 ? 1 : f < 1320 ? 1 - sm((f - 1260) / 60) : 0;
/** street stays wet after the rain starts */
const wetAmt = (f: number) => f < 330 ? 0 : f < 420 ? sm((f - 330) / 90) : 1;
/** storm clouds: drift in during beat 2, hover through beat 7, clear in beat 8 */
const cloudAmt = (f: number) => f < 180 ? 0 : f < 210 ? sm((f - 180) / 30) : f < 1260 ? 1 : f < 1410 ? 1 - sm((f - 1260) / 150) : 0;
/** rainbow: fades in at the start of beat 9 */
const rainbowAmt = (f: number) => f < 1410 ? 0 : f < 1440 ? sm((f - 1410) / 30) : 1;
/** window fog: appears when the kids come inside (beat 4), clears as the sun returns */
const fogAmt = (f: number) => f < 510 ? 0 : f < 540 ? sm((f - 510) / 30) : f < 1260 ? 1 : f < 1410 ? 1 - sm((f - 1260) / 150) : 0;
/** warm sun glow in the left window: rises in beat 8, stays through the end */
const sunAmt = (f: number) => f < 1290 ? 0 : f < 1410 ? sm((f - 1290) / 120) : f < 1530 ? 1 : 1 - sm((f - 1530) / 126) * 0.5;

const red = lookToon({color: '#c8432a'});
const cream = lookToon({color: '#f2e3c0'});
const wood = lookToon({color: '#8a6a4a'});
const woodD = lookToon({color: '#6a4a3a'});
const cupMats = ['#3f8a5a', '#e6c23a', '#9a7ab5'].map((c) => lookToon({color: c})); // Dira green, Arza yellow, Amira purple
const rainbowCols = ['#e8483a', '#f2992a', '#e6d23a', '#8fb04a', '#5b8fb5', '#9a7ab5'];
const RAIN_N = 500;   // heavy rain: 500 streaks (was 250, read too light in stills)
const PUDDLES: [number, number, number][] = [[-3, 10.5, 0.7], [2, 9.8, 0.9], [4.5, 11.5, 0.55], [-5.5, 9.2, 0.65]];
const CLOUDS: [number, number, number, number][] = [ // [x0, y, z, scale] - drift handled per frame
  [0, 10.5, -8, 1.6], [1, 12, -12, 1.9], [2, 9.5, -6, 1.3], [3, 11, -10, 1.5],
];
const TABLE: [number, number] = [1.8, 2.7];
const CHAIRS: [number, number][] = [[1.8, 3.4], [2.35, 3.4], [1.25, 3.4]];
const CUPS: [number, number][] = [[2.35, 2.7], [1.8, 2.7], [1.25, 2.7]];

export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => {
  const ra = rainAmt(f), wa = wetAmt(f), ca = cloudAmt(f), rb = rainbowAmt(f), fa = fogAmt(f), sa = sunAmt(f);
  // --- rain streaks (one draw call, positions are pure functions of f) ---
  const rainPos = React.useMemo(() => {
    const arr = new Float32Array(RAIN_N * 6);
    for (let i = 0; i < RAIN_N; i++) {
      const x = -8 + hash(i * 3 + 1) * 16;
      const z = 4 + hash(i * 3 + 2) * 10;
      const sp = 0.32 + hash(i * 3 + 3) * 0.08;
      const y = 8 - ((hash(i * 7 + 5) * 8 + f * sp) % 8);
      arr[i * 6] = x; arr[i * 6 + 1] = y; arr[i * 6 + 2] = z;
      arr[i * 6 + 3] = x - 0.08; arr[i * 6 + 4] = y - 0.5; arr[i * 6 + 5] = z;   // longer, more slanted streaks
    }
    return arr;
  }, [f]);
  // --- foggy window texture (condensation + running streaks), made once ---
  const fogTex = React.useMemo(() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 96;
    const x2 = c.getContext('2d')!;
    x2.fillStyle = 'rgba(200, 210, 220, 0.88)'; x2.fillRect(0, 0, 128, 96);
    for (let i = 0; i < 220; i++) {
      x2.fillStyle = `rgba(255,255,255,${0.2 + hash(i) * 0.45})`;
      x2.beginPath(); x2.arc(hash(i * 3) * 128, hash(i * 5) * 96, 0.8 + hash(i * 7) * 2.2, 0, Math.PI * 2); x2.fill();
    }
    for (let i = 0; i < 26; i++) {
      const x = hash(i * 11) * 128, y0 = hash(i * 13) * 40;
      x2.strokeStyle = 'rgba(120, 140, 160, 0.55)'; x2.lineWidth = 1.4;
      x2.beginPath(); x2.moveTo(x, y0); x2.lineTo(x + 1.5, y0 + 30 + hash(i * 17) * 50); x2.stroke();
    }
    return new THREE.CanvasTexture(c);
  }, []);
  // --- soft white blob sprite (steam) + warm glow sprite (sun), made once ---
  const blobTex = React.useMemo(() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const x2 = c.getContext('2d')!;
    const g = x2.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x2.fillStyle = g; x2.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);
  const sunTex = React.useMemo(() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const x2 = c.getContext('2d')!;
    const g = x2.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(255, 244, 200, 1)'); g.addColorStop(0.35, 'rgba(255, 220, 130, 0.75)'); g.addColorStop(1, 'rgba(255, 200, 90, 0)');
    x2.fillStyle = g; x2.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  // --- character hand anchors (same FK math as the Character render) ---
  const goldI = st.people.findIndex((p) => p.who === 'goldman');
  const arzaI = st.people.findIndex((p) => p.who === 'arza');
  const handGold = goldI >= 0 ? charPts(st.people[goldI], f, cam, vel[goldI]).handR : null;
  const handArza = arzaI >= 0 ? charPts(st.people[arzaI], f, cam, vel[arzaI]).handR : null;
  const bp = ballPos(f);
  const shot = f < 180 ? 'bola' : f < 330 ? 'gelap' : f < 510 ? 'hujan' : f < 690 ? 'toko' : f < 870 ? 'masuk' : f < 1050 ? 'cokelat' : f < 1260 ? 'jendela' : f < 1410 ? 'reda' : f < 1530 ? 'pelangi' : 'teman';
  const lf = f - ({bola: 0, gelap: 180, hujan: 330, toko: 510, masuk: 690, cokelat: 870, jendela: 1050, reda: 1260, pelangi: 1410, teman: 1530} as Record<string, number>)[shot];
  // ball: on the ground until Arza picks it up in beat 10 (lf 60), then in his hand
  const ballInHand = shot === 'teman' && lf >= 60;
  const ballP: [number, number, number] = ballInHand && handArza ? [handArza.x, handArza.y + 0.02, handArza.z + 0.06] : bp;
  return (<>
    {/* ======== RED BALL ======== */}
    <mesh position={ballP} material={red}>
      <sphereGeometry args={[0.09, 20, 14]} />
    </mesh>
    {/* ======== RAIN (streaks + splashes) ======== */}
    {ra > 0 && (<>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[rainPos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#c8d8e8" transparent opacity={0.85 * ra} depthWrite={false} />
      </lineSegments>
      {Array.from({length: 12}, (_, i) => {
        const ph = ((f * 0.5 + i * 7) % 30) / 30;
        const x = -6 + hash(i * 5 + 2) * 12, z = 5.5 + hash(i * 5 + 4) * 7;
        return (
          <mesh key={i} position={[x, 0.03, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.05 + ph * 0.1, 0.07 + ph * 0.12, 20]} />
            <meshBasicMaterial color="#c8d8e8" transparent opacity={0.5 * (1 - ph) * ra} depthWrite={false} />
          </mesh>
        );
      })}
    </>)}
    {/* ======== WET STREET + PUDDLES ======== */}
    {wa > 0 && (<>
      <mesh position={[0, 0.02, 9]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 8]} />
        <meshBasicMaterial color="#1a2230" transparent opacity={0.25 * wa} depthWrite={false} />
      </mesh>
      {PUDDLES.map(([x, z, r], i) => (
        <mesh key={i} position={[x, 0.025, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r, 24]} />
          <meshBasicMaterial color="#2e3a4a" transparent opacity={0.5 * wa} depthWrite={false} />
        </mesh>
      ))}
    </>)}
    {/* ======== STORM CLOUDS (drift in from the right, hover, clear in beat 8) ======== */}
    {ca > 0 && CLOUDS.map(([i, y, z, s], k) => {
      const driftIn = f < 330 ? (f - 180) * 0.12 : 18 + (f - 330) * 0.015;
      const driftOut = f > 1260 ? (f - 1260) * 0.08 : 0;
      const x = 28 - driftIn - i * 7 - driftOut;
      return (
        <mesh key={k} position={[x, y, z]} scale={[s * 1.6, s * 0.35, s]}>
          <sphereGeometry args={[5, 20, 14]} />
          <meshBasicMaterial color="#3a3f4a" transparent opacity={0.85 * ca} depthWrite={false} />
        </mesh>
      );
    })}
    {/* ======== RAINBOW (beats 9-10, above the shop roof) ======== */}
    {rb > 0 && rainbowCols.map((col, i) => (
      <mesh key={i} position={[0, 0, -8]}>
        <torusGeometry args={[10 + i * 0.45, 0.3, 10, 48, Math.PI]} />
        <meshBasicMaterial color={col} transparent opacity={rb} fog={false} />
      </mesh>
    ))}
    {/* ======== TABLE + CHAIRS (inside, from beat 4 on) ======== */}
    {f >= 510 && (<>
      <group position={[TABLE[0], 0, TABLE[1]]}>
        <mesh position={[0, 0.62, 0]} material={wood}><boxGeometry args={[1.0, 0.06, 0.7]} /></mesh>
        {[[-0.45, -0.3], [0.45, -0.3], [-0.45, 0.3], [0.45, 0.3]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.31, z]} material={woodD}><boxGeometry args={[0.06, 0.62, 0.06]} /></mesh>
        ))}
      </group>
      {CHAIRS.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.47, 0]} material={woodD}><boxGeometry args={[0.4, 0.05, 0.4]} /></mesh>
          <mesh position={[0, 0.72, 0.21]} material={woodD}><boxGeometry args={[0.4, 0.5, 0.05]} /></mesh>
          {[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].map(([lx, lz], j) => (
            <mesh key={j} position={[lx, 0.23, lz]} material={woodD}><boxGeometry args={[0.05, 0.47, 0.05]} /></mesh>
          ))}
        </group>
      ))}
    </>)}
    {/* ======== CUPS + STEAM (beats 6-8) ======== */}
    {f >= 870 && f < 1260 && (<>
      {CUPS.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.73, z]} material={cupMats[i]}>
          <cylinderGeometry args={[0.085, 0.07, 0.16, 18]} />
        </mesh>
      ))}
      {CUPS.map(([x, z], i) => {
        const ph = ((f * 0.012 + i * 0.33) % 1);
        return (
          <sprite key={i} position={[x, 0.84 + ph * 0.25, z]} scale={[0.16 + ph * 0.1, 0.16 + ph * 0.1, 1]}>
            <spriteMaterial map={blobTex} transparent opacity={0.55 * (1 - ph)} depthWrite={false} />
          </sprite>
        );
      })}
    </>)}
    {/* ======== TOWELS ======== */}
    {shot === 'masuk' && handGold && lf < 90 && (
      <mesh position={[handGold.x, handGold.y + 0.04, handGold.z]} material={cream}>
        <boxGeometry args={[0.25, 0.08, 0.18]} />
      </mesh>
    )}
    {shot === 'masuk' && lf >= 90 && (
      [[-0.4, 3.1], [-0.9, 3.1], [0.0, 3.2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.85, z]} material={cream}>
          <boxGeometry args={[0.16, 0.05, 0.12]} />
        </mesh>
      ))
    )}
    {(shot === 'cokelat' || shot === 'jendela' || shot === 'reda') && CHAIRS.map(([x, z], i) => (
      <mesh key={i} position={[x, 0.52, z + 0.15]} material={cream}>
        <boxGeometry args={[0.3, 0.05, 0.25]} />
      </mesh>
    ))}
    {/* ======== FOGGY WINDOWS (beats 4-8) + SUN GLOW (beat 8 on) ======== */}
    {fa > 0 && (<>
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 1.5, 3.9]}>
          <planeGeometry args={[2.0, 1.5]} />
          <meshBasicMaterial map={fogTex} transparent opacity={0.92 * fa} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </>)}
    {sa > 0 && (
      <sprite position={[2.4, 1.6, 3.85]} scale={[1.8, 1.8, 1]}>
        <spriteMaterial map={sunTex} transparent opacity={0.9 * sa} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    )}
  </>);
};

// "Arza dan Es Krim Bertiga" set: grocery shop + downtown street, plus episode-A
// props: price board "ES KRIM - 500" left of the door (all beats), Arza's 1000
// coin (beats 1-6, in his right hand, paid onto the freezer in beat 6, then gone),
// Dira's sparkling 500 coin (beats 4-6, raised high in beat 4), ice-cream freezer
// inside right with 3 flavour tubs (vanilla/strawberry/chocolate), empty cone
// stack (beat 6), 3 filled cones (beat 7 on the freezer, then in hands; beat 8
// half-eaten; gone before the beat-9 high-five).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {drawPlaque} from '../../engine/look/draw';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {charPts} from '../../engine/camera/camera';
import {shotAt} from '../../engine/core/clock';
import {SHOT_START} from './timeline';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-episode-a.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const gold = lookToon({color: '#f2c14e'});
const goldD = lookToon({color: '#c9932e'});
const coneMat = lookToon({color: '#e8b06a'});
const creamBody = lookToon({color: '#f4ecd2'});
const teal = lookToon({color: '#2f6f73'});
const frost = lookToon({color: '#dceef2'});
const steel = lookToon({color: '#b8c4c8'});
const woodD = lookToon({color: '#6a4a3a'});
const FLAVOURS = [
  {who: 'dira', x: 0.58, col: '#4a2a1e', cherry: false},   // chocolate (az180 screen left)
  {who: 'arza', x: 0, col: '#f28bb0', cherry: true},     // strawberry (centre)
  {who: 'amira', x: -0.58, col: '#fff6e0', cherry: false},  // vanilla (az180 screen right)
];
const scoopMats = FLAVOURS.map((fl) => lookToon({color: fl.col}));
const cherryMat = lookToon({color: '#c8432a'});

const Cone: React.FC<{pos: [number, number, number]; scoop: number; half?: boolean; scale?: number}> = ({pos, scoop, half, scale = 1}) => (
  <group position={pos} scale={[scale, scale, scale]}>
    <mesh position={[0, -0.10, 0]} rotation={[Math.PI, 0, 0]} material={coneMat}>
      <coneGeometry args={[0.095, 0.27, 24]} />
    </mesh>
    <mesh position={[0, 0.045, 0]} scale={half ? [0.8, 0.55, 0.8] : [1, 1, 1]} material={scoopMats[scoop]}>
      <sphereGeometry args={[0.105, 24, 18]} />
    </mesh>
    {FLAVOURS[scoop].cherry && !half && (
      <mesh position={[0, 0.145, 0]} material={cherryMat}>
        <sphereGeometry args={[0.032, 16, 12]} />
      </mesh>
    )}
  </group>
);

/** rupiah coin disc (canvas texture, denomination printed) facing the camera */
const coinTex = (label: string) => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fillStyle = '#f2c23a'; g.fill();
  g.lineWidth = 8; g.strokeStyle = '#241726'; g.stroke();
  g.beginPath(); g.arc(64, 64, 43, 0, 7); g.lineWidth = 3; g.strokeStyle = '#b8821c'; g.stroke();
  g.fillStyle = '#8a5f10'; g.font = '900 34px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 64, 67);
  g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 6;
  g.beginPath(); g.arc(64, 64, 50, 3.5, 4.4); g.stroke();
  return new THREE.CanvasTexture(c);
};
const CoinDisc: React.FC<{pos: [number, number, number]; r: number; label: string; cam: THREE.Vector3; flat?: boolean}> =
  ({pos, r, label, cam, flat}) => {
    const tex = React.useMemo(() => coinTex(label), [label]);
    const ry = Math.atan2(cam.x - pos[0], cam.z - pos[2]);
    return (
      <mesh position={pos} rotation={flat ? [-Math.PI / 2, 0, 0] : [0, ry, 0]}>
        <circleGeometry args={[r, 32]} />
        <meshBasicMaterial map={tex} transparent alphaTest={0.5} side={THREE.DoubleSide} />
      </mesh>
    );
  };

export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  // --- textures made once ---
  const boardTex = React.useMemo(
    () => drawPlaque([['ES KRIM', 1.4, '#f6e7b4'], ['500', 1.1, '#e9b64a']], {w: 512, h: 640, bg: '#2d4036', border: '#8a5a30'}),
    [],
  );
  const freezerTex = React.useMemo(
    () => drawPlaque([['ES KRIM', 1, '#b2391f']], {w: 512, h: 192, bg: '#f6e7b4', border: '#b2391f'}),
    [],
  );
  const goldmanSilTex = React.useMemo(() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 384;
    const g = c.getContext('2d')!;
    g.fillStyle = 'rgba(24,28,38,0.88)';
    g.beginPath(); g.ellipse(128, 72, 82, 20, 0, 0, 7); g.fill();          // fedora brim
    g.fillRect(82, 22, 92, 52);                                            // fedora crown
    g.beginPath(); g.arc(128, 126, 58, 0, 7); g.fill();                    // head
    g.beginPath(); g.moveTo(48, 384); g.lineTo(62, 205); g.quadraticCurveTo(128, 168, 194, 205);
    g.lineTo(208, 384); g.closePath(); g.fill();                           // suit / shoulders
    g.fillStyle = 'rgba(244,234,214,0.55)';
    g.beginPath(); g.moveTo(92, 226); g.lineTo(164, 226); g.lineTo(176, 384); g.lineTo(80, 384);
    g.closePath(); g.fill();                                               // apron hint
    return new THREE.CanvasTexture(c);
  }, []);
  const glowTex = React.useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,240,190,1)'); gr.addColorStop(0.4, 'rgba(255,220,120,0.55)'); gr.addColorStop(1, 'rgba(255,210,90,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);
  // --- character hand anchors (same FK math as the Character render) ---
  const handOf = (who: string) => {
    const i = st.people.findIndex((p) => p.who === who);
    return i >= 0 ? charPts(st.people[i], f, cam, vel[i]).handR : null;
  };
  const handArza = handOf('arza'), handDira = handOf('dira'), handAmira = handOf('amira');
  const hands: Record<string, THREE.Vector3 | null> = {arza: handArza, dira: handDira, amira: handAmira};
  // hand props sit slightly toward the camera so they render in front of the arm card
  const atHand = (h: THREE.Vector3 | null, dist = 0.08): [number, number, number] | null => {
    if (!h) return null;
    const dx = cam.x - h.x, dz = cam.z - h.z, len = Math.hypot(dx, dz) || 1;
    return [h.x + (dx / len) * dist, h.y + 0.02, h.z + (dz / len) * dist];
  };
  // --- coin states ---
  const arzaCoinHand = ['kurang', 'datang', 'ngaku', 'koin', 'bertiga'].includes(shot) || (shot === 'goldman' && lf < 135);
  const arzaCoinTop = shot === 'goldman' && lf >= 135;
  const diraCoinHand = shot === 'koin' || shot === 'bertiga' || (shot === 'goldman' && lf < 135);
  const diraCoinTop = shot === 'goldman' && lf >= 135;
  const diraCoinPos = atHand(handDira, 0.06);
  const sparkle = shot === 'koin' && lf < 160;
  // --- cone states ---
  const conesOnTop = shot === 'rasa' && lf < 150;
  const conesInHands = (shot === 'rasa' && lf >= 150) || shot === 'makan';
  return (<>
    {/* Beat 1 only: Goldman as a FAINT silhouette behind the left display glass
        (in front of the opaque display texture, behind the window mullions). */}
    {shot === 'kurang' && (<>
      <mesh position={[-2.35, 1.28, 4.216]}>
        <planeGeometry args={[0.82, 1.22]} />
        <meshBasicMaterial map={goldmanSilTex} transparent opacity={0.52} depthWrite={false} />
      </mesh>
      <mesh position={[-2.4, 1.55, 4.228]}>
        <planeGeometry args={[2.0, 1.6]} />
        <meshBasicMaterial color="#dff2f7" transparent opacity={0.10} depthWrite={false} />
      </mesh>
    </>)}
    {/* ======== PRICE BOARD "ES KRIM - 500" (left of the door) ======== */}
    <group position={[-2.45, 0, 5.15]} rotation={[0, -0.12, 0]}>
      <mesh position={[0, 0.46, 0]} rotation={[-0.12, 0, 0]} scale={[0.64, 0.92, 0.05]} castShadow
        material={[woodD, woodD, woodD, woodD, lookToon({map: boardTex}), woodD]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      <mesh position={[0, 0.43, -0.2]} rotation={[0.2, 0, 0]} scale={[0.58, 0.88, 0.03]} material={woodD}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
    </group>
    {/* ======== ICE-CREAM FREEZER (inside right) ======== */}
    {/* scaled down (top ~0.36 m) so the kids' torsos read above it - at full
        height only their heads showed behind it (f930/f1035 rejected) */}
    <group position={[0, 0, 1.6]} scale={[0.92, 0.78, 1]}>
      <mesh position={[0, 0.19, 0]} material={creamBody} castShadow><boxGeometry args={[1.9, 0.38, 0.72]} /></mesh>
      <mesh position={[0, 0.05, 0]} material={teal}><boxGeometry args={[1.94, 0.1, 0.76]} /></mesh>
      <mesh position={[0, 0.425, 0]} material={teal}><boxGeometry args={[1.96, 0.07, 0.78]} /></mesh>
      <mesh position={[0, 0.39, 0]} material={frost}><boxGeometry args={[1.76, 0.05, 0.6]} /></mesh>
      <mesh position={[0, 0.26, 0.41]}>
        <planeGeometry args={[1.9, 0.28]} />
        <meshBasicMaterial color="#cfe8f0" transparent opacity={0.15} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.18, 0.415]} material={lookToon({map: freezerTex})}>
        <planeGeometry args={[0.95, 0.22]} />
      </mesh>
      {FLAVOURS.map((fl, i) => (
        <group key={fl.who} position={[fl.x, 0, 0]}>
          <mesh position={[0, 0.39, 0]} material={steel}><cylinderGeometry args={[0.14, 0.13, 0.12, 24]} /></mesh>
          <mesh position={[0, 0.455, 0]} material={steel}><cylinderGeometry args={[0.15, 0.15, 0.025, 24]} /></mesh>
          <mesh position={[0, 0.475, 0]} scale={[1, 0.62, 1]} material={scoopMats[i]}>
            <sphereGeometry args={[0.13, 24, 18]} />
          </mesh>
        </group>
      ))}
      {/* empty cone stack (beat 6 only) */}
      {shot === 'goldman' && (<>
        {[[0.8, -0.35], [0.92, -0.22], [0.75, -0.18]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.56, z]} rotation={[Math.PI, 0, 0]} material={coneMat}>
            <coneGeometry args={[0.085, 0.24, 24]} />
          </mesh>
        ))}
      </>)}
    </group>
    {/* ======== ARZA COIN 1000 ======== */}
    {arzaCoinHand && atHand(handArza, 0.04) && (
      <CoinDisc pos={[atHand(handArza, 0.04)![0], atHand(handArza, 0.04)![1] + 0.062, atHand(handArza, 0.04)![2]]}
        r={0.078} label="1000" cam={cam} />
    )}
    {arzaCoinTop && <CoinDisc pos={[-0.28, 0.385, 1.95]} r={0.06} label="1000" cam={cam} flat />}
    {/* ======== DIRA COIN 500 (+ sparkle in beat 4) ======== */}
    {diraCoinHand && diraCoinPos && (<>
      <CoinDisc pos={[diraCoinPos[0], diraCoinPos[1] + 0.05, diraCoinPos[2]]} r={0.072} label="500" cam={cam} />
      {sparkle && (
        <sprite position={diraCoinPos} scale={[0.17 + 0.04 * Math.sin(f * 0.5), 0.17 + 0.04 * Math.sin(f * 0.5), 1]}>
          <spriteMaterial map={glowTex} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
      )}
    </>)}
    {diraCoinTop && <CoinDisc pos={[0.28, 0.385, 1.95]} r={0.056} label="500" cam={cam} flat />}
    {/* ======== FILLED CONES ======== */}
    {/* big readable cones (scale ~1.0; 0.55-0.70 read as lollipops - rejected) */}
    {conesOnTop && FLAVOURS.map((fl, i) => (<group key={fl.who}>
      <mesh position={[fl.x + 0.21, 0.38, 1.92]} material={teal}><cylinderGeometry args={[0.07, 0.055, 0.10, 16]} /></mesh>
      <Cone pos={[fl.x + 0.21, 0.57, 1.92]} scoop={i} scale={1.05} />
    </group>))}
    {conesInHands && FLAVOURS.map((fl, i) => {
      const q = atHand(hands[fl.who], 0.035);
      // fist grips the cone's upper third: cone centre just above the fist,
      // fist card overlaps the cone so the grip reads (not floating beside)
      const p: [number, number, number] | null = q ? [q[0], q[1] - 0.01, q[2]] : null;
      return p ? <Cone key={fl.who} pos={p} scoop={i} half={shot === 'makan'} scale={shot === 'makan' ? 0.92 : 1.0} /> : null;
    })}
  </>);
};

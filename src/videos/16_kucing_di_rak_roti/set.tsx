// SET: "Kucing di Rak Roti". Fasad BAKERY pink/krem golden sore (Town kit),
// rak display roti depan toko (posisi sama Label, isi beda: kucing oranye
// duduk di tingkat atas + satu bungkus roti miring), kotak kosong beralas
// kain, papan penutup celah samping rak, wadah terpisah abu-biru untuk
// bungkus tersentuh, crates foreground tepi, lampu jalan kit menyala sore.
// Posisi/keadaan prop dari stage.propState (sumber tunggal kontinuitas).
// AUDIO.voice: narasi Rehan final tersambung (stitch 2026-12-12).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {propState, RACK, BIN, type Stage, type V3} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narasi-kucing-di-rak-roti.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
</>);

const woodMat = lookToon({color: '#8a5a34'});
const woodDMat = lookToon({color: '#6b4226'});
const breadMat = lookToon({color: '#d99a4e'});
const crustMat = lookToon({color: '#e8b96a'});
const paperMat = lookToon({color: '#f3e2c2'});
const paperDMat = lookToon({color: '#d9bd8f'});
const stringMat = lookToon({color: '#b03a2e'});
const cardMat = lookToon({color: '#c89a62'});
const cardDMat = lookToon({color: '#a87c48'});
const clothMat = lookToon({color: '#7fb3c8'});
const clothDMat = lookToon({color: '#5d94ab'});
const binMat = lookToon({color: '#5d7a8c'});
const binDMat = lookToon({color: '#42596a'});
const catMat = lookToon({color: '#e67e22'});
const catDMat = lookToon({color: '#b85c14'});
const catCreamMat = lookToon({color: '#fdebd0'});
const catNoseMat = lookToon({color: '#d96a7a'});
const inkMat = lookToon({color: '#241726'});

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

/** rak display roti depan toko: rangka kayu, dua tingkat.
 *  Tingkat atas kanan dikosongkan untuk kucing + bungkus miring. */
const BreadRack: React.FC = () => (
  <group position={[RACK[0], 0, RACK[1]]}>
    {[-0.82, 0.82].map((dx) => (
      <React.Fragment key={dx}>
        <mesh position={[dx, 0.62, 0.22]} material={woodDMat} castShadow><boxGeometry args={[0.07, 1.24, 0.07]} /></mesh>
        <mesh position={[dx, 0.62, -0.22]} material={woodDMat} castShadow><boxGeometry args={[0.07, 1.24, 0.07]} /></mesh>
        <mesh position={[dx, 1.26, 0]} material={woodMat} castShadow><boxGeometry args={[0.07, 0.06, 0.52]} /></mesh>
      </React.Fragment>
    ))}
    <mesh position={[0, 1.06, 0]} material={woodMat} castShadow><boxGeometry args={[1.74, 0.06, 0.56]} /></mesh>
    <mesh position={[0, 0.56, 0]} material={woodMat} castShadow><boxGeometry args={[1.74, 0.06, 0.56]} /></mesh>
    <mesh position={[0, 1.13, 0.27]} material={woodDMat}><boxGeometry args={[1.74, 0.09, 0.04]} /></mesh>
    <mesh position={[0, 0.63, 0.27]} material={woodDMat}><boxGeometry args={[1.74, 0.09, 0.04]} /></mesh>
    <mesh position={[0, 0.82, -0.26]} material={woodDMat}><boxGeometry args={[1.74, 0.56, 0.04]} /></mesh>
    {/* roti tingkat atas kiri saja (kanan = tempat kucing) */}
    <Loaf pos={[-0.68, 1.2, -0.02]} s={0.9} ry={0.15} />
    <Loaf pos={[-0.38, 1.2, 0.04]} s={0.9} ry={-0.1} />
    {/* roti tingkat bawah */}
    <Loaf pos={[-0.62, 0.7, 0]} s={0.92} ry={-0.12} />
    <Loaf pos={[-0.22, 0.7, 0.02]} s={0.92} ry={0.1} />
    <Loaf pos={[0.18, 0.7, -0.02]} s={0.92} ry={-0.06} />
    <Loaf pos={[0.58, 0.7, 0]} s={0.92} ry={0.14} />
  </group>
);

/** kucing oranye sederhana: badan oval duduk, kepala bulat, telinga
 *  segitiga, ekor melengkung berbelang, kaki depan lurus, wajah terbaca.
 *  Origin = alas duduk. f untuk kibasan ekor. */
const Cat: React.FC<{pos: V3; rot: V3; scale: V3; f: number}> = ({pos, rot, scale, f}) => {
  const wag = Math.sin(f / 6) * 0.18;
  return (
    <group position={pos} rotation={rot} scale={scale}>
      {/* ekor melengkung di sisi kanan badan, ujung berkibas */}
      <group position={[0.17, 0.05, -0.06]} rotation={[0, 0, -0.5 + wag * 0.4]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} material={i % 2 ? catDMat : catMat} castShadow
            position={[Math.sin(i * 0.5) * 0.075, i * 0.062, 0]} scale={[1, 1.3, 1]}>
            <sphereGeometry args={[0.052 - i * 0.005, 12, 10]} />
          </mesh>
        ))}
      </group>
      {/* badan oval duduk + dada krem */}
      <mesh material={catMat} castShadow position={[0, 0.17, 0]} scale={[1, 1.18, 0.88]}>
        <sphereGeometry args={[0.165, 22, 16]} />
      </mesh>
      <mesh material={catCreamMat} position={[0, 0.15, 0.105]} scale={[0.72, 1.05, 0.55]}>
        <sphereGeometry args={[0.125, 18, 14]} />
      </mesh>
      {/* belang punggung */}
      {[-0.07, 0, 0.07].map((dx, i) => (
        <mesh key={i} material={catDMat} position={[dx, 0.30 - Math.abs(dx) * 0.35, -0.085]}
          rotation={[0.5, 0, dx * 2.2]}>
          <boxGeometry args={[0.035, 0.02, 0.13]} />
        </mesh>
      ))}
      {/* kaki depan lurus + tapak krem */}
      {[-0.075, 0.075].map((dx) => (
        <React.Fragment key={dx}>
          <mesh material={catMat} castShadow position={[dx, 0.09, 0.115]}>
            <cylinderGeometry args={[0.038, 0.042, 0.18, 12]} />
          </mesh>
          <mesh material={catCreamMat} position={[dx, 0.022, 0.145]} scale={[1, 0.55, 1.25]}>
            <sphereGeometry args={[0.045, 14, 10]} />
          </mesh>
        </React.Fragment>
      ))}
      {/* paha samping duduk */}
      {[-0.145, 0.145].map((dx) => (
        <mesh key={dx} material={catMat} castShadow position={[dx, 0.075, 0.03]} scale={[0.62, 0.9, 1.05]}>
          <sphereGeometry args={[0.105, 16, 12]} />
        </mesh>
      ))}
      {/* kepala bulat */}
      <group position={[0, 0.415, 0.02]}>
        {[-0.085, 0.085].map((dx) => (
          <React.Fragment key={dx}>
            <mesh material={catMat} castShadow position={[dx, 0.115, -0.01]} rotation={[0, 0, dx > 0 ? -0.22 : 0.22]}>
              <coneGeometry args={[0.055, 0.13, 4]} />
            </mesh>
            <mesh material={catNoseMat} position={[dx, 0.105, 0.028]} rotation={[0, 0, dx > 0 ? -0.22 : 0.22]}>
              <coneGeometry args={[0.028, 0.075, 4]} />
            </mesh>
          </React.Fragment>
        ))}
        <mesh material={catMat} castShadow scale={[1.08, 0.95, 0.92]}>
          <sphereGeometry args={[0.135, 24, 18]} />
        </mesh>
        {/* belang dahi */}
        {[-0.045, 0, 0.045].map((dx, i) => (
          <mesh key={i} material={catDMat} position={[dx, 0.105, 0.075]} rotation={[0.65, 0, 0]}>
            <boxGeometry args={[0.022, 0.016, 0.07]} />
          </mesh>
        ))}
        {/* moncong krem + hidung + mulut */}
        <mesh material={catCreamMat} position={[0, -0.045, 0.095]} scale={[1.15, 0.72, 0.7]}>
          <sphereGeometry args={[0.075, 18, 14]} />
        </mesh>
        <mesh material={catNoseMat} position={[0, -0.018, 0.148]} scale={[1.25, 0.8, 0.6]}>
          <sphereGeometry args={[0.018, 12, 10]} />
        </mesh>
        <mesh material={inkMat} position={[0, -0.062, 0.142]}>
          <boxGeometry args={[0.035, 0.008, 0.01]} />
        </mesh>
        {/* mata besar gelap + kilau */}
        {[-0.058, 0.058].map((dx) => (
          <React.Fragment key={dx}>
            <mesh material={inkMat} position={[dx, 0.028, 0.112]} scale={[0.85, 1.15, 0.55]}>
              <sphereGeometry args={[0.026, 14, 12]} />
            </mesh>
            <mesh material={catCreamMat} position={[dx + 0.009, 0.042, 0.128]}>
              <sphereGeometry args={[0.008, 8, 8]} />
            </mesh>
          </React.Fragment>
        ))}
        {/* kumis */}
        {[-1, 1].map((s) => [0, 1].map((i) => (
          <mesh key={`${s}-${i}`} material={catCreamMat}
            position={[s * 0.115, -0.035 - i * 0.022, 0.105]} rotation={[0, s * 0.35, s * (0.12 - i * 0.22)]}>
            <boxGeometry args={[0.11, 0.006, 0.006]} />
          </mesh>
        )))}
      </group>
    </group>
  );
};

/** bungkus roti: loaf terbungkus kertas krem + tali merah, bisa miring */
const Parcel: React.FC<{pos: V3; rot: V3}> = ({pos, rot}) => (
  <group position={pos} rotation={rot}>
    <mesh material={paperMat} castShadow scale={[1, 0.66, 0.74]}>
      <sphereGeometry args={[0.20, 20, 14]} />
    </mesh>
    <mesh material={paperDMat} position={[0.16, 0.02, 0]} rotation={[0, 0, -0.5]}>
      <coneGeometry args={[0.075, 0.14, 12]} />
    </mesh>
    <mesh material={stringMat} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.145, 0.014, 8, 28]} />
    </mesh>
    <mesh material={stringMat} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.155, 0.014, 8, 28]} />
    </mesh>
    <mesh material={breadMat} position={[-0.13, 0.055, 0]} scale={[0.75, 0.55, 0.62]}>
      <sphereGeometry args={[0.13, 16, 12]} />
    </mesh>
  </group>
);

/** kotak kosong beralas kain biru muda. Origin = alas bawah tengah. */
const ClothBox: React.FC<{pos: V3}> = ({pos}) => (
  <group position={pos}>
    <mesh material={cardDMat} castShadow position={[0, 0.03, 0]}><boxGeometry args={[0.72, 0.06, 0.56]} /></mesh>
    <mesh material={cardMat} castShadow position={[0, 0.19, 0.26]}><boxGeometry args={[0.72, 0.34, 0.045]} /></mesh>
    <mesh material={cardMat} castShadow position={[0, 0.19, -0.26]}><boxGeometry args={[0.72, 0.34, 0.045]} /></mesh>
    <mesh material={cardMat} castShadow position={[-0.34, 0.19, 0]}><boxGeometry args={[0.045, 0.34, 0.56]} /></mesh>
    <mesh material={cardMat} castShadow position={[0.34, 0.19, 0]}><boxGeometry args={[0.045, 0.34, 0.56]} /></mesh>
    {/* bibir atas + alas kain menumpuk */}
    <mesh material={cardDMat} position={[0, 0.37, 0.26]}><boxGeometry args={[0.76, 0.035, 0.07]} /></mesh>
    <mesh material={cardDMat} position={[0, 0.37, -0.26]}><boxGeometry args={[0.76, 0.035, 0.07]} /></mesh>
    <mesh material={clothMat} castShadow position={[0, 0.30, 0]} scale={[1, 0.32, 1]}>
      <sphereGeometry args={[0.30, 20, 14]} />
    </mesh>
    <mesh material={clothDMat} position={[0.10, 0.345, 0.06]} scale={[1, 0.30, 1]}>
      <sphereGeometry args={[0.20, 16, 12]} />
    </mesh>
    <mesh material={clothMat} position={[-0.16, 0.33, -0.05]} scale={[1, 0.30, 1]}>
      <sphereGeometry args={[0.17, 16, 12]} />
    </mesh>
  </group>
);

/** papan penutup celah: papan kayu + dua palang. Origin tengah. */
const Board: React.FC<{pos: V3; rot: V3}> = ({pos, rot}) => (
  <group position={pos} rotation={rot}>
    <mesh material={woodMat} castShadow><boxGeometry args={[0.56, 1.15, 0.05]} /></mesh>
    {[-0.38, 0, 0.38].map((dy) => (
      <mesh key={dy} material={woodDMat} position={[0, dy, 0.04]}><boxGeometry args={[0.58, 0.10, 0.03]} /></mesh>
    ))}
    {[-0.14, 0.14].map((dx) => (
      <mesh key={dx} material={woodDMat} position={[dx, 0, -0.035]}><boxGeometry args={[0.025, 1.13, 0.02]} /></mesh>
    ))}
  </group>
);

/** wadah terpisah abu-biru untuk bungkus tersentuh (bukan untuk dijual) */
const SeparateBin: React.FC = () => (
  <group position={BIN}>
    <mesh material={binDMat} castShadow position={[0, 0.03, 0]}><boxGeometry args={[0.54, 0.06, 0.52]} /></mesh>
    <mesh material={binMat} castShadow position={[0, 0.27, 0.24]}><boxGeometry args={[0.54, 0.48, 0.04]} /></mesh>
    <mesh material={binMat} castShadow position={[0, 0.27, -0.24]}><boxGeometry args={[0.54, 0.48, 0.04]} /></mesh>
    <mesh material={binMat} castShadow position={[-0.25, 0.27, 0]}><boxGeometry args={[0.04, 0.48, 0.52]} /></mesh>
    <mesh material={binMat} castShadow position={[0.25, 0.27, 0]}><boxGeometry args={[0.04, 0.48, 0.52]} /></mesh>
    <mesh material={binDMat} position={[0, 0.52, 0.24]}><boxGeometry args={[0.58, 0.04, 0.07]} /></mesh>
    <mesh material={binDMat} position={[0, 0.52, -0.24]}><boxGeometry args={[0.58, 0.04, 0.07]} /></mesh>
    {/* tanda silang merah: tidak dijual lagi */}
    {[0.6, -0.6].map((rz) => (
      <mesh key={rz} material={stringMat} position={[0, 0.28, 0.265]} rotation={[0, 0, rz]}>
        <boxGeometry args={[0.34, 0.055, 0.012]} />
      </mesh>
    ))}
  </group>
);

/** crates roti foreground tepi frame (rendah, tidak menutup subjek) */
const Crate: React.FC<{pos: V3; ry?: number}> = ({pos, ry = 0}) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <mesh material={woodDMat} castShadow><boxGeometry args={[0.78, 0.34, 0.56]} /></mesh>
    {[0.1, -0.02, -0.14].map((dy, i) => (
      <mesh key={i} position={[0, dy, 0.29]} material={woodMat}><boxGeometry args={[0.82, 0.07, 0.03]} /></mesh>
    ))}
    <mesh position={[0, 0.18, 0]} material={woodMat}><boxGeometry args={[0.84, 0.05, 0.62]} /></mesh>
    <Loaf pos={[-0.18, 0.3, 0]} s={0.85} ry={0.2} />
    <Loaf pos={[0.2, 0.3, 0.05]} s={0.85} ry={-0.15} />
  </group>
);

export const SetAfter: React.FC<P> = ({f}) => {
  const ps = propState(f);
  return (<>
    <BreadRack />
    <Cat pos={ps.cat} rot={ps.catRot} scale={ps.catScale} f={f} />
    <Parcel pos={ps.parcel} rot={ps.parcelRot} />
    <ClothBox pos={ps.box} />
    <Board pos={ps.board} rot={ps.boardRot} />
    <SeparateBin />
    <Crate pos={[-8.65, 0.19, 7.15]} ry={0.18} />
    <Crate pos={[-8.58, 0.56, 7.2]} ry={-0.08} />
    <Crate pos={[-3.55, 0.19, 7.6]} ry={-0.22} />
  </>);
};

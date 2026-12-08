import * as THREE from 'three';
import {charPts} from './engine/camera/camera';
import {stage} from './videos/04_hujan/stage';
for (const f of [0, 15, 30, 45, 60, 75, 90, 120, 180, 210]) {
  const st = stage(f);
  const i = st.people.findIndex((p) => p.who === 'arza');
  const q = charPts(st.people[i], f, new THREE.Vector3(0, 2, 16), null);
  console.log(`f${f} arza act=${st.people[i].act} head=(${q.head.x.toFixed(2)},${q.head.y.toFixed(2)},${q.head.z.toFixed(2)}) top=${q.top.y.toFixed(2)} feet=${q.feet.y.toFixed(2)}`);
}

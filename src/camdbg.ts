import {camAt} from './engine/camera/camera';
for (const f of [690, 720, 750, 780, 810]) {
  const c = camAt(f / 30);
  console.log(`f${f} cam=(${c.p.x.toFixed(1)},${c.p.y.toFixed(1)},${c.p.z.toFixed(1)}) anchor=(${c.anchor.x.toFixed(1)},${c.anchor.y.toFixed(1)},${c.anchor.z.toFixed(1)}) fov=${c.fov.toFixed(0)} shot=${c.shot}`);
}

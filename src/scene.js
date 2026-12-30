import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MEMORIES } from './memories.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';
import { makeCrates } from './quests.js';
import { RIDERS, makeTraffic } from './riders.js';

export const ROAD_END = 1800;
export const nodeAt = (i) => ({ x: [-3, 2, 0, 3, -2][i % 5], z: -(120 + i * 140) });

const loader = new GLTFLoader();
const bands = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat);
bands.needsUpdate = true;
const mat = (c, glow = 0) => new THREE.MeshToonMaterial({ color: c, emissive: c, emissiveIntensity: glow, gradientMap: bands });
function box(w, h, d, c, x = 0, y = 0, z = 0, glow) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, glow));
  m.position.set(x, y, z); return m;
}
// Returns a group holding the fallback, then swaps in public/models/<name>.glb if it exists
function prop(name, size, fallback, turn = 0, tint) {
  const holder = new THREE.Group(); holder.add(...fallback);
  prop.cache[name] ??= loader.loadAsync(`${import.meta.env.BASE_URL}models/${name}.glb`);
  prop.cache[name].then(({ scene }) => {
    const m = scene.clone(), bounds = new THREE.Box3().setFromObject(m);
    const s = bounds.getSize(new THREE.Vector3()), c = bounds.getCenter(new THREE.Vector3());
    const k = size / Math.max(s.x, s.y, s.z);
    m.scale.setScalar(k);
    if (tint) m.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(tint), 0.45); } }); m.position.set(-c.x * k, -bounds.min.y * k, -c.z * k);
    m.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshToonMaterial({ color: o.material.color, map: o.material.map, vertexColors: o.material.vertexColors, gradientMap: bands }); });
    const wrap = new THREE.Group(); wrap.add(m); wrap.rotation.y = turn;
    holder.clear(); holder.add(wrap);
  }).catch(() => {}); // keep the procedural shape
  return holder;
}
prop.cache = {};

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); // CSS paints the sky
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(65, 1, 0.1, 400);
  scene.fog = new THREE.Fog('#c65f6b', 50, 220);
  const sun = new THREE.DirectionalLight('#ffb36b', 2); sun.position.set(-8, 8, -4);
  scene.add(sun, new THREE.HemisphereLight('#ffd1a8', '#2b1d4a', 1.4));
  const len = ROAD_END + 400, mid = -ROAD_END / 2;
  scene.add(box(400, 0.1, len, '#3d5a45', 0, -0.1, mid), box(10, 0.1, len, '#332b3d', 0, 0, mid));
  for (let z = 0; z > -ROAD_END; z -= 8) scene.add(box(0.2, 0.02, 3, '#ffd58a', 0, 0.07, z, 0.6));
  // Roadside: trees, plus a lamp post every few trees
  for (let i = 0; i < 160; i++) {
    const side = i % 2 ? 1 : -1;
    const tree = prop(i % 3 ? 'low-poly-autumn-oak-tree' : 'low-poly-game-pine-tree', 4 + (i % 4),
      [box(0.4, 2, 0.4, '#5b3a29', 0, 1), box(2, 2.4, 2, '#8a5a44', 0, 3)]);
    tree.position.set(side * (9 + ((i * 7) % 11)), 0, -i * 12);
    scene.add(tree);
    if (i % 6 < 2) scene.add(box(0.15, 4, 0.15, '#222233', side * 6, 2, -i * 12),
      box(0.5, 0.3, 0.5, '#ffc46b', side * 6, 4.1, -i * 12, 2));
  }
  const car = prop('sport-hatchback', 3.6, [box(1.8, 0.7, 3.2, '#d9534f', 0, 0.7), box(1.6, 0.6, 1.6, '#f6e2c4', 0, 1.35, 0.3)], Math.PI);
  scene.add(car);
  const nodes = MEMORIES.map(([, , color], i) => {
    const g = new THREE.Group();
    const halo = new THREE.Mesh(new THREE.SphereGeometry(1.3, 20, 20),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }));
    g.add(box(1, 1.2, 0.1, '#fff6e5', 0, 0, 0, 0.5), box(0.8, 0.75, 0.14, color, 0, 0.12, 0, 0.8), halo);
    g.position.set(nodeAt(i).x, 1.5, nodeAt(i).z); scene.add(g); return g;
  });

  const riders = RIDERS.map((r) => {
    const g = new THREE.Group();
    const person = prop('npc', 1.8, [box(0.6, 1.2, 0.4, r.color, 0, 0.6), box(0.45, 0.45, 0.45, '#f1c7a3', 0, 1.45)], r.x > 0 ? -0.5 : 0.5, r.color);
    g.add(person, box(0.35, 0.35, 0.35, r.color, 0, 2.8, 0, 2)); // beacon
    g.position.set(r.x, 0, r.z); scene.add(g); return g;
  });
  const traffic = makeTraffic().map((_, i) => {
    const g = prop(i % 2 ? 'flatbed-hauler' : 'sport-hatchback', 3.6, [box(1.8, 1, 3, '#4a6fa5', 0, 0.8)], 0, i % 3 ? '#4a6fa5' : '#e9c46a');
    g.add(box(0.3, 0.2, 0.1, '#fff3c4', -0.6, 0.9, 1.8, 3), box(0.3, 0.2, 0.1, '#fff3c4', 0.6, 0.9, 1.8, 3));
    scene.add(g); return g;
  });
  const flies = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 300 }, () =>
    new THREE.Vector3((Math.random() - 0.5) * 30, Math.random() * 4, -Math.random() * 100))),
    new THREE.PointsMaterial({ color: '#e8ff8a', size: 0.12, transparent: true }));
  scene.add(flies);

  const effect = new OutlineEffect(renderer, { defaultThickness: 0.004 }); // inked edges
  // Alien summer sky: ringed planet, moon, giant mushrooms
  const sky = new THREE.Group();
  const orb = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat(c, 0.35)); m.material.fog = false; m.position.set(x, y, z); sky.add(m); return m; };
  const ring = new THREE.Mesh(new THREE.TorusGeometry(30, 1.5, 2, 64), mat('#ffd6a0', 0.6));
  ring.material.fog = false; ring.rotation.x = 1.3; orb(18, '#e2779b', -70, 45, -240).add(ring);
  orb(6, '#8ff0e0', 60, 60, -240); scene.add(sky);
  for (let i = 0; i < 45; i++) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(2 + (i % 3), 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(['#ff5d73', '#3ad6c5', '#b36bff'][i % 3], 0.25));
    const h = 4 + (i % 5), x = (i % 2 ? 1 : -1) * (20 + (i % 4) * 4), z = -i * 45;
    cap.position.set(x, h, z); scene.add(cap, box(0.7, h, 0.7, '#f3e1c0', x, h / 2, z));
  }
  const crates = makeCrates().map(() => { const g = new THREE.Group(); g.add(box(1.3, 1.3, 1.3, '#d9822b', 0, 0.65), box(1.4, 0.25, 1.4, '#5ff2ff', 0, 0.65, 0, 1)); scene.add(g); return g; });

  return {
    draw(game, time) {
      sky.position.z = game.z;
      crates.forEach((m, i) => { const c = game.crates[i]; m.visible = !c.hit; m.position.set(c.x, 0, c.z); m.rotation.y = time; });
      const dusk = Math.min(1, -game.z / ROAD_END); // evening turns to night
      sun.intensity = 2 - dusk * 1.6; scene.fog.color.set('#c65f6b').lerp(new THREE.Color('#141033'), dusk);
      canvas.style.background = `rgba(8, 6, 30, ${dusk * 0.7})`;
      flies.material.opacity = dusk; flies.position.set(Math.sin(time) * 0.5, Math.sin(time * 2) * 0.2, game.z + 8);
      riders.forEach((r, i) => { r.visible = !game.met.includes(i); r.position.y = Math.abs(Math.sin(time * 4 + i)) * 0.15; });
      traffic.forEach((t, i) => { const c = game.traffic[i]; t.visible = !c.hit; t.position.set(c.x, 0, c.z); });
      const { clientWidth: w, clientHeight: h } = canvas;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      car.position.set(game.x, 0, game.z); car.rotation.y = -game.vx * 0.025;
      nodes.forEach((n, i) => { n.visible = !game.got.includes(i); n.rotation.y = time * 1.5; n.position.y = 1.5 + Math.sin(time * 3 + i) * 0.25; });
      if (game.state === 'title') {
        camera.position.set(Math.sin(time / 5) * 7, 3, game.z + Math.cos(time / 5) * 8);
        camera.lookAt(0, 0.5, game.z);
      } else {
        camera.position.set(game.x * 0.6, 4, game.z + 8);
        camera.lookAt(game.x * 0.6, 1.5, game.z - 10);
      }
      effect.render(scene, camera);
    },
    dispose: () => renderer.dispose(),
  };
}

// Pool kit ("Wrinkle" story): tiled pool deck along the walking lane (z ~ 7.4), the pool behind it (water, lane ropes, ladder),
// a lifeguard chair, loungers, towels, plants, a tiled back wall with big windows and a POOL sign, and a bright sky.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookToon, type Tod} from '../../look/look';
import {Build, BOX, CYL, SPH, PLANE, paintSky, tex, cv, R, speck, signTex, INK} from '../airport/cdg';

export const POOL_SOLIDS: [number, number, number, number, number, number, string][] = [[-8.5, -5.5, 0, 2.6, 0.6, 2.4, 'lifeguard chair']];

function paintTiles(base: string, line: string) { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(5); g.fillStyle = base; g.fillRect(0, 0, 256, 256); speck(g, 256, 256, 160, 0.12, rnd, 2, '255,255,255');
  g.strokeStyle = line; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } return tex(c, true); }
function paintWater() { const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512); g.lineCap = 'round'; const rnd = R(33);
  g.strokeStyle = 'rgba(120,190,240,.55)'; g.lineWidth = 8; for (let i = 0; i < 40; i++) { const x = rnd() * 512, y = rnd() * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 26, y - 14, x + 56, y); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 5; for (let i = 0; i < 46; i++) { const x = rnd() * 512, y = rnd() * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 8, x + 34, y); g.stroke(); } return tex(c, true); }

export const PoolSet: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build();
    // deck (z 3.4 .. 24), pool basin behind it (z -8 .. 3.4)
    b.box('deck', '#f2e6cf', [0, -0.05, 14], [260, 0.1, 21.2], undefined, [2, 2]);
    b.box('deck', '#e0d2b4', [0, 0.0, 7.4], [260, 0.02, 2.6], undefined, [2, 2]);                    // walking-lane stripe
    b.box('tile', '#9ad0f0', [0, -0.55, 3.35], [260, 1.1, 0.1], undefined, [2, 2]);                   // inner wall of the basin
    b.box('tile', '#8cc8ee', [0, -1.6, -2.3], [260, 0.1, 11.4], undefined, [2, 2]);                   // pool floor
    b.box('water', '#4fb0ea', [0, -0.42, -2.3], [260, 0.04, 11.4], undefined, [4, 4]);                // water surface
    b.box('col', '#ffffff', [0, 0.02, 3.62], [260, 0.08, 0.34]);                                       // coping
    b.box('col', '#ffffff', [0, 0.02, -8.0], [260, 0.08, 0.34]);
    // lane ropes
    for (const z of [-1.0, -4.2]) for (let x = -44; x < 44; x += 0.7) b.box('col', Math.round((x + 44) / 0.7) % 2 ? '#e8483a' : '#ffffff', [x, -0.36, z], [0.6, 0.12, 0.12]);
    b.box('col', '#2a2f3a', [0, -0.36, -1.0], [0.01, 0.01, 0.01]);
    // ladder (x 6), diving block (x -18)
    for (const dz of [-0.2, 0.3]) { b.box('col', '#cfd6e0', [6, 0.5, 3.55 + dz * 0], [0.06, 1.1, 0.06]); }
    for (const x of [5.75, 6.25]) { b.add('col', CYL, '#cfd6e0', [x, 0.55, 3.55], [0.04, 1.2, 0.04]); b.add('col', CYL, '#cfd6e0', [x, -0.3, 3.3], [0.04, 1.0, 0.04]); b.box('col', '#cfd6e0', [x, 1.1, 3.4], [0.04, 0.04, 0.3]); }
    for (const y of [-0.15, -0.55, -0.95]) b.box('col', '#aeb6c4', [6, y, 3.3], [0.5, 0.04, 0.08]);
    for (let i = 0; i < 4; i++) b.box('col', '#ffffff', [-18, 0.4, 2.4 + i * 0], [0.9, 0.8, 0.9]);
    b.box('col', '#2f6fb0', [-18, 0.82, 2.4], [1.0, 0.05, 1.0]);
    // lifeguard chair (x -7, z 1.5)
    { const x = -7, z = 1.5; for (const dx of [-0.6, 0.6]) for (const dz of [-0.5, 0.5]) b.box('col', '#ffffff', [x + dx, 1.0, z + dz], [0.08, 2.0, 0.08]); b.box('col', '#e8483a', [x, 2.0, z], [1.5, 0.1, 1.3]); b.box('col', '#ffffff', [x, 2.6, z - 0.55], [1.5, 1.2, 0.08]); b.box('col', '#e8483a', [x, 2.6, z - 0.5], [1.4, 0.3, 0.1]);
      for (let i = 0; i < 4; i++) b.box('col', '#ffffff', [x, 0.2 + i * 0.45, z + 0.7], [1.1, 0.06, 0.1]); }
    // loungers + towels + parasol + plants + bench
    for (const x of [10, 14.5]) { b.box('col', '#f4f0e6', [x, 0.35, 4.6], [1.0, 0.1, 2.0]); b.box('col', '#f4f0e6', [x, 0.75, 3.5], [1.0, 0.7, 0.08], [-0.6, 0, 0]); for (const dz of [-0.9, 0.9]) b.box('col', '#8e949e', [x, 0.17, 4.6 + dz], [0.9, 0.34, 0.06]); }
    b.box('col', '#f2b234', [10, 0.45, 4.9], [0.9, 0.08, 0.5]); b.box('col', '#e8483a', [14.5, 0.45, 4.5], [0.9, 0.08, 0.5]);
    b.add('col', CYL, '#ffffff', [18.5, 1.3, 4.4], [0.05, 2.6, 0.05]); b.add('col', CYL, '#f2b234', [18.5, 2.75, 4.4], [1.7, 0.35, 1.7]); b.add('col', CYL, '#ffffff', [18.5, 2.62, 4.4], [1.45, 0.08, 1.45]);
    for (const x of [-14, 2.5, 22, -26]) { b.box('col', '#c8432a', [x, 0.3, 4.3], [0.55, 0.6, 0.55]); for (let i = 0; i < 5; i++) b.add('col', SPH, ['#4f8a3e', '#5f9a44', '#3f7a38'][i % 3], [x + (i - 2) * 0.12, 1.0 + (i % 2) * 0.25, 4.3 + (i % 3 - 1) * 0.1], [0.3, 0.34, 0.3]); }
    for (const [x, c] of [[-1.5, '#e8483a'], [-0.6, '#f2b234'], [0.3, '#2f6fb0']] as [number, string][]) { b.box('col', c, [x, 0.55, 4.0], [0.8, 0.1, 0.5]); }   // towel stack on a bench
    b.box('col', '#a8814a', [-0.6, 0.35, 4.0], [3.0, 0.08, 0.6]); for (const e of [-1.3, 1.3]) b.box('col', '#5a606e', [-0.6 + e, 0.17, 4.0], [0.08, 0.34, 0.5]);
    // back wall with big windows and sign (z -9)
    b.box('tile', '#bfe3f5', [0, 1.1, -9.2], [260, 2.2, 0.5], undefined, [2, 2]); b.box('tile', '#bfe3f5', [0, 6.0, -9.2], [260, 2.8, 0.5], undefined, [2, 2]);
    for (let x = -44; x <= 44; x += 4) b.box('col', '#ffffff', [x, 3.6, -9.0], [0.18, 3.6, 0.3]); b.box('col', '#ffffff', [0, 5.35, -9.0], [260, 0.2, 0.3]);
    // materials
    const MATS: Record<string, THREE.Material> = {col: lookToon({vertexColors: true}), deck: lookToon({map: paintTiles('#ffffff', 'rgba(150,130,100,.45)'), vertexColors: true}), tile: lookToon({map: paintTiles('#ffffff', 'rgba(255,255,255,.7)'), vertexColors: true}), water: lookToon({map: paintWater(), vertexColors: true})};
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k]); m.castShadow = !['deck', 'tile', 'water'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    const q = (t: THREE.Texture, p: [number, number, number], s: [number, number]) => { const m = new THREE.Mesh(PLANE, lookToon({map: t})); m.position.set(...p); m.scale.set(s[0], s[1], 1); meshes.push(m); };
    q(signTex('SWIMMING POOL', '#2f6fb0', '#ffffff', 224), [0, 6.1, -8.9], [9, 1.1]);
    q(signTex('NO RUNNING', '#f2b234', INK, 160), [-14, 2.3, -8.9], [3.2, 0.6]); q(signTex('DEEP END', '#ffffff', '#2f6fb0', 160), [16, 2.3, -8.9], [3.2, 0.6]);
    // sky seen through the windows (cylinder behind the wall)
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: paintSky(), side: THREE.BackSide, fog: false})); sky.position.set(0, 55, 10); meshes.push(sky);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10); meshes.push(cap);
    void BOX;
    return meshes;
  }, []);
  return <group>{out.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

// Park kit ("Summer" story): grass, a path along the walking lane (z ~ 7.4), trees, swings, slide, sandbox, pond, bench, hills and sky.
// Same language as the other kits: flat toon solids with vertex colours + painted textures.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookToon, type Tod} from '../../look/look';
import {Build, BOX, CYL, SPH, dark, paintSky, tex, cv, R, speck} from '../airport/cdg';

export const PARK_SOLIDS: [number, number, number, number, number, number, string][] = [];
const TREES: [number, number, number][] = [[-16, 1.2, 1], [-11, 3.2, 0.9], [-5.5, 0.8, 1.1], [3, 1.0, 1.0], [9.5, 3.0, 0.9], [15, 1.4, 1.15], [21, 2.6, 1.0], [-22, 2.8, 1.05], [27, 1.0, 1.1], [-28, 1.1, 1.0], [-3, -6, 1.5], [12, -7, 1.6], [-14, -8, 1.5]];
for (const t of TREES) PARK_SOLIDS.push([t[0] - 0.25, t[0] + 0.25, 0, 3, t[1] - 0.25, t[1] + 0.25, 'trunk']);

function paintGrass() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(21); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(60,120,40,${0.05 + rnd() * 0.07})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 10 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(40,100,30,.35)'; g.lineWidth = 2; for (let i = 0; i < 260; i++) { const x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 6 - rnd() * 8); g.stroke(); }
  speck(g, 256, 256, 120, 0.25, rnd, 1.5, '255,255,255'); return tex(c, true);
}
function paintPath() { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(9); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); speck(g, 256, 256, 600, 0.18, rnd, 2, '120,90,50'); speck(g, 256, 256, 200, 0.3, rnd, 2, '255,255,255'); return tex(c, true); }
function paintWater() { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5; g.lineCap = 'round'; const rnd = R(4); for (let i = 0; i < 14; i++) { const x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 8, x + 30, y); g.stroke(); } return tex(c, true); }

export const ParkSet: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build();
    b.box('grass', '#86b866', [0, -0.06, 8], [260, 0.1, 110], undefined, [3, 3]);
    b.box('path', '#ecd9b0', [0, -0.005, 7.4], [260, 0.04, 2.8], undefined, [2, 2]);          // the walking lane (people stand on it)
    b.box('path', '#ecd9b0', [-9, -0.004, 4.0], [1.6, 0.04, 6.4], undefined, [2, 2]); b.box('path', '#ecd9b0', [14, -0.004, 4.0], [1.6, 0.04, 6.4], undefined, [2, 2]);   // side paths to the playground / pond
    b.box('col', '#c9b08a', [0, 0.0, 5.95], [260, 0.08, 0.14]); b.box('col', '#c9b08a', [0, 0.0, 8.85], [260, 0.08, 0.14]);   // path curbs
    // trees
    for (const [x, z, k] of TREES) { b.add('col', CYL, '#7a4a2a', [x, 1.1 * k, z], [0.24 * k, 2.2 * k, 0.24 * k]); for (const [dx, dy, r, c] of [[0, 2.9, 1.25, '#4f9a48'], [-0.8, 2.4, 0.9, '#5fae52'], [0.8, 2.5, 0.95, '#5aa84c'], [0.1, 3.7, 0.9, '#6fbe5c']] as [number, number, number, string][]) b.add('col', SPH, c, [x + dx * k, dy * k, z], [r * k, r * k, r * k]); }
    // swing set (x -9.5), slide (x 9), sandbox (x 3.5), picnic bench (x -3), pond (x 15)
    { const x = -9.5, z = 2.4; for (const e of [-1, 1]) for (const f of [-0.5, 0.5]) b.box('col', '#c8432a', [x + e * 1.5, 1.15, z + f * 0.9 * (1)], [0.1, 2.4, 0.1], [f * 0.35, 0, 0]); b.box('col', '#c8432a', [x, 2.3, z], [3.2, 0.12, 0.12]);
      for (const sx of [-0.55, 0.55]) { b.box('col', '#7d8594', [x + sx - 0.25, 1.3, z], [0.03, 2.0, 0.03]); b.box('col', '#7d8594', [x + sx + 0.25, 1.3, z], [0.03, 2.0, 0.03]); b.box('col', '#2f6fb0', [x + sx, 0.45, z], [0.6, 0.07, 0.3]); } }
    { const x = 9, z = 2.2; b.box('col', '#f2b234', [x, 0.9, z - 0.6], [0.9, 0.08, 0.9]); b.box('col', '#c8432a', [x, 1.75, z - 1.0], [0.08, 1.8, 0.08], [0, 0, 0]); b.box('col', '#7d8594', [x - 0.35, 0.9, z - 0.9], [0.06, 1.8, 0.06]); b.box('col', '#7d8594', [x + 0.35, 0.9, z - 0.9], [0.06, 1.8, 0.06]);
      b.box('col', '#c8d6e6', [x, 0.8, z + 0.6], [0.8, 0.07, 2.1], [0.75, 0, 0]); b.box('col', '#c8432a', [x - 0.42, 0.85, z + 0.6], [0.06, 0.2, 2.1], [0.75, 0, 0]); b.box('col', '#c8432a', [x + 0.42, 0.85, z + 0.6], [0.06, 0.2, 2.1], [0.75, 0, 0]); }
    { const x = 3.8, z = 3.2; b.box('col', '#a8814a', [x, 0.15, z], [2.2, 0.3, 2.2]); b.box('col', '#f2dca0', [x, 0.28, z], [1.9, 0.05, 1.9]); }
    { const x = -3.2, z = 5.1; b.box('col', '#a8814a', [x, 0.5, z], [2.0, 0.08, 0.5]); b.box('col', '#a8814a', [x, 0.95, z - 0.3], [2.0, 0.45, 0.07]); for (const e of [-0.85, 0.85]) b.box('col', '#5a606e', [x + e, 0.25, z], [0.08, 0.5, 0.45]); }
    { const x = 15.5, z = 2.6; b.add('water', CYL, '#6fc4ee', [x, 0.02, z], [3.2, 0.04, 1.9]); b.add('col', CYL, '#d8d2c4', [x, 0.0, z], [3.5, 0.08, 2.15]); b.add('water', CYL, '#6fc4ee', [x, 0.07, z], [3.1, 0.03, 1.85]);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; b.add('col', SPH, '#9a958a', [x + Math.cos(a) * 3.4, 0.12, z + Math.sin(a) * 2.05], [0.2, 0.15, 0.2]); } }
    // lamp posts and flowers
    for (const x of [-20, 9, 24]) { b.box('col', '#3a3f4e', [x, 1.6, 8.9], [0.1, 3.2, 0.1]); b.add('col', SPH, '#fff2c0', [x, 3.3, 8.9], [0.22, 0.22, 0.22]); }
    const rnd = R(77); for (let i = 0; i < 60; i++) { const x = (rnd() - 0.5) * 70, z = 10 + rnd() * 6; b.add('col', SPH, ['#e8483a', '#f2b234', '#ffffff', '#c84a9a'][i % 4], [x, 0.12, z], [0.1, 0.1, 0.1]); b.box('col', '#4f9a48', [x, 0.05, z], [0.03, 0.1, 0.03]); }
    // far hills
    for (const [x, z, sx, sy, sz, c] of [[-40, -45, 60, 16, 30, '#6fa458'], [30, -50, 70, 20, 30, '#689c52'], [0, -62, 90, 14, 30, '#79ae5e']] as [number, number, number, number, number, string][]) b.add('col', SPH, c, [x, -5, z], [sx, sy, sz]);
    const MATS: Record<string, THREE.Material> = {col: lookToon({vertexColors: true}), grass: lookToon({map: paintGrass(), vertexColors: true}), path: lookToon({map: paintPath(), vertexColors: true}), water: lookToon({map: paintWater(), vertexColors: true})};
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k]); m.castShadow = !['grass', 'path'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: paintSky(), side: THREE.BackSide, fog: false})); sky.position.set(0, 55, 10); meshes.push(sky);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10); meshes.push(cap);
    return meshes;
  }, []);
  return <group>{out.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

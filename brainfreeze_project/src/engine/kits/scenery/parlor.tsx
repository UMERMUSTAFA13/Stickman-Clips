// Ice-cream parlour kit ("Brain Freeze" story): pink/cream checker floor, striped wallpaper over a tiled wainscot, a long counter with a glass display
// freezer full of scoops, candy jars, a chalkboard menu, a neon-style sign, bunting, pendant lamps, stools, cafe tables, a tall freezer cabinet,
// a wall clock and a window onto a beach with a palm tree. Open front (no ceiling). People stand on the lane z ~ 7.4.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookToon, type Tod} from '../../look/look';
import {Build, BOX, CYL, SPH, PLANE, dark, paintSky, tex, cv, R, speck, card, signTex, INK, FONT} from '../airport/cdg';

export const PARLOR_SOLIDS: [number, number, number, number, number, number, string][] = [
  [-10, 4, 0, 1.1, 1.2, 2.4, 'counter'], [-14, -10, 0, 1.1, 1.2, 2.4, 'counter'], [4, 9, 0, 1.1, 1.2, 2.4, 'counter'], [10.5, 12.5, 0, 3, 0.2, 1.6, 'freezer'],
  [-17.6, -16.4, 0, 0.9, 3.8, 5.0, 'table'], [15.9, 17.1, 0, 0.9, 3.8, 5.0, 'table'],
];
const WALL_H = 6.6, WIN = {x0: 21, x1: 28, y0: 1.5, y1: 4.6};

function paintChecker() { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(3); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#f7b6c8' : '#fff6e6'; g.fillRect(i * 64, j * 64, 64, 64); }
  speck(g, 256, 256, 200, 0.07, rnd, 2, '120,90,100'); g.strokeStyle = 'rgba(120,80,90,.25)'; g.lineWidth = 2; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } return tex(c, true); }
function paintStripes() { const c = cv(256, 256), g = c.getContext('2d')!; for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#fff6e6' : '#bfeede'; g.fillRect(i * 32, 0, 32, 256); } g.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(20 + i * 44, 20 + j * 44, 4, 0, 7); g.fill(); } return tex(c, true); }
function paintWainscot() { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#f9c6d4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 6; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } return tex(c, true); }
function paintSand() { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); speck(g, 256, 256, 500, 0.15, rnd, 2, '150,120,70'); speck(g, 256, 256, 200, 0.3, rnd, 2, '255,255,255'); return tex(c, true); }

export const ParlorSet: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build(), rnd = R(55);
    // floor + outside beach/sea
    b.box('floor', '#ffffff', [0, -0.05, 9], [120, 0.1, 20], undefined, [1, 1]);
    b.box('sand', '#f2dca0', [0, -0.12, -14], [260, 0.1, 28], undefined, [4, 4]); b.box('col', '#4aa8e0', [0, -0.16, -60], [260, 0.1, 64]); b.box('col', '#ffffff', [0, -0.1, -29.5], [260, 0.08, 1.2]);
    // back wall with window gap
    const wall = (x0: number, x1: number) => { const cx = (x0 + x1) / 2, w = x1 - x0; b.box('wain', '#ffffff', [cx, 0.6, -0.2], [w, 1.2, 0.4], undefined, [1.2, 1.2]); b.box('stripe', '#ffffff', [cx, 1.2 + (WALL_H - 1.2) / 2, -0.2], [w, WALL_H - 1.2, 0.4], undefined, [1.6, 2.4]); b.box('col', '#ffffff', [cx, 1.22, 0.02], [w, 0.1, 0.1]); };
    wall(-46, WIN.x0); wall(WIN.x1, 46);
    b.box('wain', '#ffffff', [(WIN.x0 + WIN.x1) / 2, WIN.y0 / 2, -0.2], [WIN.x1 - WIN.x0, WIN.y0, 0.4], undefined, [1.2, 1.2]); b.box('stripe', '#ffffff', [(WIN.x0 + WIN.x1) / 2, (WIN.y1 + WALL_H) / 2, -0.2], [WIN.x1 - WIN.x0, WALL_H - WIN.y1, 0.4], undefined, [1.6, 2.4]);
    for (const x of [WIN.x0, (WIN.x0 + WIN.x1) / 2, WIN.x1]) b.box('col', '#ffffff', [x, (WIN.y0 + WIN.y1) / 2, 0.0], [0.16, WIN.y1 - WIN.y0, 0.2]); b.box('col', '#ffffff', [(WIN.x0 + WIN.x1) / 2, WIN.y1, 0.0], [WIN.x1 - WIN.x0, 0.16, 0.2]); b.box('col', '#ffffff', [(WIN.x0 + WIN.x1) / 2, WIN.y0 + 0.05, 0.0], [WIN.x1 - WIN.x0 + 0.3, 0.1, 0.5]);
    // palm tree outside
    { const x = 31, z = -6; b.add('col', CYL, '#9a6a3a', [x, 2.6, z], [0.28, 5.2, 0.28], [0, 0, 0.12]); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; b.box('col', i % 2 ? '#3f8a3e' : '#4f9a48', [x + 0.35 + Math.cos(a) * 1.3, 5.2 - Math.abs(Math.sin(a)) * 0.2, z + Math.sin(a) * 1.3], [2.8, 0.1, 0.55], [0, -a, Math.sin(a) * 0.3 - 0.2]); } b.add('col', SPH, '#8a5a2a', [x + 0.4, 5.0, z], [0.2, 0.2, 0.2]); }
    // counter (long) with display freezer (x -10..4), cash area (x 4..9)
    b.box('col', '#f7b6c8', [-5.5, 0.55, 1.8], [18, 1.1, 0.9]); b.box('col', '#ffffff', [-5.5, 0.55, 2.27], [18, 0.12, 0.05]); b.box('col', '#a05a3a', [-5.5, 1.15, 1.8], [18.2, 0.1, 1.05]);   // body + wood top
    for (let x = -13.5; x <= 2.6; x += 1.1) b.box('col', '#ffffff', [x, 0.55, 2.28], [0.5, 0.6, 0.02]);   // panel details
    b.box('col', '#cfeaf5', [-3, 1.65, 1.8], [13, 0.9, 0.85]);   // glass display case (solid pale blue)
    b.box('col', '#ffffff', [-3, 2.15, 1.8], [13.2, 0.08, 0.95]);
    const FLAV = ['#f7a8c0', '#ffffff', '#8a5a3a', '#7ad69a', '#ffd84a', '#c84a9a', '#e8483a', '#9ad0f0', '#f2a24a', '#b08be8'];
    for (let i = 0; i < 12; i++) { const x = -8.6 + i * 1.06, c = FLAV[i % FLAV.length]; b.add('col', CYL, '#e9edf3', [x, 1.35, 1.72], [0.42, 0.34, 0.42]); b.add('col', SPH, c, [x, 1.62, 1.72], [0.4, 0.3, 0.4]); b.add('col', SPH, dark(c, 0.9), [x + 0.1, 1.74, 1.66], [0.18, 0.14, 0.18]); }
    b.box('col', '#2a2f3a', [6.5, 1.5, 1.8], [0.7, 0.6, 0.5]); b.box('col', '#8e949e', [6.5, 1.85, 1.6], [0.5, 0.18, 0.05]); b.box('col', '#3f8a3e', [6.5, 1.52, 2.07], [0.5, 0.2, 0.02]);   // cash register
    for (let i = 0; i < 4; i++) { const x = -12.5 + i * 0.8; b.add('col', CYL, '#e0a860', [x, 1.5, 2.05], [0.16, 0.7, 0.16]); b.add('col', SPH, ['#f7a8c0', '#ffffff', '#8a5a3a', '#7ad69a'][i], [x, 1.9, 2.05], [0.17, 0.15, 0.17]); }   // cone rack
    for (let i = 0; i < 3; i++) { b.add('col', CYL, '#c8d0dc', [-13.2 + i * 0.7 + 0.0, 1.4, 1.5], [0.12, 0.5, 0.12]); }
    // stools in front of the counter and two cafe tables
    for (let i = 0; i < 9; i++) { const x = -11.5 + i * 2.1; b.add('col', CYL, '#7d8594', [x, 0.3, 3.4], [0.06, 0.6, 0.06]); b.add('col', CYL, '#e8483a', [x, 0.64, 3.4], [0.34, 0.1, 0.34]); b.add('col', CYL, '#7d8594', [x, 0.03, 3.4], [0.26, 0.05, 0.26]); }
    for (const x of [-17, 16.5]) { b.add('col', CYL, '#ffffff', [x, 0.8, 4.4], [0.75, 0.06, 0.75]); b.add('col', CYL, '#7d8594', [x, 0.4, 4.4], [0.06, 0.8, 0.06]); b.add('col', CYL, '#7d8594', [x, 0.02, 4.4], [0.4, 0.04, 0.4]); b.add('col', CYL, '#e8483a', [x, 0.88, 4.4], [0.17, 0.12, 0.17]); b.add('col', SPH, '#f7a8c0', [x, 1.0, 4.4], [0.16, 0.14, 0.16]);
      for (const dx of [-0.95, 0.95]) { b.add('col', CYL, '#2f9a9a', [x + dx, 0.45, 4.4], [0.3, 0.07, 0.3]); b.box('col', '#7d8594', [x + dx, 0.22, 4.4], [0.05, 0.45, 0.05]); b.box('col', '#2f9a9a', [x + dx * 1.2, 0.8, 4.4], [0.06, 0.55, 0.45]); } }
    // tall freezer cabinet with glass door (x 11.5) + shelves with candy jars (x -14..-4, y 3..)
    b.box('col', '#e9edf3', [11.5, 1.5, 0.8], [2.0, 3.0, 1.2]); b.box('col', '#bfe6ff', [11.5, 1.5, 1.42], [1.7, 2.7, 0.04]); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) b.box('col', FLAV[(i * 3 + j) % FLAV.length], [10.9 + j * 0.6, 0.55 + i * 0.65, 1.38], [0.45, 0.4, 0.06]);
    for (const y of [3.3, 4.1]) { b.box('col', '#a05a3a', [-9, y, 0.4], [13, 0.08, 0.7]); for (let i = 0; i < 14; i++) { const x = -14.6 + i * 0.95; const c = FLAV[(i + (y > 3.5 ? 4 : 0)) % FLAV.length]; b.add('col', CYL, c, [x, y + 0.32, 0.4], [0.3, 0.56, 0.3]); b.add('col', CYL, '#cfd6e0', [x, y + 0.64, 0.4], [0.32, 0.08, 0.32]); b.add('col', SPH, '#ffffff', [x, y + 0.72, 0.4], [0.06, 0.06, 0.06]); } }
    // pendant lamps + bunting
    for (const x of [-12, -4, 4, 12, 22]) { b.box('col', '#3a3f4e', [x, 5.6, 3.2], [0.03, 2.0, 0.03]); b.add('col', SPH, '#fff2c0', [x, 4.55, 3.2], [0.42, 0.34, 0.42]); b.add('col', CYL, '#e8483a', [x, 4.82, 3.2], [0.5, 0.16, 0.5]); }
    for (let i = 0; i < 48; i++) { const x = -22 + i * 1.0, y = 5.9 - Math.sin(((i % 12) / 12) * Math.PI) * 0.25; b.box('col', ['#e8483a', '#ffd84a', '#2f9a9a', '#f7a8c0', '#ffffff'][i % 5], [x, y - 0.18, 0.12], [0.36, 0.36, 0.02], [0, 0, Math.PI / 4]); }
    b.box('col', '#3a3f4e', [0, 5.95, 0.1], [90, 0.02, 0.02]);
    // materials
    const MATS: Record<string, THREE.Material> = {col: lookToon({vertexColors: true}), floor: lookToon({map: paintChecker(), vertexColors: true}), stripe: lookToon({map: paintStripes(), vertexColors: true}), wain: lookToon({map: paintWainscot(), vertexColors: true}), sand: lookToon({map: paintSand(), vertexColors: true})};
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k]); m.castShadow = !['floor', 'sand'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    const q = (t: THREE.Texture, p: [number, number, number], s: [number, number], r = 0) => { const m = new THREE.Mesh(PLANE, lookToon({map: t})); m.position.set(...p); m.scale.set(s[0], s[1], 1); m.rotation.z = r; m.receiveShadow = true; meshes.push(m); };
    q(signTex('ICE CREAM', '#f7a8c0', '#ffffff', 256), [-2, 6.05, 0.06], [7.5, 1.3]); q(signTex('OPEN', '#ffffff', '#e8483a', 160), [15, 3.2, 0.06], [1.8, 0.5]);
    q(card('menuboard', 1024, 640, (g, w, h) => { g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, w, h); g.lineWidth = 18; g.strokeStyle = '#a05a3a'; g.strokeRect(9, 9, w - 18, h - 18); g.textAlign = 'center'; g.fillStyle = '#fff6e6'; g.font = `900 80px ${FONT}`; g.fillText('TODAY\'S FLAVORS', w / 2, 100); g.textAlign = 'left'; g.font = `900 52px ${FONT}`;
      const rows = [['STRAWBERRY', '#f7a8c0'], ['VANILLA', '#ffffff'], ['CHOCOLATE', '#c9966a'], ['MINT CHIP', '#7ad69a'], ['LEMON', '#ffd84a'], ['BLUEBERRY', '#9ad0f0']]; rows.forEach((r, i) => { const x = i < 3 ? 70 : 560, y = 200 + (i % 3) * 120; g.fillStyle = r[1]; g.beginPath(); g.arc(x, y - 16, 22, 0, 7); g.fill(); g.fillStyle = '#fff6e6'; g.fillText(r[0], x + 44, y); g.font = `900 34px ${FONT}`; g.fillStyle = '#ffd84a'; g.fillText('$2', x + 44, y + 44); g.font = `900 52px ${FONT}`; }); }), [-9.5, 2.9, 0.06], [4.6, 2.9]);
    q(card('wallclock', 256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#e8483a'; g.stroke(); g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 52); g.moveTo(128, 128); g.lineTo(178, 150); g.stroke(); }), [7.5, 4.7, 0.06], [1.2, 1.2]);
    // sky seen through the window
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: paintSky(), side: THREE.BackSide, fog: false})); sky.position.set(0, 55, 10); meshes.push(sky);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10); meshes.push(cap);
    void BOX; void rnd;
    return meshes;
  }, []);
  return <group>{out.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

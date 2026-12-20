// Airport kit (engine v3, "Liam" story): Paris Charles de Gaulle Terminal 1 + London Heathrow passport control, a departures hall,
// a fast-food counter and the WC door. Same language as the other kits: flat toon solids with vertex colours, painted canvas
// textures, dark ink (the ink pass outlines everything). Layout = airportData.ts. Story props = <AirportProps fx=...>.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../look/look';
import {WINDOWS, WIN_Y0, WIN_Y1, WALL_H, BENCH, BENCH_L, BENCH_D, BENCHES2, KIOSK, FOOD, COUNTER, WC, CHECKIN, HEATHROW, BOOTH, BOOTH_W, BOOTH_D, BOOTH_H, PLANE_Z, SUITCASES, type V3} from './airportData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };

// ---------------- painted textures ----------------
function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7); g.fill(); } }
function paintFloor() {   // 2 m tile: polished terrazzo with a guide stripe and scuffs (multiplied by the vertex colour)
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(150,160,180,${0.04 + rnd() * 0.05})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 40 + rnd() * 90, 20 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 900, 0.16, rnd, 2, '110,120,140'); speck(g, 512, 512, 500, 0.35, rnd, 2, '255,255,255');
  g.strokeStyle = 'rgba(40,40,60,.35)'; g.lineWidth = 4; g.strokeRect(2, 2, 508, 508);
  return tex(c, true);
}
function paintWall() {   // 2 m tile: board-marked concrete, a little grime at the base
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(7); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(90,90,110,${0.03 + rnd() * 0.05})`; g.fillRect(0, rnd() * 256, 256, 3 + rnd() * 10); }
  g.strokeStyle = 'rgba(40,40,60,.25)'; g.lineWidth = 2; for (let x = 0; x <= 256; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } g.beginPath(); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  speck(g, 256, 256, 400, 0.08, rnd, 1.5); return tex(c, true);
}
function paintTarmac() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(13); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); speck(g, 256, 256, 700, 0.18, rnd, 2, '60,60,70'); speck(g, 256, 256, 200, 0.2, rnd, 2, '255,255,255');
  g.fillStyle = 'rgba(40,40,50,.2)'; g.fillRect(0, 120, 256, 14); return tex(c, true);
}
function paintSky() {
  const SK = LOOK_SKY.day, c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(5), gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 20; i++) { const x = rnd() * 2048, y = 40 + rnd() * 200, s = 0.6 + rnd() * 1.2; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); } g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 10 * s); }
  g.fillStyle = 'rgba(150,170,190,.8)'; g.fillRect(0, 440, 2048, 80);   // hazy horizon
  return tex(c, true);
}
const CARDS = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARDS.get(key); if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); t = tex(c); CARDS.set(key, t); return t;
}
const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => { let s = size; g.font = `900 ${s}px ${FONT}`; while (g.measureText(t).width > maxW && s > 8) { s -= 2; g.font = `900 ${s}px ${FONT}`; } return s; };
const signTex = (t: string, bg: string, fg: string, h = 192) => card(`sign:${t}:${bg}:${fg}:${h}`, 1024, h, (g, w, hh) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, hh); g.lineWidth = 12; g.strokeStyle = fg; g.strokeRect(14, 14, w - 28, hh - 28); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, hh - 6);
  g.fillStyle = fg; fit(g, t, w - 90, hh * 0.54); g.fillText(t, w / 2, hh / 2 + 6); });
function paperTex(key: string, title: string, lines: string[], o: {stamp?: string; stampCol?: string; bg?: string; w?: number; h?: number} = {}) {
  return card('paper:' + key, o.w ?? 512, o.h ?? 640, (g, w, h) => {
    g.fillStyle = o.bg ?? '#f1e9d2'; g.fillRect(0, 0, w, h); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = INK; fit(g, title, w - 60, 46); g.fillText(title, w / 2, 62); g.fillRect(40, 96, w - 80, 5);
    g.textAlign = 'left'; lines.forEach((l, i) => { fit(g, l, w - 90, 34); g.fillText(l, 46, 150 + i * 58); });
    g.fillStyle = 'rgba(36,23,38,.18)'; for (let y = 150 + lines.length * 58; y < h - 60; y += 34) g.fillRect(46, y, w - 92, 3);
    if (o.stamp) { g.save(); g.translate(w / 2, h * 0.62); g.rotate(-0.22); g.textAlign = 'center'; g.textBaseline = 'middle'; const sc = o.stampCol ?? '#9a0010'; g.strokeStyle = sc; g.fillStyle = sc; g.lineWidth = 14; g.globalAlpha = 0.95;
      const s = fit(g, o.stamp, w * 0.62, 100), tw = Math.min(w * 0.8, g.measureText(o.stamp).width + 50); g.strokeRect(-tw / 2, -s * 0.75, tw, s * 1.5); g.fillText(o.stamp, 0, 6); g.restore(); }
  });
}

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 14, 10);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0], uvs?: [number, number]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (uvs) { const P = c.attributes.position, N = c.attributes.normal, uv = c.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        if (ny > 0.7) uv.setXY(i, x / uvs[0], z / uvs[1]); else if (nx > 0.7) uv.setXY(i, z / uvs[0], y / uvs[1]); else uv.setXY(i, x / uvs[0], y / uvs[1]); } }
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) { this.add(k, BOX, col, p, s, r, uvs); }
}
const dark = (c: string, k = 0.7) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

function bench(b: Build, p: V3, col: string) {   // moulded plastic seat + back on a steel frame (hero bench = red)
  const [x, , z] = p, L = BENCH_L;
  b.box('col', col, [x, 0.46, z], [L, 0.07, BENCH_D]); b.box('col', col, [x, 0.78, z - BENCH_D / 2 + 0.03], [L, 0.5, 0.06], [-0.12, 0, 0]);
  b.box('col', dark(col, 0.8), [x, 0.52, z], [L - 0.1, 0.02, BENCH_D - 0.1]);
  for (const e of [-1, 1]) { b.box('col', '#8e949e', [x + e * (L / 2 - 0.15), 0.23, z], [0.07, 0.46, BENCH_D - 0.1]); b.box('col', '#8e949e', [x + e * (L / 2 - 0.15), 0.4, z - BENCH_D / 2 + 0.05], [0.07, 0.8, 0.07]); }
}
function suitcase(b: Build, x: number, z: number, col: string) { b.box('col', col, [x, 0.27, z], [0.5, 0.54, 0.28]); b.box('col', dark(col, 0.7), [x, 0.27, z + 0.145], [0.46, 0.5, 0.02]); b.box('col', '#3a3a44', [x, 0.58, z], [0.2, 0.05, 0.05]); }
function plant(b: Build, x: number, z: number) { b.box('col', '#d8d4cc', [x, 0.35, z], [0.5, 0.7, 0.5]); for (let i = 0; i < 5; i++) b.add('col', SPH, ['#4f8a3e', '#5f9a44', '#3f7a38'][i % 3], [x + (i - 2) * 0.1, 0.95 + (i % 2) * 0.2, z + (i % 3 - 1) * 0.08], [0.3, 0.32, 0.3]); }

export const Terminal: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build();
    // ---- floor, wall, tarmac ----
    b.box('floor', '#c3cadb', [0, -0.05, 9.6], [100, 0.1, 20.4], undefined, [2, 2]);
    b.box('floor', '#6f8fcf', [0, 0.0, 12.6], [100, 0.012, 0.22]);   // blue guide line
    b.box('tarmac', '#9a9ca6', [0, -0.12, -42], [220, 0.1, 84], undefined, [4, 4]);
    // continuous back wall with glass bays (lower band, upper band, mullions)
    const glass = (x0: number, x1: number) => {
      const w = x1 - x0, cx = (x0 + x1) / 2;
      b.box('wall', '#c9ced9', [cx, WIN_Y0 / 2, -0.2], [w, WIN_Y0, 0.4], undefined, [2, 2]); b.box('wall', '#c9ced9', [cx, (WIN_Y1 + WALL_H) / 2, -0.2], [w, WALL_H - WIN_Y1, 0.4], undefined, [2, 2]);
      for (let x = x0; x <= x1 + 0.01; x += 3.0) b.box('col', '#3a3f4e', [Math.min(x, x1), (WIN_Y0 + WIN_Y1) / 2, -0.08], [0.14, WIN_Y1 - WIN_Y0, 0.3]);
      b.box('col', '#3a3f4e', [cx, WIN_Y1 - 0.05, -0.08], [w, 0.12, 0.3]); b.box('col', '#3a3f4e', [cx, WIN_Y0 + 0.05, -0.08], [w, 0.12, 0.3]); b.box('col', '#eef0f6', [cx, WIN_Y0 - 0.02, 0.12], [w, 0.1, 0.34]);
    };
    const solid = (x0: number, x1: number, col: string) => b.box('wall', col, [(x0 + x1) / 2, WALL_H / 2, -0.2], [x1 - x0, WALL_H, 0.4], undefined, [2, 2]);
    solid(-46, WINDOWS[0].x0, '#c9ced9'); glass(WINDOWS[0].x0, WINDOWS[0].x1); solid(WINDOWS[0].x1, WINDOWS[1].x0, '#c9ced9'); glass(WINDOWS[1].x0, WINDOWS[1].x1);
    solid(WINDOWS[1].x1, FOOD.x0 - 0.2, '#c9ced9'); solid(FOOD.x0 - 0.2, FOOD.x1 + 0.2, '#f2c23a'); solid(FOOD.x1 + 0.2, HEATHROW.x0, '#c9ced9'); solid(HEATHROW.x0, 46, '#2d4c7a');
    b.box('col', '#7d8594', [0, 0.14, 0.05], [92, 0.28, 0.1]);   // skirting
    // ---- departures hall: check-in desks with screens ----
    for (const c of CHECKIN) { const [x, , z] = c; b.box('col', '#eef0f6', [x, 0.425, z], [2.8, 0.85, 0.9]); b.box('col', '#2f6fb0', [x, 0.425, z + 0.455], [2.8, 0.85, 0.02]); b.box('col', '#3a3f4e', [x, 0.88, z], [2.9, 0.06, 0.96]);
      b.box('col', '#2a2f3a', [x - 0.6, 1.15, z - 0.1], [0.5, 0.36, 0.05]); b.box('col', '#8e949e', [x - 0.6, 0.95, z - 0.1], [0.06, 0.2, 0.06]); b.box('col', '#101820', [x + 0.5, 0.93, z - 0.2], [1.0, 0.02, 0.35]);
      b.box('col', '#5a606e', [x, 0.04, z - 0.9], [2.8, 0.03, 0.9]); }   // luggage belt
    // ---- Terminal 1 concourse: benches, luggage, plants, bin, info pillar ----
    bench(b, BENCH, '#d6322e'); for (const p of BENCHES2) bench(b, p, '#6a7e9c');
    for (const s of SUITCASES) suitcase(b, s[0], s[1], s[2]);
    plant(b, -10.5, 1.3); plant(b, 4.8, 1.3); plant(b, -16, 1.3);
    b.add('col', CYL, '#7d8594', [-9.0, 0.45, 1.2], [0.28, 0.9, 0.28]); b.add('col', CYL, '#3a3f4e', [-9.0, 0.92, 1.2], [0.3, 0.06, 0.3]);   // bin
    b.box('col', '#2f6fb0', [-1.6, 1.2, 0.9], [0.5, 2.4, 0.5]); b.box('col', '#eef0f6', [-1.6, 1.8, 1.16], [0.4, 0.5, 0.02]);   // info pillar
    // trolleys (two stacked frames)
    for (const x of [3.6, 4.1]) { b.box('col', '#a9afbb', [x, 0.5, 3.1], [0.5, 0.04, 0.7]); b.box('col', '#a9afbb', [x, 0.9, 2.78], [0.5, 0.8, 0.03]); b.box('col', '#3a3f4e', [x, 0.08, 3.1], [0.5, 0.16, 0.6]); }
    // ---- newspaper kiosk ----
    { const {x0, x1} = KIOSK, cx = (x0 + x1) / 2; b.box('col', '#2f6a5a', [cx, 0.45, 1.4], [x1 - x0, 0.9, 1.4]); b.box('col', '#f4efe2', [cx, 0.92, 1.4], [x1 - x0 + 0.1, 0.05, 1.5]);
      b.box('col', '#2f6a5a', [x0 + 0.1, 1.6, 0.8], [0.08, 1.6, 0.08]); b.box('col', '#2f6a5a', [x1 - 0.1, 1.6, 0.8], [0.08, 1.6, 0.08]); b.box('col', '#2f6a5a', [cx, 2.5, 1.3], [x1 - x0 + 0.2, 0.1, 1.5]); }
    // ---- fast-food counter (generic burger bar) ----
    { const [x, , z] = COUNTER; b.box('col', '#c8202a', [x, 0.425, z], [7.2, 0.85, 0.9]); b.box('col', '#f4efe2', [x, 0.88, z], [7.3, 0.06, 1.0]); b.box('col', '#2a2f3a', [x, 2.4, z - 0.5], [7.2, 0.8, 0.05]);
      for (const sx of [-2.4, -0.8, 0.8, 2.4]) b.box('col', '#3a3a44', [x + sx, 1.05, z - 0.1], [0.4, 0.3, 0.3]);   // tills / trays
      for (let i = 0; i < 4; i++) { const px = 13.2 + i * 2.3; b.add('col', CYL, '#f4efe2', [px, 0.32, 4.4], [0.3, 0.64, 0.3]); b.add('col', CYL, '#c8202a', [px, 0.66, 4.4], [0.36, 0.06, 0.36]); }   // round stools in front
      b.box('col', '#f2c23a', [x, 3.6, 0.1], [9.2, 0.14, 0.2]); }
    // ---- WC door ----
    { const x = WC.x; b.box('col', '#5a606e', [x, 1.1, 0.03], [WC.w, 2.2, 0.06]); b.box('col', '#7d8594', [x, 1.1, 0.1], [WC.w - 0.2, 2.0, 0.04]); b.box('col', '#c9ced9', [x + 0.45, 1.0, 0.14], [0.06, 0.3, 0.05]); b.box('col', '#3a3f4e', [x, 2.28, 0.08], [WC.w + 0.3, 0.16, 0.16]); }
    // ---- Heathrow passport control: booth with glass, queue posts, desk ----
    { const [x, , z] = BOOTH; b.box('col', '#e9edf5', [x, BOOTH_H / 2, z], [BOOTH_W, BOOTH_H, BOOTH_D]); b.box('col', '#2d4c7a', [x, BOOTH_H / 2, z + BOOTH_D / 2 + 0.005], [BOOTH_W, BOOTH_H, 0.02]); b.box('col', '#3a3f4e', [x, BOOTH_H + 0.03, z], [BOOTH_W + 0.1, 0.06, BOOTH_D + 0.1]);
      for (const e of [-1, 1]) b.box('col', '#3a3f4e', [x + e * (BOOTH_W / 2 - 0.05), BOOTH_H + 0.55, z + BOOTH_D / 2 - 0.05], [0.06, 1.1, 0.06]);
      b.box('col', '#2a2f3a', [x - 0.9, BOOTH_H + 0.2, z - 0.1], [0.5, 0.32, 0.05]);
      for (let i = 0; i < 4; i++) { const px = 29.6 + i * 2.4; b.add('col', CYL, '#3a3f4e', [px, 0.5, 8.6], [0.05, 1.0, 0.05]); b.add('col', CYL, '#9aa1ad', [px, 0.04, 8.6], [0.2, 0.08, 0.2]); }
      b.box('col', '#c8202a', [31.7, 0.85, 8.6], [2.4, 0.05, 0.02]); b.box('col', '#c8202a', [34.1, 0.85, 8.6], [2.4, 0.05, 0.02]); b.box('col', '#c8202a', [36.5, 0.85, 8.6], [2.4, 0.05, 0.02]); }
    // ---- materials ----
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), floor: lookToon({map: paintFloor(), vertexColors: true}), wall: lookToon({map: paintWall(), vertexColors: true}), tarmac: lookToon({map: paintTarmac(), vertexColors: true}),
    };
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k]);
      m.castShadow = !['floor', 'tarmac'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    // ---- glass tint (very light, no depth write) ----
    for (const w of WINDOWS) { const m = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({color: '#bfe0f5', transparent: true, opacity: 0.12, depthWrite: false, fog: false})); m.position.set((w.x0 + w.x1) / 2, (WIN_Y0 + WIN_Y1) / 2, -0.02); m.scale.set(w.x1 - w.x0, WIN_Y1 - WIN_Y0, 1); m.renderOrder = 2; meshes.push(m); }
    // ---- painted signs / cards on the walls ----
    const q = (t: THREE.Texture, p: V3, s: [number, number], r: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(PLANE, lookToon({map: t, transparent: false})); m.position.set(...p); m.scale.set(s[0], s[1], 1); m.rotation.set(...r); m.receiveShadow = true; meshes.push(m); };
    q(signTex('TERMINAL 1', '#2f6fb0', '#ffffff', 224), [-4, 6.0, 0.04], [6.4, 1.1]);
    q(signTex('DEPARTURES', '#f2c23a', INK), [-28, 6.0, 0.04], [6.4, 0.95]);
    q(signTex('CHECK-IN', '#2f6fb0', '#ffffff', 160), [-29.8, 2.7, 1.1], [3.4, 0.6]);
    q(card('board', 1024, 640, (g, w, h) => { g.fillStyle = '#0c1424'; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = '#3a3f4e'; g.strokeRect(6, 6, w - 12, h - 12); g.textAlign = 'left'; g.fillStyle = '#f2c23a'; g.font = `900 54px ${FONT}`; g.fillText('DEPARTURES', 40, 62);
      const rows = [['07:40', 'LONDON', 'ON TIME'], ['08:05', 'ROME', 'BOARDING'], ['08:30', 'NEW YORK', 'ON TIME'], ['09:10', 'MADRID', 'DELAYED'], ['09:45', 'TEHRAN', 'GATE 12'], ['10:20', 'BERLIN', 'ON TIME']];
      rows.forEach((r, i) => { g.fillStyle = i === 0 ? '#ffffff' : '#9ec8f0'; g.font = `900 46px ${FONT}`; g.fillText(r[0], 40, 150 + i * 78); g.fillText(r[1], 250, 150 + i * 78); g.fillStyle = r[2] === 'DELAYED' ? '#ff7a5a' : '#7ae09a'; g.fillText(r[2], 640, 150 + i * 78); }); }), [-20.4, 3.2, 0.04], [3.4, 2.1]);
    q(signTex('NEWS', '#f4efe2', '#2f6a5a', 160), [(KIOSK.x0 + KIOSK.x1) / 2, 2.5, 2.06], [2.7, 0.3]);
    q(signTex('BURGERS', '#c8202a', '#ffe27a', 256), [COUNTER[0], 4.95, 0.04], [7.4, 1.3]);
    q(card('menu', 1024, 256, (g, w, h) => { g.fillStyle = '#2a2f3a'; g.fillRect(0, 0, w, h); g.lineWidth = 8; g.strokeStyle = '#ffe27a'; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#ffe27a'; g.textAlign = 'left'; g.font = `900 64px ${FONT}`; g.fillText('BURGER     FRIES     COLA', 60, 100); g.fillStyle = '#ffffff'; g.font = `900 54px ${FONT}`; g.fillText('MENU  1  2  3  4  5  6', 60, 190); }), [COUNTER[0], 2.4, COUNTER[2] - 0.47], [6.8, 0.7]);
    q(signTex('WC', '#2f6fb0', '#ffffff', 192), [WC.x, 2.75, 0.04], [1.5, 0.55]);
    q(signTex('LONDON HEATHROW', '#ffffff', '#2d4c7a', 224), [33.7, 6.0, 0.04], [9.4, 1.0]);
    q(signTex('PASSPORT CONTROL', '#f2c23a', INK, 192), [BOOTH[0], 4.3, 0.04], [6.6, 0.8]);
    q(signTex('PASSPORT CONTROL', '#f2c23a', INK, 160), [BOOTH[0], 2.7, BOOTH[2] - 0.2], [2.4, 0.3]);
    // ---- sky + cap + far ground (visible through the glass) ----
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: paintSky(), side: THREE.BackSide, fog: false})); sky.position.set(0, 55, 10); meshes.push(sky);
    (sky.material as THREE.MeshBasicMaterial).map!.repeat.set(2, 1);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10); meshes.push(cap);
    return meshes;
  }, []);
  return <group>{out.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

// ---------------- the jet outside the glass (side view, painted once) ----------------
const planeTex = () => card('jet', 1024, 320, (g, w, h) => {
  g.fillStyle = INK; g.beginPath(); g.ellipse(500, 170, 470, 60, 0, 0, 7); g.fill();
  g.fillStyle = '#f4f6fa'; g.beginPath(); g.ellipse(500, 168, 456, 50, 0, 0, 7); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(870, 150); g.lineTo(990, 20); g.lineTo(1020, 20); g.lineTo(960, 160); g.closePath(); g.fill();
  g.fillStyle = '#2f6fb0'; g.beginPath(); g.moveTo(878, 148); g.lineTo(982, 30); g.lineTo(1006, 30); g.lineTo(952, 156); g.closePath(); g.fill();
  g.fillStyle = INK; g.beginPath(); g.moveTo(420, 190); g.lineTo(640, 190); g.lineTo(520, 300); g.lineTo(470, 300); g.closePath(); g.fill();
  g.fillStyle = '#c9d0dc'; g.beginPath(); g.moveTo(430, 192); g.lineTo(628, 192); g.lineTo(522, 288); g.lineTo(478, 288); g.closePath(); g.fill();
  g.fillStyle = INK; g.fillRect(380, 196, 110, 38); g.fillStyle = '#8e949e'; g.fillRect(386, 200, 98, 30);
  g.fillStyle = '#2f6fb0'; g.fillRect(70, 178, 800, 14);
  g.fillStyle = INK; for (let i = 0; i < 22; i++) { g.beginPath(); g.ellipse(190 + i * 28, 140, 7, 9, 0, 0, 7); g.fill(); }
  g.beginPath(); g.ellipse(112, 130, 42, 20, -0.15, 0, 7); g.fill();
});

// ---------------- dynamic props (driven by the story's stage fx) ----------------
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, alpha = false) => { let m = MAT.get(key); if (!m) { m = lookToon({map: t, transparent: alpha, alphaTest: alpha ? 0.4 : 0, side: THREE.DoubleSide}); MAT.set(key, m); } return m; };
const cm = (c: string) => { let m = MAT.get('c' + c); if (!m) { m = lookToon({color: c}); MAT.set('c' + c, m); } return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const Bx: React.FC<{c: string; p: V3; s: V3; r?: V3}> = ({c, p, s, r = [0, 0, 0]}) => <mesh geometry={BOX} material={cm(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;

/** one story prop: k = which, p = centre, s = scale, r = z-roll (rad), t = pop 0..1, txt = extra text */
export type Item = {k: 'papers' | 'rejected' | 'permit' | 'cheque' | 'clap' | 'news' | 'voucher' | 'year' | 'banner' | 'case' | 'journal' | 'flower' | 'sign' | 'tag' | 'pie' | 'brain' | 'clock' | 'polaroid' | 'phone' | 'sun' | 'hand' | 'tire' | 'vessel' | 'drops' | 'bolt' | 'headcut' | 'cone' | 'cup' | 'star'; p: V3; s?: number; r?: number; t?: number; txt?: string; bg?: string; fg?: string};
export type AirFx = {plane?: number; items?: Item[]};

const ItemView: React.FC<{it: Item}> = ({it}) => {
  const sc = pop(it.t ?? 1) * (it.s ?? 1), roll: V3 = [0, 0, it.r ?? 0];
  switch (it.k) {
    case 'papers': return <Q m={tm(paperTex('refugee', 'REFUGEE PAPERS', ['NAME: M. KARIMI', 'STATUS: REFUGEE', 'VALID: YES'], {bg: '#f1e9d2'}), 'refugee')} p={it.p} s={[0.5, 0.62]} r={roll} sc={sc} />;
    case 'rejected': return <Q m={tm(paperTex('rejected', 'NO PAPERS', ['NAME: M. KARIMI', 'STATUS: ??', 'VALID: ??'], {stamp: 'REJECTED'}), 'rejected')} p={it.p} s={[0.5, 0.62]} r={roll} sc={sc} />;
    case 'permit': return <Q m={tm(paperTex('permit', 'RESIDENCY PERMIT', ['NAME: M. KARIMI NASSERI', 'COUNTRY: FRANCE', 'YEAR: 1999'], {stamp: 'APPROVED', stampCol: '#0a5a22', bg: '#eaf4e0'}), 'permit')} p={it.p} s={[0.55, 0.68]} r={roll} sc={sc} />;
    case 'cheque': return <Q m={tm(card('cheque', 1024, 420, (g, w, h) => { g.fillStyle = '#eaf4e0'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = '#2e5a3a'; g.strokeRect(12, 12, w - 24, h - 24); g.fillStyle = '#2e5a3a'; g.textAlign = 'left'; g.font = `900 52px ${FONT}`; g.fillText('PAY TO: MEHRAN', 50, 90);
      g.font = `900 140px ${FONT}`; g.fillText('$250,000', 50, 230); g.font = `italic 900 54px ${FONT}`; g.fillStyle = '#1f3b8a'; g.fillText('The Studio', 600, 350); g.fillStyle = INK; g.fillRect(560, 372, 400, 4); }), 'cheque')} p={it.p} s={[1.5, 0.62]} r={roll} sc={sc} />;
    case 'clap': return <group position={it.p} rotation={roll} scale={sc}>
      <Q m={tm(card('clap', 768, 512, (g, w, h) => { g.fillStyle = '#16161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 120); g.fillStyle = '#16161c'; for (let x = -60; x < w; x += 150) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 75, 0); g.lineTo(x + 15, 120); g.lineTo(x - 60, 120); g.closePath(); g.fill(); }
        g.fillStyle = '#ffffff'; g.textAlign = 'center'; fit(g, 'THE TERMINAL', w - 80, 96); g.fillText('THE TERMINAL', w / 2, 230); g.font = `900 50px ${FONT}`; g.fillText('SCENE 1    TAKE 1', w / 2, 350); g.fillText('ACTION!', w / 2, 440); g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.strokeRect(5, 5, w - 10, h - 10); }), 'clap')} p={[0, 0, 0]} s={[1.05, 0.7]} /></group>;
    case 'news': return <Q m={tm(card('news', 512, 640, (g, w, h) => { g.fillStyle = '#e9e4d6'; g.fillRect(0, 0, w, h); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6); g.fillStyle = INK; fit(g, 'DAILY NEWS', w - 50, 70); g.fillText('DAILY NEWS', w / 2, 56); g.fillRect(30, 96, w - 60, 5);
      g.fillStyle = '#9a9aa6'; g.fillRect(30, 120, 210, 150); g.fillStyle = INK; for (let y = 130; y < 270; y += 22) g.fillRect(256, y, 226, 9); for (let y = 300; y < h - 30; y += 24) g.fillRect(30, y, w - 60, 9); }), 'news')} p={it.p} s={[0.42, 0.52]} r={roll} sc={sc} />;
    case 'voucher': return <Q m={tm(card('voucher', 512, 256, (g, w, h) => { g.fillStyle = '#ffe27a'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.setLineDash([22, 14]); g.strokeStyle = '#c8202a'; g.strokeRect(14, 14, w - 28, h - 28); g.setLineDash([]); g.fillStyle = '#c8202a'; fit(g, 'MEAL VOUCHER', w - 70, 74); g.fillText('MEAL VOUCHER', w / 2, 100); g.fillStyle = INK; g.font = `900 56px ${FONT}`; g.fillText('FREE', w / 2, 188); }), 'voucher')} p={it.p} s={[0.5, 0.25]} r={roll} sc={sc} />;
    case 'year': return <Q m={tm(card('year:' + (it.txt ?? ''), 512, 384, (g, w, h) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8432a'; g.fillRect(0, 0, w, 90); g.fillStyle = INK; fit(g, it.txt ?? '', w - 40, 190); g.fillText(it.txt ?? '', w / 2, 250); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#3a3a40'; for (const x of [130, 382]) { g.beginPath(); g.arc(x, 20, 11, 0, 7); g.fill(); } }), 'year' + it.txt)} p={it.p} s={[1.5, 1.1]} r={roll} sc={sc} />;
    case 'banner': return <Q m={tm(signTex(it.txt ?? '', it.bg ?? '#c8202a', it.fg ?? '#ffffff', 192), 'banner' + it.txt + it.bg)} p={it.p} s={[2.8, 0.52]} r={roll} sc={sc} />;
    case 'sign': return <Q m={tm(card('nosign:' + (it.txt ?? ''), 640, 400, (g, w, h) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h); g.lineWidth = 18; g.strokeStyle = '#c8202a'; g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#c8202a'; g.beginPath(); g.arc(w / 2, 140, 74, 0, 7); g.fill(); g.fillStyle = '#fbf3e0'; g.fillRect(w / 2 - 54, 128, 108, 24); g.fillStyle = INK; fit(g, it.txt ?? '', w - 80, 92); g.fillText(it.txt ?? '', w / 2, 300); }), 'nosign' + it.txt)} p={it.p} s={[0.9, 0.56]} r={roll} sc={sc} />;
    case 'tag': return <Q m={tm(signTex(it.txt ?? '', it.bg ?? '#ffffff', it.fg ?? INK, 160), 'tag' + it.txt + it.bg)} p={it.p} s={[1.1, 0.17]} r={roll} sc={sc} />;
    case 'case': return <group position={it.p} rotation={roll} scale={sc}>
      <Bx c={'#7a4a2a'} p={[0, 0, 0]} s={[0.5, 0.34, 0.14]} /><Bx c={'#5a3420'} p={[0, 0.2, 0]} s={[0.16, 0.05, 0.05]} /><Bx c={'#e9b64a'} p={[0, 0.06, 0.075]} s={[0.1, 0.05, 0.01]} />
    </group>;
    case 'journal': return <group position={it.p} rotation={roll} scale={sc}>
      <Bx c={'#2a5f9a'} p={[0, 0, 0]} s={[0.22, 0.3, 0.05]} /><Bx c={'#f4efe2'} p={[0.012, 0, 0.0]} s={[0.2, 0.28, 0.054]} />
      <Q m={tm(card('journal', 256, 320, (g, w, h) => { g.fillStyle = '#2a5f9a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2b234'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = '#fbf3e0'; fit(g, 'JOURNAL', w - 50, 54); g.fillText('JOURNAL', w / 2, h / 2); }), 'journal')} p={[0, 0, 0.03]} s={[0.21, 0.29]} />
    </group>;
    case 'pie': { const pc = parseFloat(it.txt ?? '20'); return <Q m={tm(card('pie' + pc, 512, 512, (g, w, h) => { g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(w / 2, h / 2, 236, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
      g.fillStyle = '#cfd8e8'; g.beginPath(); g.arc(w / 2, h / 2, 214, 0, 7); g.fill(); g.fillStyle = '#e8483a'; g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, 214, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, pc / 100)); g.closePath(); g.fill();
      g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, h / 2, 110, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; fit(g, pc + '%', 190, 100); g.fillText(pc + '%', w / 2, h / 2 + 4); }), 'pie' + pc, true)} p={it.p} s={[0.9, 0.9]} r={roll} sc={sc} />; }
    case 'brain': return <Q m={tm(card('brain', 512, 448, (g, w, h) => { g.lineWidth = 14; g.strokeStyle = INK; g.fillStyle = '#f7a8c0';
      for (const [cx, cy, rx, ry] of [[170, 190, 140, 130], [330, 190, 140, 130], [250, 290, 150, 100], [250, 140, 120, 90]]) { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill(); }
      for (const [cx, cy, rx, ry] of [[170, 190, 140, 130], [330, 190, 140, 130], [250, 290, 150, 100]]) { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.stroke(); }
      g.lineWidth = 9; g.strokeStyle = '#c4527a'; g.lineCap = 'round'; for (const pts of [[[120, 150], [170, 200], [140, 250]], [[250, 90], [240, 190], [260, 300]], [[330, 140], [380, 200], [340, 260]], [[190, 300], [250, 330], [320, 300]]]) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.stroke(); }
      g.fillStyle = '#e8c0a0'; g.fillRect(235, 380, 30, 50); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(235, 380, 30, 50); }), 'brain', true)} p={it.p} s={[1.0, 0.88]} r={roll} sc={sc} />;
    case 'clock': return <Q m={tm(card('clock' + (it.txt ?? ''), 512, 512, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, h / 2, 236, 0, 7); g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
      g.lineWidth = 10; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * 196, h / 2 - Math.cos(a) * 196); g.lineTo(w / 2 + Math.sin(a) * 224, h / 2 - Math.cos(a) * 224); g.stroke(); }
      g.lineCap = 'round'; g.lineWidth = 18; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + 90, h / 2 - 60); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 - 20, h / 2 - 170); g.stroke(); g.fillStyle = '#e8483a'; g.beginPath(); g.arc(w / 2, h / 2, 18, 0, 7); g.fill(); }), 'clock' + (it.txt ?? ''), true)} p={it.p} s={[0.8, 0.8]} r={roll} sc={sc} />;
    case 'polaroid': return <Q m={tm(card('pol:' + (it.txt ?? ''), 384, 448, (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8); const k = it.txt ?? 'empty';
      g.fillStyle = k === 'empty' ? '#c9ccd6' : k === 'school' || k === 'fish' ? '#9ad0f0' : k === 'bike' || k === 'sponge' ? '#f6d780' : k === 'rock' ? '#cdbfa8' : '#a8dfb0'; g.fillRect(28, 28, w - 56, w - 56); g.strokeRect(28, 28, w - 56, w - 56); g.lineWidth = 10; g.lineCap = 'round';
      if (k === 'school') { g.fillStyle = '#c8432a'; g.fillRect(90, 150, 204, 120); g.strokeRect(90, 150, 204, 120); g.beginPath(); g.moveTo(80, 150); g.lineTo(192, 80); g.lineTo(304, 150); g.closePath(); g.fillStyle = '#8a3a2a'; g.fill(); g.stroke(); g.fillStyle = '#fbf3e0'; g.fillRect(165, 200, 54, 70); g.strokeRect(165, 200, 54, 70); }
      else if (k === 'bike') { g.beginPath(); g.arc(120, 250, 52, 0, 7); g.stroke(); g.beginPath(); g.arc(264, 250, 52, 0, 7); g.stroke(); g.beginPath(); g.moveTo(120, 250); g.lineTo(180, 170); g.lineTo(264, 250); g.moveTo(180, 170); g.lineTo(230, 170); g.stroke(); }
      else if (k === 'place') { g.fillStyle = '#e8483a'; g.beginPath(); g.arc(192, 150, 62, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(140, 190); g.lineTo(192, 290); g.lineTo(244, 190); g.fill(); g.stroke(); g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(192, 150, 24, 0, 7); g.fill(); }
      else if (k === 'rock') { g.fillStyle = '#8e8a84'; g.beginPath(); g.moveTo(70, 270); g.lineTo(110, 160); g.lineTo(200, 120); g.lineTo(290, 170); g.lineTo(320, 270); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#6a6762'; g.beginPath(); g.moveTo(150, 200); g.lineTo(210, 160); g.lineTo(250, 230); g.closePath(); g.fill(); }
      else if (k === 'branch') { g.strokeStyle = '#6a4a2a'; g.lineWidth = 22; g.beginPath(); g.moveTo(70, 290); g.lineTo(200, 190); g.lineTo(320, 110); g.stroke(); g.lineWidth = 14; g.beginPath(); g.moveTo(160, 220); g.lineTo(130, 130); g.moveTo(240, 160); g.lineTo(290, 220); g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(70, 290); g.lineTo(200, 190); g.lineTo(320, 110); g.stroke(); }
      else if (k === 'fish') { g.fillStyle = '#f08a3a'; g.beginPath(); g.ellipse(180, 190, 100, 54, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(270, 190); g.lineTo(340, 140); g.lineTo(340, 240); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(130, 178, 14, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(130, 178, 6, 0, 7); g.fill(); }
      else if (k === 'sponge') { g.fillStyle = '#f2d24a'; g.fillRect(80, 130, 224, 150); g.strokeRect(80, 130, 224, 150); g.fillStyle = '#c9a82a'; for (const [x, y] of [[120, 170], [200, 200], [250, 160], [150, 240], [260, 240]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); } }
      else { g.fillStyle = '#8e949e'; g.textAlign = 'center'; g.font = `900 150px ${FONT}`; g.fillText('?', 192, 190); }
      g.fillStyle = INK; g.textAlign = 'center'; fit(g, (it.bg ?? '').toUpperCase(), w - 50, 46); g.fillText((it.bg ?? '').toUpperCase(), w / 2, h - 42); }), 'pol' + it.txt + it.bg)} p={it.p} s={[0.6, 0.7]} r={roll} sc={sc} />;
    case 'phone': return <Q m={tm(card('phone', 384, 640, (g, w, h) => { g.fillStyle = '#16161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f6fb'; g.fillRect(18, 38, w - 36, h - 76);
      const cols = ['#e8483a', '#f2b234', '#2f6fb0', '#3f8a4a', '#8a3a5a']; for (let i = 0; i < 4; i++) { const y = 56 + i * 140; g.fillStyle = cols[i]; g.fillRect(32, y, w - 64, 78); g.fillStyle = '#9aa1ad'; g.fillRect(32, y + 88, w - 64, 14); g.fillRect(32, y + 110, (w - 64) * 0.6, 12); }
      g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8); }), 'phone')} p={it.p} s={[0.5, 0.8]} r={roll} sc={sc} />;
    case 'sun': return <Q m={tm(card('sun', 512, 512, (g, w, h) => { g.strokeStyle = '#f2b234'; g.lineWidth = 22; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * 170, h / 2 - Math.cos(a) * 170); g.lineTo(w / 2 + Math.sin(a) * 236, h / 2 - Math.cos(a) * 236); g.stroke(); }
      g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(w / 2, h / 2, 140, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); }), 'sun', true)} p={it.p} s={[1.3, 1.3]} r={roll} sc={sc} />;
    case 'hand': { const wr = it.txt === 'wrinkled'; return <Q m={tm(card('hand' + (it.txt ?? ''), 384, 448, (g, w, h) => { g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#f2c9a0';
      const rr = (x: number, y: number, ww: number, hh: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + hh, r); g.arcTo(x + ww, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.closePath(); g.fill(); g.stroke(); };
      rr(70, 220, 250, 200, 60); rr(72, 70, 54, 200, 27); rr(138, 30, 56, 230, 28); rr(206, 50, 56, 220, 28); rr(272, 90, 52, 180, 26); g.save(); g.translate(60, 300); g.rotate(-0.7); rr(0, 0, 54, 130, 27); g.restore();
      g.lineWidth = 9; g.strokeStyle = wr ? '#7a4a2a' : 'rgba(0,0,0,0)'; if (wr) for (const x of [99, 166, 234, 298]) for (let y = 62; y < 250; y += 22) { g.beginPath(); g.moveTo(x - 22, y); g.quadraticCurveTo(x - 8, y + 14, x, y); g.quadraticCurveTo(x + 8, y - 14, x + 22, y); g.stroke(); } }), 'hand' + (it.txt ?? ''), true)} p={it.p} s={[0.7, 0.82]} r={roll} sc={sc} />; }
    case 'tire': { const tr = it.txt === 'tread'; return <Q m={tm(card('tire' + (it.txt ?? ''), 512, 512, (g, w, h) => { g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(w / 2, h / 2, 236, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
      if (tr) { g.strokeStyle = '#55555e'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 28; i++) { const a = i * Math.PI * 2 / 28; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 206, h / 2 + Math.sin(a) * 206); g.lineTo(w / 2 + Math.cos(a + 0.18) * 236, h / 2 + Math.sin(a + 0.18) * 236); g.stroke(); } g.lineWidth = 8; g.beginPath(); g.arc(w / 2, h / 2, 190, 0, 7); g.stroke(); }
      g.fillStyle = '#c9ced9'; g.beginPath(); g.arc(w / 2, h / 2, 150, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#8e949e'; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; g.beginPath(); g.arc(w / 2 + Math.cos(a) * 80, h / 2 + Math.sin(a) * 80, 18, 0, 7); g.fill(); } g.beginPath(); g.arc(w / 2, h / 2, 30, 0, 7); g.fill(); }), 'tire' + (it.txt ?? ''), true)} p={it.p} s={[0.85, 0.85]} r={roll} sc={sc} />; }
    case 'vessel': { const nr = it.txt === 'narrow'; return <Q m={tm(card('vessel' + (it.txt ?? ''), 640, 320, (g, w, h) => { g.fillStyle = '#f2c9a0'; g.fillRect(0, 0, w, 120); g.fillStyle = '#e8b27e'; g.fillRect(0, 120, w, h - 120); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, w - 10, h - 10);
      const th = nr ? 56 : 140, cy = 220; g.fillStyle = '#c8202a'; g.fillRect(30, cy - th / 2, w - 60, th); g.strokeRect(30, cy - th / 2, w - 60, th); g.fillStyle = '#ff7a7a'; for (let x = 70; x < w - 40; x += 90) { g.beginPath(); g.ellipse(x, cy, 20, nr ? 14 : 26, 0, 0, 7); g.fill(); }
      g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 44px ${FONT}`; g.fillText('SKIN', w / 2, 66); }), 'vessel' + (it.txt ?? ''))} p={it.p} s={[1.2, 0.6]} r={roll} sc={sc} />; }
    case 'drops': return <Q m={tm(card('drops', 384, 384, (g, w, h) => { g.lineWidth = 10; g.strokeStyle = INK; g.fillStyle = '#4aa8f0'; for (const [x, y, s2] of [[120, 120, 1], [250, 90, 0.8], [190, 250, 1.2]] as [number, number, number][]) { g.beginPath(); g.moveTo(x, y - 70 * s2); g.quadraticCurveTo(x + 60 * s2, y + 10 * s2, x, y + 50 * s2); g.quadraticCurveTo(x - 60 * s2, y + 10 * s2, x, y - 70 * s2); g.fill(); g.stroke(); } }), 'drops', true)} p={it.p} s={[0.6, 0.6]} r={roll} sc={sc} />;
    case 'bolt': return <Q m={tm(card('bolt', 256, 384, (g, w, h) => { g.fillStyle = '#ffd84a'; g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = 'round'; g.beginPath(); g.moveTo(150, 20); g.lineTo(40, 210); g.lineTo(120, 210); g.lineTo(90, 364); g.lineTo(220, 150); g.lineTo(140, 150); g.closePath(); g.fill(); g.stroke(); }), 'bolt', true)} p={it.p} s={[0.4, 0.6]} r={roll} sc={sc} />;
    case 'headcut': { const st = it.txt ?? 'normal'; return <Q m={tm(card('headcut:' + st, 640, 640, (g, w, h) => { g.lineJoin = 'round'; g.lineCap = 'round';
      // head (profile facing right): cranium + face + nose, mouth cut-away
      g.fillStyle = '#f2c9a0'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(290, 235, 200, 175, 0, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(330, 300); g.lineTo(500, 300); g.lineTo(530, 345); g.lineTo(498, 360); g.lineTo(510, 470); g.quadraticCurveTo(470, 520, 380, 510); g.lineTo(250, 480); g.lineTo(230, 330); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#f2c9a0'; g.fillRect(300, 280, 100, 40);
      // brain
      g.fillStyle = '#f7a8c0'; g.lineWidth = 9; g.beginPath(); g.ellipse(285, 185, 140, 105, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#c4527a'; g.lineWidth = 7; for (const pts of [[[190, 160], [230, 200], [210, 235]], [[290, 100], [280, 190], [300, 250]], [[370, 150], [400, 200], [360, 240]], [[220, 120], [260, 140]]]) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) g.lineTo(q[0], q[1]); g.stroke(); }
      // mouth cavity + palate + tongue + teeth
      g.fillStyle = '#7a1f2a'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(340, 385); g.lineTo(486, 385); g.lineTo(486, 440); g.lineTo(340, 440); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#e8607a'; g.beginPath(); if (st === 'tongue') { g.moveTo(345, 438); g.quadraticCurveTo(410, 388, 482, 392); g.lineTo(482, 438); } else { g.moveTo(345, 438); g.quadraticCurveTo(400, 418, 470, 432); g.lineTo(470, 438); } g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffffff'; g.lineWidth = 6; for (const x of [490, 502]) { g.fillRect(x - 6, 388, 12, 22); g.strokeRect(x - 6, 388, 12, 22); }
      g.fillStyle = '#d98a6a'; g.fillRect(342, 372, 144, 14); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(342, 372, 144, 14);   // palate
      // blood vessels along the palate
      const th = st === 'cold' ? 3 : st === 'burst' || st === 'pain' ? 16 : st === 'tongue' ? 9 : 7; g.strokeStyle = st === 'cold' ? '#4a8fe0' : '#d8202a'; g.lineWidth = th; g.beginPath(); g.moveTo(350, 379); g.lineTo(482, 379); g.stroke();
      if (st === 'burst' || st === 'pain') { g.strokeStyle = '#ff9a8a'; g.lineWidth = 4; for (const x of [390, 430, 470]) { g.beginPath(); g.moveTo(x - 12, 366); g.lineTo(x, 358); g.lineTo(x + 12, 366); g.stroke(); } }
      if (st === 'cold') { g.fillStyle = '#bfe6ff'; g.strokeStyle = INK; g.lineWidth = 4; for (const [x, y] of [[372, 400], [420, 404], [462, 398]]) { g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 8, y); g.lineTo(x, y + 10); g.lineTo(x - 8, y); g.closePath(); g.fill(); g.stroke(); } }
      // trigeminal nerve: palate -> up the face -> forehead + temple
      if (st === 'nerve' || st === 'pain') { for (const [c, lw] of [[INK, 16], ['#ffd84a', 9]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(410, 372); g.lineTo(404, 330); g.quadraticCurveTo(400, 290, 372, 262); g.lineTo(352, 248); g.moveTo(372, 262); g.quadraticCurveTo(420, 230, 440, 160); g.moveTo(352, 248); g.quadraticCurveTo(300, 240, 250, 150); g.stroke(); } }
      if (st === 'pain') { const cx = 452, cy = 140; g.fillStyle = '#ff3b2f'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 26 : 62; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.fill(); }
      if (['cold', 'burst', 'pain', 'normal', 'tongue'].includes(st)) { const ix = 530, iy = 540, ir = 96, vt = st === 'cold' ? 12 : st === 'burst' || st === 'pain' ? 66 : 36;
        g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(446, 392); g.lineTo(ix - 60, iy - 70); g.stroke();
        g.save(); g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.clip(); g.fillStyle = '#f2c9a0'; g.fillRect(ix - ir, iy - ir, ir * 2, ir * 2); g.fillStyle = st === 'cold' ? '#4a8fe0' : '#d8202a'; g.fillRect(ix - ir, iy - vt / 2, ir * 2, vt);
        g.fillStyle = st === 'cold' ? '#a8d0ff' : '#ff8a8a'; for (const dx of [-60, -10, 40]) { g.beginPath(); g.ellipse(ix + dx, iy, 14, Math.max(4, vt * 0.32), 0, 0, 7); g.fill(); } g.restore();
        g.lineWidth = 11; g.strokeStyle = INK; g.beginPath(); g.arc(ix, iy, ir, 0, 7); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(ix + 66, iy + 70); g.lineTo(ix + 100, iy + 104); g.stroke(); }
      if (st === 'tongue') { g.strokeStyle = '#2e7a4a'; g.lineWidth = 9; g.beginPath(); g.moveTo(430, 470); g.lineTo(430, 405); g.moveTo(414, 420); g.lineTo(430, 402); g.lineTo(446, 420); g.stroke(); }
    }), 'headcut' + st, true)} p={it.p} s={[1.5, 1.5]} r={roll} sc={sc} />; }
    case 'cone': return <Q m={tm(card('cone', 384, 576, (g, w, h) => { g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK;
      g.fillStyle = '#e0a860'; g.beginPath(); g.moveTo(90, 270); g.lineTo(294, 270); g.lineTo(192, 548); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#a8742f'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(112 + i * 50, 275); g.lineTo(192 + (i - 1.5) * 20, 520); g.stroke(); g.beginPath(); g.moveTo(294 - i * 50, 275); g.lineTo(192 - (i - 1.5) * 20, 520); g.stroke(); }
      g.lineWidth = 12; g.strokeStyle = INK; for (const [y, c, r] of [[250, '#8a5a3a', 96], [180, '#ffffff', 90], [104, '#f7a8c0', 86]] as [number, string, number][]) { g.fillStyle = c; g.beginPath(); g.arc(192, y, r, 0, 7); g.fill(); g.stroke(); }
      g.fillStyle = '#f7a8c0'; g.beginPath(); g.moveTo(130, 262); g.quadraticCurveTo(126, 330, 148, 312); g.quadraticCurveTo(160, 290, 150, 262); g.fill(); g.fillStyle = '#e8483a'; g.beginPath(); g.arc(192, 30, 20, 0, 7); g.fill(); g.stroke(); }), 'cone', true)} p={it.p} s={[0.6, 0.9]} r={roll} sc={sc} />;
    case 'cup': return <Q m={tm(card('cup', 384, 576, (g, w, h) => { g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#e8483a'; g.beginPath(); g.moveTo(236, 20); g.lineTo(262, 20); g.lineTo(220, 250); g.lineTo(196, 250); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(120,200,255,.85)'; g.beginPath(); g.moveTo(70, 190); g.lineTo(314, 190); g.lineTo(276, 540); g.lineTo(108, 540); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(60, 190); g.lineTo(324, 190); g.lineTo(318, 220); g.lineTo(66, 220); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 6; for (const [x, y, r] of [[150, 300, 36], [226, 340, 34], [170, 420, 38], [240, 460, 30]] as [number, number, number][]) { g.fillRect(x - r, y - r, r * 2, r * 2); g.strokeRect(x - r, y - r, r * 2, r * 2); } }), 'cup', true)} p={it.p} s={[0.6, 0.9]} r={roll} sc={sc} />;
    case 'star': return <Q m={tm(card('star', 384, 384, (g, w, h) => { g.fillStyle = '#ff3b2f'; g.strokeStyle = INK; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, r = i % 2 ? 80 : 180; g.lineTo(192 + Math.cos(a) * r, 192 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(192, 192, 62, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; fit(g, it.txt ?? '!', 90, 110); g.fillText(it.txt ?? '!', 192, 200); }), 'star' + (it.txt ?? '!'), true)} p={it.p} s={[0.7, 0.7]} r={roll} sc={sc} />;
    case 'flower': return <group position={it.p} rotation={roll} scale={sc}>
      <mesh geometry={CYL} material={cm('#3f8a4a')} position={[0, 0.1, 0]} scale={[0.012, 0.2, 0.012]} />
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} geometry={SPH} material={cm('#ffffff')} position={[Math.cos(i * 1.2566) * 0.045, 0.22 + Math.sin(i * 1.2566) * 0.045, 0]} scale={0.04} />)}
      <mesh geometry={SPH} material={cm('#f2c23a')} position={[0, 0.22, 0.01]} scale={0.03} />
    </group>;
  }
  return null;
};

export const AirportProps: React.FC<{fx: AirFx; f: number}> = ({fx}) => {
  return (<>
    {/* departing jet on the apron, seen through the glass */}
    {fx.plane !== undefined && <Q m={tm(planeTex(), 'jet', true)} p={[fx.plane, 3.1, PLANE_Z]} s={[16, 5]} />}
    <Q m={tm(planeTex(), 'jet', true)} p={[-31, 2.9, -30]} s={[15, 4.7]} />
    {(fx.items ?? []).map((it, i) => <ItemView key={i} it={it} />)}
  </>);
};

/** cards only (no airport jet) - for stories set in other kits */
export const Cards: React.FC<{items: Item[]}> = ({items}) => <>{items.map((it, i) => <ItemView key={i} it={it} />)}</>;

/** shared helpers for the other scenery kits (park, pool) */
export {Build, BOX, PLANE, CYL, SPH, dark, paintSky, tex, cv, R, speck, card, signTex, tm, cm, INK, FONT};

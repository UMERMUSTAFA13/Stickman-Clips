// STAGE - "Wrinkle" (why fingers wrinkle in water): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {Item} from '../../engine/kits/airport/cdg';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; items: Item[]};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ez = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];
/** the story plays in front of a different shop than the grocery: everything is slid along the street by OFFX */
const OFFX = 0;
const Z = 7.4, CHX = -0.7, CX = 0.7;

export function stage(f: number): Stage {
  const sh = shotAt(f), lf = sh.lf, s0 = f - lf, P: PersonP[] = [], items: Item[] = [], K: CarP[] = [];
  const pop = (a: number, len = 9) => (f < a ? 0.0001 : Math.max(0.0001, k01(f, a, a + len)));
  const add = (it: Item, a: number) => { items.push({...it, t: pop(a)}); };
  const YOU = (x: number, list: Act, o: Partial<PersonP> = {}) => P.push({who: 'trav4', p: [x, 0, Z], ...seq(f, list), ...o});
  const SCI = (x: number, list: Act, o: Partial<PersonP> = {}) => P.push({who: 'official', p: [x, 0, Z], ...seq(f, list), ...o});
  const P3 = (x: number, y: number, z = 7.0): V3 => [x, y, z];
  const tag = (txt: string, a: number, bg = '#ffffff', fg = '#241726', y = 1.0, s = 2.0, x = CX) => add({k: 'tag', p: P3(x, y), txt, s, bg, fg}, a);
  switch (sh.name) {
    case 'hook': YOU(CHX, [[s0, 'present', 'surprised']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX, 1.7), txt: 'wrinkled', s: 1.3, r: 0.05}, w('hook', 'fingers')); add({k: 'drops', p: P3(CX + 0.9, 2.3), s: 0.9, r: 0.1}, w('hook', 'water') - 12); add({k: 'sign', p: P3(CX + 0.9, 2.3), txt: 'SOAKING', s: 0.9}, w('hook', 'water')); break;
    case 'grip': YOU(CHX, [[s0, 'idle', 'happy'], [w('grip', 'grip') - 6, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'brain', p: P3(CX - 0.4, 2.6), s: 0.8}, w('grip', 'nervous')); add({k: 'bolt', p: P3(CX + 0.1, 2.0), s: 0.8, r: 0.3}, w('grip', 'intentionally')); add({k: 'hand', p: P3(CX + 0.8, 1.6), txt: 'wrinkled', s: 1.0, r: -0.05}, w('grip', 'wrinkles')); tag('BETTER GRIP', w('grip', 'grip'), '#2e7a4a', '#ffffff', 0.9); break;
    case 'decades': YOU(CHX, [[s0, 'think', 'neutral']], {gaze: 'cam'}); add({k: 'year', p: P3(CX, 1.7), txt: 'DECADES', s: 1.0, r: 0.04}, w('decades', 'decades')); break;
    case 'sponge': YOU(CHX, [[s0, 'think', 'neutral']], {gaze: 'cam'}); add({k: 'polaroid', p: P3(CX, 1.9), txt: 'sponge', bg: 'WET SPONGE', r: 0.05, s: 1.3}, w('sponge', 'sponge') - 18); break;
    case 'swelling': { YOU(CHX, [[s0, 'idle', 'neutral']], {gaze: 'cam'}); const k = ez(k01(f, s0 + 6, s0 + 70)); items.push({k: 'hand', p: P3(CX, 1.7), txt: 'smooth', s: 0.9 + 0.5 * k, t: pop(s0)}); add({k: 'drops', p: P3(CX + 0.9, 2.5), s: 0.8, r: 0.1}, w('swelling', 'absorbed') - 10); tag('SWELLING UP?', w('swelling', 'swelling'), '#6a7e9c', '#ffffff', 0.9); break; }
    case 'scientists': SCI(CHX, [[s0, 'idle', 'neutral'], [w('scientists', 'prove') - 3, 'present', 'proud']], {gaze: 'cam'}); tag('SCIENTISTS', w('scientists', 'scientists'), '#2f6fb0', '#ffffff', 1.75, 1.5, CHX); add({k: 'sign', p: P3(CX + 0.2, 1.9), txt: 'WRONG', s: 1.1}, w('scientists', 'wrong')); tag('SOMETHING STRANGE', w('scientists', 'strange'), '#f2c23a', '#241726', 0.95); break;
    case 'nerve': YOU(CHX, [[s0, 'idle', 'worried']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX, 1.7), txt: 'smooth', s: 1.2}, w('nerve', 'nerve') - 12); add({k: 'bolt', p: P3(CX + 0.1, 2.5), s: 0.7, r: 0.3}, w('nerve', 'nerve')); add({k: 'sign', p: P3(CX + 0.1, 2.5), txt: 'DAMAGE', s: 0.9}, w('nerve', 'damage')); break;
    case 'never': YOU(CHX, [[s0, 'shrug', 'neutral']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX, 1.7), txt: 'smooth', s: 1.2}, s0 + 2); add({k: 'drops', p: P3(CX + 0.9, 2.4), s: 0.8}, w('never', 'water')); tag('NO WRINKLES', w('never', 'wrinkled'), '#c8202a', '#ffffff', 0.9); break;
    case 'soak': YOU(CHX, [[s0, 'idle', 'neutral']], {gaze: 'cam'}); items.push({k: 'clock', p: P3(CX, 2.0), s: 1.0, r: lf * 0.3, t: pop(s0 + 2)}); tag('NO MATTER HOW LONG', w('soak', 'long'), '#241726', '#ffffff', 0.95, 2.3); break;
    case 'meant': YOU(CHX, [[s0, 'think', 'neutral'], [w('meant', 'passive') - 4, 'cross', 'smug']], {gaze: 'cam'}); tag('NOT PASSIVE SWELLING', w('meant', 'passive'), '#c8202a', '#ffffff', 1.0, 2.4); add({k: 'sign', p: P3(CX, 2.2), txt: 'SWELLING', s: 1.2}, w('meant', 'swelling')); break;
    case 'active': YOU(CHX, [[s0, 'point', 'proud']], {gaze: 'cam'}); add({k: 'brain', p: P3(CX - 0.1, 2.4), s: 1.2}, w('active', 'brain') - 20); add({k: 'bolt', p: P3(CX + 0.1, 1.55), s: 0.8, r: 0.1}, w('active', 'signal')); tag('ACTIVE SIGNAL', w('active', 'active'), '#2e7a4a', '#ffffff', 0.85); break;
    case 'five': YOU(CHX, [[s0, 'idle', 'neutral']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX + 0.7, 1.5), txt: 'smooth', s: 0.9}, s0 + 2); items.push({k: 'clock', p: P3(CX - 0.1, 2.5), s: 0.7, r: lf * 0.2, t: pop(w('five', 'five') - 8)}); tag('5 MINUTES', w('five', 'five'), '#2f6fb0', '#ffffff', 0.9, 1.8); break;
    case 'vessels': { const nr = f >= w('vessels', 'narrow') - 4; YOU(CHX, [[s0, 'point', 'neutral']], {gaze: 'cam'}); items.push({k: 'vessel', p: P3(CX + 0.2, 2.0), txt: nr ? 'narrow' : 'wide', s: 1.5, t: pop(w('vessels', 'blood') - 12)}); tag('BLOOD VESSELS NARROW', w('vessels', 'narrow') - 6, '#c8202a', '#ffffff', 0.95, 2.3); break; }
    case 'shrink': YOU(CHX, [[s0, 'idle', 'neutral']], {gaze: 'cam'}); items.push({k: 'vessel', p: P3(CX + 0.2, 2.0), txt: 'narrow', s: 1.5, t: pop(s0)}); tag('VESSELS SHRINK', w('shrink', 'shrink'), '#c8202a', '#ffffff', 0.95, 2.0); break;
    case 'collapse': YOU(CHX, [[s0, 'idle', 'neutral'], [w('collapse', 'grooves') - 4, 'present', 'surprised']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX, 1.7), txt: 'wrinkled', s: 1.5, r: 0.04}, w('collapse', 'collapses') - 6); tag('GROOVES + RIDGES', w('collapse', 'grooves'), '#241726', '#ffffff', 0.9, 2.1); break;
    case 'why': YOU(CHX, [[s0, 'think', 'worried']], {gaze: 'cam'}); add({k: 'brain', p: P3(CX, 2.3), s: 1.2, r: -0.04}, s0 + 3); tag('WHY WOULD YOUR BODY DO THIS?', w('why', 'why'), '#f2c23a', '#241726', 1.0, 2.8); break;
    case 'tire': YOU(CHX, [[s0, 'point', 'happy']], {gaze: 'cam'}); add({k: 'tire', p: P3(CX, 1.8), txt: 'tread', s: 1.3, r: 0}, w('tire', 'tread') - 6); tag('CAR TIRE TREAD', w('tire', 'tire') - 6, '#241726', '#ffffff', 0.85, 2.0); break;
    case 'smooth': YOU(CHX, [[s0, 'shrug', 'worried']], {gaze: 'cam'}); items.push({k: 'tire', p: P3(CX, 1.8), txt: 'smooth', s: 1.3, t: pop(s0)}); add({k: 'drops', p: P3(CX + 0.1, 0.8), s: 0.7}, w('smooth', 'slip') - 6); tag('SMOOTH = SLIP', w('smooth', 'slip'), '#c8202a', '#ffffff', 0.7, 1.9); break;
    case 'treads': YOU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); items.push({k: 'tire', p: P3(CX, 1.8), txt: 'tread', s: 1.3, t: pop(s0)}); tag('DEEP TREAD', w('treads', 'deep'), '#2e7a4a', '#ffffff', 0.85, 1.8); break;
    case 'push': { YOU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); items.push({k: 'tire', p: P3(CX, 1.8), txt: 'tread', s: 1.3, r: lf * 0.05, t: pop(s0)}); const k = k01(f, w('push', 'push'), w('push', 'push') + 40); items.push({k: 'drops', p: P3(CX - 0.2 + 1.6 * k, 0.8 + 0.5 * k), s: 0.7, r: k, t: pop(w('push', 'push') - 3)}); tag('WATER OUT OF THE WAY', w('push', 'push'), '#2f6fb0', '#ffffff', 0.5, 2.3); break; }
    case 'fingertips': YOU(CHX, [[s0, 'present', 'proud']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX - 0.1, 1.9), txt: 'wrinkled', s: 1.0, r: 0.05}, w('fingertips', 'fingertips') - 8); add({k: 'tire', p: P3(CX + 1.0, 1.9), txt: 'tread', s: 0.8}, w('fingertips', 'same')); tag('SAME TRICK', w('fingertips', 'same'), '#2e7a4a', '#ffffff', 0.8, 1.7); add({k: 'drops', p: P3(CX + 0.4, 0.9), s: 0.6}, w('fingertips', 'channeling')); break;
    case 'rocks': YOU(CHX, [[s0, 'point', 'happy']], {gaze: 'cam'}); add({k: 'polaroid', p: P3(CX - 0.1, 1.9), txt: 'rock', bg: 'WET ROCKS', r: -0.07, s: 1.0}, w('rocks', 'rocks') - 6); add({k: 'polaroid', p: P3(CX + 1.0, 2.1), txt: 'branch', bg: 'BRANCHES', r: 0.07, s: 1.0}, w('rocks', 'branches') - 6); break;
    case 'fish': YOU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'polaroid', p: P3(CX, 1.9), txt: 'fish', bg: 'FISH!', r: 0.05, s: 1.3}, w('fish', 'fish') - 6); break;
    case 'dry': YOU(CHX, [[s0, 'idle', 'neutral']], {gaze: 'cam'}); items.push({k: 'vessel', p: P3(CX + 0.2, 2.0), txt: f >= w('dry', 'widen') - 4 ? 'wide' : 'narrow', s: 1.5, t: pop(s0)}); tag('HANDS DRY OFF', w('dry', 'dry'), '#2f6fb0', '#ffffff', 0.95, 2.0); break;
    case 'smooths': YOU(CHX, [[s0, 'idle', 'happy']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX, 1.7), txt: 'smooth', s: 1.3}, w('smooths', 'smooths') - 6); tag('BACK TO NORMAL', w('smooths', 'normal'), '#2e7a4a', '#ffffff', 0.85, 2.0); break;
    case 'bath': YOU(CHX, [[s0, 'idle', 'happy'], [w('bath', 'prunes') - 4, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'hand', p: P3(CX, 1.7), txt: 'wrinkled', s: 1.2, r: 0.06}, w('bath', 'fingers')); tag('PRUNES!', w('bath', 'prunes'), '#8a3a5a', '#ffffff', 0.85, 1.7); break;
    case 'remember': YOU(CHX, [[s0, 'point', 'smug']], {gaze: 'cam'}); tag('REMEMBER...', s0 + 3, '#241726', '#f2c23a', 1.8, 2.0, CHX); break;
    case 'brain': YOU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'brain', p: P3(CX, 2.2), s: 1.2}, w('brain', 'brain') - 6); add({k: 'bolt', p: P3(CX + 0.7, 2.3), s: 0.8, r: 0.3}, w('brain', 'activated') - 4); break;
    case 'tires': YOU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); items.push({k: 'sun', p: P3(2.4, 2.9, 6.0), s: 1.0, r: lf * 0.012, t: 1}); add({k: 'tire', p: P3(CX + 0.1, 1.8), txt: 'tread', s: 1.1}, w('tires', 'rain') - 6); add({k: 'hand', p: P3(CX + 0.1, 1.8), txt: 'wrinkled', s: 0.55, r: 0.05}, w('tires', 'rain') + 8); tag('BUILT-IN RAIN TIRES', w('tires', 'rain'), '#f2c23a', '#241726', 0.7, 2.4); break;
  }
  autoGaze(P, []);
  for (const p of P) { p.p = [p.p[0] + OFFX, p.p[1], p.p[2]]; if (Array.isArray(p.gaze)) p.gaze = [p.gaze[0] + OFFX, p.gaze[1], p.gaze[2]]; }
  for (const it of items) it.p = [it.p[0] + OFFX, it.p[1], it.p[2]];
  for (const c of K) c.p = [c.p[0] + OFFX, c.p[1], c.p[2]];
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length, items};
}

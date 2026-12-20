// STAGE - "Summer" (why time speeds up as we age): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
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
const Z = 7.4, CHX = -0.7, CX = 0.7;   // the sidewalk lane, where the character stands, where the cards float

export function stage(f: number): Stage {
  const sh = shotAt(f), lf = sh.lf, s0 = f - lf, P: PersonP[] = [], items: Item[] = [], K: CarP[] = [];
  /** a card/prop that pops at global frame `a` (hidden before) */
  const pop = (a: number, len = 9) => (f < a ? 0.0001 : Math.max(0.0001, k01(f, a, a + len)));
  const add = (it: Item, a: number) => { items.push({...it, t: pop(a)}); };
  const KID = (x: number, list: Act, o: Partial<PersonP> = {}) => P.push({who: 'kid', p: [x, 0, Z], ...seq(f, list), ...o});
  const ADU = (x: number, list: Act, o: Partial<PersonP> = {}) => P.push({who: 'trav2', p: [x, 0, Z], ...seq(f, list), ...o});
  const P3 = (x: number, y: number, z = 7.0): V3 => [x, y, z];
  switch (sh.name) {
    case 'hook': KID(CHX, [[s0, 'idle', 'happy'], [w('hook', 'vacation'), 'cheer', 'grin']], {gaze: 'cam'});
      items.push({k: 'sun', p: P3(2.6, 2.7, 6.0), s: 1.1, r: lf * 0.012, t: 1});
      add({k: 'tag', p: P3(0, 1.85), txt: 'SUMMER VACATION', s: 2.3, bg: '#ffffff', fg: '#241726'}, w('hook', 'summer'));
      add({k: 'year', p: P3(-2.1, 2.2), txt: 'AGE 10', s: 0.8, r: 0.06}, w('hook', '10')); break;
    case 'flies': ADU(CHX, [[s0, 'idle', 'neutral'], [w('flies', 'flies') - 4, 'slump', 'shock']], {gaze: 'cam'});
      items.push({k: 'clock', p: P3(CX + 0.4, 2.0), s: 1.0, r: lf * 0.4, t: pop(w('flies', 'year'))});
      add({k: 'tag', p: P3(0, 1.85), txt: '1 YEAR = A FEW WEEKS', s: 2.4, bg: '#241726', fg: '#ffffff'}, w('flies', 'weeks') - 6); break;
    case 'notimagine': ADU(CHX, [[s0, 'present', 'smug']], {gaze: 'cam'});
      add({k: 'tag', p: P3(0.3, 1.85), txt: "YOU'RE NOT IMAGINING IT", s: 2.6, bg: '#f2c23a', fg: '#241726'}, w('notimagine', 'imagining')); break;
    case 'scientists': P.push({who: 'official', p: [-1.1, 0, Z], ...seq(f, [[s0, 'idle', 'neutral'], [w('scientists', 'found') - 3, 'present', 'proud']]), gaze: [0.4, 1.2, Z]});
      ADU(1.2, [[s0, 'idle', 'neutral']], {gaze: [-1.1, 1.2, Z]});
      add({k: 'tag', p: P3(-1.1, 1.75), txt: 'SCIENTISTS', s: 1.4, bg: '#2f6fb0', fg: '#ffffff'}, w('scientists', 'scientists'));
      add({k: 'brain', p: P3(0.1, 2.5), s: 1.2, r: 0.05}, w('scientists', 'brain'));
      add({k: 'clock', p: P3(1.2, 2.2), s: 0.6, r: -0.1}, w('scientists', 'time')); break;
    case 'math': P.push({who: 'official', p: [CHX, 0, Z], ...seq(f, [[s0, 'point', 'proud']]), gaze: 'cam'});
      add({k: 'tag', p: P3(CX, 1.85), txt: 'SIMPLE MATH', s: 2.0, bg: '#ffffff', fg: '#241726'}, w('math', 'math')); break;
    case 'five': KID(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'});
      add({k: 'year', p: P3(CX, 1.7), txt: 'AGE 5', s: 0.9, r: 0.05}, w('five', '5')); break;
    case 'twenty': KID(CHX, [[s0, 'idle', 'happy'], [w('twenty', 'represents'), 'present', 'proud']], {gaze: 'cam'});
      add({k: 'pie', p: P3(CX + 0.2, 1.95), txt: '20', s: 1.2}, w('twenty', '20'));
      add({k: 'tag', p: P3(CX + 0.3, 0.95), txt: 'OF YOUR ENTIRE LIFE', s: 2.0, bg: '#fbf3e0', fg: '#241726'}, w('twenty', 'entire')); break;
    case 'thirty': ADU(CHX, [[s0, 'idle', 'neutral']], {gaze: 'cam'});
      add({k: 'year', p: P3(CX, 1.7), txt: 'AGE 30', s: 0.9, r: -0.05}, w('thirty', '30')); break;
    case 'three': ADU(CHX, [[s0, 'idle', 'neutral'], [w('three', 'just'), 'shrug', 'neutral']], {gaze: 'cam'});
      add({k: 'pie', p: P3(CX + 0.2, 1.95), txt: '3', s: 1.2}, w('three', '3'));
      add({k: 'tag', p: P3(CX + 0.3, 0.95), txt: 'OF YOUR LIFE', s: 1.7, bg: '#fbf3e0', fg: '#241726'}, w('three', 'life')); break;
    case 'prop': ADU(0, [[s0, 'think', 'neutral']], {gaze: 'cam'});
      add({k: 'pie', p: P3(-1.0, 2.0), txt: '20', s: 1.0}, s0); add({k: 'pie', p: P3(1.0, 2.0), txt: '3', s: 1.0}, s0 + 3); break;
    case 'shrinks': { ADU(0, [[s0, 'shrug', 'sad']], {gaze: 'cam'}); const k = ez(k01(f, w('shrinks', 'shrinks'), w('shrinks', 'shrinks') + 36));
      items.push({k: 'pie', p: P3(-1.0, 2.0), txt: '20', s: 1.0 - 0.45 * k, t: 1}); items.push({k: 'pie', p: P3(1.0, 2.0), txt: '3', s: 1.0 - 0.3 * k, t: 1});
      add({k: 'tag', p: P3(0, 1.0), txt: 'EACH YEAR SHRINKS', s: 2.2, bg: '#c8202a', fg: '#ffffff'}, w('shrinks', 'shrinks')); break; }
    case 'trick': ADU(CHX, [[s0, 'think', 'worried'], [w('trick', 'trick'), 'point', 'smug']], {gaze: 'cam'});
      add({k: 'brain', p: P3(CX, 2.2), s: 1.6, r: -0.04}, w('trick', 'brain') - 20);
      add({k: 'tag', p: P3(CX, 1.0), txt: 'PSYCHOLOGICAL TRICK', s: 2.4, bg: '#241726', fg: '#f2c23a'}, w('trick', 'psychological')); break;
    case 'clock': ADU(CHX, [[s0, 'shrug', 'neutral']], {gaze: 'cam'});
      add({k: 'clock', p: P3(CX, 2.0), s: 1.3, r: 0.03}, w('clock', 'time')); add({k: 'sign', p: P3(CX, 2.0), txt: 'CLOCK', s: 1.0}, w('clock', 'clock')); break;
    case 'memories': ADU(0, [[s0, 'think', 'happy'], [w('memories', 'memories'), 'present', 'proud']], {gaze: 'cam'});
      add({k: 'tag', p: P3(0, 2.8), txt: 'NEW MEMORIES', s: 2.2, bg: '#2e7a4a', fg: '#ffffff'}, w('memories', 'measures'));
      add({k: 'polaroid', p: P3(-1.2, 2.0), txt: 'school', bg: 'FIRST DAY', r: 0.1, s: 0.85}, w('memories', 'new')); add({k: 'polaroid', p: P3(0, 2.3), txt: 'bike', bg: 'BIKE', r: -0.05, s: 0.85}, w('memories', 'memories')); add({k: 'polaroid', p: P3(1.2, 2.0), txt: 'place', bg: 'NEW PLACE', r: 0.08, s: 0.85}, w('memories', 'records')); break;
    case 'young': KID(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); items.push({k: 'sun', p: P3(2.4, 2.6, 6.0), s: 1.0, r: lf * 0.012, t: 1}); break;
    case 'first': KID(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'tag', p: P3(CX, 1.7), txt: 'A FIRST!', s: 2.0, bg: '#f2c23a', fg: '#241726'}, w('first', 'first')); break;
    case 'school': KID(CHX, [[s0, 'idle', 'happy']], {gaze: 'cam'}); add({k: 'polaroid', p: P3(CX, 1.9), txt: 'school', bg: 'FIRST DAY', r: 0.06, s: 1.3}, w('school', 'school') - 6); break;
    case 'bike': KID(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'polaroid', p: P3(CX, 1.9), txt: 'bike', bg: 'LEARN TO RIDE', r: -0.06, s: 1.3}, w('bike', 'ride') - 8); break;
    case 'place': KID(CHX, [[s0, 'point', 'happy']], {gaze: 'cam'}); add({k: 'polaroid', p: P3(CX, 1.9), txt: 'place', bg: 'NEW PLACE', r: 0.05, s: 1.3}, w('place', 'new') - 6); break;
    case 'brandnew': KID(CHX, [[s0, 'idle', 'surprised'], [w('brandnew', 'brand'), 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'tag', p: P3(CX, 1.8), txt: 'BRAND NEW', s: 2.2, bg: '#c8432a', fg: '#ffffff'}, w('brandnew', 'brand')); break;
    case 'overtime': KID(CHX, [[s0, 'think', 'proud']], {gaze: 'cam'});
      items.push({k: 'brain', p: P3(CX, 2.2), s: 1.3 + 0.07 * Math.sin(lf * 0.5), t: pop(s0 + 3)});
      add({k: 'tag', p: P3(CX, 1.15), txt: 'OVERTIME', s: 2.0, bg: '#c8202a', fg: '#ffffff'}, w('overtime', 'overtime'));
      add({k: 'polaroid', p: P3(-0.2, 2.6, 6.8), txt: 'school', bg: '', r: 0.1, s: 0.6}, w('overtime', 'capture')); add({k: 'polaroid', p: P3(CX + 0.9, 2.6, 6.8), txt: 'bike', bg: '', r: -0.1, s: 0.6}, w('overtime', 'every')); add({k: 'polaroid', p: P3(CX, 3.0, 6.8), txt: 'place', bg: '', r: 0.04, s: 0.6}, w('overtime', 'detail')); break;
    case 'stretch': KID(CHX, [[s0, 'idle', 'happy']], {gaze: 'cam'});
      items.push({k: 'clock', p: P3(CX, 2.0), s: 0.8 + 0.8 * ez(k01(f, s0, s0 + 50)), r: 0, t: pop(s0 + 2)});
      add({k: 'tag', p: P3(CX, 0.95), txt: 'TIME STRETCHES', s: 2.2, bg: '#2f6fb0', fg: '#ffffff'}, w('stretch', 'stretching')); break;
    case 'adult': ADU(CHX, [[s0, 'idle', 'neutral'], [w('adult', 'routine') - 6, 'slump', 'sad']], {gaze: 'cam'}); add({k: 'tag', p: P3(CX, 1.8), txt: 'ROUTINE', s: 2.0, bg: '#6a7e9c', fg: '#ffffff'}, w('adult', 'routine')); break;
    case 'wake': ADU(CHX, [[s0, 'slump', 'tired']], {gaze: 'cam'}); items.push({k: 'clock', p: P3(CX, 1.9), s: 0.9, r: Math.sin(lf * 1.3) * 0.14, t: pop(s0)});
      add({k: 'tag', p: P3(CX, 1.05), txt: '7:00 AM', s: 1.6, bg: '#241726', fg: '#ffffff'}, w('wake', 'wake')); break;
    case 'commute': { const x = -4 + lf * 0.1; ADU(x, [[s0, 'walk', 'tired']], {dir: 1, pace: 1.2}); add({k: 'tag', p: P3(x + 0.3, 1.75), txt: 'SAME ROUTE', s: 2.0, bg: '#6a7e9c', fg: '#ffffff'}, w('commute', 'same')); break; }
    case 'work': ADU(CHX, [[s0, 'think', 'tired']], {gaze: [CX + 0.3, 1.0, 7.9]});
      items.push({k: 'phone', p: P3(CHX + 0.5, 0.95, 7.9), s: 0.9, r: -0.1, t: pop(s0 + 2)});
      add({k: 'tag', p: P3(CX + 0.3, 1.9), txt: 'SAME WORK', s: 1.9, bg: '#6a7e9c', fg: '#ffffff'}, w('work', 'work')); add({k: 'tag', p: P3(CX + 0.3, 1.35), txt: 'SAME FEEDS', s: 1.9, bg: '#8a3a5a', fg: '#ffffff'}, w('work', 'feeds')); break;
    case 'autopilot': ADU(CHX, [[s0, 'slump', 'tired']], {gaze: 'cam'});
      for (const [x, z, sd] of [[-2.8, 6.2, 1], [2.4, 6.2, 2], [3.4, 8.4, 3]] as [number, number, number][]) P.push({who: 'trav2', p: [x, 0, z], act: 'idle', expr: 'tired', bg: true, seed: sd});
      add({k: 'tag', p: P3(CX, 1.9), txt: 'AUTOPILOT', s: 2.0, bg: '#241726', fg: '#ffffff'}, w('autopilot', 'autopilot'));
      add({k: 'polaroid', p: P3(CX - 0.9, 2.6, 6.8), txt: 'empty', bg: 'SKIPPED', r: 0.1, s: 0.6}, w('autopilot', 'recording')); add({k: 'polaroid', p: P3(CX + 0.25, 2.9, 6.8), txt: 'empty', bg: 'SKIPPED', r: -0.06, s: 0.6}, w('autopilot', 'repetitive')); add({k: 'polaroid', p: P3(CX + 1.4, 2.6, 6.8), txt: 'empty', bg: 'SKIPPED', r: 0.08, s: 0.6}, w('autopilot', 'days'));
      add({k: 'tag', p: P3(CX, 1.2), txt: 'SAVING ENERGY', s: 2.0, bg: '#2e7a4a', fg: '#ffffff'}, w('autopilot', 'energy')); break;
    case 'lookback': ADU(CHX, [[s0, 'think', 'worried']], {gaze: 'cam'});
      add({k: 'polaroid', p: P3(CX - 0.4, 2.0), txt: 'empty', bg: 'ZERO', r: 0.08, s: 0.8}, w('lookback', 'month')); add({k: 'polaroid', p: P3(CX + 0.4, 2.2), txt: 'empty', bg: 'ZERO', r: -0.07, s: 0.8}, w('lookback', 'zero')); add({k: 'polaroid', p: P3(CX + 1.2, 2.0), txt: 'empty', bg: 'ZERO', r: 0.05, s: 0.8}, w('lookback', 'memories')); break;
    case 'nothing': ADU(CHX, [[s0, 'shrug', 'sad']], {gaze: 'cam'});
      add({k: 'polaroid', p: P3(CX, 1.95), txt: 'empty', bg: 'NOTHING', r: 0.03, s: 1.3}, w('nothing', 'nothing')); add({k: 'tag', p: P3(CX, 0.95), txt: 'NOTHING TO HOLD ON TO', s: 2.6, bg: '#241726', fg: '#ffffff'}, w('nothing', 'hold')); break;
    case 'vanished': { ADU(CHX, [[s0, 'slump', 'sad']], {gaze: 'cam'}); const va = w('vanished', 'vanished');
      for (let i = 0; i < 4; i++) { const k = ez(k01(f, va + i * 4, va + i * 4 + 44)); items.push({k: 'year', p: P3(-0.3 + i * 0.7, 1.7 + k * 2.2), txt: 'WEEK ' + (i + 1), s: Math.max(0.0001, 0.6 * (1 - k)), r: 0.1 * (i - 1.5) + k * 0.8, t: pop(w('vanished', 'weeks') - 2 + i * 3)}); } break; }
    case 'slow': ADU(CHX, [[s0, 'idle', 'happy']], {gaze: 'cam'}); items.push({k: 'clock', p: P3(CX, 2.0), s: 1.2, r: lf * 0.004, t: pop(s0 + 2)}); add({k: 'tag', p: P3(CX, 1.0), txt: 'SLOW TIME DOWN', s: 2.2, bg: '#f2c23a', fg: '#241726'}, w('slow', 'slow')); break;
    case 'break': ADU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); add({k: 'tag', p: P3(CX, 1.85), txt: 'BREAK YOUR ROUTINE', s: 2.4, bg: '#c8202a', fg: '#ffffff'}, w('break', 'break')); break;
    case 'learn': ADU(CHX, [[s0, 'present', 'proud']], {gaze: 'cam'});
      add({k: 'polaroid', p: P3(CX - 0.3, 1.9), txt: 'bike', bg: 'TRY SOMETHING', r: -0.06, s: 0.9}, w('learn', 'something')); add({k: 'polaroid', p: P3(CX + 0.9, 2.1), txt: 'place', bg: 'NEW', r: 0.07, s: 0.9}, w('learn', 'unfamiliar')); break;
    case 'give': ADU(CHX, [[s0, 'cheer', 'grin']], {gaze: 'cam'}); items.push({k: 'sun', p: P3(2.6, 3.0, 6.0), s: 1.1, r: lf * 0.012, t: 1});
      add({k: 'polaroid', p: P3(CX - 0.3, 1.9), txt: 'school', bg: 'NEW', r: 0.07, s: 0.8}, w('give', 'new')); add({k: 'polaroid', p: P3(CX + 0.6, 2.2), txt: 'bike', bg: 'GOOD', r: -0.06, s: 0.8}, w('give', 'memories')); add({k: 'polaroid', p: P3(CX + 1.5, 1.9), txt: 'place', bg: 'KEEP', r: 0.05, s: 0.8}, w('give', 'keeping')); break;
  }
  autoGaze(P, []);
  for (const p of P) { p.p = [p.p[0] + OFFX, p.p[1], p.p[2]]; if (Array.isArray(p.gaze)) p.gaze = [p.gaze[0] + OFFX, p.gaze[1], p.gaze[2]]; }
  for (const it of items) it.p = [it.p[0] + OFFX, it.p[1], it.p[2]];
  for (const c of K) c.p = [c.p[0] + OFFX, c.p[1], c.p[2]];
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length, items};
}

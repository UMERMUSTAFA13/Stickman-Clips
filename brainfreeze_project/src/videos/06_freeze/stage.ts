// STAGE - "Freeze" (why brain freeze happens): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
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
const Z = 7.4, CHX = -0.7, CX = 0.7;

export function stage(f: number): Stage {
  const sh = shotAt(f), lf = sh.lf, s0 = f - lf, P: PersonP[] = [], items: Item[] = [];
  const pop = (a: number, len = 9) => (f < a ? 0.0001 : Math.max(0.0001, k01(f, a, a + len)));
  const add = (it: Item, a: number) => { items.push({...it, t: pop(a)}); };
  const KID = (list: Act, o: Partial<PersonP> = {}) => P.push({who: 'trav3', p: [CHX, 0, Z], ...seq(f, list), ...o});
  const DOC = (list: Act, o: Partial<PersonP> = {}) => P.push({who: 'doctor', p: [CHX + 1.5, 0, Z], ...seq(f, list), ...o});
  const P3 = (x: number, y: number, z = 7.0): V3 => [x, y, z];
  const tag = (txt: string, a: number, bg = '#ffffff', fg = '#241726', y = 0.95, s = 2.0, x = CX) => add({k: 'tag', p: P3(x, y), txt, s, bg, fg}, a);
  const head = (state: string, a: number, s = 1.5, x = CX, y = 1.95) => add({k: 'headcut', p: P3(x, y), txt: state, s}, a);
  const cone = (x: number, y: number, a: number, r = -0.2, s = 0.8) => add({k: 'cone', p: P3(x, y, 7.9), s, r}, a);
  // life in the parlour: customers on stools + one browsing the freezer
  const crowd = () => { P.push({who: 'trav4', p: [-6.2, 0, 3.5], sit: true, act: 'idle', expr: 'happy', bg: true, seed: 5}); P.push({who: 'trav2', p: [-4.1, 0, 3.5], sit: true, act: 'talk', expr: 'neutral', bg: true, seed: 9}); P.push({who: 'trav1', p: [6.2, 0, 5.4], act: 'think', expr: 'neutral', bg: true, seed: 13}); };
  switch (sh.name) {
    case 'hook': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); cone(CHX + 0.45, 0.75, s0); add({k: 'star', p: P3(CX, 1.7), txt: '!', s: 1.2}, s0 + 2); break;
    case 'notbrain': KID([[s0, 'point', 'worried']], {gaze: 'cam'}); head('normal', s0 + 2); add({k: 'sign', p: P3(CX + 0.35, 2.55), txt: 'BRAIN', s: 0.8}, w('notbrain', 'brain')); break;
    case 'alarm': KID([[s0, 'present', 'smug']], {gaze: 'cam'}); head('normal', s0); add({k: 'star', p: P3(CX + 0.9, 2.5), txt: '!', s: 0.8, r: 0.2}, w('alarm', 'alarm')); tag('FALSE ALARM', w('alarm', 'false'), '#c8202a', '#ffffff', 0.85); break;
    case 'roof': KID([[s0, 'point', 'happy']], {gaze: 'cam'}); head('normal', s0); tag('ROOF OF YOUR MOUTH', w('roof', 'roof'), '#f7a8c0', '#241726', 0.85, 2.3); break;
    case 'freak': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); items.push({k: 'vessel', p: P3(CX + 0.2, 2.0), txt: Math.floor(lf / 3) % 2 ? 'wide' : 'narrow', s: 1.4, t: pop(s0)}); tag('FREAK OUT!', w('freak', 'freak'), '#c8202a', '#ffffff', 1.0, 1.8); break;
    case 'bite': KID([[s0, 'cheer', 'grin']], {gaze: 'cam'}); cone(CHX + 0.4, 0.8 + 0.1 * Math.sin(lf * 0.3), s0, -0.25, 1.0); tag('ONE BIG BITE', w('bite', 'bite'), '#f7a8c0', '#241726', 0.9, 1.9); break;
    case 'gulp': KID([[s0, 'present', 'happy']], {gaze: 'cam'}); add({k: 'cup', p: P3(CHX + 0.45, 0.85, 7.9), s: 1.0, r: -0.15}, s0); add({k: 'drops', p: P3(CX + 0.2, 2.0), s: 0.8}, w('gulp', 'icy')); tag('GULP!', w('gulp', 'gulp'), '#2f6fb0', '#ffffff', 0.95, 1.4); break;
    case 'pain': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); add({k: 'star', p: P3(CHX + 0.05, 1.15, 7.3), txt: '!', s: 0.7}, w('pain', 'sharp')); tag('SHARP PAIN!', w('pain', 'sharp'), '#c8202a', '#ffffff', 1.0, 1.8); break;
    case 'stab': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); items.push({k: 'star', p: P3(CHX + 0.05, 1.15, 7.3), txt: '!', s: 0.7 + 0.12 * Math.sin(lf * 0.9), t: 1}); add({k: 'bolt', p: P3(CX, 1.7), s: 1.1, r: 0.2}, s0 + 4); tag('FOREHEAD', w('stab', 'forehead'), '#241726', '#ffffff', 0.95, 1.6); break;
    case 'inside': KID([[s0, 'think', 'worried']], {gaze: 'cam'}); head('normal', s0 + 2, 1.4); tag("WHAT'S HAPPENING INSIDE YOUR HEAD?", w('inside', 'inside'), '#f2c23a', '#241726', 0.85, 2.9); break;
    case 'zero': KID([[s0, 'idle', 'neutral']], {gaze: 'cam'}); add({k: 'brain', p: P3(CX, 2.1), s: 1.3}, s0 + 2); add({k: 'star', p: P3(CX + 0.75, 2.5), txt: '0', s: 0.7}, w('zero', 'zero')); tag('ZERO PAIN RECEPTORS', w('zero', 'zero'), '#241726', '#ffffff', 1.0, 2.4); break;
    case 'cannot': KID([[s0, 'shrug', 'neutral']], {gaze: 'cam'}); items.push({k: 'brain', p: P3(CX, 2.1), s: 1.3, t: pop(s0)}); add({k: 'sign', p: P3(CX, 2.1), txt: 'FEEL PAIN', s: 1.3}, w('cannot', 'cannot')); break;
    case 'instead': KID([[s0, 'idle', 'smug']], {gaze: 'cam'}); tag('INSTEAD...', s0 + 2, '#f2c23a', '#241726', 1.6, 1.6, CHX); break;
    case 'drama': KID([[s0, 'point', 'proud']], {gaze: 'cam'}); head('normal', s0); tag('THE REAL DRAMA', w('drama', 'drama'), '#c8202a', '#ffffff', 0.85, 1.9); break;
    case 'cold': { KID([[s0, 'idle', 'worried'], [w('cold', 'slams') - 4, 'slump', 'shock']], {gaze: 'cam'}); head(f >= w('cold', 'slams') ? 'cold' : 'normal', s0); const k = ez(k01(f, s0 + 6, w('cold', 'slams'))); add({k: 'cone', p: P3(CX + 1.5 - 0.95 * k, 1.65 - 0.2 * k, 6.8), s: 0.7, r: 1.2}, s0 + 4); tag('FREEZING COLD!', w('cold', 'freezing'), '#2f6fb0', '#ffffff', 0.8, 2.0); break; }
    case 'shrink': KID([[s0, 'idle', 'worried']], {gaze: 'cam'}); head('cold', s0); items.push({k: 'vessel', p: P3(CX + 1.5, 1.0), txt: 'narrow', s: 0.8, t: pop(w('shrink', 'shrink') - 4)}); tag('VESSELS SHRINK', w('shrink', 'shrink'), '#4a8fe0', '#ffffff', 0.55, 1.8, CX); tag('PROTECT CORE HEAT', w('shrink', 'protect'), '#241726', '#ffffff', 3.0, 2.2, CX); break;
    case 'later': KID([[s0, 'idle', 'worried']], {gaze: 'cam'}); items.push({k: 'clock', p: P3(CX, 1.9), s: 1.0, r: lf * 0.5, t: pop(s0)}); tag('SECONDS LATER', s0 + 3, '#241726', '#ffffff', 0.9, 2.0); break;
    case 'burst': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); head('burst', s0); items.push({k: 'vessel', p: P3(CX + 1.5, 1.0), txt: 'wide', s: 0.8, t: pop(w('burst', 'burst') - 4)}); tag('BURST WIDE OPEN', w('burst', 'burst'), '#c8202a', '#ffffff', 0.5, 2.1); break;
    case 'trig': KID([[s0, 'point', 'worried']], {gaze: 'cam'}); head('nerve', s0); add({k: 'bolt', p: P3(CX + 1.0, 2.2), s: 0.9, r: 0.3}, w('trig', 'expand')); tag('SQUEEZE + EXPAND', w('trig', 'squeeze'), '#f2c23a', '#241726', 0.8, 2.1); break;
    case 'called': KID([[s0, 'present', 'proud']], {gaze: 'cam'}); head('nerve', s0, 1.6); tag('TRIGEMINAL NERVE', w('called', 'trigeminal'), '#ffd84a', '#241726', 0.8, 2.2); break;
    case 'weird': KID([[s0, 'shrug', 'surprised']], {gaze: 'cam'}); tag('THE WEIRD PART', s0 + 2, '#8a3a5a', '#ffffff', 1.6, 2.0, CX); break;
    case 'connects': KID([[s0, 'point', 'surprised']], {gaze: 'cam'}); head('nerve', s0, 1.5); tag('SAME NERVE', w('connects', 'same'), '#ffd84a', '#241726', 0.8, 1.8); break;
    case 'forehead': KID([[s0, 'present', 'surprised']], {gaze: 'cam'}); head('nerve', s0, 1.5); tag('FOREHEAD + TEMPLES', w('forehead', 'forehead'), '#241726', '#ffffff', 0.8, 2.3); break;
    case 'fires': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); head('pain', s0 + 4, 1.5); items.push({k: 'bolt', p: P3(CX + 1.3, 2.2), s: 1.0, r: 0.3, t: pop(w('fires', 'fires'))}); tag('PAIN SIGNAL FIRES', w('fires', 'fires'), '#c8202a', '#ffffff', 0.8, 2.2); break;
    case 'confused': KID([[s0, 'think', 'worried']], {gaze: 'cam'}); add({k: 'brain', p: P3(CX, 2.1), s: 1.3, r: Math.sin(lf * 0.4) * 0.12}, s0); add({k: 'star', p: P3(CX + 0.9, 2.6), txt: '?', s: 0.8}, w('confused', 'confused')); tag('BRAIN GETS CONFUSED', w('confused', 'confused'), '#f2c23a', '#241726', 0.95, 2.4); break;
    case 'projects': KID([[s0, 'slump', 'shock']], {gaze: 'cam'}); head('pain', s0, 1.5); tag('PAIN PROJECTED TO FOREHEAD', w('projects', 'projects'), '#c8202a', '#ffffff', 0.8, 2.6); break;
    case 'doctors': DOC([[s0, 'present', 'proud']], {gaze: 'cam'}); KID([[s0, 'idle', 'neutral']], {gaze: 'cam'}); tag('DOCTORS', s0 + 3, '#2f9a9a', '#ffffff', 1.9, 1.5, CHX + 1.5); break;
    case 'referred': DOC([[s0, 'point', 'proud']], {gaze: 'cam'}); KID([[s0, 'idle', 'neutral']], {gaze: 'cam'}); add({k: 'banner', p: P3(CX + 0.8, 1.9), txt: 'REFERRED PAIN', bg: '#2f9a9a', fg: '#ffffff', s: 0.9}, w('referred', 'referred')); break;
    case 'fastest': DOC([[s0, 'idle', 'smug']], {gaze: 'cam'}); KID([[s0, 'think', 'worried']], {gaze: 'cam'}); tag('FASTEST FIX?', w('fastest', 'fastest'), '#f2c23a', '#241726', 1.9, 1.7, CX + 0.3); break;
    case 'press': DOC([[s0, 'point', 'happy']], {gaze: 'cam'}); KID([[s0, 'idle', 'worried']], {gaze: 'cam'}); tag('PRESS...', s0 + 2, '#2e7a4a', '#ffffff', 1.9, 1.5, CX + 0.3); break;
    case 'tongue': KID([[s0, 'present', 'happy']], {gaze: 'cam'}); head('tongue', s0, 1.5); tag('WARM TONGUE, FLAT ON YOUR PALATE', w('tongue', 'tongue'), '#2e7a4a', '#ffffff', 0.8, 2.9); break;
    case 'heats': KID([[s0, 'idle', 'happy']], {gaze: 'cam'}); head('tongue', s0, 1.5); items.push({k: 'vessel', p: P3(CX + 1.5, 1.0), txt: 'wide', s: 0.8, t: pop(s0 + 4)}); tag('VESSELS WARM BACK UP', w('heats', 'vessels'), '#e8483a', '#ffffff', 0.5, 2.3); break;
    case 'turns': KID([[s0, 'cheer', 'grin']], {gaze: 'cam'}); head('normal', s0, 1.4); add({k: 'sign', p: P3(CX + 0.95, 2.55), txt: 'ALARM', s: 0.8}, w('turns', 'alarm')); items.push({k: 'sun', p: P3(2.8, 3.0, 6.0), s: 1.0, r: lf * 0.012, t: 1}); tag('ALARM OFF', w('turns', 'alarm'), '#2e7a4a', '#ffffff', 0.85, 1.8); break;
  }
  crowd();
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, items};
}

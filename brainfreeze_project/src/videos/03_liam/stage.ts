// STAGE - "Liam" (Mehran Karimi Nasseri, Paris CDG Terminal 1): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {AirFx, Item} from '../../engine/kits/airport/cdg';
import {BENCH, BOOTH, COUNTER, WC, KIOSK} from '../../engine/kits/airport/airportData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: AirFx};

const F = (s: number) => Math.round(s * 30);
/** global frame at which the n-th `word` of beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ez = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type Act = Parameters<typeof seq>[1];
const SEAT: V3 = [BENCH[0], 0, BENCH[2] + 0.28];   // where Mehran sits on the red bench

export function stage(f: number): Stage {
  const sh = shotAt(f), lf = sh.lf, P: PersonP[] = [], items: Item[] = [], fx: AirFx = {items}, ME = (p: V3, list: Act, o: Partial<PersonP> = {}, who: 'mehran' | 'mehranOld' = 'mehran') => P.push({who, p, ...seq(f, list), ...o});
  const pop = (a: number, len = 9) => k01(f, a, a + len);
  const s0 = f - lf;   // global frame of this beat's first frame
  // background life behind the hero (lanes z 4.2 / 4.9, far from the camera so nobody crosses in front of him)
  const crowd = (cx: number, who: ('trav1' | 'trav2' | 'trav3' | 'trav4' | null)[] = ['trav1', 'trav4', 'trav3']) => {
    const L = 60, a = cx - 30 + ((f * 0.045 + 7) % L), b = cx + 30 - ((f * 0.04 + 3) % L), c = cx - 30 + ((f * 0.05 + 31) % L);
    if (who[0]) P.push({who: who[0], p: [a, 0, 4.9], act: 'walk', bg: true, dir: 1, seed: 3}); if (who[1]) P.push({who: who[1], p: [b, 0, 4.2], act: 'walk', bg: true, dir: -1, seed: 7});
    if (who[2]) P.push({who: who[2], p: [c, 0, 4.9 + 0.0], act: 'walk', bg: true, dir: 1, seed: 11, pace: 1.2});
  };
  // seated neighbours on the grey benches
  const sitters = () => { P.push({who: 'trav1', p: [-7.9, 0, 2.62], sit: true, act: 'idle', expr: 'tired', bg: true, seed: 5}); P.push({who: 'trav2', p: [1.1, 0, 2.62], sit: true, act: 'talk', expr: 'neutral', bg: true, seed: 9}); P.push({who: 'trav4', p: [2.0, 0, 2.62], sit: true, act: 'idle', expr: 'happy', bg: true, seed: 13}); };
  const jet = (a: number, b: number) => { fx.plane = lerp(a, b, lf / Math.max(1, sh.len)); };

  switch (sh.name) {
    case 'hook': {   // a normal day: he strolls through Terminal 1 with a spring in his step
      const x = -9.5 + lf * 0.047; ME([x, 0, 6.3], [[s0 + 0, 'walk', 'happy']], {dir: 1}); crowd(-3, ['trav1', null, 'trav3']); jet(-16, -6);
      break;
    }
    case 'lost': {   // pats his pockets - the paper is gone and flutters away
      ME([-5.0, 0, 6.3], [[s0 + 0, 'idle', 'happy'], [s0 + 8, 'shrug', 'worried']], {gaze: 'cam'});
      items.push({k: 'papers', p: [-4.7 + lf * 0.035, 1.0 + lf * 0.022, 6.5], r: lf * 0.07, s: 0.9, t: pop(F(2.82) + 6)});
      break;
    }
    case 'years': {   // he stands still while the world rushes by - 18 YEARS
      ME([-3.0, 0, 6.5], [[s0 + 0, 'idle', 'worried'], [w('years', '18') - 4, 'tired', 'sad']], {gaze: 'cam'}); crowd(-3, ['trav1', 'trav4', 'trav3']);
      items.push({k: 'year', p: [-3.0, 2.25, 6.3], txt: '18 YEARS', s: 1.0, t: pop(w('years', '18') - 2)});
      break;
    }
    case 'arrive': {   // August 1988: he arrives with his briefcase
      const x = -13.4 + lf * 0.05; ME([x, 0, 6.3], [[s0 + 0, 'walk', 'happy']], {dir: 1});
      items.push({k: 'case', p: [x + 0.26, 0.46, 6.45], s: 1.0});
      items.push({k: 'year', p: [-8.2, 2.4, 0.08], txt: '1988', s: 1.5, t: pop(F(7.5) + 4)});
      crowd(-6, ['trav1', 'trav4', 'trav3']);
      break;
    }
    case 'cdg': {   // hall of Charles de Gaulle: he walks to the check-in and a flight leaves for London
      const x = -36.5 + lf * 0.062; ME([x, 0, 6.5], [[s0 + 0, 'walk', 'happy']], {dir: 1});
      items.push({k: 'case', p: [x + 0.26, 0.46, 6.65], s: 1.0});
      items.push({k: 'tag', p: [x, 1.72, 6.5], txt: 'MEHRAN KARIMI NASSERI', s: 2.6, bg: '#ffffff', fg: '#241726', t: pop(w('cdg', 'Mehran'), 8)});
      items.push({k: 'banner', p: [-28.0, 4.0, 0.08], txt: 'CHARLES DE GAULLE - PARIS', bg: '#2f6fb0', fg: '#ffffff', s: 1.35, t: pop(w('cdg', 'Charles'), 8)});
      jet(-44, -4);
      break;
    }
    case 'problem': {   // "just one problem"
      ME([-3.0, 0, 6.2], [[s0 + 0, 'idle', 'happy'], [s0 + 10, 'shrug', 'worried']], {gaze: 'cam'});
      break;
    }
    case 'stolen': {   // the briefcase with his papers is snatched
      const run = F(T('stolen', 'stolen')) - 14, tx = lf2(f, run, 0.12), x0 = -1.2;
      ME([-3.6, 0, 6.2], [[s0 + 0, 'idle', 'neutral'], [run + 4, 'slump', 'shock']], {gaze: f < run ? [-1.2, 0.2, 4.0] : [x0 + tx, 0.6, 4.6]});
      const th: V3 = [x0 + tx, 0, 4.6]; P.push({who: 'trav2', p: th, ...seq(f, [[s0 + 0, 'idle', 'smirk'], [run, 'walk', 'smirk']]), dir: 1, pace: 1.9});
      items.push({k: 'case', p: f < run ? [-1.28, 0.2, 4.0] : [th[0] + 0.26, 0.45, 4.75], s: 1.0});
      items.push({k: 'papers', p: [-3.6, 2.0, 6.2], s: 1.0, r: -0.08, t: pop(w('stolen', 'refugee'))});
      sitters();
      break;
    }
    case 'heathrow': {   // British officials reject him at Heathrow, he is sent back to Paris
      const rj = w('heathrow', 'rejected'), sn = w('heathrow', 'sent'), go = k01(f, sn + 6, sn + 60);
      const x = lerp(32.0, 29.2, ez(go)), z = lerp(4.3, 6.6, ez(go));
      P.push({who: 'official', p: [BOOTH[0] + 0.7, 0, 1.32], ...seq(f, [[s0 + 0, 'talk', 'neutral'], [rj - 3, 'cross', 'angry']]), gaze: [32.0, 1, 4.3]});
      ME([x, 0, z], [[s0 + 0, 'idle', 'worried'], [rj + 6, 'shrug', 'sad'], [sn + 4, 'tiredWalk', 'sad']], go > 0 ? {dir: -1} : {gaze: [BOOTH[0] + 0.7, 1.0, 1.4]});
      if (f < rj) items.push({k: 'papers', p: [32.9, 1.65, 3.4], s: 0.9, t: pop(s0 + 4), r: 0.05}); else items.push({k: 'rejected', p: [33.0, 1.75, 3.4], s: 1.2, r: 0.08, t: pop(rj, 8)});
      items.push({k: 'banner', p: [31.0, 3.35, 0.08], txt: 'BACK TO PARIS', bg: '#c8202a', fg: '#ffffff', s: 1.1, t: pop(w('heathrow', 'Paris'), 8)});
      break;
    }
    case 'wall': case 'nodoc': case 'noflight': case 'stateless': {   // back in France: officers and the legal wall of "no"
      ME([-5.5, 0, 6.2], [[s0 + 0, 'idle', 'worried'], [s0 + 12, 'shrug', 'worried']], {gaze: 'cam'});
      const o1 = sh.name === 'nodoc' ? 'point' : 'cross', o2 = sh.name === 'noflight' ? 'point' : 'cross';
      P.push({who: 'cop', p: [-7.8, 0, 6.1], act: o1, expr: 'angry', gaze: [-5.5, 1, 6.2]});
      P.push({who: 'official', p: [-3.2, 0, 6.1], act: o2, expr: 'angry', gaze: [-5.5, 1, 6.2]});
      if (sh.name === 'wall') items.push({k: 'banner', p: [-5.5, 2.2, 6.3], txt: 'LEGAL WALL', bg: '#a8443a', fg: '#fbf3e0', s: 0.7, t: pop(w('wall', 'bizarre'), 8)});
      if (sh.name === 'nodoc') items.push({k: 'sign', p: [-7.7, 1.85, 6.3], txt: 'NO ENTRY', s: 1.0, t: pop(w('nodoc', 'enter'), 8), r: 0.04});
      if (sh.name === 'noflight') { items.push({k: 'sign', p: [-7.7, 1.85, 6.3], txt: 'NO ENTRY', r: 0.04}); items.push({k: 'sign', p: [-5.5, 1.85, 6.3], txt: 'NO FLIGHT', s: 1.0, t: pop(w('noflight', 'flight'), 8), r: -0.03}); }
      if (sh.name === 'stateless') { items.push({k: 'sign', p: [-7.7, 1.85, 6.3], txt: 'NO ENTRY', r: 0.04}); items.push({k: 'sign', p: [-5.5, 1.85, 6.3], txt: 'NO FLIGHT', r: -0.03}); items.push({k: 'sign', p: [-3.3, 1.85, 6.3], txt: 'NO DEPORT', s: 1.0, t: pop(w('stateless', 'deport'), 8), r: 0.05});
        items.push({k: 'tag', p: [-5.5, 1.35, 6.2], txt: 'STATELESS', s: 1.7, bg: '#241726', fg: '#ffffff', t: pop(w('stateless', 'stateless'), 8)}); }
      break;
    }
    case 'bench': {   // he walks to the red plastic bench
      const x = lerp(-5.2, -3.4, ez(lf / sh.len)); ME([x, 0, 3.95], [[s0 + 0, 'walk', 'tired']], {dir: 1, pace: 1.1}); sitters();
      break;
    }
    case 'sat': {   // ...and sits down
      ME(SEAT, [[s0 + 0, 'bounce', 'tired'], [s0 + 20, 'idle', 'tired']], {sit: true, gaze: 'cam'}); sitters();
      break;
    }
    case 'stayed': {
      ME(SEAT, [[s0 + 0, 'idle', 'neutral'], [w('stayed', 'stayed') - 2, 'proud', 'smirk']], {sit: true, gaze: 'cam'}); sitters();
      break;
    }
    case 'routine': {   // before 6 AM at the WC door
      ME([WC.x, 0, 4.0], [[s0 + 0, 'idle', 'tired'], [w('routine', 'washed') - 4, 'think', 'happy'], [w('routine', 'bathrooms') - 2, 'cheer', 'grin']], {gaze: 'cam'});
      items.push({k: 'year', p: [WC.x - 2.6, 2.6, 0.08], txt: '6 AM', s: 1.2, t: pop(w('routine', 'before'), 9)});
      break;
    }
    case 'news': {   // newspapers at the kiosk
      const kx = (KIOSK.x0 + KIOSK.x1) / 2; ME([kx, 0, 3.6], [[s0 + 0, 'think', 'neutral']], {gaze: [kx, 1.0, 3.2]});
      items.push({k: 'news', p: [kx - 0.02, 0.85, 3.95], s: 1.0, r: 0.03, t: pop(F(48.17), 6)});
      break;
    }
    case 'eat': {   // food with free vouchers from the staff
      ME([COUNTER[0], 0, 3.9], [[s0 + 0, 'idle', 'happy'], [w('eat', 'vouchers') - 4, 'cheer', 'grin']], {gaze: [COUNTER[0] - 0.8, 1, 1.2]});
      P.push({who: 'trav1', p: [COUNTER[0] - 0.8, 0, 1.15], ...seq(f, [[s0 + 0, 'idle', 'happy'], [w('eat', 'vouchers') - 6, 'present', 'happy']]), gaze: [COUNTER[0], 1, 3.9]});
      items.push({k: 'voucher', p: [COUNTER[0] - 0.4, 1.5, 3.0], s: 1.0, r: -0.1, t: pop(w('eat', 'vouchers'), 8)});
      break;
    }
    case 'journal': {   // he writes in his journal on the bench
      ME(SEAT, [[s0 + 0, 'think', 'proud']], {sit: true, gaze: [SEAT[0] + 0.15, 0.7, SEAT[2] + 0.5]});
      items.push({k: 'journal', p: [SEAT[0] + 0.12, 0.72, SEAT[2] + 0.46], s: 1.0, r: 0.2, t: pop(F(51.48), 6)}); sitters();
      break;
    }
    case 'hollywood': {
      ME(SEAT, [[s0 + 0, 'idle', 'neutral'], [w('hollywood', 'Hollywood') + 2, 'lookSide', 'surprised']], {sit: true, gaze: 'cam'}); sitters();
      items.push({k: 'banner', p: [-3.0, 3.3, 0.08], txt: 'HOLLYWOOD', bg: '#241726', fg: '#f2c23a', s: 1.0, t: pop(w('hollywood', 'Hollywood'), 8)});
      items.push({k: 'clap', p: [-1.1, 1.55, 3.3], s: 0.9, r: -0.12, t: pop(w('hollywood', 'Hollywood') + 8, 9)});
      break;
    }
    case 'cheque': {
      ME(SEAT, [[s0 + 0, 'idle', 'surprised'], [w('cheque', 'paid') - 2, 'cheer', 'grin']], {sit: true, gaze: 'cam'}); sitters();
      items.push({k: 'banner', p: [-3.0, 3.3, 0.08], txt: "SPIELBERG'S STUDIO", bg: '#2f6fb0', fg: '#ffffff', s: 1.1, t: pop(w('cheque', 'Steven'), 8)});
      items.push({k: 'cheque', p: [-3.0, 1.95, 3.3], s: 1.2, r: -0.08, t: pop(w('cheque', 'paid') + 2, 10)});
      break;
    }
    case 'story': {
      ME(SEAT, [[s0 + 0, 'proud', 'proud'], [w('story', 'life') - 2, 'present', 'happy']], {sit: true, gaze: 'cam'}); sitters();
      items.push({k: 'banner', p: [-3.0, 1.95, 3.3], txt: 'HIS LIFE STORY', bg: '#7a2f1c', fg: '#fbf3e0', s: 0.9, t: pop(w('story', 'rights'), 8)});
      break;
    }
    case 'movie': {
      ME(SEAT, [[s0 + 0, 'present', 'happy'], [w('movie', 'hit') - 2, 'cheer', 'grin']], {sit: true, gaze: 'cam'}); sitters();
      items.push({k: 'clap', p: [-3.0, 1.9, 3.3], s: 1.7, r: 0.04, t: pop(w('movie', 'movie'), 9)});
      break;
    }
    case 'crazy': {
      ME(SEAT, [[s0 + 0, 'idle', 'smirk'], [s0 + 10, 'talk', 'smug']], {sit: true, gaze: 'cam'}); sitters();
      break;
    }
    case 'papers': {   // 1999: France offers him residency papers
      ME([-3.0, 0, 5.7], [[s0 + 0, 'idle', 'neutral'], [w('papers', 'papers') + 2, 'present', 'happy'], [w('papers', 'walk') - 2, 'point', 'happy'], [w('papers', 'free') - 2, 'cheer', 'grin']], {gaze: f < w('papers', 'walk') ? [0.2, 1, 5.7] : 'cam'});
      P.push({who: 'official', p: [0.2, 0, 5.7], ...seq(f, [[s0 + 0, 'talk', 'neutral'], [w('papers', 'papers') - 2, 'present', 'happy']]), gaze: [-3.0, 1, 5.7]});
      items.push({k: 'year', p: [-5.4, 1.95, 5.6], txt: '1999', s: 0.6, t: pop(w('papers', '1999'), 9)});
      items.push({k: 'permit', p: [-1.4, 1.5, 5.8], s: 1.0, r: 0.05, t: pop(w('papers', 'papers'), 9)});
      break;
    }
    case 'refuse': {   // he refuses to sign
      ME([-3.0, 0, 5.7], [[s0 + 0, 'cross', 'angry']], {gaze: [0.2, 1, 5.7]});
      P.push({who: 'official', p: [0.2, 0, 5.7], act: 'present', expr: 'worried', gaze: [-3.0, 1, 5.7]});
      items.push({k: 'permit', p: [-1.4, 1.5, 5.8], s: 1.0, r: 0.05});
      break;
    }
    case 'home': {   // over a decade later the terminal is no longer a prison
      ME(SEAT, [[s0 + 0, 'idle', 'tired'], [w('home', 'decade') + 8, 'idle', 'happy']], {sit: true, gaze: 'cam'}, 'mehranOld'); sitters();
      items.push({k: 'banner', p: [-3.0, 3.3, 0.08], txt: 'OVER A DECADE INSIDE', bg: '#241726', fg: '#ffffff', s: 1.1, t: pop(w('home', 'decade') - 6, 8)});
      if (f >= w('home', 'prison') - 6) items.push({k: 'banner', p: [-3.0, 2.55, 0.08], txt: 'NOT A PRISON', bg: '#2e7a4a', fg: '#ffffff', s: 1.0, t: pop(w('home', 'prison') - 4, 8)});
      break;
    }
    case 'onlyhome': {
      ME(SEAT, [[s0 + 0, 'idle', 'happy'], [w('onlyhome', 'home') - 2, 'proud', 'proud']], {sit: true, gaze: 'cam'}, 'mehranOld'); sitters();
      items.push({k: 'journal', p: [SEAT[0] + 0.12, 0.72, SEAT[2] + 0.46], s: 1.0, r: 0.2});
      items.push({k: 'banner', p: [-3.0, 3.3, 0.08], txt: 'HOME', bg: '#c8432a', fg: '#fbf3e0', s: 0.8, t: pop(w('onlyhome', 'home'), 8)});
      break;
    }
    case 'left': {   // 2006: he leaves, ill
      const x = lerp(-1.0, 9.0, k01(lf, 8, sh.len)); ME([x, 0, 6.2], [[s0 + 0, 'idle', 'tired'], [s0 + 8, 'tiredWalk', 'sad']], {dir: 1}, 'mehranOld');
      items.push({k: 'year', p: [-1.0, 2.55, 0.08], txt: '2006', s: 1.3, t: pop(w('left', '2006'), 9)});
      items.push({k: 'banner', p: [3.4, 3.3, 0.08], txt: 'MEDICAL EMERGENCY', bg: '#c8202a', fg: '#ffffff', s: 1.2, t: pop(w('left', 'medical'), 8)});
      break;
    }
    case 'back': {   // years later he returns
      const x = lerp(9.0, 1.0, ez(lf / sh.len)); ME([x, 0, 6.2], [[s0 + 0, 'tiredWalk', 'tired']], {dir: -1}, 'mehranOld');
      items.push({k: 'banner', p: [4.0, 3.3, 0.08], txt: 'YEARS LATER', bg: '#241726', fg: '#ffffff', s: 1.0, t: pop(w('back', 'years'), 8)});
      break;
    }
    case 'end': {   // the empty bench
      items.push({k: 'flower', p: [SEAT[0], 0.5, SEAT[2]], s: 1.6});
      items.push({k: 'year', p: [-3.0, 2.7, 0.08], txt: '2022', s: 1.5, t: pop(w('end', '2022') - 20, 12)});
      sitters(); jet(-12, 10);
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
/** distance (m) a runner has covered since frame `a` at `v` m/frame */
function lf2(f: number, a: number, v: number) { return Math.max(0, f - a) * v; }

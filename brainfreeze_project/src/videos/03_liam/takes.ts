// CAMERA - "Liam": one continuous take per beat; inside a take the camera travels subject to subject on the word
// (push-in default, pull-back as reveal, arcs between people). Cuts happen on every location / time change.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BENCH, WC, KIOSK, COUNTER, BOOTH} from '../../engine/kits/airport/airportData';
const t = T;
export const PROPS: Props = {
  bench: [[BENCH[0], 0.6, BENCH[2]], [1.4, 0.6, 0.45]],
  year88: [[-8.2, 2.4, 0.08], [0.8, 0.6, 0.05]],
  year99: [[-5.4, 1.95, 5.6], [0.5, 0.4, 0.05]],
  wc: [[WC.x, 1.6, 0.1], [0.9, 1.5, 0.1]],
  kiosk: [[(KIOSK.x0 + KIOSK.x1) / 2, 1.2, 1.4], [1.5, 1.1, 0.7]],
  counter: [[COUNTER[0], 1.3, COUNTER[2]], [3.6, 0.9, 0.5]],
  booth: [[BOOTH[0], 1.2, BOOTH[2]], [1.8, 1.2, 0.5]],
  reject: [[33.0, 1.75, 3.4], [0.6, 0.5, 0.05]],
  sign1: [[-7.7, 1.85, 6.3], [0.55, 0.4, 0.05]],
  sign2: [[-5.5, 1.85, 6.3], [0.55, 0.4, 0.05]],
  sign3: [[-3.3, 1.85, 6.3], [0.55, 0.4, 0.05]],
  legal: [[-5.5, 2.2, 6.3], [1.0, 0.2, 0.05]],
  hbanner: [[-3.0, 3.3, 0.08], [1.4, 0.3, 0.05]],
  cheque: [[-3.0, 1.95, 3.3], [0.8, 0.4, 0.05]],
  clap: [[-3.0, 1.9, 3.3], [0.9, 0.6, 0.05]],
  jetA: [[-30, 3.0, -16], [7, 2.5, 1]],
  refcard: [[-3.6, 2.0, 6.2], [0.45, 0.4, 0.05]],
  hall: [[-28.0, 4.0, 0.08], [1.9, 0.35, 0.05]],
  permit: [[-1.4, 1.5, 5.8], [0.6, 0.45, 0.05]],
  year06: [[-1.0, 2.55, 0.08], [0.7, 0.55, 0.05]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'FS follow: a happy traveller strolls through Terminal 1', keys: [K(R.hook, 'mehran', 'FS', 14, 6, 42, {push: 1.0, track: 14})]},
  {name: 'lost', why: 'cut: pats his pockets, the paper flutters away', keys: [K(R.lost, 'arms:mehran', 'MCU', -8, 3, 38, {push: 1.07})]},
  {name: 'years', why: 'he stands still, the world rushes past; pull back on "18"', keys: [
    K(R.years, 'mehran', 'MS', 0, 4, 38, {push: 1.04}),
    K(t('years', '18') - 0.2, ['mehran', 'prop:cheque'], 'WS', 8, 10, 42, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.9, push: 1.02})]},
  {name: 'arrive', why: 'cut: August 1988 on the wall, he arrives', keys: [K(R.arrive, ['mehran', 'prop:year88'], 'WS', 12, 6, 40, {push: 1.04})]},
  {name: 'cdg', why: 'Charles de Gaulle hall: follow him, reveal the banner, then the jet to London', keys: [
    K(R.cdg, 'mehran', 'MS', 14, 5, 38, {push: 1.04, track: 8}),
    K(t('cdg', 'Charles') - 0.15, ['mehran', 'prop:hall'], 'WS', 8, 7, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.9, track: 10}),
    K(t('cdg', 'catch') - 0.1, 'mehran', 'MS', -16, 5, 38, {move: 'arc', lead: 0.2, dur: 0.9, track: 12})]},
  {name: 'problem', why: 'push on his face: just one problem', keys: [K(R.problem, 'mehran', 'MCU', 6, 2, 36, {push: 1.08})]},
  {name: 'stolen', why: 'MS on him, then pull back and arc to the thief running off with the case', keys: [
    K(R.stolen, ['mehran', 'prop:refcard'], 'MS', -10, 5, 40, {push: 1.03}),
    K(t('stolen', 'stolen') - 0.3, ['mehran', 'trav2'], 'WS', 14, 8, 42, {move: 'pullpush', bump: 0.2, lead: 0.2, dur: 0.8, push: 1.03})]},
  {name: 'heathrow', why: 'two-shot at the booth; the REJECTED stamp; follow him away', keys: [
    K(R.heathrow, ['official', 'mehran'], 'MS', 14, 9, 40, {push: 1.04}),
    K(t('heathrow', 'rejected') - 0.2, ['official', 'mehran', 'prop:reject'], 'MS', -10, 9, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.03}),
    K(t('heathrow', 'sent') - 0.3, 'mehran', 'WS', 22, 5, 42, {move: 'dolly', lead: 0.3, dur: 0.9, track: 16})]},
  {name: 'wall', why: 'cut: three-shot, the legal wall appears', keys: [K(R.wall, ['cop', 'mehran', 'official', 'prop:legal'], 'FS', 6, 7, 42, {push: 1.04})]},
  {name: 'nodoc', why: 'NO ENTRY', keys: [K(R.nodoc, ['cop', 'mehran', 'prop:sign1'], 'MS', 12, 6, 40, {push: 1.04})]},
  {name: 'noflight', why: 'NO FLIGHT', keys: [K(R.noflight, ['mehran', 'official', 'prop:sign2'], 'MS', -12, 6, 40, {push: 1.04})]},
  {name: 'stateless', why: 'NO DEPORT - pull back on all three signs', keys: [K(R.stateless, ['cop', 'mehran', 'official', 'prop:sign3'], 'FS', 0, 8, 44, {push: 1.03})]},
  {name: 'bench', why: 'he walks to the red plastic bench', keys: [K(R.bench, 'mehran', 'MS', -16, 5, 38, {push: 1.04, track: 8})]},
  {name: 'sat', why: 'he sits; arc to show the red bench in Terminal 1', keys: [
    K(R.sat, 'mehran', 'MS', 12, 5, 38, {push: 1.04}),
    K(t('sat', 'red') - 0.2, ['mehran', 'prop:bench'], 'FS', 24, 8, 40, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.03})]},
  {name: 'stayed', why: 'push: and he stayed there', keys: [K(R.stayed, 'mehran', 'MCU', 4, 3, 36, {push: 1.08})]},
  {name: 'routine', why: 'cut: 6 AM at the WC door', keys: [
    K(R.routine, ['mehran', 'prop:wc'], 'MS', 10, 5, 38, {push: 1.03}),
    K(t('routine', 'washed') - 0.15, 'mehran', 'MCU', -6, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05})]},
  {name: 'news', why: 'cut: newspapers at the kiosk', keys: [K(R.news, 'arms:mehran', 'MCU', 10, 3, 38, {push: 1.05})]},
  {name: 'eat', why: 'cut: the counter, free vouchers', keys: [K(R.eat, ['mehran', 'trav1'], 'MS', -10, 6, 40, {push: 1.04})]},
  {name: 'journal', why: 'cut: writing in the journal on the bench', keys: [K(R.journal, 'arms:mehran', 'MCU', -12, 4, 38, {push: 1.05})]},
  {name: 'hollywood', why: 'HOLLYWOOD pops on the wall; he looks round', keys: [K(R.hollywood, ['mehran', 'prop:hbanner'], 'WS', 10, 8, 40, {push: 1.04})]},
  {name: 'cheque', why: 'the studio cheque appears', keys: [
    K(R.cheque, ['mehran', 'prop:hbanner'], 'WS', -8, 8, 40, {push: 1.03}),
    K(t('cheque', 'paid') - 0.2, ['mehran', 'prop:cheque'], 'MS', 8, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'story', why: 'HIS LIFE STORY', keys: [K(R.story, ['mehran', 'prop:cheque'], 'MS', -10, 4, 38, {push: 1.05})]},
  {name: 'movie', why: 'clapperboard: the movie', keys: [K(R.movie, ['mehran', 'prop:clap'], 'MS', 12, 4, 38, {push: 1.05})]},
  {name: 'crazy', why: 'push on his smirk: the craziest part', keys: [K(R.crazy, 'mehran', 'MCU', 6, 2, 36, {push: 1.09})]},
  {name: 'papers', why: 'cut: 1999, the official hands him residency papers; he points at the door', keys: [
    K(R.papers, ['mehran', 'official', 'prop:year99'], 'FS', 14, 6, 40, {push: 1.03}),
    K(t('papers', 'papers') - 0.2, ['mehran', 'official', 'prop:permit'], 'MS', -8, 5, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.03}),
    K(t('papers', 'walk') - 0.2, 'mehran', 'MS', 10, 4, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'refuse', why: 'he crosses his arms and refuses', keys: [K(R.refuse, ['mehran', 'official'], 'MS', -6, 4, 38, {push: 1.05})]},
  {name: 'home', why: 'cut: years later, he is old; slow pull-back on the bench', keys: [
    K(R.home, 'mehranOld', 'MS', 10, 4, 38, {push: 1.04}),
    K(t('home', 'terminal') - 0.2, ['mehranOld', 'prop:bench'], 'FS', -14, 8, 40, {move: 'pullpush', bump: 0.15, lead: 0.2, dur: 0.9, push: 1.02})]},
  {name: 'onlyhome', why: 'push: the only home he wanted', keys: [K(R.onlyhome, 'mehranOld', 'MCU', -6, 3, 36, {push: 1.08})]},
  {name: 'left', why: 'cut: 2006, he leaves slowly; camera follows', keys: [K(R.left, ['mehranOld', 'prop:year06'], 'WS', 14, 7, 40, {push: 1.03, track: 12})]},
  {name: 'back', why: 'he returns', keys: [K(R.back, 'mehranOld', 'WS', -18, 5, 42, {push: 1.0, track: 16})]},
  {name: 'end', why: 'the empty bench with a flower; pull back with the jet passing', keys: [
    K(R.end, 'prop:bench', 'MS', 8, 6, 38, {push: 1.02}),
    K(t('end', 'inside') - 0.1, ['prop:bench', 'prop:hbanner'], 'WS', 4, 10, 42, {move: 'pullpush', bump: 0.15, lead: 0.2, dur: 1.2, push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

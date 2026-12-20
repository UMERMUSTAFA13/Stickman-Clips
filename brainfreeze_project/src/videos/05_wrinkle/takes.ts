// CAMERA - "Wrinkle": one take per beat on the sidewalk; push-ins, wider where the cards need room.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const OX = 0;   // same street offset as stage.ts
const shift = (o: Props): Props => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [[v[0][0] + OX, v[0][1], v[0][2]], v[1]]])) as Props;
export const PROPS: Props = shift({
  cards: [[0.7, 1.9, 7.0], [0.9, 1.0, 0.1]],
  cardsHi: [[0.4, 2.2, 7.0], [1.2, 1.0, 0.1]],
});
const SUB = ['trav4', 'prop:cards'];
type Row = [string, string[], 'MCU' | 'MS' | 'FS' | 'WS', number, number, number, number];
const ROWS: Row[] = [
  ['hook', SUB, 'MS', 8, 5, 42, 1.04], ['grip', ['trav4', 'prop:cardsHi'], 'MS', -10, 5, 44, 1.03], ['decades', SUB, 'MS', 10, 4, 38, 1.06], ['sponge', SUB, 'MS', -12, 4, 40, 1.04],
  ['swelling', SUB, 'MS', 12, 4, 40, 1.04], ['scientists', ['official', 'prop:cards'], 'MS', -10, 5, 42, 1.04], ['nerve', ['trav4', 'prop:cardsHi'], 'MS', 10, 5, 44, 1.03], ['never', SUB, 'MS', -12, 4, 40, 1.04],
  ['soak', ['trav4', 'prop:cardsHi'], 'MS', 12, 5, 42, 1.04], ['meant', ['trav4', 'prop:cardsHi'], 'MS', -10, 5, 42, 1.04], ['active', ['trav4', 'prop:cardsHi'], 'MS', 10, 5, 44, 1.03], ['five', ['trav4', 'prop:cardsHi'], 'MS', -10, 5, 44, 1.03],
  ['vessels', ['trav4', 'prop:cardsHi'], 'MS', 8, 5, 44, 1.03], ['shrink', SUB, 'MS', -12, 4, 40, 1.05], ['collapse', SUB, 'MS', 12, 4, 40, 1.04], ['why', ['trav4', 'prop:cardsHi'], 'MS', -8, 5, 42, 1.04],
  ['tire', SUB, 'MS', 10, 4, 40, 1.05], ['smooth', SUB, 'MS', -12, 4, 40, 1.05], ['treads', SUB, 'MS', 12, 4, 40, 1.06], ['push', SUB, 'MS', -10, 4, 40, 1.04],
  ['fingertips', ['trav4', 'prop:cardsHi'], 'MS', 10, 5, 44, 1.03], ['rocks', ['trav4', 'prop:cardsHi'], 'MS', -10, 5, 44, 1.03], ['fish', SUB, 'MS', 12, 4, 38, 1.06], ['dry', ['trav4', 'prop:cardsHi'], 'MS', -10, 5, 42, 1.04],
  ['smooths', SUB, 'MS', 12, 4, 40, 1.05], ['bath', SUB, 'MS', -12, 4, 40, 1.05], ['remember', ['trav4'], 'MCU', 8, 3, 36, 1.08], ['brain', ['trav4', 'prop:cardsHi'], 'MS', 10, 5, 42, 1.05],
  ['tires', ['trav4', 'prop:cardsHi'], 'MS', -8, 5, 44, 1.04],
];
export const TAKES: Take[] = ROWS.map(([name, sub, size, az, el, fov, push]) => ({name, why: `${name}: ${sub.join('+')} ${size}`, keys: [K((R as Record<string, number>)[name], sub, size, az, el, fov, {push})]}));
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

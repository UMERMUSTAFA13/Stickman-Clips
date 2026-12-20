// CAMERA - "Summer": one take per beat on the sidewalk in front of the grocery; push-ins on faces, wider when the explainer cards need room.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
const OX = 0;   // same street offset as stage.ts
const shift = (o: Props): Props => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [[v[0][0] + OX, v[0][1], v[0][2]], v[1]]])) as Props;
export const PROPS: Props = shift({
  cards: [[0.7, 1.9, 7.0], [0.8, 1.0, 0.1]],
  cardsC: [[0.0, 2.1, 7.0], [1.3, 1.0, 0.1]],
  cardsHi: [[0.2, 2.3, 7.0], [1.4, 1.0, 0.1]],
});
type Row = [string, string[], 'MCU' | 'MS' | 'FS' | 'WS', number, number, number, number];   // shot, subjects, size, az, el, fov, push
const ROWS: Row[] = [
  ['hook', ['kid', 'prop:cardsC'], 'MS', 8, 5, 44, 1.04], ['flies', ['trav2', 'prop:cards'], 'MS', -12, 5, 40, 1.05], ['notimagine', ['trav2'], 'MCU', 10, 3, 36, 1.06],
  ['scientists', ['official', 'trav2', 'prop:cardsHi'], 'MS', 8, 6, 46, 1.03], ['math', ['official', 'prop:cards'], 'MS', -10, 5, 40, 1.05], ['five', ['kid', 'prop:cards'], 'MS', 12, 4, 38, 1.05],
  ['twenty', ['kid', 'prop:cards'], 'MS', -12, 5, 40, 1.04], ['thirty', ['trav2', 'prop:cards'], 'MS', 12, 4, 38, 1.05], ['three', ['trav2', 'prop:cards'], 'MS', -12, 5, 40, 1.04],
  ['prop', ['trav2', 'prop:cardsC'], 'MS', 0, 6, 42, 1.03], ['shrinks', ['trav2', 'prop:cardsC'], 'MS', 8, 5, 40, 1.04], ['trick', ['trav2', 'prop:cards'], 'MS', 12, 5, 40, 1.04],
  ['clock', ['trav2', 'prop:cards'], 'MS', -10, 5, 40, 1.04], ['memories', ['trav2', 'prop:cardsHi'], 'MS', 0, 6, 46, 1.03], ['young', ['kid'], 'MCU', 8, 3, 36, 1.07],
  ['first', ['kid', 'prop:cards'], 'MS', -10, 4, 38, 1.05], ['school', ['kid', 'prop:cards'], 'MS', 12, 4, 38, 1.05], ['bike', ['kid', 'prop:cards'], 'MS', -12, 4, 38, 1.05],
  ['place', ['kid', 'prop:cards'], 'MS', 12, 4, 38, 1.05], ['brandnew', ['kid', 'prop:cards'], 'MS', -10, 4, 38, 1.06], ['overtime', ['kid', 'prop:cardsHi'], 'MS', 8, 6, 46, 1.03],
  ['stretch', ['kid', 'prop:cards'], 'MS', -12, 5, 40, 1.04], ['adult', ['trav2', 'prop:cards'], 'MS', 12, 4, 38, 1.04], ['wake', ['trav2', 'prop:cards'], 'MS', -12, 4, 38, 1.05],
  ['commute', ['trav2'], 'WS', 16, 5, 46, 1.0], ['work', ['trav2', 'prop:cards'], 'MS', 10, 5, 40, 1.04], ['autopilot', ['trav2', 'prop:cardsHi'], 'MS', 0, 6, 46, 1.03],
  ['lookback', ['trav2', 'prop:cardsHi'], 'MS', -8, 5, 42, 1.03], ['nothing', ['trav2', 'prop:cards'], 'MS', 10, 4, 38, 1.05], ['vanished', ['trav2', 'prop:cardsHi'], 'MS', 0, 6, 42, 1.03],
  ['slow', ['trav2', 'prop:cards'], 'MS', -12, 4, 38, 1.05], ['break', ['trav2', 'prop:cards'], 'MS', 12, 4, 38, 1.05], ['learn', ['trav2', 'prop:cards'], 'MS', -12, 5, 40, 1.04],
  ['give', ['trav2', 'prop:cardsHi'], 'MS', 8, 5, 42, 1.04],
];
export const TAKES: Take[] = ROWS.map(([name, sub, size, az, el, fov, push]) => ({name, why: `${name}: ${sub.join('+')} ${size}`, keys: [K((R as Record<string, number>)[name], sub, size, az, el, fov, name === 'commute' ? {push, track: 14} : {push})]}));
void t;
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

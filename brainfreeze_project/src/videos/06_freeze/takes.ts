// CAMERA - "Freeze": one take per beat inside the parlour; closer on faces for the pain beats, wider for the diagram beats.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  cards: [[0.7, 1.9, 7.0], [0.9, 1.0, 0.1]],
  cardsHi: [[0.5, 2.1, 7.0], [1.3, 1.1, 0.1]],
  doc: [[0.8, 1.0, 7.4], [0.7, 0.9, 0.2]],
};
type Row = [string, string[], 'MCU' | 'MS' | 'FS' | 'WS', number, number, number, number];
const A = ['trav3', 'prop:cards'], B = ['trav3', 'prop:cardsHi'];
const ROWS: Row[] = [
  ['hook', ['trav3'], 'MCU', 6, 3, 36, 1.06], ['notbrain', B, 'MS', -10, 5, 44, 1.03], ['alarm', B, 'MS', 10, 5, 44, 1.03], ['roof', B, 'MS', -10, 5, 44, 1.03], ['freak', A, 'MS', 10, 4, 40, 1.05],
  ['bite', A, 'MS', -12, 4, 40, 1.05], ['gulp', A, 'MS', 12, 4, 40, 1.05], ['pain', ['trav3'], 'MCU', -8, 3, 36, 1.07], ['stab', A, 'MS', 10, 4, 40, 1.05], ['inside', B, 'MS', -8, 5, 44, 1.03],
  ['zero', B, 'MS', 10, 5, 44, 1.03], ['cannot', B, 'MS', -10, 5, 44, 1.03], ['instead', ['trav3'], 'MCU', 8, 3, 36, 1.08], ['drama', B, 'MS', 10, 5, 44, 1.03], ['cold', B, 'MS', -10, 5, 44, 1.03],
  ['shrink', B, 'MS', 8, 5, 46, 1.03], ['later', A, 'MS', -12, 4, 40, 1.05], ['burst', B, 'MS', 10, 5, 46, 1.03], ['trig', B, 'MS', -10, 5, 44, 1.03], ['called', B, 'MS', 8, 5, 44, 1.04],
  ['weird', ['trav3'], 'MCU', -8, 3, 36, 1.07], ['connects', B, 'MS', 10, 5, 44, 1.03], ['forehead', B, 'MS', -10, 5, 44, 1.03], ['fires', B, 'MS', 10, 5, 46, 1.03], ['confused', B, 'MS', -10, 5, 44, 1.03],
  ['projects', B, 'MS', 8, 5, 44, 1.04], ['doctors', ['doctor', 'trav3'], 'MS', 8, 5, 42, 1.05], ['referred', ['doctor', 'trav3', 'prop:cards'], 'MS', -8, 5, 44, 1.03], ['fastest', ['doctor', 'trav3'], 'MS', 10, 5, 42, 1.05],
  ['press', ['doctor', 'trav3'], 'MS', -8, 5, 42, 1.06], ['tongue', B, 'MS', 10, 5, 46, 1.03], ['heats', B, 'MS', -8, 5, 46, 1.03], ['turns', B, 'MS', 8, 5, 44, 1.04],
];
export const TAKES: Take[] = ROWS.map(([name, sub, size, az, el, fov, push]) => ({name, why: `${name}: ${sub.join('+')} ${size}`, keys: [K((R as Record<string, number>)[name], sub, size, az, el, fov, {push})]}));
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

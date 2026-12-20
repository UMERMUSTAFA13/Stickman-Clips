// SOLIDS for the checkers - "04_summer" (park kit)
import {PARK_SOLIDS} from '../../engine/kits/scenery/park';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...PARK_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [...PARK_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

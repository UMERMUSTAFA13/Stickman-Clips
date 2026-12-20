// SOLIDS for the checkers - "05_wrinkle" (pool kit)
import {POOL_SOLIDS} from '../../engine/kits/scenery/pool';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...POOL_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [...POOL_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

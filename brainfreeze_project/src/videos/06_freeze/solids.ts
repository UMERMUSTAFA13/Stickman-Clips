// SOLIDS for the checkers - "Freeze" (parlour kit)
import {PARLOR_SOLIDS} from '../../engine/kits/scenery/parlor';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...PARLOR_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [...PARLOR_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

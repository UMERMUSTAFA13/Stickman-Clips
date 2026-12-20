// SOLIDS for the checkers - "Liam" (airport kit) + gate waivers (every waiver needs a reason the user accepted).
import {airportSolids} from '../../engine/kits/airport/airportData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...airportSolids()];
/** people never overlap these except the benches they sit on */
export const LOGIC_SOLIDS: Box[] = airportSolids().filter((b) => b[6] !== 'bench');
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

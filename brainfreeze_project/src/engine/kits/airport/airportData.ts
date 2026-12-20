// Airport (Paris CDG Terminal 1 + London Heathrow passport control) set layout - pure data, used by cdg.tsx, stage.ts and the checkers.
// World: the concourse back wall is at z = 0 (wall z -0.4..0); the camera is usually on +z; the floor runs z 0..20; walkers use z 4..9.
// x zones: departures hall -38..-18 | Terminal 1 concourse -16..8 (the red bench) | fast-food + WC 9..26 | Heathrow passport control 28..40
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];   // x0,x1,y0,y1,z0,z1,name
export const WALL_H = 7.2;
export const WINDOWS: {x0: number; x1: number}[] = [{x0: -38, x1: -18.5}, {x0: -14.5, x1: 6.5}];
export const WIN_Y0 = 0.9, WIN_Y1 = 4.9;
export const BENCH: V3 = [-3, 0, 2.35];           // hero red plastic bench (2.6 long); people sit on it
export const BENCH_L = 2.6, BENCH_D = 0.62;
export const BENCHES2: V3[] = [[-7.4, 0, 2.35], [1.5, 0, 2.35]];   // neighbouring grey-blue benches
export const KIOSK = {x0: 7.4, x1: 10.2};          // newspaper kiosk on the concourse
export const FOOD = {x0: 12, x1: 21};              // fast-food counter
export const COUNTER: V3 = [16.5, 0, 2.1];
export const WC = {x: 24.6, w: 1.4};               // WC door
export const CHECKIN: V3[] = [[-35, 0, 2.2], [-31.5, 0, 2.2], [-28, 0, 2.2], [-24.5, 0, 2.2]];
export const HEATHROW = {x0: 27.5, x1: 40};
export const BOOTH: V3 = [33.4, 0, 2.3];           // passport-control desk (glass front)
export const BOOTH_W = 3.6, BOOTH_D = 0.9, BOOTH_H = 0.85;
export const PLANE_Z = -16;                        // the departing jet outside the glass
export const SUITCASES: [number, number, string][] = [[-5.6, 3.1, '#3f6a8a'], [-0.7, 3.2, '#b2391f'], [2.6, 3.4, '#6a4a2a']];

export function airportSolids(): Box[] {
  const o: Box[] = [];
  o.push([-45, 45, 0, WALL_H, -0.5, 0.02, 'concourse wall']);
  for (const c of CHECKIN) o.push([c[0] - 1.4, c[0] + 1.4, 0, 0.88, c[2] - 0.45, c[2] + 0.45, 'check-in desk']);
  o.push([BENCH[0] - BENCH_L / 2, BENCH[0] + BENCH_L / 2, 0, 0.5, BENCH[2] - 0.3, BENCH[2] + 0.3, 'bench']);
  for (const b of BENCHES2) o.push([b[0] - BENCH_L / 2, b[0] + BENCH_L / 2, 0, 0.5, b[2] - 0.3, b[2] + 0.3, 'bench']);
  o.push([KIOSK.x0, KIOSK.x1, 0, 0.92, 0.7, 2.1, 'kiosk']);
  o.push([COUNTER[0] - 3.6, COUNTER[0] + 3.6, 0, 0.88, COUNTER[2] - 0.45, COUNTER[2] + 0.45, 'food counter']);
  o.push([BOOTH[0] - BOOTH_W / 2, BOOTH[0] + BOOTH_W / 2, 0, BOOTH_H, BOOTH[2] - BOOTH_D / 2, BOOTH[2] + BOOTH_D / 2, 'passport booth']);
  for (const s of SUITCASES) o.push([s[0] - 0.25, s[0] + 0.25, 0, 0.55, s[1] - 0.15, s[1] + 0.15, 'suitcase']);
  return o;
}

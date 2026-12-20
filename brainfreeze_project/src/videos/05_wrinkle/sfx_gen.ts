// generator (run once): finds the frame every card/banner pops in and writes sfx.ts cues
import {stage, TOTAL} from './stage';
import fs from 'fs';
const seen = new Map<string, number>(); const cues: {t: number; s: string; why: string}[] = [];
let prev: Record<string, number> = {};
for (let f = 0; f < TOTAL; f++) { const st = stage(f), cur: Record<string, number> = {};
  st.items.forEach((it, i) => { const key = `${it.k}:${it.txt ?? ''}:${i}`; cur[key] = it.t ?? 1; if ((prev[key] ?? 0) <= 0.001 && (it.t ?? 1) > 0.001 && (it.t ?? 1) < 1 && !seen.has(key + f)) cues.push({t: +(f / 30).toFixed(3), s: it.k === 'sign' ? 'stamp' : it.k === 'pie' ? 'ding' : it.k === 'polaroid' ? 'shutter' : it.k === 'brain' ? 'chime_up' : it.k === 'phone' ? 'click' : 'pop', why: `the ${it.k}${it.txt ? ' "' + it.txt + '"' : ''} pops in`}); });
  prev = cur; }
// thin: >= 0.45 s apart (keep the first), at most ~1 per 1.2 s over any 6 s window
const out: typeof cues = []; for (const c of cues) { if (out.length && c.t - out[out.length - 1].t < 0.45) continue; const win = out.filter((o) => c.t - o.t < 6).length; if (win >= 5) continue; out.push(c); }
fs.writeFileSync(__dirname + '/sfx.ts', `// SOUND EFFECTS - "Wrinkle": generated from stage.ts (one cue per card/banner pop, on the exact frame). Mixed at 30 % of the voice by tools/mix_sfx.py.\nimport {type Sfx, cue} from '../../engine/audio/sfx_api';\nexport const SFX: Sfx[] = [\n${out.map((c) => `  cue(${c.t}, '${c.s}', ${JSON.stringify(c.why)}),`).join('\n')}\n];\n`);
console.log(cues.length, '->', out.length, 'cues');

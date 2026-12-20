# "Liam" (Mehran Karimi Nasseri, Terminal 1) - Ricks-clips project
Story files: src/videos/03_liam (timeline, stage, takes, sfx). New airport set: src/engine/kits/airport. Voice: public/liam/voice.wav (gain-only, 86.42 s).
Setup: npm install ; install Chrome/Chromium.
Render (multi-core machine, ~1 h on 4+ cores):
  VIDEO=03_liam npx remotion render src/index.ts Video out/video.mp4 --gl=angle --concurrency=4
Then mix SFX (30%): python3 src/engine/tools/mix_sfx.py (see references/09) with cues from src/videos/03_liam/sfx.ts.
Note: EffectComposer multisampling was set to 0 in src/engine/render/Video.tsx for speed (original = 4).
Gates: VIDEO=03_liam npx tsx src/engine/check/gates.ts  (PASS, hard=0)

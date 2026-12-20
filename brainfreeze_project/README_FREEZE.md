# "Brain Freeze" - why ice cream gives you brain freeze. Setting: a detailed ICE-CREAM PARLOUR (new kit: src/engine/kits/scenery/parlor.tsx)
Story: src/videos/06_freeze   Voice: public/bf/voice.wav (68.60 s, gain-only)   2,058 frames, 33 beats, 46 sound cues
Windows (Command Prompt): npm install ; set VIDEO=06_freeze ; npx remotion render src/index.ts Video out\freeze.mp4 --concurrency=4
(PowerShell: $env:VIDEO="06_freeze"). Add --gl=angle for a graphics error. Voice only: make the SFX list in src/videos/06_freeze/sfx.ts empty.
Gates: set VIDEO=06_freeze && npx tsx src/engine/check/gates.ts -> PASS (hard=0)

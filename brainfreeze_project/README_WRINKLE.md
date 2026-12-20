# "Wrinkle" - why your fingers wrinkle in water. Setting: a SWIMMING POOL (new kit: src/engine/kits/scenery/pool.tsx)
Story: src/videos/05_wrinkle   Voice: public/umer2/voice.wav (83.25 s, gain-only)
Windows (Command Prompt): npm install ; set VIDEO=05_wrinkle ; npx remotion render src/index.ts Video out\wrinkle.mp4 --concurrency=4
(PowerShell: $env:VIDEO="05_wrinkle"). Add --gl=angle for a graphics error. Voice only: make the SFX list in src/videos/05_wrinkle/sfx.ts empty.

# Neon Kart Grand Prix

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Avail0001/neon-kart-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Avail0001/neon-kart-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

Entered in the make.fun bounty: [Make the best kart racer game](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A dependency-free browser kart racer: drift-boost corners, 7 AI rivals, item boxes
(mushroom / shield / star), live standings, minimap, skid marks and a 3-lap cup.

## How to play

Run `node serve.ts`, open http://localhost:8080 and press **Start race**
(or open `game/index.html` directly in a browser).

- Drive: `↑` / `W`, steer: `←` `→` / `A` `D`, brake: `↓` / `S`
- Drift: `Shift` — hold through corners to charge a boost (watch the drift meter)
- Use item: `Space` — mushroom, shield or star from item boxes
- Pause: `P` / `Esc`, mute: `M`, restart: `R`
- Touch controls appear on mobile. `?seed=N` makes a race repeatable.

Race 7 AI rivals over 3 laps, watch your position, lap, speed and best lap on the
HUD, standings and minimap, and finish as high as you can.

## Files

- `game/index.html` — the complete game (no dependencies, works offline)
- `main.ts` — dossier builder: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` (`MAKEFUN_OUTPUT_DIR=out node main.ts`)
- `vendor/makefun-game.ts` — make.fun's dossier library, vendored byte-for-byte
- `screenshots/` — start / play / finish renders (`shots.json` lists their scenes)
- `serve.ts` — tiny local static server for `game/`
- `LICENSE` — MIT

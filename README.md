# THE STOLEN MINUTE — The Hour the Tower Lost

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dikokun/stolen-minute-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dikokun/stolen-minute-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A noir point-and-click mystery in three chapters, built for the
[make.fun best point-and-click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

Blackmoor, New Year's Eve 1899. Fifteen minutes before the Century
Bell, the Great Clock froze at 11:45 and its Keeper vanished.
Detective **Ada Marlowe** — who walks to everything she touches,
lantern in hand — has one frozen hour to work the case: wet footprints
at the gate, a logbook's guilty last page, a safe that wants the year
the tower first sang, four Books of Hours that only speak in order,
a boiler that takes its steam three-one-two, and a gatekeeper whose
lies fold only when the Keeper's crest is whole again.

## Play it

The game is plain static files under `game/` — no build step, no
network. Serve the folder with any static server, or:

```
node serve.ts        # then open http://localhost:8080
```

Left click walks Ada to a hotspot and uses it; right click examines;
Space flashes every hotspot. She remembers what she has seen, and so
do the people lying to her. The case saves itself as you play, in
English or Indonesian.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `buildDossier`.

## Layout

- `game/index.html` — the page and its noir chrome (HUD, dialogue, bag)
- `game/src/art.js` — every painted scene, figure and portrait (canvas)
- `game/src/audio.js` — synthesized sound: rain, a drone, the bell
- `game/src/story.js` — the case: rooms, people, items, puzzles, dialogue
- `game/src/engine.js` — walking, hotspots, dialogue, inventory, journal
- `game/src/main.js` — the title screen and the staged screenshot scenes
- `main.ts` — the handover program; `vendor/makefun-game.ts` is the kit's

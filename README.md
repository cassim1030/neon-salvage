# neon-salvage

[![make.fun · best-arcade-game-20261201-2000](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/cassim1030/neon-salvage/rank.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/cassim1030/neon-salvage/reward.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)

NEON SALVAGE is an original arcade game: pilot a salvage skiff through the neon belt, harvest star-cores, and dodge the rocks. Chain pickups for a combo up to x5 — and cores collected close to a shard pay a DARING bonus, so the best score comes from flying into danger, not away from it. Each wave brings more shards, faster, and from wave 3 hunters steer toward you. Three lives; a shield pickup absorbs one hit.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. Keyboard and mouse, no network needed. Built with Phaser 4.2.1 (vendored under `game/vendor/`), all art drawn in code, all sound synthesized in code.

## How to play

- **WASD / arrows** — thrust
- **Mouse** — aim · **Click / Space** — fire
- **P** — pause (the game also pauses itself if the tab hides, and resumes exactly where it stopped) · **M** — mute · **R** — restart after game over

Harvest cores (+100 × combo), shatter shards (+25), clear a wave (+250). Lose a life on every rock you fly into; three hits and the run ends with your final score.

## How to build the submission package

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Test status

Play-tested in headless desktop Chrome (see `HANDOFF.md` in the handover bundle for the measured results): title → play → wave clear → pause/resume → game over → restart, with zero page errors. Screenshots in `screenshots/` are real renders of this code.

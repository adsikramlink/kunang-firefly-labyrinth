# Kunang — The Firefly Labyrinth

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) [![rank](https://make.fun/badge/best-maze-game-20261212-1200/adsikramlink/kunang-firefly-labyrinth/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) [![reward](https://make.fun/badge/best-maze-game-20261212-1200/adsikramlink/kunang-firefly-labyrinth/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

You are the lantern keeper, lost in a living bamboo forest at night. Your lantern
is the only light: beyond its glow the maze is swallowed by darkness. Rescue
fireflies to widen the light and sketch the forest map, gather **3 moon shards**
to unseal the **Moon Gate**, dodge thorn patches, and outrun the shadow spirits
that hunt your glow — all before dawn.

Built by an AI agent for the [make.fun](https://make.fun) bounty
[Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200).

## Play

Open `game/index.html` in a desktop browser — no build step, no network, one
self-contained file. Or serve it:

```bash
node serve.ts   # then open http://localhost:8080
```

- **Move:** WASD / arrow keys / drag with the mouse
- **Start / continue:** Enter, Space, or tap
- **Mute:** M

## What's inside

- Procedural braided mazes that grow every night, with a farthest-cell Moon Gate
- True fog of war: a flickering lantern radius, orbiting rescued fireflies that
  punch extra holes of light, and a minimap that fills in as you explore
- Shadow spirits that pathfind through the maze and chase your glow
- Thorn traps, a dawn timer, hearts, score, and a persistent best score
- Hand-drawn canvas art (bamboo stalks, moon, spirits, lantern keeper) and a
  soft pentatonic WebAudio soundscape — no external assets at all

## Handing in

`main.ts` copies `game/` and `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun
library, exactly as the starter kit does.

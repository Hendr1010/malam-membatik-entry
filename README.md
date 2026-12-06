[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Hendr1010/malam-membatik-entry/rank.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Hendr1010/malam-membatik-entry/reward.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)

# Malam Membatik — A Batik Workshop Tale

A complete point-and-click adventure in a Javanese batik workshop at dusk, built for the
[make.fun best point-and-click game bounty](https://make.fun/competitions/best-point-and-click-game-20261206-2000).

Pak Darma ordered one batik cloth as a wedding gift — and he arrives tonight. Help Ningrum
finish it before he gets here: wax the pattern with the canting, dip the cloth in the indigo
vat, hang it on the drying line, then hand the finished batik over.

## How to play

Open `game/index.html` in desktop Chrome (any static server works, no network needed) and
click **Mulai membatik**.

- Click a glowing hotspot to walk over and use it. Hovering shows what Ningrum will do.
- The story drives the puzzles: wax → dye → dry → deliver. Ningrum remembers what you did,
  and her lines change after each step.
- Side life: pet Kembang the cat, play the old radio, watch the dusk from the window.
- Keys: `1` / `2` select an inventory item, `M` mutes, `R` restarts.

## What's inside

- `game/index.html` — page shell: canvas, dialogue bar, inventory strip, start/win screens.
- `game/src/workshop.js` — paints the workshop (dusk window, table, indigo vat, drying line).
- `game/src/ningrum.js` — Ningrum and Pak Darma, drawn as readable silhouettes.
- `game/src/hotspots.js` — hotspot places, cursor verbs, always-visible usable hints.
- `game/src/story.js` — the four-stage puzzle chain and Ningrum's remembering lines.
- `game/src/dialogue.js` — typewriter dialogue bar.
- `game/src/inventory.js` — the two-slot bag with painted mini-icons.
- `game/src/sounds.js` — synthesized WebAudio plucks, splash, meow and gong. No audio files.
- `game/src/main.js` — boot, render loop, input, walking.
- `main.ts` — the make.fun hand-in program: copies `game/` and `screenshots/` to `/output`
  and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## Screenshots

Real renders of the game's own code in desktop Chrome: the cover shows mid-game play with
the painted scene, Ningrum, three usable hotspots, a dialogue line and two inventory objects;
the others show the title screen, the indigo dip, and the finished sale.

## License

MIT — see `LICENSE`.

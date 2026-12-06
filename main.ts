// Malam Membatik — make.fun hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Run locally with MAKEFUN_OUTPUT_DIR=out node main.ts, then inspect out/.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const CAPS = {
  dossierTextMaxBytes: 163840,
  shotMaxCount: 4,
  shotMaxBytes: 262144,
  gameMaxEntries: 993,
  gameMaxBytes: 50331648,
  gamePathMaxBytes: 1000,
  indexMaxBytes: 1048576,
};

function abort(message: string): never {
  throw new Error('malam-membatik hand-in: ' + message);
}

function walkGame(dir: string, seen: { entries: number; bytes: number }): void {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const info = statSync(full);
    seen.entries += 1;
    if (seen.entries > CAPS.gameMaxEntries) abort('game/ holds more than 993 entries');
    if (full.length > CAPS.gamePathMaxBytes) abort('a game path is over 1,000 bytes: ' + name);
    if (info.isDirectory()) walkGame(full, seen);
    else if (info.isFile()) {
      seen.bytes += info.size;
      if (seen.bytes > CAPS.gameMaxBytes) abort('game/ is over 48 MiB');
    } else abort('game/ holds a non-file entry: ' + name);
  }
}

function checkGame(): void {
  const gameDir = join(here, 'game');
  const index = join(gameDir, 'index.html');
  if (!existsSync(index)) abort('game/index.html is missing');
  if (statSync(index).size > CAPS.indexMaxBytes) abort('game/index.html is over 1 MiB');
  walkGame(gameDir, { entries: 0, bytes: 0 });
}

function checkShots(): void {
  const dir = join(here, 'screenshots');
  if (!existsSync(dir)) abort('screenshots/ is missing');
  const shots = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  if (shots.length < 3 || shots.length > CAPS.shotMaxCount) {
    abort(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  }
  for (const name of shots) {
    const full = join(dir, name);
    const info = statSync(full);
    if (!info.isFile()) abort('screenshots/' + name + ' is not a file');
    if (info.size > CAPS.shotMaxBytes) abort('screenshots/' + name + ' is over 256 KiB');
    if (!/\.(png|jpe?g)$/i.test(name)) abort('screenshots/' + name + ' is not PNG/JPEG');
  }
}

checkGame();
checkShots();

const out = resolve(outDir);
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: CAPS.dossierTextMaxBytes,
  screenshots: { max: CAPS.shotMaxCount, max_bytes: CAPS.shotMaxBytes },
  game_max_files: CAPS.gameMaxEntries,
  game_max_bytes: CAPS.gameMaxBytes,
  game_path_max_bytes: CAPS.gamePathMaxBytes,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('malam-membatik: wrote ' + join(out, 'dossier.json'));

// Kunang — The Firefly Labyrinth: entrypoint penyerahan untuk bounty maze make.fun.
// Tugasnya sederhana: salin game statis + screenshot ke folder output, lalu
// minta library vendor membangun dossier.json yang dibaca juri.
// Di grader output-nya /output; lokal bisa diarahkan lewat MAKEFUN_OUTPUT_DIR.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const rootDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Batas dari gate bounty: dossier teks maks ~160 KiB, maks 4 screenshot
// masing-masing 256 KiB, pohon game maks 993 entri / 48 MiB, path maks 1000 byte.
const gateCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(name: string, required: boolean): void {
  const from = join(rootDir, name);
  if (!existsSync(from)) {
    if (required) throw new Error(`Kunang: folder ${name}/ tidak ditemukan di samping main.ts`);
    mkdirSync(join(outputDir, name), { recursive: true });
    return;
  }
  cpSync(from, join(outputDir, name), { recursive: true, force: true });
}

mkdirSync(outputDir, { recursive: true });
copyIntoOutput('game', true);
copyIntoOutput('screenshots', false);

try {
  const dossier = buildDossier(outputDir, gateCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Kunang: dossier.json tertulis (${dossier.length} byte) di ${outputDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Kunang: dossier ditolak — ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

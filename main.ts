// news-image-20261126 — "26 November 2026 in One Image" (Node 22, stdlib only).
// The front page in entry.png sums up Thursday 26 November 2026: the US
// tariff proposal for 14 partners, the Dow clawing back a 1,100-point plunge,
// the Cairo tanker fire, the Houthi strike on Saudi ports and Ras Tanura,
// the Macy's 100th parade postponed by a nor'easter, and Pakistan's first
// astronaut reaching Tiangong. A footer strip adds Ukraine, Netanyahu,
// Cartagena and Miss Universe.
// The program below reads that image and writes it out unchanged, so every
// run produces exactly the same bytes — no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(join(here, 'entry.png'));
writeFileSync(target, bytes);

// Read the copy back and confirm it matches, so a short write is caught
// instead of silently shipping a truncated image.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error('entry.png copy mismatch: wrote ' + written.length + ' of ' + bytes.length + ' bytes');
}

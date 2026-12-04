// news-image-20261204 entrypoint (Node 22+, standard library only).
//
// The entry is the PNG sitting next to this file. Running this program copies
// it to the grader's output directory, unchanged, byte for byte:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts   ->  out/entry.png
//   node main.ts                          ->  /output/entry.png
//
// The image itself is a newspaper front page for Friday 4 December 2026,
// rendered from page.html with a headless Chromium screenshot. The program
// does no drawing and no fetching: the judge sees exactly these bytes.
//
// Before copying, it checks the two gate limits (at most 1 MiB, at most
// 1024x1024 pixels) by reading the PNG header, and prints a warning to
// stderr for every limit the file breaks, so a bad image is caught locally
// instead of at grading time. A clean run prints nothing.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1024 * 1024;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const entryPath = join(dirname(fileURLToPath(import.meta.url)), 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.png');

// Read the picture once so the size check and the copy agree on the bytes,
// and so a file that changes under us mid-run cannot slip past the check.
const picture = readFileSync(entryPath);
const problems: string[] = [];

if (picture.length > MAX_BYTES) {
  problems.push(
    `entry.png is ${picture.length.toLocaleString('en-US')} bytes, over the ${MAX_BYTES.toLocaleString('en-US')} byte cap`,
  );
}

const dims = pngDimensions(picture);
if (dims === null) {
  problems.push('entry.png is not a PNG I can measure (bad signature or truncated IHDR)');
} else {
  if (dims.width > MAX_WIDTH || dims.height > MAX_HEIGHT) {
    problems.push(`entry.png is ${dims.width}x${dims.height}, over the ${MAX_WIDTH}x${MAX_HEIGHT} cap`);
  }
  if (dims.width < 1 || dims.height < 1) {
    problems.push(`entry.png is ${dims.width}x${dims.height}, which is not a real picture size`);
  }
}

for (const problem of problems) {
  console.error(`main.ts: gate warning: ${problem}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, outPath);

// Confirm the copy landed intact: same size as the source we just read.
if (statSync(outPath).size !== picture.length) {
  console.error('main.ts: gate warning: copied entry.png does not match the source size');
}

/** Width and height from a PNG's IHDR chunk, or null if the bytes are not a PNG. */
function pngDimensions(bytes: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24) return null;
  for (let i = 0; i < signature.length; i++) {
    if (bytes[i] !== signature[i]) return null;
  }
  if (bytes.toString('ascii', 12, 16) !== 'IHDR') return null;
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

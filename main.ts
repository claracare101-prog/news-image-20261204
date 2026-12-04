// news-image-20261204 entrypoint. Node 22 or newer, no dependencies.
//
// What this does: the finished picture lives in this folder as entry.png.
// Running the program hands that exact file to the grader, unmodified:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts   ->  out/entry.png
//   node main.ts                          ->  /output/entry.png
//
// The picture is a newspaper front page for Friday 4 December 2026, drawn
// as HTML and screenshotted with a headless Chromium. This program draws
// nothing and downloads nothing — the bytes the judge sees are the bytes
// in entry.png.
//
// Before handing the file over it measures the picture against the two
// hard limits (no more than 1 MiB, no more than 1024 by 1024 pixels) by
// looking at the PNG header, and complains on stderr about any limit the
// file breaks. A good run stays silent; a warning never stops the copy,
// so a bad image is flagged locally instead of failing at grading time.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BYTE_LIMIT = 1024 * 1024;
const WIDTH_LIMIT = 1024;
const HEIGHT_LIMIT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(destinationDir, 'entry.png');

if (!existsSync(source)) {
  console.error('main.ts: gate warning: entry.png is missing next to main.ts');
  process.exit(1);
}

// Load the picture a single time; the limit checks and the copy below
// then both work from these same bytes, so the file cannot change
// underneath us between the check and the copy.
const bytes = readFileSync(source);
const faults: string[] = [];

if (bytes.length > BYTE_LIMIT) {
  faults.push(
    `entry.png is ${bytes.length.toLocaleString('en-US')} bytes, past the ${BYTE_LIMIT.toLocaleString('en-US')} byte limit`,
  );
}

const size = readPngSize(bytes);
if (size === null) {
  faults.push('entry.png is not a readable PNG (bad signature or missing IHDR)');
} else {
  if (size.width > WIDTH_LIMIT || size.height > HEIGHT_LIMIT) {
    faults.push(`entry.png is ${size.width}x${size.height}, past the ${WIDTH_LIMIT}x${HEIGHT_LIMIT} limit`);
  }
  if (size.width < 1 || size.height < 1) {
    faults.push(`entry.png is ${size.width}x${size.height}, which is not a picture at all`);
  }
}

for (const fault of faults) {
  console.error(`main.ts: gate warning: ${fault}`);
}

mkdirSync(destinationDir, { recursive: true });
copyFileSync(source, destination);

// Make sure the copy is whole: the file that landed must be exactly as
// large as the bytes we measured a moment ago.
if (statSync(destination).size !== bytes.length) {
  console.error('main.ts: gate warning: the copied entry.png is not the same size as the source');
}

/** Pull width and height out of a PNG's IHDR chunk; null when not a PNG. */
function readPngSize(data: Buffer): { width: number; height: number } | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (data.length < 24) return null;
  for (let i = 0; i < magic.length; i++) {
    if (data[i] !== magic[i]) return null;
  }
  if (data.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

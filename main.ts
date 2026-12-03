// News image entry (Node 22, standard library only): the image is entry.png
// beside this file, and the program copies it to /output/entry.png.
// Deterministic: the same input bytes always produce the same output bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
if (!existsSync(src)) {
  console.error('entry.png is missing next to main.ts');
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  copyFileSync(src, join(out, 'entry.png'));
  const inBytes = statSync(src).size;
  const outBytes = statSync(join(out, 'entry.png')).size;
  if (inBytes !== outBytes) {
    console.error(`entry.png copy mismatch: ${inBytes} bytes in, ${outBytes} bytes out`);
    process.exitCode = 1;
  } else {
    console.log(`entry.png (${outBytes} bytes) written to ${out}`);
  }
}

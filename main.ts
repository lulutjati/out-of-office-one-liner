// Out-of-Office One-Liner Showdown — the make.fun entry point (Node 22, stdlib only).
//
// The entry is a single out-of-office auto-reply line. This program writes
// that line, byte for byte, to entry.txt inside the output directory: the
// grader runs it with /output, and locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness, no clock reads: the same line comes out of
// every run, so the judge always sees exactly this text.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line: I'm away, the Wi-Fi is weak, my excuses are strong — and if
// it's really urgent, call, because I'll answer from a hammock. It reads
// like something a real person would actually set as an auto-reply: warm
// rather than corporate, one dry joke instead of a paragraph, and a voice
// specific enough to picture (someone who answers the phone from a
// hammock is not pretending to be at their desk).
const ENTRY =
  `Away until Monday, somewhere the Wi-Fi is weak and my excuses are strong. Urgent? Call — I'll answer from a hammock.`;

// The gate is the brief itself: 1 to 120 characters, a single line, no
// line breaks, no links, nothing that needs unpacking on a phone screen.
// It must also arrive exactly as written — no stray leading or trailing
// space — and land as one finished thought, ending in a full stop.
// Fail loudly here instead of shipping a bad entry.txt.
if (
  !ENTRY ||
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 120 ||
  ENTRY.includes('\n') ||
  ENTRY !== ENTRY.trim() ||
  !ENTRY.endsWith('.') ||
  /https?:\/\//.test(ENTRY)
) {
  throw new Error(`entry line violates the brief (${[...ENTRY].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');

console.log(`wrote entry.txt (${ENTRY.length} characters)`);

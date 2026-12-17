// Everyone's Mother Has Joined — a one-reply group-chat ender
// for make.fun.
//
// The bounty: one message of 25 words or fewer that ends a heated
// group chat in a single reply. The sealed gate checks that the
// program writes UTF-8 text of 1 to 280 characters to
// /output/entry.txt; the judge then asks which of two lines would
// actually stop a real thread cold, and only then which is funnier.
//
// Most candidate lines argue back, and an argument is just more
// fuel. This one changes the audience instead. The first sentence
// is a flat administrative update — no pleading, no verdict on who
// is right — and it instantly makes every combatant picture their
// own mother reading the last forty messages. The second sentence
// is the sting: permission to continue, phrased so politely that
// continuing becomes the one thing nobody dares do. The chat does
// not get resolved; it gets abandoned, which is how these fights
// really end. Every word is load-bearing: "everyone's" makes it
// mutual assured embarrassment rather than one person's threat,
// and "exactly as you were" quotes their behaviour back at them
// without describing it.
//
// Run with `node main.ts`. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when that variable is set (local verification).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TITLE = "Everyone's Mother Has Joined";
const ENTRY_SLUG =
  'u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26';
const MAX_CHARS = 280;
const MAX_WORDS = 25;

// Tightened after a read-aloud pass: "to this chat" was filler the
// context already supplies, and opening with a flat "Update:" makes
// the announcement sound like a system notice nobody can argue with.
const LINE =
  "Update: I've added everyone's mother. " +
  'Please continue exactly as you were.';

function assertWithinGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${chars} characters, ` +
        `gate allows 1 to ${MAX_CHARS}`,
    );
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${words} words, ` +
        `brief allows at most ${MAX_WORDS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line is only white space`);
  }
  if (line.includes('\n')) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line must be one message`);
  }
  // A chat message never sends padded; reject stray edge white space
  // so the character count the gate sees is the message and nothing else.
  if (line !== line.trim()) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line has leading or trailing white space`,
    );
  }
}

function main(): void {
  assertWithinGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();

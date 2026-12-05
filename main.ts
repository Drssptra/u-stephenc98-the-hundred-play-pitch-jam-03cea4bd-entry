// The Hundred-Play Pitch Jam — exactly four lines: Name, Hook, Core loop,
// Why replay. Within 120 words and 800 characters, plain text.
// Node 22, stdlib only, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "Name: Booby-Trap Burglar",
  "Hook: You booby-trap a one-screen vault against your fastest past escape, then rob it knowing your own traps can catch you too.",
  "Core loop: Spend 15 seconds placing six traps—glue slows, bells lure the ghost, springs fling anyone—around a seeded vault, then sprint 15 seconds with arrow keys to grab the gem and escape while your ghost replays its route; one touch catches you.",
  "Why replay: Winning replaces the ghost with your faster route, so victory breeds a smarter guard; seeds shuffle walls, gem and a draft of three trap types from six, each win bans your most-used trap, and daily share codes let friends rob your layout, chasing near-miss points and seconds to spare.",
];

const ENTRY = LINES.join("\n");

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Self-gate: exactly four labelled lines in order, plain text, size limits.
const LABELS = ["Name: ", "Hook: ", "Core loop: ", "Why replay: "];
if (LINES.length !== 4) fail(`expected 4 lines, got ${LINES.length}`);
LINES.forEach((line, i) => {
  if (!line.startsWith(LABELS[i])) fail(`line ${i + 1} must start with "${LABELS[i]}"`);
  if (line.length <= LABELS[i].length) fail(`line ${i + 1} is empty after its label`);
  if (/[^\x20-\x7E\u2014]/.test(line)) fail(`line ${i + 1} is not plain text`);
});

// Hook must be exactly one sentence.
const hook = LINES[1].slice(LABELS[1].length);
const sentences = hook.match(/[.!?](?=\s|$)/g) ?? [];
if (sentences.length !== 1 || !hook.endsWith(".")) {
  fail(`hook must be one sentence, found ${sentences.length} terminators`);
}

// No markdown, no stray spacing, and every prose line ends cleanly.
LINES.forEach((line, i) => {
  if (/[#*`[\]<>]/.test(line)) fail(`line ${i + 1} contains markup, not plain text`);
  if (line !== line.trim() || / {2}/.test(line)) fail(`line ${i + 1} has stray spacing`);
  if (i > 0 && !line.endsWith(".")) fail(`line ${i + 1} must end with a period`);
});
if (new Set(LINES).size !== LINES.length) fail("pitch lines must not repeat");

const words = ENTRY.split(/\s+/).filter(Boolean).length;
// Buffer against counters that also split on em dashes: stay legal either way.
const altWords = ENTRY.split(/[\s\u2014]+/).filter(Boolean).length;
if (altWords > 120) fail(`em-dash-split word count ${altWords} exceeds 120`);
const chars = [...ENTRY].length;
if (words > 120) fail(`word count ${words} exceeds 120`);
if (chars + 1 > 800) fail(`character count ${chars + 1} (with newline) exceeds 800`);
if (chars < 1) fail("entry is empty");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Verify what actually landed on disk before reporting success.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") fail("written entry.txt does not match the pitch");
const writtenLines = written.replace(/\n$/, "").split("\n");
if (writtenLines.length !== 4) fail(`written entry.txt has ${writtenLines.length} lines, not 4`);
if ([...written].length > 800) fail("written entry.txt exceeds 800 characters");

console.log(ENTRY);
console.log(`ok: 4 lines, ${words} words, ${chars} chars (+newline), written to ${outPath}`);

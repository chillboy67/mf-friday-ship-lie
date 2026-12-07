// Entry for make.fun: The Friday Ship Lie-Off.
// One line, at most 140 characters: the most convincing lie you tell
// yourself right before shipping on a Friday.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "It's Friday, the tests are green, and if it breaks, Monday-me is a different person with different problems.");

// One line, 108 characters — the lie is the handoff to a future self who
// never agreed to any of this. Green tests are the alibi.
// The lie is the entry: nothing else is written to /output.

// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-star review of Planet Earth (at most 159 characters)
// to /output/entry.txt, where the make.fun gate scorer reads it.
//
// The review: a real one-star-review voice, a grievance only Planet Earth
// could earn — the planet is 71% water, yet almost all of it is undrinkable
// (about 97% of it is salt water) — with the punchline landing before the
// limit does. No weather, no traffic, no Mondays. The "landlord" is the
// Sun: it set the terms 4.5 billion years ago and has never once come round
// to fix anything. The em dash counts as one character toward the gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. 4.5 billion years old, 71% water, and most of it is undrinkable — the landlord won't even fix the tap.";

// Gate: the scorer accepts 1–159 characters, a single line, non-blank.
if ([...ENTRY].length < 1 || [...ENTRY].length > 159 || ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error(`entry violates the 1–159 single-line gate (${[...ENTRY].length} chars)`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`);

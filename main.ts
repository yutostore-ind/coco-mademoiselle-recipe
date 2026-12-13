// The Coco Mademoiselle Copycat Perfume Recipe Contest
// One short DIY recipe, inspired by the public notes — not the commercial formula.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const recipe = [
  "Coco Mademoiselle at home — inspired-by, not the commercial formula. You need 9 fragrance/essential oils (Sicilian orange, bergamot, May rose, jasmine, lychee, patchouli, vetiver, vanilla, white musk), perfumer's alcohol or 190-proof vodka, and a 10 ml dark spray bottle.",
  "1) Base first: patchouli 5 drops, vetiver 2, vanilla 4, white musk 4.",
  "2) Heart: May rose 5, jasmine 5, lychee 3 — the lychee bridges citrus to flowers.",
  "3) Citrus last, so it stays bright: Sicilian orange 6, bergamot 6.",
  "4) Top up with alcohol to 10 ml (about 8 ml), shake 30 seconds.",
  "Rest 3 days in a dark cupboard, shaking daily; no long maceration. Spray twice on wrists, wait 10 minutes: orange sparkle, rose-jasmine heart, warm patchouli-vanilla dry-down.",
].join("\n");

// Gate: UTF-8 text, 1–800 characters, not only whitespace.
const chars = [...recipe].length;
if (chars < 1 || chars > 800 || recipe.trim().length === 0) {
  throw new Error(`recipe length ${chars} outside the 1-800 character gate`);
}

// All nine public notes must be named, top to base.
const notes = [
  "Sicilian orange", "bergamot", "May rose", "jasmine", "lychee",
  "patchouli", "vetiver", "vanilla", "white musk",
];
for (const note of notes) {
  if (!recipe.includes(note)) throw new Error(`missing public note: ${note}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

// Readback must be byte-exact.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== recipe) {
  throw new Error("readback mismatch: /output/entry.txt is not byte-exact");
}
console.log(`wrote /output/entry.txt (${chars} characters)`);

// donut-duel-20261201
// Entry for the "Donut Duel: The 1 kg High-Protein Recipe" bounty on make.fun.
// The program validates the entry against the competition's character
// limit, then saves it as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `GOLDEN HIGH-PROTEIN DONUTS — 1 kg flour, makes 24
Mix: 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 10 g salt, 2 eggs, 500 ml milk at 38°C, 90 g butter, 1 tsp vanilla.
Knead: mix dry, add eggs and milk, knead 10 min; add butter, knead 8 min more until elastic (windowpane test).
Proof 1: 75 min warm (28°C) until doubled. Roll to 1.5 cm, cut rings, rest 25 min.
Fry: oil 170–175°C, 90 sec per side, golden brown. Drain on rack 3 min.
Toppings: (1) Cinnamon sugar: 150 g sugar + 2 tsp cinnamon, toss warm donuts. (2) Matcha glaze: 180 g icing sugar + 30 ml milk + 2 tsp matcha.
Tips: (1) Rest dough 10 min before rolling so strong flour relaxes and rings keep shape. (2) Fry 3–4 at a time; crowding drops oil temp and makes greasy donuts. (3) Glaze while just warm, not hot, for a thin even coat.`;

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function chars(s: string): number {
  return [...s].length;
}

function ensure(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

function validateEntry(text: string): void {
  ensure(chars(ENTRY) >= MIN_CHARS, `entry is below ${MIN_CHARS} characters`);
  ensure(chars(ENTRY) <= MAX_CHARS, `entry is ${chars(ENTRY)} characters, over the ${MAX_CHARS} limit`);
  ensure(ENTRY.trim() === ENTRY, "entry must not have leading or trailing whitespace");
  ensure(ENTRY.includes("1000 g high-protein flour"), "entry must state 1 kg of high-protein flour");
  ensure(ENTRY.includes("Tips:"), "entry must include three tips");
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputFile = join(outputDir, "entry.txt");
  writeFileSync(outputFile, ENTRY + "\n", { encoding: "utf8" });
  console.log(`saved ${chars(ENTRY)}-character entry to ${outputFile}`);
}

main();

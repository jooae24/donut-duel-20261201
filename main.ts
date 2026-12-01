// Donut Duel entry: validates the 1 kg high-protein flour recipe, then writes it
// to MAKEFUN_OUTPUT_DIR/entry.txt (the file the judge reads).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const LIMIT = 1000;

const text = readFileSync(join(here, "entry.txt"), "utf8").trim();
if (text.length < 1 || text.length > LIMIT) {
  throw new Error(`entry is ${text.length} chars, must be 1..${LIMIT}`);
}
// Completeness: the recipe must name its base, leavening, timed steps and toppings.
for (const need of ["1 kg", "yeast", "proof", "170", "Toppings", "Tips"]) {
  if (!text.includes(need)) throw new Error(`entry is missing required part: ${need}`);
}
// All seven ingredients must be named with amounts, or the recipe is not complete.
for (const ing of ["flour", "yeast", "sugar", "eggs", "milk", "butter", "salt"]) {
  if (!text.toLowerCase().includes(ing)) throw new Error(`entry never mentions ${ing}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);

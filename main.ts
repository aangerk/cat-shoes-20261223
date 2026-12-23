// The Funniest One-Line Excuse for Being Late Because Your Cat Sat on
// Your Shoes — one line, under 160 characters, sent to a boss/teacher/
// friend. Writes the entry to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "12 min late (not snoozing): my cat's asleep on BOTH warm shoes, purring, one eye open. Can't move her - 2am treaty: half my pillow for no 3am zoomies.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: one line, under 160 characters; trailing newline counts too.
  if (chars < 1 || chars + 1 >= 160) throw new Error(`gate: ${chars} chars, need <159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  for (const term of ["12 min late (not snoozing)", "BOTH warm shoes", "purring, one eye open", "Can't move her", "2am treaty: half my pillow for no 3am zoomies"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);

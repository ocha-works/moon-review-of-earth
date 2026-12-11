// The Moon has had four billion years to form an opinion. This is it:
// the tides it hauls in and out, the one species that finally looked
// back, and the lights that species built so it could stop.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sting is in the last clause: the lights are not progress the Moon
// admires, they are the excuse to stop looking up. "never had to again"
// lands that abandonment harder than a conditional "wouldn't have to".
const review: string =
  "Four billion years I've pulled your oceans in and out twice a day; " +
  "the only species to stare back built lights so it never had to again.";

// Gate self-check: one English line, 1-140 characters, not blank.
function checkGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("review must not be blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("review must be a single line");
  }
  const count = [...line].length;
  if (count < 1 || count > 140) {
    throw new Error(`review is ${count} characters; the limit is 140`);
  }
}

checkGate(review);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");

console.log(`wrote ${[...review].length} characters to ${join(outDir, "entry.txt")}`);

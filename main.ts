// Entry for the make.fun bounty
// "The Funniest One-Line Thing Your Laptop Said Before Dying".
//
// A constant and a file write: the last words go into entry.txt inside
// the output directory named by MAKEFUN_OUTPUT_DIR (or /output). No
// inputs, no state, standard library only — the same bytes on every run,
// which is more than the laptop managed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "'Tell my charger... I always loved the outlet by the couch.' - my laptop, at 0%, mid-update.";

function main(): void {
  // A set-but-empty MAKEFUN_OUTPUT_DIR counts as unset: || sends it to
  // the /output fallback instead of an empty path.
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LAST_WORDS + "\n", "utf8");
}

main();

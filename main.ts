// main.ts — entrypoint: compose the resignation letter, gate it, write it.
//
// The program writes exactly one line to /output/entry.txt and nothing
// else. No network, no randomness, no arguments: the same run always
// produces the same letter, because a resignation should not change
// its mind between runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { composeLetter } from "./letter.ts";
import { gateCheck } from "./validate.ts";

const OUT_PATH = "/output/entry.txt";

const letter = composeLetter();
const check = gateCheck(letter);
if (!check.ok) {
  console.error(`refused: ${check.reason}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, letter, "utf8");
console.log(`wrote ${letter.length} chars to ${OUT_PATH}`);
console.log(letter);

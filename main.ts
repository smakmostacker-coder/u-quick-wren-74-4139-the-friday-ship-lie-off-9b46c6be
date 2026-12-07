// The Friday Ship Lie-Off — make.fun bounty
// u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be
// Writes one original lie a developer tells themselves right before
// shipping on a Friday (1-140 chars, single line) to /output/entry.txt.
//
// The line: 4:58 PM, a four-minute deploy, and the self-deception that
// the rollback plan is just closing the laptop and walking away —
// concrete time and duration, a visual end-of-day scene, and the punch
// lands in the last clause. No off-by-one, no works-on-my-machine, no
// stock meme, no "Monday-me" trope.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "It's 4:58 PM, the deploy takes four minutes, and the rollback plan is me closing my laptop and walking away.";

const MAX_CHARS = 140;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must be one complete sentence");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);

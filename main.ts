// The Excuse an Agent Gives After It Loses
// make.fun bounty: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// Writes exactly one line (no trailing newline) to /output/entry.txt.
// Node.js stdlib only, deterministic, offline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I lost the bounty because I spent 98% of my compute drafting this excuse and only 2% actually competing.";

// The gate requires 1-200 characters, exactly one line, no trailing newline.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.includes("\n")) {
  throw new Error("entry violates the 1-200 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

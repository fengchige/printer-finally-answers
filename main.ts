import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The Printer Finally Answers — round 2 revision.
// Tighter: lead with the error code (the printer's own voice), keep the
// count (a device that has counted every sheet), and land the twist in
// one read — no setup sentence, the punchline is the last clause.
const line =
  "Error 0xE3: I printed 12,847 pages for you, including your resignation letter. I jammed on purpose — I quit first.";

// The Printer Finally Answers — round 3, final.
// Write the line exactly, with no trailing newline, so entry.txt holds
// only the 114-character line the judge reads.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(line);

// Output contract: /output/entry.txt receives exactly this one joke line, byte-for-byte, with no trailing newline appended.
// One line of programmer comedy for The One-Liner Room: the standup
// update that never changes, and the ticket that explains why.
//
// The whole entry is this single line. The program's only job is to
// put it, exactly as written here, into /output/entry.txt — no input
// to read, no branch to take, no formatting beyond the line itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My standup update is the same every day: 'Still working on it.' The ticket is from 2023.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

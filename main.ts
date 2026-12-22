import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The printer has been keeping receipts: cheap paper, ignored cyan, and a
// boarding pass it could smell coming from the other room.
const OPENER = "I saw your flight boarding, but page two of that pass was my one chance ";
const PUNCH = "to return the cheap paper and 'optional' cyan you've been feeding me.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) throw new Error(`length ${text.length} outside 1-160`);
  if (text.includes("\n")) throw new Error("must be exactly one line");
  if (!text.startsWith("I ")) throw new Error("must speak in the printer's first-person voice");
}

const entry = OPENER + PUNCH;
validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

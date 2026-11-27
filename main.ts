import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line of earned pride: a girl who practiced one song for a year,
// and the quiet second before her grandmother stands up first.
const LINE =
  "She'd practiced the same song for a year, and when the last note landed, the room stayed quiet for a second — then her grandmother stood up first.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate: 1 to 240 characters, not only whitespace, a single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry must be 1-240 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Self-check: what landed on disk must be exactly the line —
// no trailing newline, no extra bytes.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("written entry does not match the line exactly");
}
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);

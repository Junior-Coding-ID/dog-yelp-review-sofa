// Dog v2 — one-line Yelp review of living with a human, from the dog.
// Slug: u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde
// Node-only: no dependencies, writes the entry to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "★★★☆☆ The human peels my fur off their pants with a lint roller like I didn't place it myself; I stay to redo the work.";

// Self-check (strengthened): exact locked text shape, not just the limit.
// - exactly 119 characters, and within the 199-character limit
// - 129 UTF-8 bytes (the five stars are 3 bytes each: ★ U+2605, ☆ U+2606)
// - three filled stars + two empty stars, then a space (3-out-of-5 rating)
// - single line, no leading/trailing whitespace, ends with a full stop
const charCount = [...ENTRY].length;
const byteCount = Buffer.byteLength(ENTRY, "utf8");
if (charCount > 199) {
  throw new Error(`entry too long: ${charCount} chars (limit 199)`);
}
if (charCount !== 119) {
  throw new Error(`entry must be exactly 119 chars, got ${charCount}`);
}
if (byteCount !== 129) {
  throw new Error(`entry must be exactly 129 UTF-8 bytes, got ${byteCount}`);
}
if (!ENTRY.startsWith("★★★☆☆ ")) {
  throw new Error("entry must open with the 3-of-5 star rating '★★★☆☆ '");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line with no newline");
}
if (ENTRY !== ENTRY.trim() || !ENTRY.endsWith(".")) {
  throw new Error("entry must have no edge whitespace and end with '.'");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Read-back check: what landed on disk must be byte-identical to ENTRY,
// with no trailing newline added.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error(`read-back mismatch at ${outputPath}`);
}

console.log(
  `wrote ${outputPath}: ${charCount} chars, ${byteCount} UTF-8 bytes, self-check OK`,
);
console.log(ENTRY);

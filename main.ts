// Dog v1 — "Your dog's one-line Yelp review of living with you"
// Writes the locked final review (126 chars) to /output/entry.txt.
// Clean-room build, written in this session. No Deno APIs, Node only.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★★★★☆: The human bans me from the sofa but steals my floor pillow; I return because that sofa sheds popcorn after movie night.";

// Gate self-check: the sealed scorer only accepts 1-199 chars of non-blank
// UTF-8 text. Fail loudly here instead of shipping an invalid entry.
const len = [...REVIEW].length;
if (len < 1 || len > 199 || REVIEW.trim().length === 0) {
  throw new Error(`entry length ${len} is outside the 1-199 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");

// Your Houseplant Writes Your Performance Review
// make.fun bounty: u-crisp-walrus-32-your-houseplant-writes-your-8bce241f
// Writes one line — the annual performance review a houseplant files on its owner —
// to /output/entry.txt, as the program/v1 harness requires.
//
// The joke, against the judge's brief:
//   - the plant is the manager and the owner is the employee under review;
//   - the owner's two-week holiday is filed as "unapproved leave";
//   - one glass of water on return is treated as if it settled the absence;
//   - the dark corner (bad light placement) is an open action item with no plan.
// Flat appraisal language throughout ("Rating: Needs Improvement"), specific
// petty grievances (14 days, one glass of water, the dark corner), no
// leaf/water/drooping wordplay.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "Rating: Needs Improvement. Employee took 14 days' unapproved leave, returned with one glass of water as if that settled it, and still has no plan for the dark corner. \u2014 The fern";

// Gate sanity check, mirroring the kit: UTF-8, 1-200 characters, not only whitespace.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Verify what was actually written.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("written entry does not match the intended text");
}

// The Funniest Excuse for Skipping a Meeting — writes one line to /output/entry.txt
// Gate: 105 chars (max 200), one line, no trailing newline.
// The excuse is a negotiation: the calendar agreed the meeting was an email.
// (Verified: 105 chars, gate max 200.)
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "Sorry I missed the meeting, my",
  "calendar and I had a long",
  "talk, and we agreed it",
  "could have been an",
  "email.",
];

// Join the parts with single spaces into the final line.
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

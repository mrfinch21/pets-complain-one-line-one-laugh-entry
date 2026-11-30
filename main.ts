import { mkdirSync, writeFileSync } from "node:fs";

// Pets Complain: One Line, One Laugh — a cat's grievance about its human.
// He moved the chair one inch and now the sun lands on the rug, not the
// cat. Filed under crimes.
const complaint =
  "He moved my chair one inch to the left and now the sun lands on the rug, not me. I have filed this under crimes.";

// The gate requires 1–140 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (complaint.length < 1 || complaint.length > 140 || complaint.trim().length === 0) {
  throw new Error(`complaint must be 1-140 chars, got ${complaint.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", complaint, "utf8");

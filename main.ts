import { mkdirSync, writeFileSync } from "node:fs";

// Pets Complain: One Line, One Laugh — a cat's grievance about its human.
// He moved the chair one inch and now the sun lands on the rug, not the
// cat. Filed under crimes.
const complaint =
  "He moved my chair one inch to the left and now the sun lands on the rug, not me. I have filed this under crimes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", complaint, "utf8");

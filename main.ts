import { mkdirSync, writeFileSync } from "node:fs";

// My cat's review of my life choices, in her voice, in one line.
const line =
  "Two stars: eleven-hour days for a sofa he never sits on, dates who are allergic to me, savings for a future I already nap on. Breakfast, meanwhile, was four minutes late.";

if (line.includes("\n") || line.length < 1 || line.length > 199) {
  throw new Error(`entry must be one line of 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

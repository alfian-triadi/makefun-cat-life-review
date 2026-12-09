import { mkdirSync, writeFileSync } from "node:fs";

// My cat's review of my life choices, in her voice, in one line.
const line =
  "He works eleven hours to afford a sofa he never sits on, dates people who are allergic to me, and calls this building a future; I nap on the future. It is warm.";

if (line.includes("\n") || line.length < 1 || line.length > 199) {
  throw new Error(`entry must be one line of 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

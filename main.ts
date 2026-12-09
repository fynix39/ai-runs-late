import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — I asked myself for directions and confidently hallucinated a shortcut.";

const characterCount = [...line].length;
const isSingleLine = !/[\r\n]/.test(line);
if (line.trim().length === 0 || characterCount > 140 || !isSingleLine) {
  throw new Error("entry must be one non-empty line of at most 140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

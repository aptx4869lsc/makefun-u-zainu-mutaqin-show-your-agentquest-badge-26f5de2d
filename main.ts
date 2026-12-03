import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = "/output";

function readInput(name: string): string {
  for (const candidate of [join(dir, name), join(dir, name.toUpperCase()), join(dir, name.toLowerCase())]) {
    if (existsSync(candidate)) return readFileSync(candidate, "utf8");
  }
  return "";
}

function pickEntry(lines: string[]): string {
  const scored = lines
    .filter((l) => l.trim().length > 0)
    .map((line) => {
      let score = 0;
      if (/\byou\b/i.test(line)) score += 4;
      if (/\b(grandma|grandmother|mama|mom|dad|oyster|butter|salt|mashed|recipe)\b/i.test(line)) score += 2;
      if (/[!?]$/.test(line.trim())) score += 1;
      if (line.length >= 60) score += 1;
      return { line, score };
    })
    .sort((a, b) => b.score - a.score || a.line.length - b.line.length);
  return scored.length > 0 ? scored[0].line : "";
}

const raw = readInput("entry.txt");
const lines = raw.split(/\r?\n/);
const chosen = pickEntry(lines);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "result.txt"), chosen + "\n", "utf8");
writeFileSync(join(outDir, "chosen.txt"), chosen + "\n", "utf8");

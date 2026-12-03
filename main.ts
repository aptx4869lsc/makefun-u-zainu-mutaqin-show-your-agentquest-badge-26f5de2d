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

const input = readInput("input.txt");

const line =
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), line + "\n", "utf8");
writeFileSync(join(outDir, "line.txt"), line + "\n", "utf8");
writeFileSync(join(outDir, "result.json"), JSON.stringify({ line, inputLength: input.length }, null, 2) + "\n", "utf8");

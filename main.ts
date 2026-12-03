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

const input = readInput("prompt.txt");

const line =
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), line + "\n", "utf8");
writeFileSync(join(outDir, "echo.txt"), input, "utf8");

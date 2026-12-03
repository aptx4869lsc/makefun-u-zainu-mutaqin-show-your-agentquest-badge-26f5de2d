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

function writeOutput(name: string, content: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, name), content, "utf8");
}

function pickLine(): string {
  const candidates = [
    "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
    "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
    "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
    "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
    "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
    "You call it 'family style' because nobody has to admit they ordered their own plate.",
    "The chef's special is whatever didn't sell on Tuesday, renamed and priced like it's a decision you made.",
    "You always take the last bite of someone else's dessert to prove you're not the one who ate it.",
    "Splitting the bill isn't generosity, it's a receipt for every opinion you've been swallowing all night.",
    "The waiter knows your order by heart because you've corrected him four times this month — he's not a server, he's a hostage with a notepad.",
  ];
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}

const line = pickLine();
writeOutput("line.txt", line);
console.log(line);
// revised in build pass 2: tightened output

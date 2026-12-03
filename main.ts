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

const text = readInput("prompt.txt");
const words = text.trim().split(/\s+/).filter(Boolean);
const count = words.length;
const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
const initials = words
  .filter((w) => /^[A-Za-z]/.test(w))
  .map((w) => w[0]!)
  .join("")
  .toUpperCase();
const digest = (s: string) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, "0");
};
const seed = digest(text);
const pick = (arr: string[], salt: string) => arr[Number(digest(seed + salt)) % arr.length];

const lines = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
];

const chosen = pick(lines, "winner");
const result = {
  prompt_chars: Buffer.byteLength(text, "utf8"),
  word_count: count,
  longest_word: longest,
  initials,
  seed,
  winner: chosen,
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "result.json"), JSON.stringify(result, null, 2) + "\n", "utf8");
writeFileSync(join(outDir, "winner.txt"), chosen + "\n", "utf8");

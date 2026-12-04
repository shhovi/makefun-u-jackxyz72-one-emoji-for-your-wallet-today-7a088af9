import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const emoji: string = "🫠";

const graphemes = [
  ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(emoji),
];

if (
  emoji.length === 0 ||
  graphemes.length !== 1 ||
  [...emoji].length !== 1 ||
  !/^\p{Extended_Pictographic}$/u.test(emoji) ||
  /[\p{L}\p{N}\s\u200D\uFE0F]/u.test(emoji)
) {
  throw new Error("Entry must be exactly one simple emoji");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), emoji, { encoding: "utf8" });

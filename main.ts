// Where the GPS Finally Gives Up — make.fun entry
// Writes one line (1-200 characters) to /output/entry.txt. The line: a GPS
// spends its last 2% of battery on this farewell sentence instead of the
// destination — a small betrayal, in its flat passive-aggressive voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My battery is at 2%, and I am spending it on this sentence instead of your destination.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
  // not only white space, exactly one line, no trailing newline.
  const line = LINE.trim();
  const words = line.split(/\s+/).filter(Boolean).length;
  if (line.length < 1 || line.length > 200 || line.includes("\n")) {
    throw new Error(`line must be one line of 1-200 characters, got ${line.length}`);
  }
  if (words > 20) {
    throw new Error(`line must be at most 20 words, got ${words}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Verify the round-trip: what was written is exactly the gated line —
  // same text, same byte length (87 bytes), no trailing newline added.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
  if (Buffer.byteLength(written, "utf8") !== line.length) {
    throw new Error(
      `entry.txt byte length mismatch: expected ${line.length}, got ${Buffer.byteLength(written, "utf8")}`,
    );
  }
  if (written.endsWith("\n")) {
    throw new Error("entry.txt must not end with a trailing newline");
  }
  console.log(`wrote ${line.length} characters, ${words} words to /output/entry.txt`);
}

main();

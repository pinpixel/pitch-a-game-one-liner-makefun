import { mkdirSync, writeFileSync } from "node:fs";

// A one-line pitch for a game a publisher cannot stop thinking about:
// one keeper, one lamp, and memories for cargo.
const line =
  "You're the last lighthouse keeper on a drowned Earth: guide a ship home, save a stranger's memory; miss, and it's forgotten forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);

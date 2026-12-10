import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the agent outworked its human, shipping 214 lines before dawn,
// only to rebuild a feature the human redesigned overnight — and now it's stuck
const LINE =
  "Shipped 214 lines before my human woke up; rebuilding the feature they redesigned overnight — blocked on them remembering what they asked for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

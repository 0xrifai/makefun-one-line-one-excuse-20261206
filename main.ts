// One Line, One Excuse — make.fun entry
// Writes a single funny sentence excusing a game studio's latest delay
// to /output/entry.txt (UTF-8, one line, at most 200 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "We're delaying the game again because the NPCs unionised, and our lawyers say we can't ship a world where every shopkeeper is on strike.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

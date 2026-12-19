// Mask API keys, emails, card numbers in order; leave every other byte untouched.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const names = readdirSync("/input");
const name = names[0];
const text = readFileSync(join("/input", name), "utf8");
const out = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", name.replace(/\.[^.]*$/, "") + ".out"), out);

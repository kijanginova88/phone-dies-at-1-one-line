import { writeFileSync, mkdirSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My phone died at 1% seconds after I texted 'don't worry, my battery's fine' — the lie outlived the phone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const __content = JOKE;
if (typeof __content !== "string" || __content.trim().length === 0) {
  throw new Error("entry is empty");
}
if (__content.length > 140) {
  throw new Error("entry exceeds 140 characters");
}
writeFileSync(join(outDir, "entry.txt"), __content, "utf8");
chmodSync(join(outDir, "entry.txt"), 0o644);
const __written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (__written !== __content) {
  throw new Error("verification failed: written bytes differ from entry");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${__content.length} chars)`);

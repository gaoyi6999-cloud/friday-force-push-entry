import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "I force-pushed on Friday because main looked lonely; the conflicts are just it hugging back.";
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log("Friday hug ready.");

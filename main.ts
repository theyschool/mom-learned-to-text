// Mom Just Learned to Text: The One-Liner (make.fun, $2)
// Gate: /output/entry.txt must be UTF-8 text of 1-120 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// New-texter energy: double exclamation marks, an accidental like on the
// ex's ancient beach photo, and dinner plans, all in one breath.
const text =
  "Hi honey, it's Mom!! I learned to text. Also I accidentally liked your ex's beach photo from 2019. Dinner Sunday!!";

if (text.length > 120) throw new Error(`text is ${text.length} chars, limit 120`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(`wrote /output/entry.txt (${text.length}/120 chars): ${text}`);

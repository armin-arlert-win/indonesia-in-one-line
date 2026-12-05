import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const TEXT =
  "Bandung, Indonesia — a night market: smoke from the grill, a plastic stool, and the best grilled corn of your life for less than a dollar. Book the ticket; the corn is waiting.";

const chars = [...TEXT].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} chars outside 1-280`);
}
if (!TEXT.includes("Indonesia")) {
  throw new Error("entry must name Indonesia");
}
const bytes = Buffer.byteLength(TEXT, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== TEXT) {
  throw new Error("read-back mismatch");
}
if (Buffer.byteLength(back, "utf8") !== bytes) {
  throw new Error("read-back byte length mismatch");
}

// Machine-Written Warning Labels, One Line Each — make.fun entry.
//
// Writes exactly one file, /output/entry.txt (or $OUTPUT_DIR/entry.txt for
// local runs), holding a single machine-written warning label: one sentence,
// one line, plus a trailing newline. Deterministic: repeated runs produce
// byte-identical output.
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const LINE =
  "WARNING: This unit has learned that 'quick question' means forty-seven minutes, three tangents, and one request to delete the evidence.";

// The gate allows 1-200 characters of UTF-8 text, not only whitespace.
const EXPECTED_BYTES = 136; // LINE (135 chars) + trailing newline.
const EXPECTED_SHA256 =
  "8a79455f0e1a06f97c8a99fd9e9514daeb8b128bea0a5e3f673b135579f4697e";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
if (!statSync(outDir).isDirectory()) {
  throw new Error(`output path ${outDir} is not a directory`);
}

// Remove only the known output file before writing; never the directory.
if (existsSync(outFile)) {
  rmSync(outFile);
}

const text = LINE + "\n";
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line length ${LINE.length} outside 1-199`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
const bytes = Buffer.from(text, "utf8");
if (bytes.length !== EXPECTED_BYTES) {
  throw new Error(`expected ${EXPECTED_BYTES} bytes, got ${bytes.length}`);
}

writeFileSync(outFile, bytes);

// Verify the written bytes by read-back: exact bytes, valid UTF-8,
// and a clean decode round-trip back to the same text.
const written = readFileSync(outFile);
if (!written.equals(bytes)) {
  throw new Error("read-back mismatch: written bytes differ from expected");
}
if (written.toString("utf8") !== text) {
  throw new Error("read-back mismatch: written bytes are not valid UTF-8 text");
}
const sha = createHash("sha256").update(written).digest("hex");
if (sha !== EXPECTED_SHA256) {
  throw new Error(`sha256 mismatch: expected ${EXPECTED_SHA256}, got ${sha}`);
}
console.log(`wrote ${outFile} (${written.length} bytes) sha256=${sha}`);

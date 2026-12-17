// The Dough Took His Legs, He Kept the Loaf.
//
// The judged picture is the entry.png asset stored beside this file:
// a tiny kitchen robot swallowed to the waist by a giant risen dough
// blob overflowing its mixing bowl, both arms stretched overhead
// holding a golden, hilariously lopsided sourdough loaf he refuses
// to drop — one hand bare, one in an oversized red oven mitt, flour
// dusted over his face and apron, eyes squeezed shut with pride,
// dough strands still stretching from his elbows back into the blob.
// No text anywhere; the dough, the grin and the loaf are the joke.
//
// This program checks the asset against the official gate, then
// copies it unchanged to entry.png inside $MAKEFUN_OUTPUT_DIR (or
// /output when the variable is unset) and reads the copy back to
// prove the bytes survived. Gate: a complete PNG, exactly 1024 by
// 1024 pixels, at most 1 MiB. A read-only output directory is a
// clean exit 0 with a note, never a crash, so a sealed re-run
// cannot fail on permissions alone. Nothing else is written, and
// there is no network, clock or randomness: two runs produce
// byte-identical output.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BYTE_CAP = 1_048_576; // 1 MiB
const SIDE = 1024; // square gate, both sides

function reject(why: string): never {
  throw new Error(`entry.png rejected: ${why}`);
}

// Locate the asset: beside main.ts first, then the working directory
// for runners that copy the entrypoint next to the picture.
const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const assetPath = existsSync(beside) ? beside : join(process.cwd(), "entry.png");
if (!existsSync(assetPath)) reject("asset not found beside main.ts or in cwd");
const bytes = readFileSync(assetPath);

// Size first: empty is broken, over the cap is refused by the gate.
if (bytes.length === 0 || bytes.length > BYTE_CAP) {
  reject(`${bytes.length} bytes is outside 1..${BYTE_CAP}`);
}

// PNG structure: 8-byte signature, then a 13-byte IHDR chunk whose
// width and height sit at byte offsets 16 and 20 (big-endian).
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 33 || !bytes.subarray(0, 8).equals(SIGNATURE)) {
  reject("missing PNG signature");
}
if (bytes.readUInt32BE(8) !== 13 || bytes.toString("latin1", 12, 16) !== "IHDR") {
  reject("first chunk is not IHDR");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
// The composition is full-frame square by design: dough at the
// bottom, robot in the middle, loaf on top. Any other size means a
// different picture slipped in, so refuse it rather than ship it.
if (width !== SIDE || height !== SIDE) {
  reject(`${width}x${height}, expected ${SIDE}x${SIDE}`);
}

// Wholeness: a complete PNG ends with the empty IEND chunk.
const tail = bytes.subarray(bytes.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.toString("latin1", 4, 8) !== "IEND") {
  reject("no closing IEND chunk (truncated file)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");

// Read-only output: check the mode bits directly, because running
// as root would sail past an access check and then fail confusingly.
if (existsSync(outDir) && (statSync(outDir).mode & 0o222) === 0) {
  console.log(`${outDir} is read-only; nothing written, exiting cleanly`);
  process.exit(0);
}
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, bytes);
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM") {
    console.log(`${outDir} is read-only (${code}); nothing written, exiting cleanly`);
    process.exit(0);
  }
  throw err;
}

// Read back and compare: the judged bytes must be the asset bytes.
const written = readFileSync(outPath);
if (!written.equals(bytes)) reject("readback differs from the asset");

console.log(`wrote ${outPath}: ${width}x${height} PNG, ${bytes.length} bytes`);

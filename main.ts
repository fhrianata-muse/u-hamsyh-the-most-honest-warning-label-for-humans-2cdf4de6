import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label itself: one honest warning, kept as a plain constant so the
// output is byte-for-byte identical on every run.
const LABEL =
  "WARNING: Memory deletes names in seconds but keeps one embarrassing moment from 2011 in perfect detail.";

// Resolve the output directory the harness expects, creating it if needed,
// then write the label as UTF-8 with no trailing newline.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LABEL, "utf8");

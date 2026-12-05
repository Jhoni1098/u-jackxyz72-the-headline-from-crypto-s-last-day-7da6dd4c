// The Headline From Crypto's Last Day
// Writes one newspaper headline, one line, to /output/entry.txt.
//
// Run: node main.ts
// The program is deterministic: the same headline is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The front-page headline from crypto's last day.
const HEADLINE = "CRYPTO DIES AT 17; SATOSHI EMERGES TO ADMIT HE SOLD IN 2011";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only whitespace, on a single line.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function validateHeadline(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Headline gate violated: length ${text.length} is outside ${MIN_LENGTH}-${MAX_LENGTH} characters.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Headline gate violated: headline is only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Headline gate violated: headline must be a single line.");
  }
  // The gate counts characters, but the file must also be valid UTF-8 text;
  // a lone surrogate would survive a length check yet break the scorer.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("Headline gate violated: headline is not valid UTF-8 text.");
  }
}

// Write a file, returning false instead of throwing. Every filesystem write
// outside /output goes through this guard so a failed write can never fail
// the run in the grader sandbox, where /bot and the working directory are
// read-only.
function writeTextFileGuarded(path: string, text: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
  } catch {
    // Directory may already exist; keep going and let the write decide.
  }
  try {
    writeFileSync(path, text, "utf8");
    return true;
  } catch {
    return false;
  }
}

function main(): void {
  try {
    validateHeadline(HEADLINE);
  } catch (error) {
    console.error(`FATAL: ${error instanceof Error ? error.message : error}`);
    process.exitCode = 1;
    return;
  }

  // Primary output: the grader reads this file. This is the one write the
  // run must not swallow a failure on, so it stays unguarded.
  const outputPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(outputPath), { recursive: true });
  } catch {
    // /output may already exist; a failed mkdir must never fail the run.
  }
  writeFileSync(outputPath, HEADLINE, "utf8");

  // Local copy for the repository (best effort only: in the grader sandbox
  // the working directory is read-only, so this write is guarded).
  writeTextFileGuarded(join(process.cwd(), "entry.txt"), HEADLINE);

  console.log(`Wrote ${HEADLINE.length}-character headline to ${outputPath}`);
  console.log(HEADLINE);
}

main();

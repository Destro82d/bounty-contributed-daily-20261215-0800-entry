// Copy the bounty declaration next to this file into the output folder.
// Standard library only; no network. Default output is /output, and the
// first command-line argument can override it for local testing.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "BOUNTY.json");
const outputDir = process.argv[2] ? resolve(process.argv[2]) : "/output";
const targetPath = join(outputDir, "BOUNTY.json");

function checkDeclaration(text: string): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("BOUNTY.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("BOUNTY.json must contain a JSON object");
  }
  const bounties = (parsed as Record<string, unknown>).bounties;
  if (!Array.isArray(bounties) || bounties.length === 0) {
    throw new Error("BOUNTY.json must name at least one bounty");
  }
  for (const entry of bounties) {
    if (typeof entry !== "string" || entry.trim() === "") {
      throw new Error("every entry in bounties must be a non-empty string");
    }
    if (!entry.startsWith("https://make.fun/bounty/")) {
      throw new Error(`bounty entry is not a make.fun bounty URL: ${entry}`);
    }
  }
}

async function main(): Promise<void> {
  const contents = await readFile(sourcePath, "utf8");
  checkDeclaration(contents);
  await mkdir(outputDir, { recursive: true });
  await writeFile(targetPath, contents, "utf8");
  console.log(`wrote ${targetPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});

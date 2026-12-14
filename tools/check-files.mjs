// Fails the build when a file of public/ is too heavy for the repository, listed
// or not, or when a newsletter of content/archives/letters.yml is missing (see
// docs/content-maintenance.md).

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

/** Folders receiving published files; one that does not exist yet is skipped. */
const FOLDERS = ["public/newsletters", "public/documents"];
const MAX_MEGABYTES = 10;

const errors = [];

for (const folder of FOLDERS.filter((name) => existsSync(name))) {
  for (const name of readdirSync(folder, { recursive: true })) {
    const file = path.join(folder, name);
    if (statSync(file).size > MAX_MEGABYTES * 1e6) errors.push(`${file} is over ${MAX_MEGABYTES} MB, compress it first`);
  }
}

for (const { label, file } of parse(readFileSync("content/archives/letters.yml", "utf8")).letters) {
  if (!existsSync(path.join("public", file))) errors.push(`content/archives/letters.yml, ${label}: no file public${file}`);
}

if (errors.length) {
  console.error(`Invalid files:\n${errors.join("\n")}`);
  process.exit(1);
}

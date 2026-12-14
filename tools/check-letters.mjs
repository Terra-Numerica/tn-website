// Fails the build when a newsletter listed in content/archives/letters.yml is
// missing from public/, or was not compressed before being added (see
// docs/content-maintenance.md).

import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const MAX_MEGABYTES = 10;

const errors = [];
for (const { label, file } of parse(readFileSync("content/archives/letters.yml", "utf8")).letters) {
  const size = statSync(path.join("public", file), { throwIfNoEntry: false })?.size;
  if (size === undefined) errors.push(`${label}: no file public${file}`);
  else if (size > MAX_MEGABYTES * 1e6) errors.push(`${label}: public${file} is over ${MAX_MEGABYTES} MB, compress it first`);
}

if (errors.length) {
  console.error(`Invalid content in content/archives/letters.yml:\n${errors.join("\n")}`);
  process.exit(1);
}

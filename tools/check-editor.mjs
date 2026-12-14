// Checks that the content editor (public/admin/config.yml) knows every field of
// the files it edits: saving a form drops or breaks what it does not describe.
// Also checks that its media folders exist.

import { existsSync, readFileSync } from "node:fs";
import { parse } from "yaml";

// `merge`: the configuration reuses fields with `<<: *anchor`.
const config = parse(readFileSync("public/admin/config.yml", "utf8"), { merge: true });
const errors = [];

/** Reports the keys of `value` that no field of `fields` describes. */
function compare(value, fields, where) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  for (const [key, child] of Object.entries(value)) {
    const field = fields.find((f) => f.name === key);
    if (!field) errors.push(`${where}: field "${key}" is not described in public/admin/config.yml`);
    // A list of plain values has a single `field`: nothing to compare inside.
    else if (field.fields) for (const item of [child].flat()) compare(item, field.fields, `${where} > ${key}`);
  }
}

const folders = new Set();
function collectFolders(node) {
  if (!node || typeof node !== "object") return;
  if (typeof node.media_folder === "string") folders.add(node.media_folder.replace(/^\//, ""));
  Object.values(node).forEach(collectFolders);
}
collectFolders(config);
for (const folder of folders) {
  if (!existsSync(folder)) errors.push(`public/admin/config.yml: no folder ${folder}`);
}

for (const { files = [] } of config.collections) {
  for (const { file, fields } of files) compare(parse(readFileSync(file, "utf8")), fields, file);
}

if (errors.length) {
  console.error([...new Set(errors)].join("\n"));
  process.exit(1);
}

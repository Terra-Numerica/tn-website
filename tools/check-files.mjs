// Fails the build when a published file is too heavy for the repository or badly
// named, listed or not, or when a file named by the content is missing (see
// docs/content-maintenance.md). Reports, without failing, the documents no
// content names.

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
    // Spaces or accents would break the links written in the content.
    if (!/^[a-z0-9._/-]+$/.test(name)) errors.push(`${file}: rename it with lower case letters, digits and hyphens only`);
    if (statSync(file).size > MAX_MEGABYTES * 1e6) errors.push(`${file} is over ${MAX_MEGABYTES} MB, compress it first`);
  }
}

// Files named by the content: a whole value, or a link inside a text.
const ADDRESS = /^\/(?:documents|newsletters)\/.+|(?<=[(\s])\/(?:documents|newsletters)\/[^\s)]+/g;

const named = new Set();

function checkAddresses(value, source) {
  if (typeof value === "string") {
    for (const [address] of value.matchAll(ADDRESS)) {
      named.add(path.join("public", address));
      if (!existsSync(path.join("public", address))) errors.push(`${source}: no file public${address}`);
    }
  } else if (value && typeof value === "object") {
    for (const child of Object.values(value)) checkAddresses(child, source);
  }
}

for (const name of readdirSync("content", { recursive: true })) {
  if (!name.endsWith(".yml")) continue;
  const source = path.join("content", name);
  checkAddresses(parse(readFileSync(source, "utf8"), { merge: true }), source);
}

// The editor leaves a file in place when the last reference to it is removed.
// Newsletters are not reported: the letters list is their only use.
if (existsSync("public/documents")) {
  for (const name of readdirSync("public/documents", { recursive: true })) {
    const file = path.join("public/documents", name);
    if (statSync(file).isFile() && !named.has(file)) console.warn(`Warning: ${file} is not named by any content`);
  }
}

if (errors.length) {
  console.error(`Invalid files:\n${errors.join("\n")}`);
  process.exit(1);
}

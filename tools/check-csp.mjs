// Checks that the CSP frame-src of sws.toml and public/.htaccess allows exactly
// the sites listed in src/lib/embed-origins.json (content validation relies on it).
import { readFileSync } from "node:fs";

const expected = JSON.parse(readFileSync("src/lib/embed-origins.json", "utf8")).frame.toSorted();
let failed = false;

for (const file of ["sws.toml", "public/.htaccess"]) {
  // The site CSP comes first in both files (the editor one, for /admin/, follows).
  const csp = readFileSync(file, "utf8")
    .split("\n")
    .find((line) => /^\s*(Header always set )?Content-Security-Policy/.test(line));
  const sources = csp?.match(/frame-src ([^;"]+)/)?.[1];
  const actual = sources ? sources.trim().split(/\s+/).toSorted() : [];
  if (actual.join(" ") !== expected.join(" ")) {
    console.error(`${file}: site CSP frame-src is "${actual.join(" ")}", expected "${expected.join(" ")}" (src/lib/embed-origins.json)`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("CSP frame-src matches src/lib/embed-origins.json");

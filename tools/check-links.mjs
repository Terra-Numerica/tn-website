// Checks the external links and YouTube videos of the site, and writes a report
// for the editor (see .github/workflows/check-links.yml).
//
//   node tools/check-links.mjs [report.md]
//
// Entries marked `unavailable` in content/ are skipped. Only 404 and 410 count
// as dead (and 400 for a YouTube video): many sites refuse automated requests or
// are slow from CI, so other failures are only counted, per site.

import { appendFileSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const USER_AGENT = "Mozilla/5.0 (compatible; link-check)";
const TIMEOUT_MS = 20_000;

/** Address → files using it. */
const links = new Map();
const add = (address, file) => {
  if (!links.has(address)) links.set(address, new Set());
  links.get(address).add(file);
};

const video = (id) => `https://www.youtube.com/watch?v=${id}`;
const playlist = (id) => `https://www.youtube.com/playlist?list=${id}`;

// `group` is the enclosing `videos` or `playlists` field, whose values are bare
// YouTube ids, possibly with a title beside them.
function walk(value, file, key, group) {
  if (typeof value === "string") {
    if (/^https?:\/\/\S+$/.test(value)) add(value, file);
    else if (key === "youtubeId" || key === "heroVideoId" || (group === "videos" && key !== "title")) add(video(value), file);
    else if (group === "playlists") add(playlist(value), file);
  } else if (Array.isArray(value)) {
    for (const item of value) walk(item, file, key, group);
  } else if (value && typeof value === "object") {
    if (value.unavailable) return;
    if (value.kind === "youtube" && value.id) add(video(value.id), file);
    for (const [name, child] of Object.entries(value)) {
      walk(child, file, name, name === "videos" || name === "playlists" ? name : group);
    }
  }
}

const filesIn = (folder, extension) =>
  readdirSync(folder, { recursive: true })
    .filter((name) => name.endsWith(extension))
    .map((name) => path.join(folder, name));

for (const file of filesIn("content", ".yml")) walk(parse(readFileSync(file, "utf8")), file);

// Links written directly in the pages.
for (const file of filesIn("src", ".tsx")) {
  for (const [, address] of readFileSync(file, "utf8").matchAll(/href=\{?["'](https?:\/\/[^"']+)["']/g)) add(address, file);
}

// oEmbed only knows videos and playlists, not channels.
const isYouTube = (address) => /^https:\/\/www\.youtube\.com\/(watch|playlist)\?/.test(address);

/** HTTP status, or the name of the network error. */
async function status(address) {
  // The pages of YouTube answer 200 for deleted videos too: ask its oEmbed API.
  const target = isYouTube(address) ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(address)}` : address;
  try {
    const response = await fetch(target, {
      headers: { "user-agent": USER_AGENT, accept: "text/html,*/*", "accept-language": "fr" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await response.body?.cancel();
    return response.status;
  } catch (error) {
    return error.cause?.code ?? error.name;
  }
}

const isDead = (address, code) => code === 404 || code === 410 || (code === 400 && isYouTube(address));

const dead = [];
const doubtful = [];

async function check(address) {
  let code = await status(address);
  if (typeof code !== "number" || code >= 400) code = await status(address);
  if (typeof code === "number" && code < 400) return;
  (isDead(address, code) ? dead : doubtful).push({ address, code, files: [...links.get(address)] });
}

// One request at a time per site, to avoid being rejected for flooding it.
const bySite = Map.groupBy(links.keys(), (address) => new URL(address).host);
await Promise.all(
  [...bySite.values()].map(async (addresses) => {
    for (const address of addresses) await check(address);
  }),
);

const table = (entries) =>
  [
    "| Address | Answer | File |",
    "| --- | --- | --- |",
    ...entries
      .sort((a, b) => a.address.localeCompare(b.address))
      .map((e) => `| <${e.address}> | ${e.code} | ${e.files.map((f) => `\`${f}\``).join(", ")} |`),
  ].join("\n");

/** Number of unverified addresses per site and answer. */
const summary = (entries) => {
  const groups = Map.groupBy(entries, (e) => `| ${new URL(e.address).host} | ${e.code} |`);
  return ["| Site | Answer | Addresses |", "| --- | --- | --- |", ...[...groups].map(([row, list]) => `${row} ${list.length} |`).sort()].join("\n");
};

const report = [
  `${links.size} addresses checked.`,
  dead.length && `## Dead links (${dead.length})\n\nTo be fixed. A press article that was taken down is marked with \`unavailable: 'reason shown to visitors'\` (in French).\n\n${table(dead)}`,
  doubtful.length &&
    `## Not verified (${doubtful.length})\n\nSites refusing robots or not answering: nothing to do, unless a site stays silent for long.\n\n${summary(doubtful)}`,
]
  .filter(Boolean)
  .join("\n\n");

const [output] = process.argv.slice(2);
if (output) writeFileSync(output, `${report}\n`);
// Also in the log of the run, which can be read from a terminal.
console.log(report);

if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `dead=${dead.length}\n`);

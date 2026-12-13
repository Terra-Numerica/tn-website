// Checks the external links and YouTube videos of the site, and writes a report
// in French for the editor (see .github/workflows/check-links.yml).
//
//   node tools/check-links.mjs [report.md]
//
// Entries marked `unavailable` in content/ are skipped. Only 404 and 410 count
// as dead: many sites refuse automated requests or are slow from CI, so any
// other failure is listed apart, to be checked by hand.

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
// YouTube ids.
function walk(value, file, key, group) {
  if (typeof value === "string") {
    if (/^https?:\/\/\S+$/.test(value)) add(value, file);
    else if (key === "youtubeId" || key === "heroVideoId" || group === "videos") add(video(value), file);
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
    "| Adresse | Réponse | Fichier |",
    "| --- | --- | --- |",
    ...entries
      .sort((a, b) => a.address.localeCompare(b.address))
      .map((e) => `| <${e.address}> | ${e.code} | ${e.files.map((f) => `\`${f}\``).join(", ")} |`),
  ].join("\n");

const report = [
  `${links.size} adresses vérifiées.`,
  dead.length && `## Liens morts (${dead.length})\n\nÀ corriger. Dans la revue de presse, un article retiré se signale avec \`unavailable: 'raison affichée'\`.\n\n${table(dead)}`,
  doubtful.length &&
    `## À vérifier à la main (${doubtful.length})\n\nCertains sites refusent les robots ou répondent trop lentement : ouvrir l’adresse dans un navigateur.\n\n${table(doubtful)}`,
]
  .filter(Boolean)
  .join("\n\n");

const [output] = process.argv.slice(2);
if (output) writeFileSync(output, `${report}\n`);
else console.log(report);

if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `dead=${dead.length}\n`);

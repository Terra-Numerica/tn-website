/**
 * Archives (press, videos, newsletters), read from content/archives/*.yml and
 * validated at build time (see src/lib/schema.ts). Edit the YAML files.
 */
import lettersData from "@content/archives/letters.yml";
import pressData from "@content/archives/press.yml";
import videosData from "@content/archives/videos.yml";
import { list, load, matching, object, optional, text, url, youtubeId } from "@/lib/schema";

const byYear = <T,>(item: (v: unknown, path: string) => T) => object({ years: list(object({ year: text, items: list(item) })) });

export const pressArchive = load(
  "archives/press.yml",
  pressData,
  // `unavailable`: why the article can no longer be opened; its address is kept
  // in the file but no longer linked.
  byYear(object({ title: text, source: text, date: text, url: optional(url), unavailable: optional(text) })),
).years;

export const videoArchive = load(
  "archives/videos.yml",
  videosData,
  byYear(object({ title: text, date: text, tags: list(text), youtubeId: optional(youtubeId), url: optional(url) })),
).years;

/** PDF stored in public/newsletters/; tools/check-letters.mjs checks that it exists. */
const letterFile = matching(/^\/newsletters\/[^/]+\.pdf$/, "a PDF of the site (/newsletters/….pdf)");

export const letterArchive = load(
  "archives/letters.yml",
  lettersData,
  object({ letters: list(object({ label: text, file: letterFile })) }),
).letters;

export type PressItem = (typeof pressArchive)[number]["items"][number];
export type VideoItem = (typeof videoArchive)[number]["items"][number];
export type Letter = (typeof letterArchive)[number];

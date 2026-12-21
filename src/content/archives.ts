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

/** PDF stored in public/newsletters/; tools/check-files.mjs checks that it exists. */
const letterFile = matching(/^\/newsletters\/[^/]+\.pdf$/, "a PDF of the site (/newsletters/….pdf)");

export const letterArchive = load(
  "archives/letters.yml",
  lettersData,
  object({ letters: list(object({ label: text, file: letterFile })) }),
).letters;

/**
 * The letters grouped by year, in the order of the file (latest first). The year is
 * the end of the label ("Novembre 2026"), which is what editors write, so the file
 * stays a plain list; `month` is what is left of the label.
 */
export const letterYears = letterArchive.reduce<{ year: string; letters: { month: string; file: string }[] }[]>((years, letter) => {
  const [, month, year] = /^(.*\S)\s+(\d{4})$/.exec(letter.label) ?? [];
  if (!year) throw new Error(`archives/letters.yml: the label "${letter.label}" must end with a year (such as "Novembre 2026")`);
  if (years.at(-1)?.year !== year) years.push({ year, letters: [] });
  years.at(-1)!.letters.push({ month, file: letter.file });
  return years;
}, []);

export type PressItem = (typeof pressArchive)[number]["items"][number];
export type VideoItem = (typeof videoArchive)[number]["items"][number];
export type Letter = (typeof letterArchive)[number];

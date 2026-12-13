/**
 * Terra Numerica thematic rosette, read from content/rosette.yml and validated
 * at build time (see src/lib/schema.ts). Edit the YAML file.
 *
 * Temporary: domains and themes are meant to come from the activities catalog API.
 */
import rosetteData from "@content/rosette.yml";
import { color, list, load, number, object, oneOf, text } from "@/lib/schema";

/**
 * Domain ids are technical keys: the rosette maps each of them to an icon.
 * Adding or renaming a domain therefore requires a code change.
 */
export const domainIds = ["maths", "algorithms", "architecture", "ai", "interdisciplinarity", "robotics", "ethics"] as const;
export type DomainId = (typeof domainIds)[number];

export const { skills, domains, sdgs } = load(
  "rosette.yml",
  rosetteData,
  object({
    skills: list(object({ label: text, color })),
    domains: list(
      object({
        id: oneOf(...domainIds),
        label: text,
        short: text,
        /** Domain ring color. */
        color,
        /** Themes ring color. */
        tint: color,
        pitch: text,
        themes: list(
          object({
            id: text,
            label: text,
            pitch: text,
            /** Terms to look up in the activity sheets of the portal (full-text search). */
            keywords: list(text, { min: 1 }),
          }),
          { min: 1, uniqueBy: (t) => t.id },
        ),
      }),
      { min: 1, uniqueBy: (d) => d.id },
    ),
    /** UN Sustainable Development Goals. */
    sdgs: list(object({ n: number, label: text, color, text })),
  }),
);

export type Domain = (typeof domains)[number];
export type Theme = Domain["themes"][number];

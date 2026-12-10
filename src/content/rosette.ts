/**
 * Terra Numerica thematic rosette, read from content/rosette.yml and validated
 * at build time (see src/lib/schema.ts). Edit the YAML file.
 *
 * Temporary: domains and themes are meant to come from the activities catalog API.
 */
import rosetteData from "@content/rosette.yml";
import { color, list, load, number, object, text } from "@/lib/schema";

export const { skills, domains, sdgs } = load(
  "rosette.yml",
  rosetteData,
  object({
    skills: list(object({ label: text, color })),
    domains: list(
      object({
        id: text,
        label: text,
        short: text,
        /** Domain ring color. */
        color,
        /** Themes ring color. */
        tint: color,
        pitch: text,
        themes: list(object({ id: text, label: text, pitch: text }), { min: 1 }),
      }),
      { min: 1 },
    ),
    /** UN Sustainable Development Goals. */
    sdgs: list(object({ n: number, label: text, color, text })),
  }),
);

export type Domain = (typeof domains)[number];
export type Theme = Domain["themes"][number];

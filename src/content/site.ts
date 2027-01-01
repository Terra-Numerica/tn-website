/**
 * Editorial data of the site, read from content/*.yml and validated at build
 * time (see src/lib/schema.ts). Edit the YAML files, not this module.
 */
import faqData from "@content/faq.yml";
import highlightsData from "@content/highlights.yml";
import homeData from "@content/home.yml";
import jobsData from "@content/jobs.yml";
import labData from "@content/lab.yml";
import mediaData from "@content/media.yml";
import navigationData from "@content/navigation.yml";
import partnersData from "@content/partners.yml";
import projectData from "@content/project.yml";
import resourcesData from "@content/resources.yml";
import schoolsData from "@content/schools.yml";
import siteData from "@content/site.yml";
import venuesData from "@content/venues.yml";
import embedOrigins from "@/lib/embed-origins.json";
import {
  anyText,
  embedUrl,
  either,
  email,
  link,
  list,
  load,
  matching,
  number,
  object,
  oneOf,
  optional,
  text,
  url,
  variant,
  youtubeId,
} from "@/lib/schema";

/** Embedded players and maps: only from the sites allowed by the CSP. */
const embed = embedUrl(embedOrigins.frame);

const titleAndText = object({ title: text, text });

export const { site } = load(
  "site.yml",
  siteData,
  object({
    site: object({
      name: text,
      tagline: text,
      email,
      address: object({ place: text, street: text, city: text, region: text, mapsUrl: url }),
      /** Signup form made with Brevo, embedded on the newsletter page. */
      newsletterFormUrl: embed,
      socials: list(object({ name: text, url })),
      founders: list(object({ name: text, logo: text, width: number, height: number, url })),
      award: text,
      heroVideoId: youtubeId,
    }),
  }),
);

/**
 * Main menu: a direct link, or a group of links with a short description.
 * An entry of a group without href announces a page to come.
 */
export const nav = load(
  "navigation.yml",
  navigationData,
  object({
    menu: list(
      either(
        object({ label: text, href: link }),
        object({ label: text, items: list(object({ label: text, href: optional(link), desc: text }), { min: 1 }) }),
        "a link (label, href) or a group (label, items)",
      ),
      { min: 1 },
    ),
  }),
).menu;

/**
 * Audience ids are technical keys: the home page tabs map each of them to an
 * icon and a color. Adding or renaming an audience requires a code change.
 */
export const audienceIds = ["schools", "families", "companies", "teachers"] as const;
export type AudienceId = (typeof audienceIds)[number];

export const { stats, founders, themes, audiences, pressHighlights } = load(
  "home.yml",
  homeData,
  object({
    stats: list(object({ value: number, suffix: optional(anyText), label: text })),
    founders: list(text),
    themes: list(text),
    audiences: list(
      object({
        id: oneOf(...audienceIds),
        label: text,
        title: text,
        promise: text,
        points: list(text),
        cta: object({ label: text, href: link }),
      }),
      { min: 1, uniqueBy: (a) => a.id },
    ),
    pressHighlights: list(object({ title: text, source: text, date: text })),
  }),
);

export type Audience = (typeof audiences)[number];

export const { partnerGroups } = load(
  "partners.yml",
  partnersData,
  object({ partnerGroups: list(object({ title: text, names: list(text) })) }),
);

export const partners = partnerGroups.flatMap((g) => g.names);

export const { values, objectives } = load(
  "project.yml",
  projectData,
  object({ values: list(titleAndText), objectives: list(titleAndText) }),
);

export const { modules: schoolModules, flagshipEvents } = load(
  "schools.yml",
  schoolsData,
  object({
    modules: list(object({ name: text, duration: text, title: text, text })),
    flagshipEvents: list(object({ title: text, when: text, where: text, text })),
  }),
);

const resourceCard = object({ title: text, text, href: link, tag: text });

export const { resources, onlineGames } = load(
  "resources.yml",
  resourcesData,
  object({ resources: list(resourceCard), onlineGames: resourceCard }),
);

/** Départements where a partner space may be located (add a code here to use a new one). */
const departmentNames = {
  "04": "Alpes-de-Haute-Provence",
  "05": "Hautes-Alpes",
  "06": "Alpes-Maritimes",
  "13": "Bouches-du-Rhône",
  "83": "Var",
  "84": "Vaucluse",
};

export const { sciencetourTowns, partnerSpaces } = load(
  "venues.yml",
  venuesData,
  object({
    sciencetourTowns: list(text),
    partnerSpaces: list(
      object({
        name: text,
        department: oneOf(...(Object.keys(departmentNames) as (keyof typeof departmentNames)[])),
        address: optional(text),
        activities: optional(text),
        keywords: optional(text),
      }),
    ),
  }),
);

/**
 * Figures about the partner spaces, computed from the list so that the pages
 * can never disagree with it: total, and spaces per département (most first).
 */
export const partnerSpaceCount = partnerSpaces.length;
export const partnerSpaceDepartments = Object.entries(departmentNames)
  .map(([code, name]) => ({ code, name, count: partnerSpaces.filter((s) => s.department === code).length }))
  .filter((d) => d.count > 0)
  .sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));

const isoDate = matching(/^\d{4}-\d{2}-\d{2}$/, "a date (YYYY-MM-DD)");

/** Yearly highlights, written by hand: one-day events have no `end`. */
export const highlights = load(
  "highlights.yml",
  highlightsData,
  object({
    year: number,
    events: list(
      object({ start: isoDate, end: optional(isoDate), type: text, theme: optional(text), audience: text, place: text }),
      { min: 1 },
    ),
  }),
);

export type Highlight = (typeof highlights.events)[number];

export const { faqs } = load("faq.yml", faqData, object({ faqs: list(object({ q: text, a: text })) }));

export const { groups: labGroups } = load("lab.yml", labData, object({ groups: list(text) }));

export const { jobs } = load(
  "jobs.yml",
  jobsData,
  object({
    jobs: list(
      object({
        type: text,
        title: text,
        detail: text,
        status: oneOf("Ouverte", "Bientôt", "Offre pourvue"),
        url: optional(url),
      }),
    ),
  }),
);

export const {
  videos: pageVideos,
  playlists: pagePlaylists,
  maps: pageMaps,
  tvReports,
} = load(
  "media.yml",
  mediaData,
  object({
    /** Header videos of the pages (YouTube ids). */
    videos: object({
      project: youtubeId,
      collective: youtubeId,
      members: youtubeId,
      lab: youtubeId,
      coordination: youtubeId,
      venues: youtubeId,
      sophia: youtubeId,
      network: youtubeId,
      resources: youtubeId,
      offers: youtubeId,
      teamBuilding: youtubeId,
      trainings: youtubeId,
      internships: youtubeId,
    }),
    /** YouTube playlists, ids copied as is from the former site: to check if they do not load. */
    playlists: object({ schools: text, media: text, partners: text, funders: text, keyFigures: text, calendar: text }),
    /** Embedded maps. */
    maps: object({ partnerSpaces: embed, sophia: embed }),
    /** TV reports: the source page only gives embedded players, no titles. */
    tvReports: list(
      variant("kind", {
        youtube: object({ kind: oneOf("youtube"), id: youtubeId }),
        external: object({ kind: oneOf("external"), url: embed, channel: text }),
      }),
    ),
  }),
);

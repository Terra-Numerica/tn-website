/**
 * Access to the activities API of the portal (docs/activities-api.md).
 *
 * The client is chosen at runtime from `/config.json`:
 * - `activitiesApiUrl` and `prpActAppId` set → HTTP client;
 * - otherwise → the catalog is not offered, and the rosette keeps its e-mail button.
 *
 * For local development only, `NEXT_PUBLIC_ACTIVITIES_API_URL` (a URL, or
 * `mock`) and `NEXT_PUBLIC_PRP_ACT_APP_ID` (in the untracked `.env.local`)
 * override it. Next inlines them at build time, so they must never be defined
 * on the hosting platform.
 */
import { ANY_LEVEL, toWebsearch, type Criteria } from "./criteria";
import type { ActivityDetail, ActivityPage } from "./types";

export const PAGE_SIZE = 10;

/** A value of a filter, as listed by the portal. */
export type FilterChoice = { query_arg: string; label: string };
export type Filters = { types: FilterChoice[]; levels: FilterChoice[] };

export interface ActivitiesClient {
  /** Activities matching any of the keywords; `page` starts at 1. */
  search(keywords: readonly string[], page: number): Promise<ActivityPage>;
  /** Activities matching the criteria of the search page; `page` starts at 1. */
  find(criteria: Criteria, page: number): Promise<ActivityPage>;
  /** Types of activity and school levels that can be asked for, in the order to show them. */
  filters(): Promise<Filters>;
  /** Full description of one activity (its long texts are Markdown). */
  get(id: string): Promise<ActivityDetail>;
  /** Address of an illustration or document returned by the API. */
  mediaUrl(path: string): string;
}

/** Search syntax of PostgreSQL `websearch`: any of the terms, quoted when made of several words. */
const anyOf = (keywords: readonly string[]) => keywords.map((k) => (k.includes(" ") ? `"${k}"` : k)).join(" or ");

function httpClient(baseUrl: string, appId: string): ActivitiesClient {
  async function getJson<T>(path: string, query: Record<string, string> | [string, string][]): Promise<T> {
    const res = await fetch(`${baseUrl}${path}?${new URLSearchParams(query)}`, {
      headers: { "X-App-Id": appId },
      credentials: "omit",
    });
    if (!res.ok) throw new Error(`activities API ${path}: HTTP ${res.status}`);
    return (await res.json()) as T;
  }

  let filters: Promise<Filters> | null = null;
  const get = (id: string) => getJson<ActivityDetail>(`/act/${encodeURIComponent(id)}`, {});

  return {
    search: (keywords, page) =>
      getJson<ActivityPage>("/act/", {
        search: anyOf(keywords),
        // Aliases are activities borrowed from another collection: they belong to this one.
        exclude_aliases: "false",
        exclude_variants: "true",
        limit: String(PAGE_SIZE),
        offset: String((page - 1) * PAGE_SIZE),
      }),
    find: (criteria, page) => {
      const query: [string, string][] = [
        ["status", "operational"],
        // Aliases are activities borrowed from another collection: they belong to this one.
        ["exclude_aliases", "false"],
        // A variant is an activity of its own for a visitor who types its name.
        ["exclude_variants", "false"],
        ["limit", String(criteria.pageSize)],
        ["offset", String((page - 1) * criteria.pageSize)],
      ];
      if (criteria.preparing) query.push(["status", "to_be_validated"]);
      const text = toWebsearch(criteria.text.trim());
      if (text) query.push(["search", text]);
      for (const type of criteria.types) query.push(["type", type]);
      // The levels are combined with "or": an activity for any class suits whatever class is asked.
      if (criteria.levels.length > 0) for (const level of [...criteria.levels, ANY_LEVEL]) query.push(["level", level]);
      return getJson<ActivityPage>("/act/", query).then(async (page) => {
        // The list does not say which activity a variant derives from, the sheet does.
        await Promise.all(
          page.activities
            .filter((a) => a.is_variant && !a.variant_of)
            .map((a) =>
              get(a.id).then(
                (detail) => void (a.variant_of = detail.variant_of),
                () => {}, // the card then says "Variante" only
              ),
            ),
        );
        return page;
      });
    },
    filters: () =>
      (filters ??= Promise.all([getJson<FilterChoice[]>("/enum/types", {}), getJson<FilterChoice[]>("/enum/levels", {})]).then(
        ([types, levels]) => ({ types, levels }),
        (err) => {
          filters = null;
          throw err;
        },
      )),
    get,
    mediaUrl: (path) => new URL(path, baseUrl).href,
  };
}

/**
 * `prpActAppId`: identifier (a UUID) of the portal application profile of this
 * site (`AppProfile` of prp-activities, "Profils d'application" in its
 * administration). Sent in the `X-App-Id` header, it only selects the
 * collections the site may read. It is not a secret nor a credential.
 */
type SiteConfig = { activitiesApiUrl?: string; prpActAppId?: string };

async function setup(): Promise<ActivitiesClient | null> {
  let url = process.env.NEXT_PUBLIC_ACTIVITIES_API_URL?.trim();
  let appId = process.env.NEXT_PUBLIC_PRP_ACT_APP_ID?.trim();
  if (url === "mock") return (await import("./mock")).mockClient;
  if (!url) {
    const res = await fetch("/config.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`config.json: HTTP ${res.status}`);
    const config = (await res.json()) as SiteConfig;
    url = config.activitiesApiUrl?.trim();
    appId = config.prpActAppId?.trim();
  }
  return url && appId ? httpClient(url.replace(/\/+$/, ""), appId) : null;
}

let setupPromise: Promise<ActivitiesClient | null> | null = null;

/** `null` when the site is not connected to the portal. */
export function getActivitiesClient(): Promise<ActivitiesClient | null> {
  setupPromise ??= setup().catch((err) => {
    setupPromise = null;
    throw err;
  });
  return setupPromise;
}

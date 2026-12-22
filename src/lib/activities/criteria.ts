/**
 * What the activity search page asks for, and how it is written in the address of
 * the page (`?q=…&type=…&level=…&prep=1&size=20&page=2`): the address is the only source of
 * truth, so that a link, the Back button and the return from a sheet all lead to the
 * same results. The bare address of the page is a search not yet made (no result); a
 * search without any criterion says so with an empty `q` and lists every activity.
 */

export type Criteria = {
  /** Free text, in the `websearch` syntax of the portal. */
  text: string;
  /** `query_arg` of the types and of the levels to keep; empty means "no restriction". */
  types: string[];
  levels: string[];
  /** Also list the activities that are being prepared (status "to be validated"). */
  preparing: boolean;
  /** Number of results per page, one of `PAGE_SIZES`. */
  pageSize: number;
};

/** Page sizes offered to the visitor; the first one is the default and is not written in the address. */
export const PAGE_SIZES = [10, 20, 50] as const;

export const NO_CRITERIA: Criteria = { text: "", types: [], levels: [], preparing: false, pageSize: PAGE_SIZES[0] };

export const SEARCH_PATH = "/resources/search/";

/** `query_arg` of the level of the activities meant for any class. */
export const ANY_LEVEL = "any";

export function readCriteria(params: URLSearchParams): { criteria: Criteria; page: number } {
  return {
    criteria: {
      text: params.get("q")?.trim() ?? "",
      types: params.getAll("type"),
      levels: params.getAll("level"),
      preparing: params.get("prep") === "1",
      // The address is typed by hand sometimes: anything not offered falls back to the default.
      pageSize: PAGE_SIZES.find((size) => size === Number(params.get("size"))) ?? PAGE_SIZES[0],
    },
    page: Math.max(1, Math.trunc(Number(params.get("page"))) || 1),
  };
}

export function searchHref(criteria: Criteria, page = 1): string {
  const query = new URLSearchParams();
  if (criteria.text.trim()) query.set("q", criteria.text.trim());
  criteria.types.forEach((type) => query.append("type", type));
  criteria.levels.forEach((level) => query.append("level", level));
  if (criteria.preparing) query.set("prep", "1");
  if (criteria.pageSize !== PAGE_SIZES[0]) query.set("size", String(criteria.pageSize));
  if (page > 1) query.set("page", String(page));
  return `${SEARCH_PATH}?${query.toString() || "q="}`;
}

/**
 * The portal wants the alternative to be written `or`; in French people type "ou", which
 * its search ignores as a stop word (so "robot ou électronique" would ask for both words).
 * What is between quotation marks is an exact phrase and stays as typed. An empty result
 * means that there is no text to search.
 */
export function toWebsearch(text: string): string {
  return (
    text
      .split(/("[^"]*")/)
      .map((part, i) => (i % 2 ? part : part.replace(/(^|\s)ou(?=\s|$)/gi, "$1or")))
      .join("")
      // An operator with nothing on one side makes the portal answer nothing: drop it.
      .replace(/^(?:or\s+)+|(?:\s+or)+$/gi, "")
      .trim()
      .replace(/^or$/i, "")
  );
}

/**
 * Return address given to a sheet (`?from=…`). Only a path of the resources section
 * is accepted: the value comes from the address, so it must never lead elsewhere.
 */
export function internalPath(value: string | null): string | null {
  return value && /^\/resources\/[\w\-/?=&%.+~]*$/.test(value) ? value : null;
}

/** Classes of the French school system, grouped by cycle (the high school has none). `query_arg` of the portal. */
export const CYCLES = [
  { label: "Cycle 1", levels: ["mat"] },
  { label: "Cycle 2", levels: ["cp", "ce1", "ce2"] },
  { label: "Cycle 3", levels: ["cm1", "cm2", "6e"] },
  { label: "Cycle 4", levels: ["5e", "4e", "3e"] },
  { label: "Lycée", levels: ["2de", "1re", "tle"] },
  { label: "Supérieur", levels: ["sup"] },
] as const;

/**
 * Minimal runtime validation of the editorial data files (content/*.yml).
 *
 * Each check returns the value with its TypeScript type, or throws an error
 * naming the file and the faulty field, which makes the build fail. Texts also
 * get French typographic spaces (see typography.ts):
 *
 *   const data = load("faq.yml", raw, object({ faqs: list(object({ q: text, a: text })) }));
 */

import { typo } from "./typography";

export type Check<T> = (value: unknown, path: string) => T;

class ContentError extends Error {}

const fail = (path: string, expected: string, value: unknown): never => {
  throw new ContentError(`${path || "(root)"}: expected ${expected}, got ${JSON.stringify(value) ?? "nothing"}`);
};

/** Non-empty text. */
export const text: Check<string> = (v, path) => (typeof v === "string" && v.trim() !== "" ? typo(v) : fail(path, "a non-empty text", v));

/** Text that may be empty. */
export const anyText: Check<string> = (v, path) => (typeof v === "string" ? typo(v) : fail(path, "a text", v));

export const number: Check<number> = (v, path) => (typeof v === "number" && Number.isFinite(v) ? v : fail(path, "a number", v));

/** Text matching a pattern, described for error messages. */
export const matching =
  (pattern: RegExp, description: string): Check<string> =>
  (v, path) =>
    typeof v === "string" && pattern.test(v) ? v : fail(path, description, v);

/** Absolute web address. */
export const url = matching(/^https?:\/\/\S+$/, "a web address (https://…)");

/** Link: site page (/…), web address or e-mail (mailto:…). */
export const link = matching(/^(\/\S*|https?:\/\/\S+|mailto:\S+)$/, "a link (/page, https://… or mailto:…)");

export const email = matching(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "an e-mail address");

export const color = matching(/^#[0-9a-fA-F]{6}$/, "a color (#RRGGBB)");

/** Web address of a player or map embedded in a page: its site must be allowed by the CSP. */
export const embedUrl =
  (origins: readonly string[]): Check<string> =>
  (v, path) => {
    const origin = typeof v === "string" && /^https:\/\/\S+$/.test(v) ? new URL(v).origin : null;
    return origin && origins.includes(origin)
      ? (v as string)
      : fail(
          path,
          `an https address from an allowed site (${origins.join(", ")}); to embed another site, ask the technical team to allow it (docs/content-maintenance.md)`,
          v,
        );
  };

export const youtubeId = matching(/^[\w-]{11}$/, "a YouTube video id (11 characters)");

/** One of a fixed set of values. */
export const oneOf =
  <const T extends string>(...values: T[]): Check<T> =>
  (v, path) =>
    values.includes(v as T) ? (v as T) : fail(path, `one of ${values.join(", ")}`, v);

/** Field that may be absent; an empty value (as written by the CMS) counts as absent. */
export const optional =
  <T>(check: Check<T>): Check<T | undefined> =>
  (v, path) =>
    v === undefined || v === null || v === "" ? undefined : check(v, path);

type ListOptions<T> = {
  min?: number;
  /** Key that must be different for every item (e.g. an id used by the code). */
  uniqueBy?: (item: T) => string;
};

export const list =
  <T>(check: Check<T>, { min = 0, uniqueBy }: ListOptions<T> = {}): Check<T[]> =>
  (v, path) => {
    if (!Array.isArray(v)) return fail(path, "a list", v);
    if (v.length < min) return fail(path, `a list of at least ${min} item(s)`, v);
    const items = v.map((item, i) => check(item, `${path}[${i + 1}]`));
    if (uniqueBy) {
      const seen = new Set<string>();
      items.forEach((item, i) => {
        const key = uniqueBy(item);
        if (seen.has(key)) fail(`${path}[${i + 1}]`, "a unique id (already used above)", key);
        seen.add(key);
      });
    }
    return items;
  };

type Shape = Record<string, Check<unknown>>;
type FromShape<S extends Shape> = { [K in keyof S]: ReturnType<S[K]> };

/** Object with exactly these fields: an unknown field (typo…) is an error. */
export const object =
  <S extends Shape>(shape: S): Check<FromShape<S>> =>
  (v, path) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) return fail(path, "a group of fields", v);
    const record = v as Record<string, unknown>;
    for (const key of Object.keys(record)) {
      if (!(key in shape)) fail(path ? `${path}.${key}` : key, `no such field (known fields: ${Object.keys(shape).join(", ")})`, record[key]);
    }
    const result: Record<string, unknown> = {};
    for (const [key, check] of Object.entries(shape)) {
      const value = check(record[key], path ? `${path}.${key}` : key);
      if (value !== undefined) result[key] = value;
    }
    return result as FromShape<S>;
  };

/** Object whose fields are all of the same kind, with free keys. */
export const record =
  <T>(check: Check<T>): Check<Record<string, T>> =>
  (v, path) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) return fail(path, "a group of fields", v);
    return Object.fromEntries(Object.entries(v).map(([key, value]) => [key, check(value, `${path}.${key}`)]));
  };

/** First of several shapes that matches (e.g. a menu entry: link or group of links). */
export const either =
  <A, B>(a: Check<A>, b: Check<B>, description: string): Check<A | B> =>
  (v, path) => {
    try {
      return a(v, path);
    } catch (errorA) {
      if (!(errorA instanceof ContentError)) throw errorA;
      try {
        return b(v, path);
      } catch (errorB) {
        if (!(errorB instanceof ContentError)) throw errorB;
        return fail(path, `${description} (${errorA.message} / ${errorB.message})`, v);
      }
    }
  };

/** Object whose shape depends on the value of one field (e.g. `kind: youtube` or `kind: external`). */
export const variant =
  <V extends Record<string, Check<unknown>>>(key: string, variants: V): Check<ReturnType<V[keyof V]>> =>
  (v, path) => {
    const tag = typeof v === "object" && v !== null ? (v as Record<string, unknown>)[key] : undefined;
    const check = typeof tag === "string" && Object.hasOwn(variants, tag) ? variants[tag] : undefined;
    return check ? (check(v, path) as ReturnType<V[keyof V]>) : fail(`${path}.${key}`, `one of ${Object.keys(variants).join(", ")}`, tag);
  };

/** Validates a parsed data file; the error message names the file to fix. */
export function load<T>(file: string, data: unknown, check: Check<T>): T {
  try {
    return check(data, "");
  } catch (error) {
    if (error instanceof ContentError) throw new Error(`Invalid content in content/${file}: ${error.message}`);
    throw error;
  }
}

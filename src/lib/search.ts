/**
 * Search in the pages of the site.
 *
 * The index (search-index.json) is written at build time by
 * tools/build-search-index.mjs. Here it is loaded once, prepared, and queried
 * in the browser: accents, case and a final plural "s" or "x" are ignored, and
 * the last word of a query may be a beginning of word ("atel" finds "ateliers").
 */

/** One page of the index file. */
type IndexedPage = { u: string; t: string; h: string[]; x: string };

export type SearchPage = IndexedPage & {
  /** Text folded letter by letter, so that positions match the original text. */
  folded: string;
  title: Set<string>;
  headings: Set<string>;
  words: Map<string, number>;
};

/** A piece of an excerpt, `match` for the words that were searched. */
export type Fragment = { text: string; match: boolean };

export type SearchResult = { url: string; title: string; excerpt: Fragment[] };

const MAX_RESULTS = 8;
/** Excerpt size, in characters, and how much of it comes before the first match. */
const EXCERPT = 150;
const EXCERPT_LEAD = 50;

const LIGATURES: Record<string, string> = { œ: "o", æ: "a" };

/**
 * Lower case without accents, keeping the length: character n of the result
 * stands for character n of the text, so that positions found in one can be
 * used in the other. Characters that are not a-z or 0-9 once folded separate words.
 */
function fold(text: string): string {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i].toLowerCase();
    out += LIGATURES[char] ?? char.normalize("NFD")[0];
  }
  return out;
}

/** Words of a folded text; a final "s" or "x" is dropped from words of more than 3 letters. */
function words(folded: string): string[] {
  return (folded.match(/[a-z0-9]+/g) ?? []).map(stem);
}

const stem = (word: string) => (word.length > 3 ? word.replace(/[sx]$/, "") : word);

let loading: Promise<SearchPage[]> | null = null;

/** Loads and prepares the index (once). Rejects when the file is not there. */
export function loadIndex(): Promise<SearchPage[]> {
  loading ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error(`search index: HTTP ${response.status}`);
      return response.json() as Promise<IndexedPage[]>;
    })
    .then((pages) =>
      pages.map((page) => {
        const folded = fold(page.x);
        const counts = new Map<string, number>();
        for (const word of words(folded)) counts.set(word, (counts.get(word) ?? 0) + 1);
        return {
          ...page,
          folded,
          title: new Set(words(fold(page.t))),
          headings: new Set(words(fold(page.h.join(" ")))),
          words: counts,
        };
      }),
    )
    .catch((error) => {
      loading = null; // lets a later try succeed
      throw error;
    });
  return loading;
}

/** Terms of a query: words of one or two letters are ignored, unless they are all there is. */
function terms(query: string): string[] {
  const all = words(fold(query));
  const long = all.filter((word) => word.length > 2);
  return long.length > 0 ? long : all;
}

/** Score of a term in a page: 0 when it is absent. The last word of the query may be a word beginning. */
function score(page: SearchPage, term: string, partial: boolean): number {
  const matches = (word: string) => (partial ? word.startsWith(term) : word === term);
  let best = 0;
  for (const word of page.title) if (matches(word)) best = Math.max(best, word === term ? 40 : 25);
  for (const word of page.headings) if (matches(word)) best = Math.max(best, word === term ? 15 : 10);
  let count = 0;
  for (const [word, n] of page.words) if (matches(word)) count += n;
  return best + Math.min(count, 5) * 2;
}

function excerpt(page: SearchPage, terms: string[]): Fragment[] {
  const pattern = new RegExp(`\\b(?:${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})[a-z0-9]*`, "g");
  const first = pattern.exec(page.folded);
  const from = first ? Math.max(0, first.index - EXCERPT_LEAD) : 0;
  // Starts and ends on word boundaries.
  const start = from === 0 ? 0 : page.x.indexOf(" ", from) + 1 || from;
  const rawEnd = Math.min(page.x.length, start + EXCERPT);
  const end = rawEnd === page.x.length ? rawEnd : page.x.lastIndexOf(" ", rawEnd) > start ? page.x.lastIndexOf(" ", rawEnd) : rawEnd;

  const fragments: Fragment[] = [];
  let cursor = start;
  pattern.lastIndex = start;
  for (let m = pattern.exec(page.folded); m && m.index < end; m = pattern.exec(page.folded)) {
    if (m.index > cursor) fragments.push({ text: page.x.slice(cursor, m.index), match: false });
    const matchEnd = Math.min(m.index + m[0].length, end);
    fragments.push({ text: page.x.slice(m.index, matchEnd), match: true });
    cursor = matchEnd;
  }
  if (cursor < end) fragments.push({ text: page.x.slice(cursor, end), match: false });
  if (start > 0) fragments.unshift({ text: "… ", match: false });
  if (end < page.x.length) fragments.push({ text: " …", match: false });
  return fragments;
}

/** The pages that contain every word of the query, best first. */
export function search(pages: SearchPage[], query: string): SearchResult[] {
  const wanted = terms(query);
  if (wanted.length === 0) return [];
  const last = wanted.length - 1;
  const found: { page: SearchPage; points: number }[] = [];
  for (const page of pages) {
    let points = 0;
    for (const [i, term] of wanted.entries()) {
      const s = score(page, term, i === last);
      if (s === 0) {
        points = 0;
        break;
      }
      points += s;
    }
    if (points > 0) found.push({ page, points });
  }
  found.sort((a, b) => b.points - a.points || a.page.u.localeCompare(b.page.u));
  return found.slice(0, MAX_RESULTS).map(({ page }) => ({ url: page.u, title: page.t, excerpt: excerpt(page, wanted) }));
}

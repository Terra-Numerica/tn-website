"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Search } from "@/components/icons";
import { cx } from "@/lib/cx";
import { loadIndex, search, type SearchPage } from "@/lib/search";
import effects from "@/styles/effects.module.css";
import styles from "./SiteSearch.module.css";

/** Shortest query that starts a search (a single letter would match almost every page). */
const MIN_LENGTH = 2;

/**
 * Search field with its list of results, for the pages of the site (see
 * src/lib/search.ts). The text lives in the parent (`query`), which outlives
 * this component: it is kept when the page changes and when the mobile menu
 * is closed, and a click in the field brings the results back. `inline` shows
 * the results in the flow of the page, for the mobile menu; `shortcut` focuses
 * the field when "/" is typed outside a field.
 */
export function SiteSearch({
  query,
  onQueryChange,
  inline,
  shortcut,
}: {
  query: string;
  onQueryChange: (query: string) => void;
  inline?: boolean;
  shortcut?: boolean;
}) {
  const id = useId();
  const listId = `${id}-results`;
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState<SearchPage[] | null>(null);
  const [failed, setFailed] = useState(false);

  // Changing page closes the results; the text stays.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const load = () => {
    if (pages || failed) return;
    loadIndex().then(setPages, () => setFailed(true));
  };

  const text = query.trim();
  const searching = text.length >= MIN_LENGTH;
  const results = useMemo(() => (pages && searching ? search(pages, text) : []), [pages, searching, text]);

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (event.key !== "/" || typing || event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);

  const showPanel = open && searching;
  const status = failed
    ? "La recherche n’est pas disponible pour le moment."
    : !pages
      ? "Recherche en cours…"
      : results.length === 0
        ? `Aucun résultat pour « ${text} ».`
        : null;

  // Same effect as a click in the field: bring the results back.
  const reopen = () => {
    load();
    setOpen(true);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!searching) return;
      event.preventDefault();
      if (!showPanel) reopen();
      else if (results.length > 0) setActive((i) => (i + (event.key === "ArrowDown" ? 1 : results.length - 1)) % results.length);
    } else if (event.key === "Enter") {
      if (!searching) return;
      event.preventDefault();
      // With the results hidden, Enter shows them; it opens a result only when it can be seen.
      const target = results[active];
      if (!showPanel || !target) reopen();
      else {
        router.push(target.url);
        setOpen(false);
      }
    } else if (event.key === "Escape") {
      if (showPanel) setOpen(false);
      else onQueryChange("");
    }
  };

  // The panel closes when the focus leaves the whole component (not when it moves to a result).
  const onBlur = (event: React.FocusEvent) => {
    if (!root.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <div ref={root} className={cx(styles.root, inline && styles.inline)} onBlur={onBlur}>
      <label className={styles.field}>
        <Search className={styles.icon} />
        <span className={effects.srOnly}>Rechercher dans le site</span>
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={showPanel && !status ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={showPanel && results.length > 0 ? `${id}-option-${active}` : undefined}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="search"
          // "Chercher" is contained in the accessible name above, as it should be, and takes two letters less.
          placeholder="Chercher dans le site"
          title={shortcut ? "Raccourci : touche /" : undefined}
          value={query}
          className={styles.input}
          onFocus={reopen}
          onChange={(event) => {
            load();
            onQueryChange(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onClick={reopen}
          onKeyDown={onKeyDown}
        />
      </label>

      {showPanel && (
        // Keeps the focus in the field when a result is pressed: Safari would otherwise
        // close the panel (blur) before the click reaches the link.
        <div className={styles.panel} onMouseDown={(event) => event.preventDefault()}>
          {status ? (
            <p className={styles.message}>{status}</p>
          ) : (
            <ul id={listId} role="listbox" aria-label="Résultats de la recherche" className={styles.results}>
              {results.map((result, i) => (
                <li key={result.url} id={`${id}-option-${i}`} role="option" aria-selected={i === active}>
                  <Link
                    href={result.url}
                    tabIndex={-1}
                    className={cx(styles.result, i === active && styles.resultActive)}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setOpen(false)}
                  >
                    <span className={styles.resultTitle}>{result.title}</span>
                    <span className={styles.resultExcerpt}>
                      {result.excerpt.map((fragment, k) => (fragment.match ? <mark key={k}>{fragment.text}</mark> : fragment.text))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <p className={effects.srOnly} role="status">
        {showPanel && !status ? `${results.length} résultat${results.length > 1 ? "s" : ""}` : ""}
      </p>
    </div>
  );
}

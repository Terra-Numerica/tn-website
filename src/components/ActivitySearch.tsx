"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import type { FilterChoice, Filters } from "@/lib/activities/client";
import { ANY_LEVEL, CYCLES, PAGE_SIZES, SEARCH_PATH, readCriteria, searchHref, type Criteria } from "@/lib/activities/criteria";
import { useActivities } from "@/lib/activities/useActivities";
import { ActivityCards, Pager } from "./ActivityCards";
import { ActivityStatus } from "./ActivityStatus";
import { PageHero } from "./PageHero";
import { Search } from "./icons";
import { Button } from "./ui/Button";
import { Section } from "@/components/ui/Cards";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import shared from "./Activities.module.css";
import styles from "./ActivitySearch.module.css";

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

function Pill({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={cx(styles.pill, pressed && styles.pressed)} aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  );
}

/** The levels to show, grouped by cycle; the level for any class is not one of them. */
function levelGroups(levels: FilterChoice[]) {
  const classes = levels.filter((l) => l.query_arg !== ANY_LEVEL);
  const groups: { label: string; levels: FilterChoice[] }[] = CYCLES.map((cycle) => ({
    label: cycle.label,
    levels: classes.filter((l) => (cycle.levels as readonly string[]).includes(l.query_arg)),
  }));
  const known = new Set<string>(CYCLES.flatMap((cycle) => cycle.levels));
  groups.push({ label: "Autres", levels: classes.filter((l) => !known.has(l.query_arg)) });
  return groups.filter((g) => g.levels.length > 0);
}

/**
 * Search of the activities of the portal (`?q=…&type=…&level=…&prep=1&page=…`). What is
 * typed or ticked is a draft: nothing is searched until the form is sent, and then the
 * address of the page changes, which is what the results follow.
 */
export function ActivitySearch() {
  const router = useRouter();
  const params = useSearchParams();
  const { criteria, page } = readCriteria(params);
  const address = params.toString();
  const helpId = useId();
  const panelId = useId();
  const sizeId = useId();

  const [draft, setDraft] = useState<Criteria>(criteria);
  const [panel, setPanel] = useState(false);
  // Following the address (Back button, link, return from a sheet) replaces the draft.
  const [seen, setSeen] = useState(address);
  if (seen !== address) {
    setSeen(address);
    setDraft(criteria);
    setPanel(false);
  }

  const filters = useActivities("filters", (client) => client.filters());
  // The bare address is a search not yet made: nothing is asked of the portal.
  const started = address !== "";
  const results = useActivities(`find?${address}`, (client) => (started ? client.find(criteria, page) : Promise.resolve({ activities: [], total_count: 0 })));
  const choices: Filters | null = filters.status === "ready" ? filters.data : null;

  /** Ticking every value of a filter is the same as no filter: the address then says nothing about it. */
  const normalized = (c: Criteria): Criteria => ({
    ...c,
    text: c.text.trim(),
    types: choices && c.types.length >= choices.types.length ? [] : c.types,
    levels: choices && c.levels.length >= choices.levels.filter((l) => l.query_arg !== ANY_LEVEL).length ? [] : c.levels,
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    router.push(searchHref(normalized(draft)));
  };

  const labelOf = (list: FilterChoice[] | undefined, value: string) => list?.find((c) => c.query_arg === value)?.label ?? value;
  const chips = [
    ...criteria.types.map((t) => ({ key: `type-${t}`, text: labelOf(choices?.types, t), href: searchHref({ ...criteria, types: criteria.types.filter((v) => v !== t) }) })),
    ...criteria.levels.map((l) => ({ key: `level-${l}`, text: labelOf(choices?.levels, l), href: searchHref({ ...criteria, levels: criteria.levels.filter((v) => v !== l) }) })),
    ...(criteria.preparing ? [{ key: "prep", text: "En préparation", href: searchHref({ ...criteria, preparing: false }) }] : []),
  ];
  const searched = chips.length > 0 || criteria.text !== "";

  const toggleCycle = (values: string[]) =>
    setDraft((d) => {
      const all = values.every((v) => d.levels.includes(v));
      return { ...d, levels: all ? d.levels.filter((v) => !values.includes(v)) : [...new Set([...d.levels, ...values])] };
    });

  const total = results.status === "ready" ? results.data.total_count : 0;
  // The filters are in the chips; read aloud they complete the sentence, which is announced after every search.
  const count =
    !started || results.status !== "ready" ? null : total === 0 ? (
      "Aucune activité ne correspond à cette recherche."
    ) : (
      <>
        {total} {total > 1 ? "activités" : "activité"}
        {criteria.text && ` pour « ${criteria.text} »`}
        {chips.length > 0 && <span className={effects.srOnly}>, filtres : {chips.map((chip) => chip.text).join(", ")}</span>}
      </>
    );

  return (
    <>
      <PageHero compact eyebrow="Ressources ludiques" title="Rechercher une activité" intro="Par mot-clé, par type d’activité ou selon le niveau de la classe.">
        <Button href="/resources/#ateliers" variant="secondary" icon={false}>
          Parcourir par domaine
        </Button>
      </PageHero>

      <Section>
        <div className={shared.column}>
          <form className={styles.form} role="search" onSubmit={submit}>
            <div className={styles.bar}>
              <label className={styles.field}>
                <Search className={styles.icon} aria-hidden />
                <span className={effects.srOnly}>Rechercher une activité</span>
                <input
                  className={styles.input}
                  type="search"
                  name="q"
                  value={draft.text}
                  placeholder="Rechercher une activité…"
                  enterKeyHint="search"
                  autoComplete="off"
                  aria-describedby={helpId}
                  onChange={(event) => setDraft({ ...draft, text: event.target.value })}
                />
              </label>
              <button type="submit" className={styles.submit}>
                Rechercher
              </button>
              <button type="button" className={styles.toggle} aria-expanded={panel} aria-controls={panelId} onClick={() => setPanel((open) => !open)}>
                Filtres{chips.length > 0 && ` (${chips.length})`}
              </button>
            </div>
            <p id={helpId} className={styles.hint}>
              Tous les mots saisis doivent figurer dans l’activité. Utilisez <code>ou</code> pour proposer une alternative, des guillemets pour une expression exacte et <code>-</code> pour exclure un mot.
            </p>

            {panel && (
              <div id={panelId} className={styles.panel}>
                {!choices ? (
                  <p className={shared.status}>{filters.status === "loading" ? "Chargement des filtres…" : "Les filtres ne sont pas disponibles pour le moment."}</p>
                ) : (
                  <>
                    <fieldset className={styles.group}>
                      <legend>Type d’activité</legend>
                      <div className={styles.pills}>
                        <Pill pressed={draft.types.length === 0} onClick={() => setDraft({ ...draft, types: [] })}>
                          Tous les types
                        </Pill>
                        {choices.types.map((t) => (
                          <Pill key={t.query_arg} pressed={draft.types.includes(t.query_arg)} onClick={() => setDraft({ ...draft, types: toggle(draft.types, t.query_arg) })}>
                            {t.label}
                          </Pill>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className={styles.group}>
                      <legend>Niveau de la classe</legend>
                      <div className={styles.pills}>
                        <Pill pressed={draft.levels.length === 0} onClick={() => setDraft({ ...draft, levels: [] })}>
                          Tout niveau
                        </Pill>
                      </div>
                      <div className={styles.cycles}>
                        {levelGroups(choices.levels).map((group) => {
                          const values = group.levels.map((l) => l.query_arg);
                          return (
                            <div key={group.label} className={styles.cycle}>
                              <button type="button" className={styles.cycleName} aria-pressed={values.every((v) => draft.levels.includes(v))} onClick={() => toggleCycle(values)}>
                                {group.label}
                              </button>
                              <div className={styles.pills}>
                                {group.levels.map((l) => (
                                  <Pill key={l.query_arg} pressed={draft.levels.includes(l.query_arg)} onClick={() => setDraft({ ...draft, levels: toggle(draft.levels, l.query_arg) })}>
                                    {l.label}
                                  </Pill>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </fieldset>

                    <label className={styles.check}>
                      <input type="checkbox" checked={draft.preparing} onChange={(event) => setDraft({ ...draft, preparing: event.target.checked })} />
                      Inclure les activités en préparation
                    </label>

                    <div className={styles.apply}>
                      <button type="submit" className={styles.submit}>
                        Appliquer les filtres
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </form>

          {started && (
            <ul className={styles.chips} aria-label="Filtres actifs">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <Link className={styles.chip} href={chip.href} aria-label={`Retirer le filtre ${chip.text}`}>
                    {chip.text} <span aria-hidden>×</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link className={styles.reset} href={SEARCH_PATH}>
                  Effacer la recherche
                </Link>
              </li>
            </ul>
          )}

          <div className={styles.summary}>
            <p className={shared.count} role="status">
              {count}
            </p>
            {total > PAGE_SIZES[0] && (
              <div className={styles.size}>
                <label htmlFor={sizeId}>Résultats par page</label>
                {/* A display option, not a criterion: it applies at once, to the search shown (not to the draft). */}
                <select id={sizeId} value={criteria.pageSize} onChange={(event) => router.push(searchHref({ ...criteria, pageSize: Number(event.target.value) }))}>
                  {PAGE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          {!started ? (
            results.status === "unavailable" || results.status === "error" ? (
              <ActivityStatus status={results.status} />
            ) : (
              <p className={shared.status}>Saisissez un mot-clé ou ouvrez les filtres. Lancer la recherche sans rien saisir affiche toutes les activités.</p>
            )
          ) : results.status !== "ready" ? (
            <ActivityStatus status={results.status} />
          ) : total === 0 ? (
            searched && <p className={shared.status}>Essayez avec moins de mots, ou élargissez les filtres.</p>
          ) : (
            <>
              <ActivityCards activities={results.data.activities} href={(a) => `/resources/activities/sheet/?id=${a.id}&from=${encodeURIComponent(searchHref(criteria, page))}`} />
              <Pager page={page} total={total} pageSize={criteria.pageSize} href={(n) => searchHref(criteria, n)} />
            </>
          )}
        </div>
      </Section>
    </>
  );
}


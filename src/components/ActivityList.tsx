"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { domains } from "@/content/rosette";
import { site } from "@/content/site";
import { PAGE_SIZE } from "@/lib/activities/client";
import { useActivities } from "@/lib/activities/useActivities";
import { ActivityStatus } from "./ActivityStatus";
import { PageHero } from "./PageHero";
import { Button } from "./ui/Button";
import { Section } from "@/components/ui/Cards";
import styles from "./Activities.module.css";

/** Activities of the theme given in the address (`?theme=…&page=…`). */
export function ActivityList() {
  const params = useSearchParams();
  const themeId = params.get("theme");
  const page = Math.max(1, Math.trunc(Number(params.get("page"))) || 1);
  const domain = domains.find((d) => d.themes.some((t) => t.id === themeId));
  const theme = domain?.themes.find((t) => t.id === themeId);

  const state = useActivities(`${themeId}/${page}`, async (client) =>
    theme ? client.search(theme.keywords, page) : { activities: [], total_count: 0 },
  );

  const pageHref = (n: number) => `/resources/activities/?theme=${themeId}&page=${n}`;

  return (
    <>
      <PageHero compact eyebrow={domain?.label ?? "Activités"} title={theme?.label ?? "Thématique inconnue"} intro={theme?.pitch}>
        <Button href={domain ? `/resources/#domain-${domain.id}` : "/resources/"} variant="secondary" icon={false}>
          Retour à la rosace
        </Button>
      </PageHero>

      <Section>
        <div className={styles.column}>
          {state.status !== "ready" ? (
            <ActivityStatus status={state.status} />
          ) : state.data.total_count === 0 ? (
            <p className={styles.status}>Aucune activité trouvée pour cette thématique.</p>
          ) : (
            <>
              <p className={styles.count}>
                {state.data.total_count} {state.data.total_count > 1 ? "activités" : "activité"}
              </p>
              <ul className={styles.list}>
                {state.data.activities
                  .toSorted((a, b) => a.name.localeCompare(b.name, "fr"))
                  .map((a) => (
                    <li key={a.id}>
                      <Link className={styles.item} href={`/resources/activities/sheet/?id=${a.id}&theme=${themeId}`}>
                        <span className={styles.badge}>{a.type.label}</span>
                        <h2 className={styles.name}>{a.name}</h2>
                        <p className={styles.summary}>{a.short_description}</p>
                        {a.levels.length > 0 && <p className={styles.levels}>{a.levels.map((l) => l.label).join(" · ")}</p>}
                      </Link>
                    </li>
                  ))}
              </ul>
              {state.data.total_count > PAGE_SIZE && (
                <nav className={styles.pager} aria-label="Pages">
                  {page > 1 && <Link href={pageHref(page - 1)}>← Précédent</Link>}
                  <span>
                    Page {page} / {Math.ceil(state.data.total_count / PAGE_SIZE)}
                  </span>
                  {page * PAGE_SIZE < state.data.total_count && <Link href={pageHref(page + 1)}>Suivant →</Link>}
                </nav>
              )}
            </>
          )}

          {theme && (
            <div className={styles.ask}>
              <p>Une question, ou envie d’organiser un atelier sur ce thème ?</p>
              <Button href={`mailto:${site.email}?subject=${encodeURIComponent(`Atelier ${theme.label}`)}`}>Écrivez-nous</Button>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}

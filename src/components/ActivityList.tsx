"use client";

import { useSearchParams } from "next/navigation";
import { domains } from "@/content/rosette";
import { site } from "@/content/site";
import { useActivities } from "@/lib/activities/useActivities";
import { ActivityCards, Pager } from "./ActivityCards";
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
              <ActivityCards
                activities={state.data.activities.toSorted((a, b) => a.name.localeCompare(b.name, "fr"))}
                href={(a) => `/resources/activities/sheet/?id=${a.id}&theme=${themeId}`}
              />
              <Pager page={page} total={state.data.total_count} href={pageHref} />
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

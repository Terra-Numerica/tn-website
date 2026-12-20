"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { internalPath, SEARCH_PATH } from "@/lib/activities/criteria";
import { useActivities } from "@/lib/activities/useActivities";
import type { ActivityInfo } from "@/lib/activities/types";
import { ActivityStatus } from "./ActivityStatus";
import { Markdown } from "./Markdown";
import { PageHero } from "./PageHero";
import { Button } from "./ui/Button";
import { Section } from "@/components/ui/Cards";
import effects from "@/styles/effects.module.css";
import styles from "./Activities.module.css";

/** `PT1H30M` or `P0DT01H30M00S` → `1 h 30 min`. */
function duration(iso: string): string {
  const [, days, hours, minutes] = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?/.exec(iso) ?? [];
  return [Number(days) ? `${Number(days)} j` : "", Number(hours) ? `${Number(hours)} h` : "", Number(minutes) ? `${Number(minutes)} min` : ""]
    .filter(Boolean)
    .join(" ");
}

function facts(info: ActivityInfo): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Durée indicative", info.duration && duration(info.duration)],
    ["Taille de groupe maximum", info.group_size_max ? `${info.group_size_max} participants` : undefined],
    ["Espace minimum", info.minimal_free_space ? `${info.minimal_free_space} m²` : undefined],
    ["Temps d’installation", info.deployment_duration && duration(info.deployment_duration)],
    ["Besoins techniques et matériels", info.dependencies?.join(", ")],
    ["Intervenant", info.speaker],
  ];
  return rows.filter((row): row is [string, string] => Boolean(row[1]));
}

/** Sheet of the activity given in the address (`?id=…`; `from` leads back to the page it was reached from, `theme` to the list of a theme). */
export function ActivitySheet() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const theme = params.get("theme");
  const from = internalPath(params.get("from"));
  const back = from ?? (theme ? `/resources/activities/?theme=${encodeURIComponent(theme)}` : "/resources/");
  // What leads back from this sheet must also lead back from the sheet of its source activity.
  const origin = [from && `from=${encodeURIComponent(from)}`, theme && `theme=${encodeURIComponent(theme)}`].filter(Boolean).join("&");
  const backLabel = from?.startsWith(SEARCH_PATH) ? "Retour aux résultats" : from || theme ? "Retour à la liste" : "Retour à la rosace";

  const state = useActivities(id, (client) => client.get(id));
  const activity = state.status === "ready" ? state.data : null;
  const info = activity?.addit_info;

  return (
    <>
      <PageHero compact eyebrow={activity?.type.label ?? "Activité"} title={activity?.name ?? "Fiche d’activité"} intro={activity?.short_description}>
        <Button href={back} variant="secondary" icon={false}>
          {backLabel}
        </Button>
      </PageHero>

      <Section>
        <div className={styles.column}>
          {state.status !== "ready" ? (
            <ActivityStatus status={state.status} />
          ) : (
            <>
              {info?.no_screen && <p className={styles.badge}>Activité débranchée : sans écran pour les participants</p>}
              {state.data.variant_of && (
                <p>
                  Variante de{" "}
                  <Link className={effects.accentLink} href={`/resources/activities/sheet/?id=${state.data.variant_of.uuid}${origin && `&${origin}`}`}>
                    {state.data.variant_of.name}
                  </Link>
                </p>
              )}
              <Markdown className={styles.rich}>{state.data.long_description}</Markdown>

              <dl className={styles.facts}>
                {state.data.levels.length > 0 && (
                  <>
                    <dt>Niveaux</dt>
                    <dd>{state.data.levels.map((l) => l.label).join(", ")}</dd>
                  </>
                )}
                {!!state.data.related_subjects?.length && (
                  <>
                    <dt>Matières scolaires</dt>
                    <dd>{state.data.related_subjects.toSorted((a, b) => a.localeCompare(b, "fr")).join(", ")}</dd>
                  </>
                )}
                {info &&
                  facts(info).map(([label, value]) => (
                    <div key={label} className={styles.fact}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                {state.data.provider && (
                  <>
                    <dt>Proposé par</dt>
                    <dd>{state.data.provider.name}</dd>
                  </>
                )}
              </dl>

              {info?.url && (
                <p>
                  <Button href={info.url}>Accéder à l’activité en ligne</Button>
                </p>
              )}

              {info?.comments && (
                <>
                  <h2 className={styles.heading}>Commentaires</h2>
                  <Markdown className={styles.rich}>{info.comments}</Markdown>
                </>
              )}

              {state.data.illustrations.length > 0 && (
                <>
                  <h2 className={styles.heading}>Album</h2>
                  <div className={styles.gallery}>
                    {state.data.illustrations.map((image) => {
                      const src = state.client.mediaUrl(image.url);
                      // The portal gives this text to the illustrations without a legend.
                      const legend = image.legend.includes("Sans légende") ? "" : image.legend;
                      return (
                        <figure key={image.url + legend}>
                          <a href={src} target="_blank" rel="noopener noreferrer">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={src} alt={legend || state.data.name} loading="lazy" />
                          </a>
                          {legend && <figcaption>{legend}</figcaption>}
                        </figure>
                      );
                    })}
                  </div>
                </>
              )}

              {state.data.attachments.some((a) => !a.restricted) && (
                <>
                  <h2 className={styles.heading}>Documents associés</h2>
                  <ul className={styles.links}>
                    {state.data.attachments
                      .filter((a) => !a.restricted)
                      .map((a) => (
                        <li key={a.url}>
                          <a className={effects.accentLink} href={state.client.mediaUrl(a.url)} target="_blank" rel="noopener noreferrer">
                            {a.title.includes("Sans titre") ? "Document" : a.title}
                          </a>
                        </li>
                      ))}
                  </ul>
                </>
              )}

              {state.data.see_also_links.length > 0 && (
                <>
                  <h2 className={styles.heading}>Voir aussi</h2>
                  <ul className={styles.links}>
                    {state.data.see_also_links.map((link) => (
                      <li key={link.url}>
                        <a className={effects.accentLink} href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.title.includes("Sans titre") ? link.url : link.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </Section>
    </>
  );
}

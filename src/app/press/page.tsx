import type { Metadata } from "next";
import { Newspaper } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { RowArrow, RowCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pressArchive } from "@/content/archives";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Articles sur Terra Numerica",
  description: "La revue de presse de Terra Numerica, de 2018 à aujourd’hui.",
};

// Shown for an article whose address is not known.
const NO_LINK_NOTICE = "Lien vers l’article non disponible";

export default function Press() {
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>Articles sur <span className={effects.textGradient}>Terra Numerica</span></>}
        intro="Ce que la presse, les institutions et nos partenaires disent de nos actions, de 2018 à aujourd’hui."
      >
        <Button href="/contact">Contact presse</Button>
      </PageHero>

      <Section>
        <div className={styles.years}>
          {pressArchive.map((y) => (
            <Reveal key={y.year} className={styles.year}>
              <h2 className={cx(styles.yearLabel, effects.textGradient)}>{y.year}</h2>
              <ul className={styles.list}>
                {y.items.map((it) => {
                  const href = it.unavailable ? undefined : it.url;
                  const notice = it.unavailable ?? (it.url ? undefined : NO_LINK_NOTICE);
                  const body = (
                    <>
                      <Newspaper className={styles.itemIcon} aria-hidden />
                      <span className={styles.itemBody}>
                        <span className={styles.itemTitle}>{it.title}</span>
                        <span className={styles.itemMeta}>
                          <span>
                            {it.source}
                            {it.date && ` · ${it.date}`}
                          </span>
                          {notice && <span className={styles.itemNotice}>{notice}</span>}
                        </span>
                      </span>
                      {href && <RowArrow />}
                    </>
                  );
                  return (
                    <li key={it.title + it.source + it.date}>
                      <RowCard href={href} compact>
                        {body}
                      </RowCard>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { PlayCircle } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { RowArrow, RowCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { videoArchive } from "@/content/archives";
import { site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Vidéothèque",
  description: "Les vidéos des actions marquantes de Terra Numerica, année par année.",
};

export default function VideoLibrary() {
  const youtube = site.socials.find((s) => s.name === "YouTube")!.url;
  const featured = videoArchive[0]?.items.find((v) => v.youtubeId);
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>La <span className={effects.textGradient}>vidéothèque</span></>}
        intro="Les vidéos de nos actions marquantes : samedis spéciaux, Fête de la science, visites scolaires, formations."
      >
        <Button href={youtube}>Notre chaîne YouTube</Button>
      </PageHero>

      {featured?.youtubeId && (
        <Section flush="bottom">
          <Reveal className={layout.narrow}>
            <p className={styles.label}>Dernière vidéo · {featured.date}</p>
            <YouTubeLite id={featured.youtubeId} title={featured.title} />
          </Reveal>
        </Section>
      )}

      <Section>
        <div className={styles.years}>
          {videoArchive.map((y) => {
            // "2022 et avant": only the year fits in the column in large type.
            const [year, ...rest] = y.year.split(/\s+/);
            return (
              <Reveal key={y.year} className={styles.year}>
                <h2 className={styles.yearLabel}>
                  <span className={effects.textGradient}>{year}</span>
                  {rest.length > 0 && <span className={styles.yearNote}> {rest.join(" ")}</span>}
                </h2>
                <ul className={styles.list}>
                  {y.items.map((v) => {
                    const href = v.youtubeId ? `https://www.youtube.com/watch?v=${v.youtubeId}` : v.url;
                    const inner = (
                      <>
                        <PlayCircle className={styles.cardIcon} aria-hidden />
                        <span className={styles.cardBody}>
                          <span className={styles.cardTitle}>{v.title}</span>
                          <span className={styles.cardMeta}>
                            {[v.date, ...v.tags].filter(Boolean).join(" · ")}
                          </span>
                        </span>
                        {href && <RowArrow />}
                      </>
                    );
                    return (
                      <li key={v.title + v.date}>
                        <RowCard href={href} compact fill>
                          {inner}
                        </RowCard>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}

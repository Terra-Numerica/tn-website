import type { Metadata } from "next";
import { ArrowUpRight, PlayCircle } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { videoArchive } from "@/content/archives";
import { site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";
import { cx } from "@/lib/cx";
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
          {videoArchive.map((y) => (
            <Reveal key={y.year} className={styles.year}>
              <h2 className={cx(styles.yearLabel, effects.textGradient)}>{y.year}</h2>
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
                      {href && <ArrowUpRight className={styles.cardArrow} aria-hidden />}
                    </>
                  );
                  return (
                    <li key={v.title + v.date}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={cx(styles.card, styles.cardLink)}>
                          {inner}
                        </a>
                      ) : (
                        <div className={styles.card}>{inner}</div>
                      )}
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

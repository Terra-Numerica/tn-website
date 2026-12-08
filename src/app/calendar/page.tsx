import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CalendarBoard } from "@/components/CalendarBoard";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Agenda 2026-2027",
  description: "Tous les rendez-vous Terra Numerica : samedis en famille, Fête de la science, stages, semaines du numérique.",
};

export default function Calendar() {
  return (
    <>
      <PageHero
        eyebrow="Agenda 2026-2027"
        title={<>Douze mois, <span className={effects.textGradient}>douze aventures</span></>}
        intro="Un thème par mois, des samedis en famille, des temps forts dans toute la région. Les inscriptions ouvrent environ un mois avant chaque date."
      >
        <Button href="/contact">Réserver une session</Button>
        <Button href={site.newsletterUrl} variant="secondary">Recevoir l’agenda</Button>
      </PageHero>
      <Section>
        <CalendarBoard />
        <div className={styles.videos}>
          <p className={styles.videosLabel}>En vidéo</p>
          <div className={styles.videoGrid}>
            {pageVideos.calendar.map((id, i) => (
              <Reveal key={id} delay={i * 0.08}>
                <YouTubeLite id={id} title={`Les rendez-vous Terra Numerica en vidéo (${i + 1}/2)`} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand title={<>Un événement à <span className={effects.textGradient}>co-organiser</span> ?</>} text="Collectivités, médiathèques, établissements : Terra Numerica se déplace dans toute la Région Sud.">
        <Button href={`mailto:${site.email}`}>Nous proposer une date</Button>
      </CtaBand>
    </>
  );
}

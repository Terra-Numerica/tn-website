import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Agenda } from "@/components/Agenda";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Agenda",
  description: "Tous les rendez-vous Terra Numerica : samedis en famille, Fête de la science, stages, semaines du numérique.",
};

export default function Calendar() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title={<>Toute l’année, <span className={effects.textGradient}>de nouvelles aventures</span></>}
        intro="Des samedis en famille, des soirées, des stages et des temps forts dans toute la région. Inscription en ligne, dans la limite des places disponibles."
      >
        <Button href="/contact">Réserver une session</Button>
        <Button href={site.newsletterUrl} variant="secondary">Recevoir l’agenda</Button>
      </PageHero>
      <Section>
        <Agenda />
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

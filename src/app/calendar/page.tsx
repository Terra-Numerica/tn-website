import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Agenda } from "@/components/Agenda";
import { BookingButton } from "@/components/BookingButton";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { pagePlaylists, site } from "@/content/site";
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
        intro="Des samedis en famille, des soirées, des stages et des temps forts dans toute la région. Quand une inscription est demandée, elle se fait en ligne, dans la limite des places disponibles."
      >
        <BookingButton />
        <Button href="/contact" variant="secondary">Faire une demande personnalisée</Button>
      </PageHero>
      <Section>
        <Agenda />
        <div className={styles.videos}>
          <p className={styles.videosLabel}>En vidéo</p>
          <Reveal className={styles.video}>
            <YouTubeLite playlist={pagePlaylists.calendar} title="Les rendez-vous Terra Numerica (liste de lecture)" />
          </Reveal>
        </div>
      </Section>
      <CtaBand title={<>Un événement à <span className={effects.textGradient}>co-organiser</span>&nbsp;?</>} text="Collectivités, médiathèques, établissements : Terra Numerica se déplace dans toute la Région Sud.">
        <Button href={`mailto:${site.email}`}>Nous proposer une date</Button>
      </CtaBand>
    </>
  );
}

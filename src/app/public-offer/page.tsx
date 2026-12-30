import type { Metadata } from "next";
import { CalendarDays, MessagesSquare, PartyPopper, TrainFront } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Offre pour le grand public",
  description: "Samedi à Terra Numerica chaque premier samedi du mois dès 7 ans, Terra Numerica Connect, privatisation pour les particuliers et événements régionaux et nationaux.",
};

export default function PublicOffer() {
  return (
    <>
      <PageHero
        eyebrow="Offre pour le grand public"
        title={<>Vivez l’expérience du numérique <span className={effects.textGradient}>en vous amusant avec Terra Numerica</span></>}
        intro="Ouverture de Terra Numerica Sophia chaque premier samedi du mois, rencontres Terra Numerica Connect, privatisation et bien d’autres manières d’expérimenter le numérique."
      >
        <Button href="/calendar">Voir l’agenda</Button>
        <Button href="/contact" variant="secondary">Réserver une session</Button>
      </PageHero>

      <Section>
        <SectionHeading title={<>Comment se retrouver&nbsp;?</>} />
        <div className={styles.extras}>
          <FeatureCard Icon={CalendarDays} title="Samedi à Terra Numerica">
            Le rendez-vous de divertissement et de partage autour du numérique à Terra Numerica Sophia. Jeune explorateur (dès 7 ans), jeune adulte, particulier ou professionnel : expérimentez le numérique à travers son histoire, ses fondements, ses enjeux, ses applications et ses innovations. Une thématique différente chaque mois&nbsp;!
          </FeatureCard>
          <FeatureCard Icon={MessagesSquare} title="Terra Numerica Connect" delay={0.08} kicker="S’informer, partager et penser ensemble le numérique de demain">
            Venez à la rencontre de professionnels, chercheurs et citoyens. Des sujets multiples, abordés à travers des formats interactifs et ludiques tout au long de l’année, à Terra Numerica Sophia et dans les territoires de la région.
          </FeatureCard>
          <FeatureCard Icon={PartyPopper} title="Privatisation de Terra Numerica Sophia" kicker="Pour les particuliers">
            Un parcours d’ateliers et/ou de conférences interactives personnalisé pour explorer le numérique, dont l’intelligence artificielle, en groupe, le temps d’une demi-journée ou d’une journée.
          </FeatureCard>
          <FeatureCard Icon={TrainFront} title="Événements phares régionaux et nationaux" delay={0.08}>
            Vous croiserez aussi Terra Numerica à la Fête de la science (participation à de nombreux villages des sciences de la région), aux Journées européennes du patrimoine, à la Semaine du numérique de Valbonne, et lors de bien d’autres événements.
          </FeatureCard>
        </div>
      </Section>

      <CtaBand title={<>Nous vous gardons <span className={effects.textGradient}>une place</span>&nbsp;?</>} text="Inscrivez-vous en ligne sans attendre.">
        <Button href="/calendar">Réserver</Button>
      </CtaBand>
    </>
  );
}

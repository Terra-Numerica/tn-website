import type { Metadata } from "next";
import { CalendarDays, Clock, House, MessagesSquare, PartyPopper, TrainFront, Users } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { UpcomingEvents } from "@/components/UpcomingEvents";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { calendar, pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Offre pour le grand public",
  description: "Vivez l’expérience du numérique chaque premier samedi du mois à Terra Numerica Sophia, dès 7 ans. Terra Numerica Connect, privatisation pour les particuliers.",
};

export default function PublicOffer() {
  return (
    <>
      <PageHero
        eyebrow="Offre pour le grand public"
        title={<>Vivez l’expérience du numérique <span className={effects.textGradient}>chaque premier samedi du mois</span></>}
        intro="Le rendez-vous de divertissement et de partage autour du numérique à Terra Numerica Sophia. Jeune explorateur (dès 7 ans), jeune adulte, particulier ou professionnel : expérimentez le numérique à travers son histoire, ses fondements, ses enjeux, ses applications et ses innovations."
      >
        <Button href="/calendar">Agenda 2026-2027</Button>
        <Button href="/contact" variant="secondary">Réserver une session</Button>
      </PageHero>

      <Section>
        <div className={styles.tiers}>
          {[
            { Icon: CalendarDays, t: "1er samedi du mois", d: "Toute l’année, y compris l’été" },
            { Icon: Clock, t: "14h–18h", d: "Créneaux 14h–16h ou 16h–18h, sur inscription" },
            { Icon: Users, t: "Dès 7 ans", d: "Les parents jouent aussi !" },
            { Icon: House, t: "Valbonne", d: "18 rue Frédéric Mistral" },
          ].map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className={styles.tier}>
                <Icon className={styles.tierIcon} aria-hidden />
                <p className={styles.tierTitle}>{t}</p>
                <p className={styles.tierText}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={styles.note}>Les inscriptions ouvrent environ un mois avant chaque date.</p>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Au programme cette saison" title="Un thème, une aventure" />
        <ul className={styles.months}>
          {calendar.map((m, i) => (
            <Reveal as="li" key={m.month} delay={i * 0.03}>
              <span className={styles.month}>
                <span className={styles.monthName}>{m.month.split(" ")[0]}</span>
                <span className={styles.monthTheme}>{m.theme}</span>
              </span>
            </Reveal>
          ))}
        </ul>
        <div className={styles.upcoming}>
          <UpcomingEvents />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Et aussi" title="D’autres façons de nous retrouver" />
        <div className={styles.extras}>
          <FeatureCard Icon={MessagesSquare} title="Terra Numerica Connect" kicker="S’informer, partager et penser ensemble le numérique de demain">
            Venez à la rencontre de professionnels, chercheurs et citoyens. Des sujets multiples, abordés à travers des formats interactifs et ludiques tout au long de l’année, à Terra Numerica Sophia et dans les territoires de la région.
          </FeatureCard>
          <FeatureCard Icon={PartyPopper} title="Privatisation de Terra Numerica Sophia" kicker="Pour les particuliers" delay={0.08}>
            Un parcours d’ateliers et/ou de conférences interactives personnalisé pour explorer le numérique, dont l’intelligence artificielle, en groupe, le temps d’une demi-journée ou d’une journée.
          </FeatureCard>
        </div>
        <Reveal className={styles.outro}>
          <div className={styles.outroPanel}>
            <TrainFront className={styles.outroIcon} aria-hidden />
            <p className={styles.outroText}>
              Vous croiserez aussi Terra Numerica à la <strong className={styles.outroStrong}>Fête de la science</strong>, aux{" "}
              <strong className={styles.outroStrong}>Journées européennes du patrimoine</strong> et dans de nombreux villages des sciences de la région.
            </p>
          </div>
        </Reveal>
        <Reveal className={styles.video}>
          <YouTubeLite id={pageVideos.publicOffer} title="Terra Numerica Connect" />
        </Reveal>
      </Section>

      <CtaBand title={<>On vous garde <span className={effects.textGradient}>une place</span> ?</>} text="Écrivez-nous en indiquant le nom et le prénom de chaque participant.">
        <Button href="/contact">Réserver</Button>
        <Button href={site.newsletterUrl} variant="secondary">Recevoir l’agenda</Button>
      </CtaBand>
    </>
  );
}

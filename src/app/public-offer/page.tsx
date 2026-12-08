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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: CalendarDays, t: "1er samedi du mois", d: "Toute l’année, y compris l’été" },
            { Icon: Clock, t: "14h–18h", d: "Créneaux 14h–16h ou 16h–18h, sur inscription" },
            { Icon: Users, t: "Dès 7 ans", d: "Les parents jouent aussi !" },
            { Icon: House, t: "Valbonne", d: "18 rue Frédéric Mistral" },
          ].map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="h-full rounded-3xl bg-white p-6 ring-1 ring-tn-navy/10">
                <Icon className="size-6 text-tn-green" aria-hidden />
                <p className="mt-4 font-semibold text-tn-navy">{t}</p>
                <p className="text-sm text-tn-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-tn-muted">Les inscriptions ouvrent environ un mois avant chaque date.</p>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Au programme cette saison" title="Un thème, une aventure" />
        <ul className="mt-12 flex flex-wrap gap-3">
          {calendar.map((m, i) => (
            <Reveal as="li" key={m.month} delay={i * 0.03}>
              <span className="inline-flex items-center gap-2 rounded-full bg-tn-paper px-4 py-2.5 text-sm ring-1 ring-tn-navy/10">
                <span className="font-semibold text-tn-navy">{m.month.split(" ")[0]}</span>
                <span className="text-tn-muted">{m.theme}</span>
              </span>
            </Reveal>
          ))}
        </ul>
        <div className="mt-14">
          <UpcomingEvents />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Et aussi" title="D’autres façons de nous retrouver" />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <FeatureCard Icon={MessagesSquare} title="Terra Numerica Connect" kicker="S’informer, partager et penser ensemble le numérique de demain">
            Venez à la rencontre de professionnels, chercheurs et citoyens. Des sujets multiples, abordés à travers des formats interactifs et ludiques tout au long de l’année, à Terra Numerica Sophia et dans les territoires de la région.
          </FeatureCard>
          <FeatureCard Icon={PartyPopper} title="Privatisation de Terra Numerica Sophia" kicker="Pour les particuliers" delay={0.08}>
            Un parcours d’ateliers et/ou de conférences interactives personnalisé pour explorer le numérique, dont l’intelligence artificielle, en groupe, le temps d’une demi-journée ou d’une journée.
          </FeatureCard>
        </div>
        <Reveal className="mt-6">
          <div className="flex flex-col gap-4 rounded-[1.75rem] bg-tn-navy p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <TrainFront className="size-8 shrink-0 text-tn-yellow" aria-hidden />
            <p className="text-white/80">
              Vous croiserez aussi Terra Numerica à la <strong className="text-white">Fête de la science</strong>, aux{" "}
              <strong className="text-white">Journées européennes du patrimoine</strong> et dans de nombreux villages des sciences de la région.
            </p>
          </div>
        </Reveal>
        <Reveal className="mt-14 mx-auto max-w-4xl">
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

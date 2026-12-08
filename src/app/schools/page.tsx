import type { Metadata } from "next";
import { CalendarRange, Compass, Microscope, Rocket, Shuffle, Sparkles, Trophy } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { CheckList, FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { flagshipEvents, pagePlaylists, pageVideos, schoolModules, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Écoles & jeunes",
  description: "Visites, projets à l’année et stages de 3e et 2nde pour découvrir les sciences du numérique, de la primaire au supérieur.",
};

const moduleIcons = [Compass, Microscope, Rocket];

export default function Schools() {
  return (
    <>
      <PageHero
        eyebrow="Écoles & jeunes"
        title={<>La sortie scolaire dont vos élèves <span className={effects.textGradient}>parleront toute l’année</span></>}
        intro="De la primaire au supérieur, mais aussi pour les centres de loisirs et le périscolaire. Chez nous à Sophia Antipolis, ou directement dans votre établissement."
      >
        <Button href={`mailto:${site.email}?subject=Visite%20scolaire`}>Réserver une visite</Button>
        <Button href="#internships" variant="secondary">Stages de 3e et 2nde</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="3 formules" title="Du déclic au vrai projet" intro="Choisissez l’intensité. On adapte les thèmes et le niveau à votre classe." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {schoolModules.map((m, i) => (
            <FeatureCard key={m.name} Icon={moduleIcons[i]} kicker={`Module ${m.name} · ${m.duration}`} title={m.title} delay={i * 0.08}>
              {m.text}
            </FeatureCard>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-5 rounded-[1.75rem] bg-tn-navy p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <Shuffle className="size-8 shrink-0 text-tn-yellow" aria-hidden />
            <p className="leading-relaxed text-white/80">
              <strong className="text-white">Option combinée :</strong> une demi-classe visite le site d’un partenaire le matin
              (par exemple Orange, sur les métiers du numérique) pendant que l’autre est chez nous, puis on inverse l’après-midi.
              Une journée, deux univers.
            </p>
          </div>
        </Reveal>
        <p className="mt-6 text-sm text-tn-muted">
          Le module Expédition peut s’inscrire dans les dispositifs APERLA (Région Sud) ou Cordées de la réussite.
        </p>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite playlist={pagePlaylists.schools} title="Terra Numerica avec les scolaires (liste de lecture)" />
        </Reveal>
      </Section>

      <Section id="internships" tone="white">
        <SectionHeading eyebrow="Stages d’observation" title="Une semaine dans les coulisses de la recherche" />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[1.75rem] bg-tn-paper p-8 ring-1 ring-tn-navy/5 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tn-green">Élèves de 3e</p>
              <h3 className="mt-2 text-2xl font-bold text-tn-navy">Plongez au cœur des sciences du numérique</h3>
              <p className="mt-4 leading-relaxed text-tn-muted">
                Trois sessions d’une semaine par an (environ 15 élèves), à Terra Numerica Sophia et au centre Inria d’Université Côte d’Azur.
              </p>
              <ul className="mt-6 grid gap-2 text-sm">
                <li className="flex justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-tn-navy/5"><span>14–18 décembre 2026</span><span className="font-semibold text-tn-muted">Complet</span></li>
                <li className="flex justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-tn-navy/5"><span>15–19 février 2027</span><span className="font-semibold text-tn-green">Ouvert</span></li>
              </ul>
              <p className="mt-4 text-sm text-tn-muted">Lun., mar., jeu., ven. : 9h–16h · Mer. : 9h–12h</p>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="h-full rounded-[1.75rem] bg-tn-navy p-8 text-white sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tn-yellow">Élèves de 2nde</p>
              <h3 className="mt-2 text-2xl font-bold">Une semaine sur mesure avec des entreprises</h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Avec Airbus, SAP Labs France, Orange, Thales, Norsys, Kyndryl, Inria, le laboratoire I3S, 3IA Côte d’Azur et WHAT 06.
              </p>
              <div className="mt-6">
                <CheckList
                  dark
                  items={[
                    "Rencontrer des pros des métiers du numérique",
                    "Mener un projet en mode ingénieur chez Airbus",
                    "Créativité, collaboration, esprit critique",
                    "Stages aussi avec les unités CNRS et le centre Inria",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm text-white/55">Offre 2026-2027 et candidatures : bientôt en ligne.</p>
            </article>
          </Reveal>
        </div>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.internships} title="Les stages scolaires à Terra Numerica" />
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow="Toute l’année" title="Nos grands rendez-vous scolaires" />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipEvents.map((e, i) => (
            <Reveal as="li" key={e.title} delay={(i % 3) * 0.06}>
              <div className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-tn-navy/10">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tn-green">
                  <CalendarRange className="size-4" aria-hidden /> {e.when}
                </span>
                <h3 className="mt-3 font-semibold text-tn-navy">{e.title}</h3>
                <p className="mt-1 text-sm text-tn-muted">{e.where} · {e.text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.12}>
            <div className="flex h-full flex-col justify-center rounded-3xl bg-tn-gradient p-6 text-tn-navy">
              <Trophy className="size-6" aria-hidden />
              <p className="mt-3 font-semibold">Et des dizaines d’interventions dans les établissements de la région.</p>
            </div>
          </Reveal>
        </ol>
      </Section>

      <CtaBand title={<>On prépare la visite <span className={effects.textGradient}>ensemble</span> ?</>} text="Dites-nous le niveau, l’effectif et vos envies. On vous propose un parcours sur mesure.">
        <Button href={`mailto:${site.email}?subject=Visite%20scolaire`}>Contacter l’équipe</Button>
        <Button href="/resources" variant="secondary"><Sparkles className="size-4" aria-hidden />Ressources pour la classe</Button>
      </CtaBand>
    </>
  );
}

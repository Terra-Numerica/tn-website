import type { Metadata } from "next";
import { BookOpen, Building2, Cpu, GraduationCap, School, Unplug, Users } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { CheckList, FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Offre pour les professionnels",
  description:
    "Visite découverte et team building pour vos équipes, privatisation d’espaces, formations pour les professionnels de l’éducation et de la médiation scientifique.",
};

const sessions = [
  { level: "Primaire", title: "Algorithme : activités débranchées", where: "Terra Numerica Sophia (06) et Toulon (83, hybride)", text: "Comprendre algorithmes et ordinateurs sans écran, grâce à des jeux grandeur nature et des plateaux ludiques. 3 heures." },
  { level: "Secondaire", title: "Découverte de l’IA (4 sessions)", where: "Avec la DRANE et la DAAC · 06 et 83", text: "Démystifier les algorithmes et l’intelligence artificielle avec des activités débranchées et branchées, prêtes pour la classe." },
  { level: "Lycée pro", title: "Outils d’IA générative", where: "Terra Numerica Sophia", text: "Pour les professeurs d’économie-gestion des Alpes-Maritimes et du Var." },
  { level: "Formation initiale", title: "Usages créatifs du numérique et IA", where: "Inspé de Nice · 5 sessions en 2026", text: "Pour les futurs enseignants de toutes disciplines (DIU Entrée dans le métier, bloc Innover)." },
];

const archives = [
  ["2025-2026", "https://terra-numerica.org/formations-2025-2026/"],
  ["2024-2025", "https://terra-numerica.org/formations-2024-2025/"],
  ["2023-2024", "https://terra-numerica.org/formations-2023-2024/"],
  ["2022 · Sophia", "https://terra-numerica.org/formations-terra-numerica-sophia/"],
  ["2022 · Espaces Partenaires", "https://terra-numerica.org/formations-eptn/"],
  ["2022 · Fab’Écoles", "https://terra-numerica.org/formations-fab-ecoles/"],
  ["2018-2021", "https://terra-numerica.org/formations-archives/"],
];

export default function Professionals() {
  const mail = `mailto:${site.email}?subject=%C3%89v%C3%A9nement%20professionnel`;
  return (
    <>
      <PageHero
        eyebrow="Offre pour les professionnels"
        title={<>Un team building qui <span className={effects.textGradient}>démystifie l’IA</span></>}
        intro="Sensibiliser vos équipes aux sciences et horizons du numérique, organiser réunions et événements en privatisant nos espaces, organiser des formations personnalisées."
      >
        <Button href={mail}>Organiser un événement</Button>
        <Button href="#trainings" variant="secondary">Formations éducation & médiation</Button>
      </PageHero>

      <Section id="team-building">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Visite découverte & team building"
              title="Pour une équipe de travail, de collaborateurs"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-tn-muted">
                Des parcours d’ateliers ludiques et de conférences interactives personnalisés, combinés à la programmation de votre
                entreprise, sur une demi-journée ou une journée d’expérimentation et de connexion avec la recherche actuelle dans le domaine
                du numérique, dont l’intelligence artificielle.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-tn-navy p-8 text-white sm:p-10">
              <p className="text-sm font-semibold text-tn-yellow">Les objectifs</p>
              <div className="mt-6">
                <CheckList dark items={["La démystification des notions techniques", "L’accompagnement au changement", "La cohésion d’équipe"]} />
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <FeatureCard Icon={Users} title="Team building & visite découverte">Parcours d’ateliers ludiques et conférences interactives pour vos collaborateurs.</FeatureCard>
          <FeatureCard Icon={Building2} title="Privatisation d’espaces" delay={0.08}>Organisez vos réunions et événements à Terra Numerica Sophia, un lieu de 500 m² dédié au numérique.</FeatureCard>
          <FeatureCard Icon={GraduationCap} title="Formations personnalisées" delay={0.16}>Pour sensibiliser vos équipes aux sciences et aux horizons du numérique, dont l’IA.</FeatureCard>
        </div>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.teamBuilding} title="Visite découverte et team building" />
        </Reveal>
      </Section>

      <Section tone="white" id="trainings">
        <SectionHeading
          eyebrow="Formation"
          title="Pour les professionnels de l’éducation et de la médiation scientifique"
          intro="Enseignants, personnels de médiathèques, d’associations et de structures intéressées par la diffusion de la culture du numérique."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {sessions.map((s, i) => (
            <FeatureCard key={s.title} Icon={[Unplug, Cpu, BookOpen, School][i]} kicker={s.level} title={s.title} delay={(i % 2) * 0.08}>
              <p>{s.text}</p>
              <p className="mt-3 text-sm font-medium text-tn-navy">{s.where}</p>
            </FeatureCard>
          ))}
        </div>
        <Reveal className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-tn-green">Les formations des années précédentes</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {archives.map(([l, u]) => (
              <li key={u}>
                <a href={u} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-tn-paper px-5 py-2.5 text-sm font-semibold text-tn-navy ring-1 ring-tn-navy/10 transition hover:bg-tn-yellow">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.trainings} title="Formations pour les professionnels de l’éducation" />
        </Reveal>
      </Section>

      <CtaBand title={<>Parlons de votre <span className={effects.textGradient}>prochain événement</span></>} text="Dates, nombre de participants, objectifs : on construit la journée avec vous.">
        <Button href={mail}>Écrire à l’équipe</Button>
        <Button href="/partners" variant="secondary">Devenir partenaire</Button>
      </CtaBand>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Hammer, School, Truck, Users } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Nos offres",
  description: "Offres pédagogiques pour tous les publics : scolaires et jeunes, professionnels, grand public. Et des dispositifs comme le Science Tour.",
};

const offers = [
  {
    Icon: School,
    href: "/schools",
    kicker: "Scolaires & jeunes",
    title: "Découvrir, explorer, expérimenter",
    text: "Des modules de la primaire au supérieur, à Terra Numerica Sophia ou dans votre établissement, et des stages de 3e et de 2nde.",
  },
  {
    Icon: Briefcase,
    href: "/professionals",
    kicker: "Professionnels",
    title: "Team building et formations",
    text: "Privatiser nos espaces, organiser un événement pour vos équipes, ou former les professionnels de l’éducation au numérique.",
  },
  {
    Icon: Users,
    href: "/public-offer",
    kicker: "Grand public",
    title: "Chaque premier samedi du mois",
    text: "L’ouverture de Terra Numerica Sophia, les rencontres Terra Numerica Connect et la privatisation pour les particuliers.",
  },
];

export default function Offers() {
  return (
    <>
      <PageHero
        eyebrow="Nos offres"
        title={<>Des offres pédagogiques <span className={effects.textGradient}>pour tous les publics</span></>}
        intro="Pour découvrir, explorer et expérimenter le numérique de manière ludique, de la découverte à la formation."
      >
        <Button href={`mailto:${site.email}`}>Une question ? Une demande ?</Button>
        <Button href="/calendar" variant="secondary">Agenda 2026-2027</Button>
      </PageHero>

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {offers.map(({ Icon, href, kicker, title, text }, i) => (
            <Reveal key={href} delay={i * 0.08}>
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-tn-navy/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(26,24,45,0.4)] sm:p-10"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-tn-navy text-tn-yellow transition duration-500 group-hover:bg-tn-gradient group-hover:text-white">
                  <Icon className="size-6" aria-hidden />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-tn-green">{kicker}</p>
                <h2 className="mt-2 text-2xl font-bold text-tn-navy">{title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-tn-muted">{text}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-semibold text-tn-navy">
                  Voir l’offre <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.offers} title="Les offres Terra Numerica" />
        </Reveal>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Dispositifs spécifiques" title="Ils complètent notre offre" />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <FeatureCard Icon={Truck} title="Le Science Tour Terra Numerica" kicker="Sur tout le territoire">
            Avec Les Petits Débrouillards, des consortiums éducatifs locaux, souvent en milieu rural.{" "}
            <Link className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4" href="/venues#science-tour">En savoir plus</Link>
          </FeatureCard>
          <FeatureCard Icon={Hammer} title="Le Trophée des Makers du numérique" kicker="Avec Telecom Valley · sponsor Orange" delay={0.08}>
            Chaque année, des équipes fabriquent l’atelier de médiation de demain.{" "}
            <a className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4" href="https://terra-numerica.org/trophees-des-makers-du-numerique/" target="_blank" rel="noopener noreferrer">En savoir plus</a>
          </FeatureCard>
        </div>
      </Section>

      <CtaBand title={<>Un projet ? <span className={effects.textGradient}>Parlons-en.</span></>} text="Une question ? Une demande ? L’équipe vous répond.">
        <Button href={`mailto:${site.email}`}>{site.email}</Button>
      </CtaBand>
    </>
  );
}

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
import styles from "./page.module.css";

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
        <div className={styles.cards}>
          {offers.map(({ Icon, href, kicker, title, text }, i) => (
            <Reveal key={href} delay={i * 0.08}>
              <Link
                href={href}
                className={styles.card}
              >
                <span className={styles.cardIcon}>
                  <Icon className={styles.cardIconSvg} aria-hidden />
                </span>
                <p className={styles.cardKicker}>{kicker}</p>
                <h2 className={styles.cardTitle}>{title}</h2>
                <p className={styles.cardText}>{text}</p>
                <span className={styles.cardAction}>
                  Voir l’offre <ArrowRight className={styles.cardArrow} aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.video}>
          <YouTubeLite id={pageVideos.offers} title="Les offres Terra Numerica" />
        </Reveal>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Dispositifs spécifiques" title="Ils complètent notre offre" />
        <div className={styles.extras}>
          <FeatureCard Icon={Truck} title="Le Science Tour Terra Numerica" kicker="Sur tout le territoire">
            Avec Les Petits Débrouillards, des consortiums éducatifs locaux, souvent en milieu rural.{" "}
            <Link className={effects.accentLink} href="/venues#science-tour">En savoir plus</Link>
          </FeatureCard>
          <FeatureCard Icon={Hammer} title="Le Trophée des Makers du numérique" kicker="Avec Telecom Valley · sponsor Orange" delay={0.08}>
            Chaque année, des équipes fabriquent l’atelier de médiation de demain.{" "}
            <a className={effects.accentLink} href="https://terra-numerica.org/trophees-des-makers-du-numerique/" target="_blank" rel="noopener noreferrer">En savoir plus</a>
          </FeatureCard>
        </div>
      </Section>

      <CtaBand title={<>Un projet ? <span className={effects.textGradient}>Parlons-en.</span></>} text="Une question ? Une demande ? L’équipe vous répond.">
        <Button href={`mailto:${site.email}`}>{site.email}</Button>
      </CtaBand>
    </>
  );
}

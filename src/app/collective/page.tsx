import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, FlaskConical, Handshake, Mail, Megaphone, UserRound, Users } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Le collectif",
  description: "Terra Numerica est portée par une centaine de membres et une cinquantaine de partenaires et financeurs. Rejoignez le collectif.",
};

const pages = [
  { Icon: Users, href: "/members", title: "Les membres passionnés", text: "Une centaine de chercheurs, enseignants, étudiants et médiateurs, salariés ou bénévoles." },
  { Icon: FlaskConical, href: "/lab", title: "Lab Créativité Terra Numerica", text: "Les groupes de travail où naissent nos ressources." },
  { Icon: UserRound, href: "/coordination", title: "L’équipe de coordination", text: "Celles et ceux qui animent la fondation au quotidien." },
  { Icon: Handshake, href: "/partners", title: "Partenaires et financeurs", text: "Une cinquantaine de structures engagées à nos côtés." },
  { Icon: Briefcase, href: "/jobs", title: "Offres d’emploi", text: "CDD, apprentissage et candidatures spontanées." },
];

export default function Collective() {
  return (
    <>
      <PageHero
        eyebrow="Le collectif"
        title={<>Une centaine de passionnés, <span className={effects.textGradient}>et pourquoi pas vous ?</span></>}
        intro="Terra Numerica est portée par une centaine de membres et une cinquantaine de partenaires et financeurs."
      >
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Rejoindre le collectif</Button>
        <Button href={`mailto:${site.email}?subject=Inscription%20%C3%A0%20la%20liste%20de%20diffusion`} variant="secondary">S’inscrire à la liste de diffusion</Button>
      </PageHero>

      <Section>
        <div className={styles.split}>
          <div>
            <SectionHeading
              eyebrow="S’engager"
              title="Trois façons de nous rejoindre"
              intro="Participer aux groupes de travail pour créer des contenus, animer des ateliers ludiques, ou plus largement participer aux développements de Terra Numerica : écrivez-nous."
            />
          </div>
          <Reveal delay={0.1}>
            <YouTubeLite id={pageVideos.collective} title="Le collectif Terra Numerica" />
          </Reveal>
        </div>
        <div className={styles.features}>
          <FeatureCard Icon={FlaskConical} title="Créer des contenus">
            Rejoignez l’un des groupes de travail du{" "}
            <Link className={effects.accentLink} href="/lab">Lab Créativité</Link> : IA, robotique, magie, quantique…
          </FeatureCard>
          <FeatureCard Icon={Megaphone} title="Animer des ateliers" delay={0.08}>
            Partagez votre passion lors des samedis, de la Fête de la science ou des visites scolaires.
          </FeatureCard>
          <FeatureCard Icon={Mail} title="Suivre l’actualité" delay={0.16}>
            Inscrivez-vous à la liste de diffusion pour ne rien manquer des appels à contributions.
          </FeatureCard>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Le collectif en détail" title="Qui fait Terra Numerica ?" />
        <ul className={styles.links}>
          {pages.map(({ Icon, href, title, text }, i) => (
            <Reveal as="li" key={href} delay={(i % 3) * 0.06}>
              <Link
                href={href}
                className={styles.link}
              >
                <Icon className={styles.linkIcon} aria-hidden />
                <span className={styles.linkTitle}>{title}</span>
                <span className={styles.linkText}>{text}</span>
                <span className={styles.linkAction}>
                  Voir <ArrowRight className={styles.linkArrow} aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand title={<>Une idée d’atelier ? <span className={effects.textGradient}>Parlons-en.</span></>}>
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Écrire à l’équipe</Button>
      </CtaBand>
    </>
  );
}

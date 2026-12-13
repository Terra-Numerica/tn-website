import type { Metadata } from "next";
import { FileText, Mail, Newspaper, PlayCircle, Tv } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { LinkCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { letterArchive, pressArchive, videoArchive } from "@/content/archives";
import { pagePlaylists, site, tvReports } from "@/content/site";
import { NEWSLETTER_SIGNUP_HREF } from "@/lib/newsletter";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Médias",
  description: "Lettres d’information, articles de presse, reportages TV et vidéothèque de Terra Numerica.",
};

const count = <T,>(groups: { items: T[] }[]) => groups.reduce((n, g) => n + g.items.length, 0);

const sections = [
  { Icon: FileText, href: "/newsletter-archive", title: "La lettre Terra Numerica", meta: `${letterArchive.length} lettres depuis décembre 2020` },
  { Icon: Newspaper, href: "/press", title: "Articles sur Terra Numerica", meta: `${count(pressArchive)} articles de 2018 à 2026` },
  { Icon: Tv, href: "/tv-reports", title: "Reportages TV", meta: `${tvReports.length} reportages` },
  { Icon: PlayCircle, href: "/video-library", title: "Vidéothèque", meta: `${count(videoArchive)} vidéos de nos actions marquantes` },
  { Icon: Mail, href: "/contact", title: "Contact et mentions légales", meta: site.email },
];

export default function Media() {
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>Terra Numerica <span className={effects.textGradient}>avec un autre regard</span></>}
        intro="Découvrez nos actions pour l’éducation au numérique à travers nos lettres d’information, les articles de presse et les vidéos de nos actions marquantes."
      >
        <Button href={NEWSLETTER_SIGNUP_HREF}>S’inscrire à la liste de diffusion</Button>
        <Button href="/contact" variant="secondary">Nous contacter</Button>
      </PageHero>

      <Section>
        <h2 className={effects.srOnly}>Nos médias</h2>
        <div className={styles.cards}>
          {sections.map(({ Icon, href, title, meta }, i) => (
            <LinkCard key={href} href={href} Icon={Icon} title={title} action="Ouvrir" delay={(i % 3) * 0.06}>
              {meta}
            </LinkCard>
          ))}
        </div>
        <Reveal className={styles.playlist}>
          <YouTubeLite playlist={pagePlaylists.media} title="Les actions marquantes de Terra Numerica (liste de lecture)" />
        </Reveal>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Réseaux sociaux" title="Suivez-nous" />
        <Reveal className={styles.socials}>
          <ul className={styles.socialList}>
            {site.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.social}
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  );
}

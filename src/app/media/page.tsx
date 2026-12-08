import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Mail, Newspaper, PlayCircle, Tv } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { letterArchive, pressArchive, videoArchive } from "@/content/archives";
import { pagePlaylists, site, tvReports } from "@/content/site";
import effects from "@/styles/effects.module.css";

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
        <Button href={site.newsletterUrl}>S’abonner à la lettre</Button>
        <Button href="/contact" variant="secondary">Nous contacter</Button>
      </PageHero>

      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map(({ Icon, href, title, meta }, i) => (
            <Reveal as="li" key={href} delay={(i % 3) * 0.06}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-tn-navy/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(26,24,45,0.4)]"
              >
                <Icon className="size-6 text-tn-blue" aria-hidden />
                <span className="mt-4 text-lg font-semibold text-tn-navy">{title}</span>
                <span className="mt-1 flex-1 text-sm text-tn-muted">{meta}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-tn-navy">
                  Ouvrir <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite playlist={pagePlaylists.media} title="Les actions marquantes de Terra Numerica (liste de lecture)" />
        </Reveal>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Réseaux sociaux" title="Suivez-nous" />
        <Reveal className="mt-10">
          <ul className="flex flex-wrap gap-3">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-tn-paper px-5 py-2.5 text-sm font-semibold text-tn-navy ring-1 ring-tn-navy/10 transition hover:bg-tn-yellow"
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

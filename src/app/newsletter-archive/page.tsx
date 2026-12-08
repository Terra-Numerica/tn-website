import type { Metadata } from "next";
import { FileText } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { letterArchive } from "@/content/archives";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "La lettre Terra Numerica",
  description: "Toutes les lettres d’information de Terra Numerica depuis décembre 2020.",
};

export default function NewsletterArchive() {
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>La lettre <span className="text-gradient">Terra Numerica</span></>}
        intro={`Agenda, nouveaux ateliers, coulisses de la recherche : ${letterArchive.length} lettres depuis décembre 2020.`}
      >
        <Button href={site.newsletterUrl}>S’abonner à la lettre</Button>
      </PageHero>

      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {letterArchive.map((l, i) => {
            const latest = i === 0;
            return (
              <Reveal as="li" key={l.url} delay={(i % 4) * 0.04}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full flex-col rounded-3xl p-6 ring-1 transition hover:-translate-y-1 ${
                    latest ? "bg-tn-navy text-white ring-white/10" : "bg-white text-tn-navy ring-tn-navy/10"
                  }`}
                >
                  <FileText className={`size-6 ${latest ? "text-tn-yellow" : "text-tn-blue"}`} aria-hidden />
                  {latest && <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-tn-yellow">Dernière lettre</p>}
                  <p className={`${latest ? "mt-1" : "mt-4"} font-semibold`}>{l.label}</p>
                  <span className={`mt-auto pt-4 text-sm font-semibold ${latest ? "text-tn-yellow" : "text-tn-green"}`}>
                    {l.url.endsWith(".pdf") ? "Lire le PDF →" : "Lire la lettre →"}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </Section>
    </>
  );
}

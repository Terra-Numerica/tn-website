import type { Metadata } from "next";
import { ArrowUpRight, Briefcase } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobs, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Offres d’emploi",
  description: "Les offres d’emploi de Terra Numerica : contrats à durée déterminée, apprentissage, candidatures spontanées.",
};

export default function Jobs() {
  const spontaneous = `mailto:${site.email}?subject=Candidature%20spontan%C3%A9e`;
  return (
    <>
      <PageHero
        eyebrow="Offres d’emploi"
        title={<>Travailler à <span className={effects.textGradient}>Terra Numerica</span></>}
        intro="Nous vous invitons à envoyer vos candidatures spontanées à contact@terra-numerica.org."
      >
        <Button href={spontaneous}>Candidature spontanée</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Nos offres" title="Postes ouverts et récemment pourvus" />
        <Reveal className="mt-12">
          <ul className="divide-y divide-tn-navy/10 overflow-hidden rounded-[1.5rem] ring-1 ring-tn-navy/10">
            {jobs.map((j) => (
              <li key={j.title} className="flex flex-col gap-3 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <Briefcase className="mt-1 size-5 shrink-0 text-tn-green" aria-hidden />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-tn-muted">{j.type}</p>
                    {j.url ? (
                      <a href={j.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-1 font-semibold text-tn-navy hover:underline">
                        {j.title}
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden />
                      </a>
                    ) : (
                      <p className="font-semibold text-tn-navy">{j.title}</p>
                    )}
                    <p className="text-sm text-tn-muted">{j.detail}</p>
                  </div>
                </div>
                <span
                  className={`self-start whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold sm:self-center ${
                    j.status === "Bientôt" ? "bg-tn-yellow/20 text-[#8a6400]" : "bg-tn-paper text-tn-muted"
                  }`}
                >
                  {j.status}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <CtaBand title={<>Envie de nous rejoindre ? <span className={effects.textGradient}>Écrivez-nous.</span></>}>
        <Button href={spontaneous}>Candidature spontanée</Button>
        <Button href="/collective" variant="secondary">Devenir membre bénévole</Button>
      </CtaBand>
    </>
  );
}

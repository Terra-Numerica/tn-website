import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageVideos, site } from "@/content/site";
import { typo } from "@/lib/typography";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";

export const metadata: Metadata = {
  title: "Les membres passionnés",
  description: "Une centaine de membres portent Terra Numerica : chercheurs, enseignants, étudiants, ingénieurs, médiateurs, salariés ou bénévoles.",
};

export default function Members() {
  return (
    <>
      <PageHero
        eyebrow="Le collectif"
        title={<>{typo("Les membres du collectif")} <span className={effects.textGradient}>Terra Numerica</span></>}
        intro="Chercheurs, enseignants, étudiants, ingénieurs, médiateurs : une centaine de membres salariés ou bénévoles créent et animent nos ateliers."
      >
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Devenir membre</Button>
        <Button href="/collective" variant="secondary">Le collectif</Button>
      </PageHero>

      <Section>
        <Reveal className={layout.narrow}>
          <YouTubeLite id={pageVideos.members} title="Les membres du collectif Terra Numerica" />
        </Reveal>
      </Section>

      <CtaBand title={<>Envie de <span className={effects.textGradient}>vous impliquer</span> ?</>} text="Écrivez-nous pour rejoindre le collectif, ou inscrivez-vous à la liste de diffusion.">
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Écrire à l’équipe</Button>
        <Button href={`mailto:${site.email}?subject=Inscription%20%C3%A0%20la%20liste%20de%20diffusion`} variant="secondary">Liste de diffusion</Button>
      </CtaBand>
    </>
  );
}

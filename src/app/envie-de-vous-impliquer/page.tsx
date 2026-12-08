import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageVideos, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Les membres passionné(e)s",
  description: "Une centaine de membres portent Terra Numerica : chercheurs, enseignants, étudiants, ingénieurs, médiateurs.",
};

export default function Membres() {
  return (
    <>
      <PageHero
        eyebrow="Le collectif"
        title={<>Les membres du collectif <span className="text-gradient">Terra Numerica</span></>}
        intro="Chercheurs, enseignants, étudiants, ingénieurs, médiateurs : une centaine de membres créent et animent nos ateliers."
      >
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Devenir membre</Button>
        <Button href="/le-collectif" variant="secondary">Le collectif</Button>
      </PageHero>

      <Section>
        <Reveal className="mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.membres} title="Les membres du collectif Terra Numerica" />
        </Reveal>
      </Section>

      <CtaBand title={<>Envie de <span className="text-gradient">vous impliquer</span> ?</>} text="Écrivez-nous pour rejoindre le collectif, ou inscrivez-vous à la liste de diffusion.">
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Écrire à l’équipe</Button>
        <Button href={site.newsletterUrl} variant="secondary">Liste de diffusion</Button>
      </CtaBand>
    </>
  );
}

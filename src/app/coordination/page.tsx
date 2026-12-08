import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageVideos, site } from "@/content/site";

export const metadata: Metadata = {
  title: "L’équipe de coordination",
  description: "L’équipe de coordination anime le consortium Terra Numerica, ses partenaires et ses groupes de travail.",
};

export default function Coordination() {
  return (
    <>
      <PageHero
        eyebrow="Le collectif"
        title={<>L’équipe de <span className="text-gradient">coordination</span></>}
        intro="Elle anime le consortium, ses partenaires et ses groupes de travail."
      />

      <Section>
        <Reveal className="mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.coordination} title="L’équipe de coordination de Terra Numerica" />
        </Reveal>
      </Section>

      <CtaBand title={<>Une question pour <span className="text-gradient">l’équipe</span> ?</>}>
        <Button href={`mailto:${site.email}`}>{site.email}</Button>
      </CtaBand>
    </>
  );
}

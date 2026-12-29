import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";

export const metadata: Metadata = {
  title: "L’équipe de coordination",
  description: "L’équipe de coordination anime le collectif Terra Numerica, ses partenaires et ses groupes de travail.",
};

export default function Coordination() {
  return (
    <>
      <PageHero
        eyebrow="Le collectif"
        title={<>L’équipe de <span className={effects.textGradient}>coordination</span></>}
        intro="Elle anime le collectif, ses partenaires et ses groupes de travail."
      />

      <Section>
        <Reveal className={layout.narrow}>
          <YouTubeLite id={pageVideos.coordination} title="L’équipe de coordination de Terra Numerica" />
        </Reveal>
      </Section>

      <CtaBand title={<>Une question pour <span className={effects.textGradient}>l’équipe</span>&nbsp;?</>}>
        <Button href={`mailto:${site.email}`}>{site.email}</Button>
      </CtaBand>
    </>
  );
}

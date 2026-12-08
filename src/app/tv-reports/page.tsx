import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EmbedLite, YouTubeLite } from "@/components/YouTubeLite";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { tvReports } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Reportages TV",
  description: "Terra Numerica à la télévision.",
};

export default function TvReports() {
  return (
    <>
      <PageHero eyebrow="Médias" title={<>Terra Numerica <span className={effects.textGradient}>à la télévision</span></>} />

      <Section>
        <ul className={styles.reports}>
          {tvReports.map((r, i) => (
            <Reveal as="li" key={r.kind === "youtube" ? r.id : r.url} delay={(i % 2) * 0.06}>
              {r.kind === "youtube" ? (
                <YouTubeLite id={r.id} title={`Reportage TV ${i + 1}`} />
              ) : (
                <EmbedLite src={r.url} title={r.channel} source={r.channel.split(" · ")[0]} />
              )}
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}

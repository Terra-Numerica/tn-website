import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { EmbedLite, YouTubeLite } from "@/components/YouTubeLite";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { tvReports } from "@/content/site";

export const metadata: Metadata = {
  title: "Reportages TV",
  description: "Terra Numerica à la télévision.",
};

export default function ReportagesTv() {
  return (
    <>
      <PageHero eyebrow="Médias" title={<>Terra Numerica <span className="text-gradient">à la télévision</span></>} />

      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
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

import type { Metadata } from "next";
import { ArrowUpRight, PlayCircle } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { videoArchive } from "@/content/archives";
import { site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";

export const metadata: Metadata = {
  title: "Vidéothèque",
  description: "Les vidéos des actions marquantes de Terra Numerica, année par année.",
};

export default function VideoLibrary() {
  const youtube = site.socials.find((s) => s.name === "YouTube")!.url;
  const featured = videoArchive[0]?.items.find((v) => v.youtubeId);
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>La <span className={effects.textGradient}>vidéothèque</span></>}
        intro="Les vidéos de nos actions marquantes : samedis spéciaux, Fête de la science, visites scolaires, formations."
      >
        <Button href={youtube}>Notre chaîne YouTube</Button>
      </PageHero>

      {featured?.youtubeId && (
        <Section flush="bottom">
          <Reveal className={layout.narrow}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-tn-green">Dernière vidéo · {featured.date}</p>
            <YouTubeLite id={featured.youtubeId} title={featured.title} />
          </Reveal>
        </Section>
      )}

      <Section>
        <div className="space-y-12">
          {videoArchive.map((y) => (
            <Reveal key={y.year} className="grid gap-6 lg:grid-cols-[8rem_1fr]">
              <h2 className="text-3xl font-bold text-gradient">{y.year}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {y.items.map((v) => {
                  const href = v.youtubeId ? `https://www.youtube.com/watch?v=${v.youtubeId}` : v.url;
                  const inner = (
                    <>
                      <PlayCircle className="mt-0.5 size-5 shrink-0 text-tn-yellow" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-tn-navy">{v.title}</span>
                        <span className="text-xs text-tn-muted">
                          {[v.date, ...v.tags].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                      {href && <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-tn-muted transition group-hover:text-tn-navy" aria-hidden />}
                    </>
                  );
                  return (
                    <li key={v.title + v.date}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-tn-navy/10 transition hover:ring-tn-navy/30">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex h-full items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-tn-navy/10">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

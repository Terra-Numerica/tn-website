import type { Metadata } from "next";
import { ArrowUpRight, Newspaper } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pressArchive } from "@/content/archives";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Articles sur Terra Numerica",
  description: "La revue de presse de Terra Numerica, de 2018 à aujourd’hui.",
};

export default function Press() {
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>Articles sur <span className={effects.textGradient}>Terra Numerica</span></>}
        intro="Ce que la presse, les institutions et nos partenaires disent de nos actions, de 2018 à aujourd’hui."
      >
        <Button href="/contact">Contact presse</Button>
      </PageHero>

      <Section>
        <div className="space-y-12">
          {pressArchive.map((y) => (
            <Reveal key={y.year} className="grid gap-6 lg:grid-cols-[8rem_1fr]">
              <h2 className="text-3xl font-bold text-gradient">{y.year}</h2>
              <ul className="divide-y divide-tn-navy/10 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-tn-navy/10">
                {y.items.map((it) => {
                  const body = (
                    <>
                      <Newspaper className="mt-0.5 size-5 shrink-0 text-tn-blue" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-tn-navy">{it.title}</span>
                        <span className="text-sm text-tn-muted">
                          {it.source}
                          {it.date && ` · ${it.date}`}
                        </span>
                      </span>
                      {it.url && <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-tn-muted transition group-hover:text-tn-navy" aria-hidden />}
                    </>
                  );
                  return (
                    <li key={it.title + it.source + it.date}>
                      {it.url ? (
                        <a href={it.url} target="_blank" rel="noopener noreferrer" className="group flex gap-4 p-5 transition hover:bg-tn-paper">
                          {body}
                        </a>
                      ) : (
                        <div className="flex gap-4 p-5">{body}</div>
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

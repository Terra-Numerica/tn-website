import type { Metadata } from "next";
import Link from "next/link";
import { Award } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { objectives, pageVideos, values } from "@/content/site";

export const metadata: Metadata = {
  title: "Bienvenue à Terra Numerica",
  description: "Terra Numerica innove et agit pour la culture scientifique et l’éducation au numérique, de manière ludique et participative.",
};

const link = "font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4";

export default function LeProjet() {
  return (
    <>
      <PageHero
        eyebrow="Bienvenue à Terra Numerica"
        title={<>Innover et agir pour <span className="text-gradient">l’éducation au numérique</span></>}
        intro="De manière ludique et participative, pour relever les défis de demain."
      >
        <Button href="/offre-terra-numerica">Découvrir nos offres</Button>
        <Button href="/le-collectif" variant="secondary">Rejoindre le collectif</Button>
      </PageHero>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Le consortium" title="Un consortium fédérateur" />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-tn-muted">
              <p>
                Terra Numerica émane du <strong className="text-tn-navy">CNRS</strong>, d’<strong className="text-tn-navy">Inria</strong> et d’
                <strong className="text-tn-navy">Université Côte d’Azur</strong>. Il regroupe une cinquantaine de{" "}
                <Link className={link} href="/partenaires">partenaires et financeurs</Link> comme l’Éducation nationale, et une{" "}
                <Link className={link} href="/envie-de-vous-impliquer">centaine de membres</Link>.
              </p>
              <p>
                Nous développons des <Link className={link} href="/ressources">ressources ludiques</Link> qui favorisent la manipulation et
                l’interactivité, et une <Link className={link} href="/offre-terra-numerica">offre pédagogique</Link> pour tous les publics et
                tous les niveaux : fondements, applications, enjeux, patrimoine informatique et métiers du numérique.
              </p>
              <p>
                Des centaines d’événements chaque année, et plus de{" "}
                <Link className={link} href="/terra-numerica-en-chiffres">172 000 personnes</Link> sensibilisées ou formées.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <YouTubeLite id={pageVideos.projet} title="Bienvenue à Terra Numerica" />
          </Reveal>
        </div>
      </Section>

      <Section className="bg-tn-navy text-white">
        <SectionHeading dark eyebrow="Nos valeurs" title="Ce qui nous anime" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="bg-tn-navy p-8">
              <p className="text-3xl font-bold text-gradient">{v.title}</p>
              <p className="mt-3 text-white/70">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Nos objectifs" title="Quatre engagements" />
        <ol className="mt-14 grid gap-5 md:grid-cols-2">
          {objectives.map((o, i) => (
            <Reveal as="li" key={o.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full gap-6 rounded-[1.75rem] bg-white p-8 ring-1 ring-tn-navy/10">
                <span className="text-5xl font-bold text-gradient">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold text-tn-navy">{o.title}</h3>
                  <p className="mt-2 leading-relaxed text-tn-muted">{o.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="prix" className="pt-0 sm:pt-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-tn-gradient p-px">
            <div className="flex flex-col gap-8 rounded-[calc(2rem-1px)] bg-tn-navy p-8 text-white sm:flex-row sm:items-center sm:p-12">
              <span className="grid size-20 shrink-0 place-items-center rounded-3xl bg-tn-yellow text-tn-navy"><Award className="size-10" aria-hidden /></span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-tn-yellow">Distinction 2026</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Prix Gilles Dowek de médiation en informatique</h2>
                <p className="mt-3 text-white/70">Décerné par la Société informatique de France, en partenariat avec Inria et le CNRS.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand title={<>Faites partie de <span className="text-gradient">l’aventure</span></>}>
        <Button href="/le-collectif">Rejoindre le collectif</Button>
        <Button href="/partenaires" variant="secondary">Devenir partenaire</Button>
      </CtaBand>
    </>
  );
}

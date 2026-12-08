import type { Metadata } from "next";
import { Building2, MapPin, Truck } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { EmbedLite, YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { CheckList, Section } from "@/components/ui/Cards";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerSpaces } from "@/content/archives";
import { pageMaps, pageVideos, sciencetourTowns, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Espaces de Culture Numérique",
  description: "Terra Numerica Sophia, le réseau des Espaces Partenaires Terra Numerica et le Science Tour dans toute la Région Sud.",
};

const depts = [
  { n: 19, l: "Alpes-Maritimes (06)" },
  { n: 5, l: "Var (83)" },
  { n: 1, l: "Vaucluse (84)" },
  { n: 1, l: "Alpes-de-Haute-Provence (04)" },
];

export default function Venues() {
  return (
    <>
      <PageHero
        eyebrow="Espaces de Culture Numérique"
        title={<>La science va <span className={effects.textGradient}>à la rencontre de tous</span></>}
        intro="Nos dispositifs sont déployés au sein du lieu-totem Terra Numerica Sophia, du réseau d’Espaces Partenaires Terra Numerica et de toute la Région Sud."
      >
        <Button href={site.address.mapsUrl}>Venir à Terra Numerica Sophia</Button>
      </PageHero>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Le lieu-totem" title="Terra Numerica Sophia, un lieu-totem de plus de 500 m²" intro="Mis à disposition par la ville de Valbonne Sophia Antipolis et inauguré le samedi 11 juin 2022, ce lieu unique est entièrement dédié à la diffusion de la culture des sciences du numérique : de la découverte à la formation." />
            <Reveal delay={0.1} className="mt-8">
              <CheckList items={["Ouvert au grand public chaque 1er samedi du mois", "Visites scolaires et team building en semaine", "18 rue Frédéric Mistral, 06560 Valbonne"]} />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[2rem] bg-tn-navy p-10 text-white">
              <div className="absolute -right-20 -top-20 size-72 rounded-full bg-tn-gradient opacity-30 blur-3xl" aria-hidden />
              <Building2 className="size-10 text-tn-yellow" aria-hidden />
              <p className="mt-8 text-7xl font-bold text-gradient"><Counter value={500} suffix=" m²" /></p>
              <p className="mt-2 text-white/70">d’ateliers, de jeux et d’expériences</p>
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-tn-yellow hover:underline">
                <MapPin className="size-4" aria-hidden /> Voir sur la carte
              </a>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal><YouTubeLite id={pageVideos.venues} title="Les Espaces de Culture Numérique" /></Reveal>
          <Reveal delay={0.08}><YouTubeLite id={pageVideos.sophia} title="Terra Numerica Sophia" /></Reveal>
        </div>
      </Section>

      <Section tone="white" id="partner-spaces">
        <SectionHeading eyebrow="Réseau" title="Le réseau d’Espaces Partenaires Terra Numerica" intro="Un Espace Partenaire est un lieu, avec son territoire d’action, géré par une structure comme un établissement scolaire, une association ou une médiathèque, et chargé d’y mener des activités régulières de médiation scientifique. Terra Numerica en compte 26." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {depts.map((d, i) => (
            <Reveal key={d.l} delay={i * 0.06}>
              <div className="rounded-3xl bg-tn-paper p-6 ring-1 ring-tn-navy/5">
                <Counter value={d.n} className="text-4xl font-bold text-tn-navy" />
                <p className="mt-1 text-sm text-tn-muted">{d.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <ul className="grid gap-px overflow-hidden rounded-[1.5rem] bg-tn-navy/10 ring-1 ring-tn-navy/10 md:grid-cols-2">
            {partnerSpaces.map((s) => (
              <li key={s.name} className="bg-white p-6">
                <p className="font-semibold leading-snug text-tn-navy">{s.name}</p>
                {s.address && (
                  <p className="mt-2 flex items-start gap-2 text-sm text-tn-muted">
                    <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {s.address}
                  </p>
                )}
                {s.activities && <p className="mt-2 text-sm leading-relaxed text-tn-muted">{s.activities}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-6 text-sm text-tn-muted">
          Votre établissement veut devenir Espace Partenaire ? <a className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4" href={`mailto:${site.email}?subject=Espace%20Partenaire`}>Écrivez-nous</a>, on vous accompagne.
        </p>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal><YouTubeLite id={pageVideos.network} title="Le réseau d’Espaces Partenaires Terra Numerica" /></Reveal>
          <Reveal delay={0.08}><EmbedLite kind="map" src={pageMaps.partnerSpaces} title="Carte des Espaces Partenaires Terra Numerica" source="Google Maps" /></Reveal>
        </div>
      </Section>

      <Section id="science-tour">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading eyebrow="Dispositif mobile" title="Le Science Tour Terra Numerica" intro="Avec Les Petits Débrouillards, nous créons des consortiums éducatifs locaux, souvent en milieu rural, pour que chaque territoire devienne autonome dans la culture numérique. Lauréat de l’appel « Numérique inclusif, numérique éducatif » de la Banque des Territoires." />
            <Reveal delay={0.1} className="mt-8">
              <CheckList items={["100+ partenaires mobilisés sur 10 territoires", "25 événements, parfois plusieurs centaines de personnes", "Formation de profs stagiaires, missions locales, Unis-Cité, E2C", "Un livret de 40 activités publié en 2025"]} />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] bg-tn-navy p-8 text-white sm:p-10">
              <Truck className="size-8 text-tn-yellow" aria-hidden />
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/55">Étapes dans 3 départements (04, 06, 83)</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {sciencetourTowns.map((t) => (
                  <li key={t} className="rounded-full bg-white/8 px-3.5 py-1.5 text-sm ring-1 ring-white/10">{t}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-white/60">Le dispositif sera bientôt amplifié et accessible sur demande.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand title={<>Et si le Science Tour passait <span className={effects.textGradient}>chez vous</span> ?</>} text="Collectivités, associations, établissements : construisons ensemble un projet pour votre territoire.">
        <Button href={`mailto:${site.email}?subject=Science%20Tour`}>Proposer mon territoire</Button>
      </CtaBand>
    </>
  );
}

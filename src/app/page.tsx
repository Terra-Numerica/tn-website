import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Hand,
  Lightbulb,
  MapPin,
  MessagesSquare,
  Newspaper,
  Sparkles,
  Clock,
  HeartHandshake,
  Rocket,
  Users,
  School,
} from "@/components/icons";
import { NetworkCanvas } from "@/components/NetworkCanvas";
import { HeroGlobe } from "@/components/HeroGlobe";
import { HeroTitle } from "@/components/HeroTitle";
import { PlanetOrbit, PlanetRise } from "@/components/ScrollPlanets";
import { RosetteSection } from "@/components/RosetteSection";
import { AudienceTabs } from "@/components/AudienceTabs";
import { UpcomingEvents } from "@/components/UpcomingEvents";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { founders, partners, pressHighlights, resources, site, stats, themes } from "@/content/site";
import effects from "@/styles/effects.module.css";

export default function Home() {
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative isolate overflow-hidden bg-tn-navy pt-28 text-white sm:pt-32">
        <NetworkCanvas className="opacity-70" />
        <div className="absolute -left-32 top-20 -z-10 size-[34rem] rounded-full bg-tn-yellow/15 blur-[130px]" aria-hidden />
        <div className="absolute -right-24 bottom-0 -z-10 size-[40rem] rounded-full bg-tn-blue/20 blur-[140px]" aria-hidden />

        <div className="container-tn relative grid items-center gap-12 pb-20 pt-8 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-12">
          <div>
            <Reveal y={12}>
              <Link
                href="/project#awards"
                className="group inline-flex items-center gap-2 rounded-full bg-white/5 py-1.5 pl-1.5 pr-4 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/10 sm:text-sm"
              >
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-tn-yellow px-2.5 py-0.5 font-semibold text-tn-navy">
                  <Award className="size-3.5" aria-hidden /> Lauréat 2026
                </span>
                Prix Gilles Dowek de la médiation en informatique
                <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </Reveal>

            <div className="mt-7">
              <HeroTitle />
            </div>

            <Reveal delay={0.9}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
                Robots, intelligence artificielle, algorithmes, cybersécurité… On les démonte, on les manipule, on les
                comprend. Des ateliers ludiques pour <strong className="font-semibold text-white">enfants, familles,
                écoles et entreprises</strong>, imaginés par des chercheurs.
              </p>
            </Reveal>

            <Reveal delay={1.05}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/calendar">Venir un samedi en famille</Button>
                <Button href="/schools" variant="secondary">
                  Organiser une visite scolaire
                </Button>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-white/55">
                <MapPin className="size-4 text-tn-yellow" aria-hidden />
                Terra Numerica Sophia · Valbonne · Chaque 1er samedi du mois, dès 7 ans
              </p>
            </Reveal>
          </div>

          <HeroGlobe />
        </div>

        {/* bandeau porteurs */}
        <div className="relative border-t border-white/10 bg-tn-navy/60 backdrop-blur">
          <div className="container-tn flex flex-col items-center gap-4 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/50">Un projet porté par</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 sm:gap-x-12">
              {founders.map((f) => (
                <li key={f} className="text-base font-semibold text-white/90 sm:text-lg">
                  {f}
                </li>
              ))}
              <li className="text-sm text-white/50">+ l’Éducation nationale et ~50 partenaires</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── LE PROBLÈME / LA MÉTHODE ───────────── */}
      <section className="relative isolate overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 grid-lines [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" aria-hidden />
        <PlanetRise />
        <div className="container-tn">
          <SectionHeading
            eyebrow="Pourquoi Terra Numerica"
            title={
              <>
                Le numérique change nos vies.{" "}
                <span className={effects.textGradient}>Comprenons-le ensemble.</span>
              </>
            }
            intro="On utilise l’IA, les réseaux et les algorithmes tous les jours, sans toujours savoir comment ils fonctionnent. Notre conviction : on comprend mieux ce qu’on a touché de ses mains."
          />

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                Icon: Hand,
                step: "01",
                title: "On manipule",
                text: "Jeux grandeur nature, robots, énigmes, tours de magie. Souvent sans écran : on apprend avec les mains.",
              },
              {
                Icon: Lightbulb,
                step: "02",
                title: "On comprend",
                text: "Derrière chaque jeu, une vraie notion scientifique, expliquée par celles et ceux qui font la recherche.",
              },
              {
                Icon: MessagesSquare,
                step: "03",
                title: "On en débat",
                text: "IA, données, environnement : on repart avec des clés pour se forger son propre avis, sans jargon.",
              },
            ].map(({ Icon, step, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <article className="group relative h-full overflow-hidden rounded-[1.75rem] bg-white p-8 ring-1 ring-tn-navy/10 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(26,24,45,0.4)]">
                  <span className="absolute right-6 top-5 text-6xl font-bold text-tn-navy/[0.05] transition group-hover:text-tn-navy/[0.08]">
                    {step}
                  </span>
                  <span className="grid size-14 place-items-center rounded-2xl bg-tn-navy text-tn-yellow transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-tn-gradient group-hover:text-white">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-tn-navy">{title}</h3>
                  <p className="mt-3 leading-relaxed text-tn-muted">{text}</p>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-tn-gradient transition duration-500 group-hover:scale-x-100" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── POUR QUI ───────────── */}
      <section className="bg-tn-paper pb-24 sm:pb-32" id="audiences">
        <div className="container-tn">
          <SectionHeading
            eyebrow="Pour qui ?"
            title="Une porte d’entrée pour chacun"
            intro="Élève, parent, enseignant ou dirigeant : choisissez votre profil, on vous montre ce qu’on peut vivre ensemble."
          />
          <AudienceTabs />
        </div>
      </section>

      {/* ───────────── ROSACE ───────────── */}
      <RosetteSection withCommitments={false} />

      {/* ───────────── CHIFFRES ───────────── */}
      <section className="relative isolate overflow-hidden bg-tn-navy py-24 text-white sm:py-28">
        <div className="absolute inset-0 -z-10 grain opacity-60" aria-hidden />
        <div className="absolute left-1/2 top-0 -z-10 h-80 w-[70%] -translate-x-1/2 rounded-full bg-tn-gradient opacity-20 blur-[120px]" aria-hidden />
        <PlanetOrbit />
        <div className="container-tn">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              dark
              eyebrow="Notre impact"
              title={
                <>
                  Depuis 2018, la curiosité
                  <br className="hidden sm:block" /> est <span className={effects.textGradient}>contagieuse</span>.
                </>
              }
            />
            <Reveal>
              <Link href="/key-figures" className="inline-flex items-center gap-2 text-sm font-semibold text-tn-yellow hover:underline">
                Terra Numerica en chiffres <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Reveal>
          </div>

          <dl className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="bg-tn-navy p-8 sm:p-10">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <Counter value={s.value} suffix={s.suffix} className="block text-5xl font-bold tracking-tight text-gradient sm:text-6xl" />
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{s.label}</p>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="mt-20 space-y-3">
          <Marquee
            items={themes.slice(0, 12)}
            render={(t) => (
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 ring-1 ring-white/10">
                <Sparkles className="size-3.5 text-tn-yellow" aria-hidden />
                {t}
              </span>
            )}
          />
          <Marquee
            reverse
            items={themes.slice(12)}
            render={(t) => (
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 ring-1 ring-white/10">
                <span className="size-1.5 rounded-full bg-tn-gradient" aria-hidden />
                {t}
              </span>
            )}
          />
        </div>
      </section>

      {/* ───────────── LE LIEU ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-tn grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Terra Numerica Sophia"
              title={
                <>
                  500 m² pour <span className={effects.textGradient}>jouer avec la science</span>
                </>
              }
              intro="Notre lieu-totem, au cœur de Sophia Antipolis, est entièrement dédié aux sciences du numérique. Une fois par mois, il ouvre grand ses portes à tous les curieux."
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { Icon: Clock, t: "1er samedi du mois", d: "14h–16h ou 16h–18h" },
                  { Icon: Users, t: "Dès 7 ans", d: "Enfants, ados, parents, grands-parents" },
                  { Icon: Sparkles, t: "Un thème par mois", d: "Magie, robotique, art, orientation…" },
                  { Icon: MapPin, t: "Valbonne", d: "18 rue Frédéric Mistral" },
                ].map(({ Icon, t, d }) => (
                  <li key={t} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-tn-navy/10">
                    <Icon className="mt-0.5 size-5 shrink-0 text-tn-green" aria-hidden />
                    <span>
                      <span className="block font-semibold text-tn-navy">{t}</span>
                      <span className="text-sm text-tn-muted">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/public-offer" variant="dark">
                  Préparer ma visite
                </Button>
                <Button href="/venues" variant="outline">
                  Nos 26 Espaces Partenaires
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="relative rounded-[2rem] bg-tn-navy p-3 shadow-[0_40px_80px_-40px_rgba(26,24,45,0.7)]">
              <div className="absolute -inset-px -z-10 rounded-[2rem] bg-tn-gradient opacity-60 blur-xl" aria-hidden />
              <YouTubeLite id={site.heroVideoId} title="Terra Numerica en images" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── AGENDA ───────────── */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-tn">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Prochainement" title="Les prochains rendez-vous" />
            <Reveal>
              <Button href="/calendar" variant="outline">
                Tout l’agenda 2026-2027
              </Button>
            </Reveal>
          </div>
          <div className="mt-12">
            <UpcomingEvents />
          </div>
        </div>
      </section>

      {/* ───────────── MÉCÈNES ───────────── */}
      <section className="relative isolate overflow-hidden bg-tn-navy py-24 text-white sm:py-32">
        <NetworkCanvas density={0.5} className="opacity-40" />
        <div className="container-tn relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              dark
              eyebrow="Mécènes & partenaires"
              title={
                <>
                  Investissez dans la <span className={effects.textGradient}>curiosité</span> de demain.
                </>
              }
              intro="Chaque euro, chaque heure de compétence, chaque atelier co-construit permet à des milliers de jeunes de découvrir les métiers et les enjeux du numérique, en ville comme dans les villages."
            />
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/partners">Devenir partenaire</Button>
                <Button href={`mailto:${site.email}?subject=Partenariat%20Terra%20Numerica`} variant="secondary">
                  Écrire à l’équipe
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { Icon: Rocket, t: "Faire naître des vocations", d: "Stages, forums métiers, rencontres avec vos équipes : vous inspirez la relève, filles et garçons." },
              { Icon: School, t: "Toucher tous les territoires", d: "Le Science Tour a mobilisé 100+ partenaires dans 3 départements, souvent en zone rurale." },
              { Icon: Lightbulb, t: "Valoriser vos innovations", d: "On transforme vos sujets de R&D en ateliers grand public. Comme avec Orange et le Trophée des Makers." },
              { Icon: HeartHandshake, t: "Engager vos collaborateurs", d: "Mécénat de compétences, team building, bénévolat : un projet qui a du sens." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.07]">
                  <Icon className="size-6 text-tn-yellow" aria-hidden />
                  <h3 className="mt-4 font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative mt-20">
          <p className="container-tn mb-5 text-center text-xs font-medium uppercase tracking-[0.16em] text-white/45">
            Ils construisent Terra Numerica avec nous
          </p>
          <Marquee
            items={partners}
            render={(p) => (
              <span className="inline-block whitespace-nowrap px-6 text-lg font-semibold text-white/55 transition hover:text-white">
                {p}
              </span>
            )}
          />
        </div>
      </section>

      {/* ───────────── RESSOURCES ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-tn">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Ressources libres"
              title="Gratuit, libre, prêt à animer"
              intro="Tout ce que nous créons au Lab Créativité est partagé sous licence Creative Commons. Servez-vous !"
            />
            <Reveal>
              <Button href="/resources" variant="outline">
                Toutes les ressources
              </Button>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-tn-navy/10 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(26,24,45,0.4)]"
                >
                  <span className="self-start rounded-full bg-tn-paper px-3 py-1 text-[11px] font-semibold text-tn-green ring-1 ring-tn-navy/5">
                    {r.tag}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-tn-navy">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-tn-muted">{r.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-tn-navy">
                    Ouvrir
                    <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PRESSE ───────────── */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-tn">
          <SectionHeading eyebrow="On parle de nous" title="Reconnu par la communauté scientifique et les médias" center />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {pressHighlights.slice(0, 6).map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col rounded-[1.5rem] bg-tn-paper p-7 ring-1 ring-tn-navy/5">
                  <Newspaper className="size-5 text-tn-blue" aria-hidden />
                  <blockquote className="mt-4 flex-1 text-[15px] font-medium leading-relaxed text-tn-navy">{p.title}</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-tn-navy">{p.source}</span>
                    <span className="text-tn-muted"> · {p.date}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/media" className="inline-flex items-center gap-2 text-sm font-semibold text-tn-navy hover:underline">
              Tous les articles et vidéos <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-tn grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="Questions fréquentes" title="Vous vous demandez…" />
            <Reveal delay={0.1}>
              <p className="mt-5 text-tn-muted">
                Une autre question ?{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
                  Écrivez-nous
                </a>
                , on répond vite.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* ───────────── CTA FINAL ───────────── */}
      <CtaBand
        title={
          <>
            Restez dans la <span className={effects.textGradient}>boucle</span>
          </>
        }
        text="Agenda, nouveaux ateliers, coulisses de la recherche : recevez la lettre Terra Numerica, quelques fois par an. Zéro spam."
      >
        <Button href={site.newsletterUrl}>S’inscrire à la lettre</Button>
        <Button href="/collective" variant="secondary">
          Rejoindre le collectif
        </Button>
      </CtaBand>

    </>
  );
}

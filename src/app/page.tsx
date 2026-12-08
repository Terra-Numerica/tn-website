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
import { cx } from "@/lib/cx";
import layout from "@/styles/layout.module.css";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className={styles.hero}>
        <NetworkCanvas className={styles.heroCanvas} />
        <div className={styles.glowYellow} aria-hidden />
        <div className={styles.glowBlue} aria-hidden />

        <div className={cx(layout.container, styles.heroGrid)}>
          <div>
            <Reveal y={12}>
              <Link
                href="/project#awards"
                className={styles.awardLink}
              >
                <span className={styles.awardBadge}>
                  <Award className={styles.tinyIcon} aria-hidden /> Lauréat 2026
                </span>
                Prix Gilles Dowek de la médiation en informatique
                <ArrowRight className={styles.awardArrow} aria-hidden />
              </Link>
            </Reveal>

            <div className={styles.heroTitle}>
              <HeroTitle />
            </div>

            <Reveal delay={0.9}>
              <p className={styles.heroLead}>
                Robots, intelligence artificielle, algorithmes, cybersécurité… On les démonte, on les manipule, on les
                comprend. Des ateliers ludiques pour <strong className={styles.heroLeadStrong}>enfants, familles,
                écoles et entreprises</strong>, imaginés par des chercheurs.
              </p>
            </Reveal>

            <Reveal delay={1.05}>
              <div className={styles.heroActions}>
                <Button href="/calendar">Venir un samedi en famille</Button>
                <Button href="/schools" variant="secondary">
                  Organiser une visite scolaire
                </Button>
              </div>
              <p className={styles.heroPlace}>
                <MapPin className={styles.placeIcon} aria-hidden />
                Terra Numerica Sophia · Valbonne · Chaque 1er samedi du mois, dès 7 ans
              </p>
            </Reveal>
          </div>

          <HeroGlobe />
        </div>

        {/* bandeau porteurs */}
        <div className={styles.backers}>
          <div className={cx(layout.container, styles.backersInner)}>
            <p className={styles.backersLabel}>Un projet porté par</p>
            <ul className={styles.backersList}>
              {founders.map((f) => (
                <li key={f} className={styles.backer}>
                  {f}
                </li>
              ))}
              <li className={styles.backersExtra}>+ l’Éducation nationale et ~50 partenaires</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── LE PROBLÈME / LA MÉTHODE ───────────── */}
      <section className={cx(styles.section, styles.method)}>
        <div className={cx(styles.fill, styles.methodGrid, effects.gridLines)} aria-hidden />
        <PlanetRise />
        <div className={layout.container}>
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

          <div className={styles.steps}>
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
                <article className={styles.step}>
                  <span className={styles.stepNumber}>
                    {step}
                  </span>
                  <span className={styles.stepIcon}>
                    <Icon className={styles.stepIconSvg} aria-hidden />
                  </span>
                  <h3 className={styles.stepTitle}>{title}</h3>
                  <p className={styles.stepText}>{text}</p>
                  <span className={styles.stepBar} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── POUR QUI ───────────── */}
      <section className={styles.audiences} id="audiences">
        <div className={layout.container}>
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
      <section className={styles.impact}>
        <div className={cx(styles.fill, styles.impactGrain, effects.grain)} aria-hidden />
        <div className={styles.impactGlow} aria-hidden />
        <PlanetOrbit />
        <div className={layout.container}>
          <div className={styles.impactHeader}>
            <SectionHeading
              dark
              eyebrow="Notre impact"
              title={
                <>
                  Depuis 2018, la curiosité
                  <br className={styles.breakDesktop} /> est <span className={effects.textGradient}>contagieuse</span>.
                </>
              }
            />
            <Reveal>
              <Link href="/key-figures" className={styles.impactLink}>
                Terra Numerica en chiffres <ArrowRight className={styles.smallIcon} aria-hidden />
              </Link>
            </Reveal>
          </div>

          <dl className={styles.impactStats}>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className={styles.impactStat}>
                <dt className={effects.srOnly}>{s.label}</dt>
                <dd>
                  <Counter value={s.value} suffix={s.suffix} className={cx(styles.impactValue, effects.textGradient)} />
                  <p className={styles.impactLabel}>{s.label}</p>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className={styles.marquees}>
          <Marquee
            items={themes.slice(0, 12)}
            render={(t) => (
              <span className={styles.themeChip}>
                <Sparkles className={styles.chipSparkle} aria-hidden />
                {t}
              </span>
            )}
          />
          <Marquee
            reverse
            items={themes.slice(12)}
            render={(t) => (
              <span className={styles.themeChip}>
                <span className={styles.chipDot} aria-hidden />
                {t}
              </span>
            )}
          />
        </div>
      </section>

      {/* ───────────── LE LIEU ───────────── */}
      <section className={styles.section}>
        <div className={cx(layout.container, styles.placeGrid)}>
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
              <ul className={styles.facts}>
                {[
                  { Icon: Clock, t: "1er samedi du mois", d: "14h–16h ou 16h–18h" },
                  { Icon: Users, t: "Dès 7 ans", d: "Enfants, ados, parents, grands-parents" },
                  { Icon: Sparkles, t: "Un thème par mois", d: "Magie, robotique, art, orientation…" },
                  { Icon: MapPin, t: "Valbonne", d: "18 rue Frédéric Mistral" },
                ].map(({ Icon, t, d }) => (
                  <li key={t} className={styles.fact}>
                    <Icon className={styles.factIcon} aria-hidden />
                    <span>
                      <span className={styles.factTitle}>{t}</span>
                      <span className={styles.factText}>{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className={styles.placeActions}>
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
            <div className={styles.placeVideo}>
              <div className={styles.placeVideoGlow} aria-hidden />
              <YouTubeLite id={site.heroVideoId} title="Terra Numerica en images" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── AGENDA ───────────── */}
      <section className={styles.upcoming}>
        <div className={layout.container}>
          <div className={styles.sectionHeader}>
            <SectionHeading eyebrow="Prochainement" title="Les prochains rendez-vous" />
            <Reveal>
              <Button href="/calendar" variant="outline">
                Tout l’agenda 2026-2027
              </Button>
            </Reveal>
          </div>
          <div className={styles.upcomingList}>
            <UpcomingEvents />
          </div>
        </div>
      </section>

      {/* ───────────── MÉCÈNES ───────────── */}
      <section className={styles.patrons}>
        <NetworkCanvas density={0.5} className={styles.patronsCanvas} />
        <div className={cx(layout.container, styles.patronsGrid)}>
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
              <div className={styles.heroActions}>
                <Button href="/partners">Devenir partenaire</Button>
                <Button href={`mailto:${site.email}?subject=Partenariat%20Terra%20Numerica`} variant="secondary">
                  Écrire à l’équipe
                </Button>
              </div>
            </Reveal>
          </div>
          <div className={styles.benefits}>
            {[
              { Icon: Rocket, t: "Faire naître des vocations", d: "Stages, forums métiers, rencontres avec vos équipes : vous inspirez la relève, filles et garçons." },
              { Icon: School, t: "Toucher tous les territoires", d: "Le Science Tour a mobilisé 100+ partenaires dans 3 départements, souvent en zone rurale." },
              { Icon: Lightbulb, t: "Valoriser vos innovations", d: "On transforme vos sujets de R&D en ateliers grand public. Comme avec Orange et le Trophée des Makers." },
              { Icon: HeartHandshake, t: "Engager vos collaborateurs", d: "Mécénat de compétences, team building, bénévolat : un projet qui a du sens." },
            ].map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className={styles.benefit}>
                  <Icon className={styles.benefitIcon} aria-hidden />
                  <h3 className={styles.benefitTitle}>{t}</h3>
                  <p className={styles.benefitText}>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className={styles.partnersBand}>
          <p className={cx(layout.container, styles.partnersLabel)}>
            Ils construisent Terra Numerica avec nous
          </p>
          <Marquee
            items={partners}
            render={(p) => (
              <span className={styles.partnerName}>
                {p}
              </span>
            )}
          />
        </div>
      </section>

      {/* ───────────── RESSOURCES ───────────── */}
      <section className={styles.section}>
        <div className={layout.container}>
          <div className={styles.sectionHeader}>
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
          <div className={styles.resourceGrid}>
            {resources.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.resourceCard}
                >
                  <span className={styles.resourceTag}>
                    {r.tag}
                  </span>
                  <h3 className={styles.resourceTitle}>{r.title}</h3>
                  <p className={styles.resourceText}>{r.text}</p>
                  <span className={styles.resourceAction}>
                    Ouvrir
                    <ArrowUpRight className={styles.resourceArrow} aria-hidden />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PRESSE ───────────── */}
      <section className={styles.upcoming}>
        <div className={layout.container}>
          <SectionHeading eyebrow="On parle de nous" title="Reconnu par la communauté scientifique et les médias" center />
          <div className={styles.quotes}>
            {pressHighlights.slice(0, 6).map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <figure className={styles.quote}>
                  <Newspaper className={styles.quoteIcon} aria-hidden />
                  <blockquote className={styles.quoteText}>{p.title}</blockquote>
                  <figcaption className={styles.quoteCaption}>
                    <span className={styles.quoteSource}>{p.source}</span>
                    <span className={styles.quoteDate}> · {p.date}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className={styles.pressMore}>
            <Link href="/media" className={styles.pressMoreLink}>
              Tous les articles et vidéos <ArrowRight className={styles.smallIcon} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className={styles.section}>
        <div className={cx(layout.container, styles.faqGrid)}>
          <div>
            <SectionHeading eyebrow="Questions fréquentes" title="Vous vous demandez…" />
            <Reveal delay={0.1}>
              <p className={styles.faqContact}>
                Une autre question ?{" "}
                <a href={`mailto:${site.email}`} className={effects.accentLink}>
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

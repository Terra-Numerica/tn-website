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
import { pageMaps, pageVideos, partnerSpaces, sciencetourTowns, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";
import { typo } from "@/lib/typography";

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
        <div className={styles.split}>
          <div>
            <SectionHeading eyebrow="Le lieu-totem" title={typo("Terra Numerica Sophia, un lieu-totem de plus de 500 m²")} intro={typo("Mis à disposition par la ville de Valbonne Sophia Antipolis et inauguré le samedi 11 juin 2022, ce lieu unique est entièrement dédié à la diffusion de la culture des sciences du numérique : de la découverte à la formation.")} />
            <Reveal delay={0.1} className={styles.video}>
              <CheckList items={["Ouvert au grand public chaque 1er samedi du mois", "Visites scolaires et team building en semaine", "18 rue Frédéric Mistral, 06560 Valbonne"]} />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className={styles.sophia}>
              <div className={styles.sophiaGlow} aria-hidden />
              <Building2 className={styles.sophiaIcon} aria-hidden />
              <p className={cx(styles.sophiaArea, effects.textGradient)}><Counter value={500} suffix={"\u00A0m²"} /></p>
              <p className={styles.sophiaAreaText}>d’ateliers, de jeux et d’expériences</p>
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.sophiaLink}>
                <MapPin className={styles.smallIcon} aria-hidden /> Voir sur la carte
              </a>
            </div>
          </Reveal>
        </div>
        <div className={styles.media}>
          <Reveal><YouTubeLite id={pageVideos.venues} title="Les Espaces de Culture Numérique" /></Reveal>
          <Reveal delay={0.08}><YouTubeLite id={pageVideos.sophia} title="Terra Numerica Sophia" /></Reveal>
        </div>
      </Section>

      <Section tone="white" id="partner-spaces">
        <SectionHeading eyebrow="Réseau" title="Le réseau d’Espaces Partenaires Terra Numerica" intro="Un Espace Partenaire est un lieu, avec son territoire d’action, géré par une structure comme un établissement scolaire, une association ou une médiathèque, et chargé d’y mener des activités régulières de médiation scientifique. Terra Numerica en compte 26." />
        <div className={styles.stats}>
          {depts.map((d, i) => (
            <Reveal key={d.l} delay={i * 0.06}>
              <div className={styles.stat}>
                <Counter value={d.n} className={styles.statValue} />
                <p className={styles.statLabel}>{d.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.spaces}>
          <ul className={styles.spaceGrid}>
            {partnerSpaces.map((s) => (
              <li key={s.name} className={styles.space}>
                <p className={styles.spaceName}>{s.name}</p>
                {s.address && (
                  <p className={styles.spaceAddress}>
                    <MapPin className={styles.pinIcon} aria-hidden /> {s.address}
                  </p>
                )}
                {s.activities && <p className={styles.spaceActivities}>{s.activities}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className={styles.note} id="become-partner-space">
          Votre établissement veut devenir Espace Partenaire ? <a className={effects.accentLink} href={`mailto:${site.email}?subject=Espace%20Partenaire`}>Écrivez-nous</a>, on vous accompagne.
        </p>
        <div className={styles.media}>
          <Reveal><YouTubeLite id={pageVideos.network} title="Le réseau d’Espaces Partenaires Terra Numerica" /></Reveal>
          <Reveal delay={0.08}><EmbedLite kind="map" src={pageMaps.partnerSpaces} title="Carte des Espaces Partenaires Terra Numerica" source="Google Maps" /></Reveal>
        </div>
      </Section>

      <Section id="science-tour">
        <div className={styles.tourSplit}>
          <div>
            <SectionHeading eyebrow="Dispositif mobile" title="Le Science Tour Terra Numerica" intro="Avec Les Petits Débrouillards, nous créons des consortiums éducatifs locaux, souvent en milieu rural, pour que chaque territoire devienne autonome dans la culture numérique. Lauréat de l’appel « Numérique inclusif, numérique éducatif » de la Banque des Territoires." />
            <Reveal delay={0.1} className={styles.video}>
              <CheckList items={["100+ partenaires mobilisés sur 10 territoires", "25 événements, parfois plusieurs centaines de personnes", "Formation de profs stagiaires, missions locales, Unis-Cité, E2C", "Un livret de 40 activités publié en 2025"]} />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className={styles.tourCard}>
              <Truck className={styles.tourIcon} aria-hidden />
              <p className={styles.tourLabel}>Étapes dans 3 départements (04, 06, 83)</p>
              <ul className={styles.tourStops}>
                {sciencetourTowns.map((t) => (
                  <li key={t} className={styles.tourStop}>{t}</li>
                ))}
              </ul>
              <p className={styles.tourNote}>Le dispositif sera bientôt amplifié et accessible sur demande.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand id="host-science-tour" title={<>Et si le Science Tour passait <span className={effects.textGradient}>chez vous</span> ?</>} text="Collectivités, associations, établissements : construisons ensemble un projet pour votre territoire.">
        <Button href={`mailto:${site.email}?subject=Science%20Tour`}>Proposer mon territoire</Button>
      </CtaBand>
    </>
  );
}

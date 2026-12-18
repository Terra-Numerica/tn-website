import type { Metadata } from "next";
import { Coins, Gift, Hammer, HeartHandshake, Lightbulb, Rocket, School, Users } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pagePlaylists, partnerGroups, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";
import { typo } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Partenaires et financeurs",
  description: "Terra Numerica émane du CNRS, d’Inria et d’Université Côte d’Azur, et regroupe une cinquantaine de partenaires et financeurs. Devenez partenaire.",
};

export default function Partners() {
  const mail = `mailto:${site.email}?subject=Soutenir%20Terra%20Numerica`;
  return (
    <>
      <PageHero
        eyebrow="Partenaires et financeurs"
        title={<>Une fondation fédératrice, <span className={effects.textGradient}>cinquante partenaires</span></>}
        intro={typo("Terra Numerica émane du CNRS, d’Inria et d’Université Côte d’Azur, et regroupe une cinquantaine de partenaires et financeurs : laboratoires de recherche, organismes d’enseignement supérieur et de recherche, entreprises, collectivités territoriales, fondations, associations, projets de médiation scientifique, institut de formation des professeurs… La Fondation Terra Numerica, sous l’égide de la Fondation Université Côte d’Azur, a été créée le 29 novembre 2026.")}
      >
        <Button href={mail}>Devenir partenaire</Button>
        <Button href="#support-types" variant="secondary">Les formes de soutien</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Votre impact" title="Ce que nous avons déjà accompli ensemble" />
        <div className={styles.stats}>
          {[
            { v: 172000, s: "+", l: "personnes sensibilisées ou formées" },
            { v: 288, s: "", l: "lieux d’action différents" },
            { v: 26, s: "", l: "Espaces Partenaires dans 4 départements" },
            { v: 100, s: "+", l: "partenaires mobilisés par le Science Tour" },
          ].map((x, i) => (
            <Reveal key={x.l} delay={i * 0.06} className={styles.stat}>
              <Counter value={x.v} suffix={x.s} className={cx(styles.statValue, effects.textGradient)} />
              <p className={styles.statLabel}>{x.l}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Des partenariats structurants" title="Dialoguer avec le grand public, créer de nouvelles ressources" intro="Nous proposons des partenariats structurants pour nouer le dialogue avec le grand public autour de cas d’usage, et créer de nouvelles ressources ludiques autour des recherches et des innovations des territoires." />
        <div className={styles.forms}>
          <FeatureCard Icon={Rocket} title="Préparer vos futurs talents">Stages de 2nde, forums métiers, rencontres : vous inspirez la relève, filles et garçons.</FeatureCard>
          <FeatureCard Icon={School} title="Réduire les fractures" delay={0.06}>Nous allons là où la culture scientifique arrive peu : zones rurales, quartiers prioritaires.</FeatureCard>
          <FeatureCard Icon={Lightbulb} title="Faire rayonner vos innovations" delay={0.12}>Vos sujets de R&D deviennent des ateliers grand public, en dialogue avec les citoyens.</FeatureCard>
          <FeatureCard Icon={Users} title="Fédérer vos équipes" delay={0.18}>Mécénat de compétences et bénévolat : un engagement concret pour vos collaborateurs.</FeatureCard>
        </div>
      </Section>

      <Section id="support-types">
        <SectionHeading eyebrow="Comment agir" title="Choisissez votre façon de contribuer" />
        <div className={styles.options}>
          <FeatureCard Icon={Coins} title="Mécénat financier" kicker="Fondations, entreprises">Financez un dispositif (Science Tour, stages, nouvelles ressources) ou soutenez le fonctionnement global du lieu.</FeatureCard>
          <FeatureCard Icon={Hammer} title="Sponsoring d’un programme" kicker="Exemple : Orange & le Trophée des Makers" delay={0.08}>Associez votre marque à un dispositif emblématique et à ses lauréats.</FeatureCard>
          <FeatureCard Icon={HeartHandshake} title="Partenariat structurant" kicker="Laboratoires, collectivités, associations">Co-créez des ateliers autour de vos recherches et de vos innovations, et dialoguez avec le grand public.</FeatureCard>
          <FeatureCard Icon={Gift} title="Mécénat de compétences & matériel" kicker="Toutes structures" delay={0.08}>Prêtez vos experts, accueillez des stagiaires, donnez du matériel pour nos ateliers.</FeatureCard>
        </div>
        <p className={styles.note}>Les modalités (convention, contreparties, cadre fiscal) sont étudiées au cas par cas avec nos établissements porteurs.</p>
      </Section>

      <Section tone="white" id="partners">
        <SectionHeading eyebrow="Ils construisent Terra Numerica avec nous" title="Nos partenaires et nos financeurs" intro={typo("Une sélection parmi notre cinquantaine de partenaires.")} />
        <div className={styles.columns}>
          <Reveal>
            <p className={styles.columnLabel}>Nos partenaires</p>
            <YouTubeLite playlist={pagePlaylists.partners} title="Les partenaires de Terra Numerica" />
          </Reveal>
          <Reveal delay={0.08}>
            <p className={styles.columnLabel}>Nos financeurs</p>
            <YouTubeLite playlist={pagePlaylists.funders} title="Les financeurs de Terra Numerica" />
          </Reveal>
        </div>
        <Reveal>
          <dl className={styles.groups}>
            {partnerGroups.map((g) => (
              <div key={g.title} className={styles.group}>
                <dt className={styles.groupTitle}>{g.title}</dt>
                <dd>
                  <ul className={styles.names}>
                    {g.names.map((n) => (
                      <li key={n} className={styles.name}>{n}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <CtaBand id="become-partner" title={<>Construisons <span className={effects.textGradient}>ensemble</span> la suite</>} text={typo("Un premier échange de 30 minutes suffit pour imaginer le partenariat qui vous ressemble.")}>
        <Button href={mail}>Contacter l’équipe</Button>
      </CtaBand>
    </>
  );
}

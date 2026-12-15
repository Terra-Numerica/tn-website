import type { Metadata } from "next";
import { Mail, MapPin, Share2 } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { EmbedLite } from "@/components/YouTubeLite";
import { ContactForm } from "@/components/ContactForm";
import { CardIcon, RowCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageMaps, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact et mentions légales",
  description: "Une question, une demande de visite, un partenariat ? Écrivez à l’équipe Terra Numerica.",
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact et mentions légales" title={<>Une question ? <span className={effects.textGradient}>Une demande ?</span></>} intro="Visite scolaire, événement d’entreprise, partenariat, presse : l’équipe vous répond rapidement." />
      <Section>
        <div className={styles.layout}>
          <Reveal className={styles.cards}>
            {[
              { Icon: Mail, t: "E-mail", d: site.email, href: `mailto:${site.email}` },
              { Icon: MapPin, t: site.address.place, d: `${site.address.street}, ${site.address.city}`, href: site.address.mapsUrl },
            ].map(({ Icon, t, d, href }) => (
              <RowCard key={t} href={href}>
                <CardIcon Icon={Icon} />
                <span><span className={styles.cardTitle}>{t}</span><span className={styles.cardText}>{d}</span></span>
              </RowCard>
            ))}
            <RowCard hover>
              <CardIcon Icon={Share2} />
              <div>
                <p className={styles.socialsTitle}>Réseaux sociaux</p>
                <ul className={styles.socials}>
                  {site.socials.map((s) => (
                    <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>{s.name}</a></li>
                  ))}
                </ul>
              </div>
            </RowCard>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
        <Reveal className={styles.map}>
          <EmbedLite kind="map" src={pageMaps.sophia} title="Terra Numerica Sophia, 18 rue Frédéric Mistral, Valbonne" source="Google Maps" />
        </Reveal>
      </Section>
      <Section tone="white" id="legal-notice">
        <div className={styles.legal}>
          <h2 className={styles.legalTitle}>Mentions légales</h2>
          <div className={styles.legalBody}>
            <p>
              Terra Numerica est une fondation créée par le CNRS, Inria et Université Côte d’Azur.
              <br />
              Contact : {site.email}.
            </p>
            <p><strong className={styles.strong}>Données personnelles.</strong> Ce site ne dépose pas de cookie de suivi. Les vidéos YouTube ne sont chargées qu’après un clic (mode « nocookie »). Le formulaire d’inscription à la liste de diffusion, chargé lui aussi après un clic, est fourni par Brevo, qui reçoit les informations que vous y saisissez. Les messages envoyés par e-mail ne sont utilisés que pour répondre à votre demande, conformément au RGPD.</p>
            <p><strong className={styles.strong}>Propriété intellectuelle.</strong> Les ressources Terra Numerica sont diffusées sous licence Creative Commons BY-NC-SA 4.0, sauf mention contraire. Le logo et la charte graphique restent la propriété de Terra Numerica.</p>
            <p>
              Voir aussi, sur le portail Terra Numerica :{" "}
              <a className={effects.accentLink} href="https://portail.terra-numerica.org/legal" target="_blank" rel="noopener noreferrer">conformité RGPD</a>{" "}
              et{" "}
              <a className={effects.accentLink} href="https://portail.terra-numerica.org/cookies" target="_blank" rel="noopener noreferrer">utilisation des cookies</a>.
            </p>
            <dl className={styles.imprint}>
              <dt>Éditeur</dt>
              <dd>
                Fondation Terra Numerica, abritée par la Fondation Université Côte d’Azur
                <br />
                {site.address.street}, {site.address.city}
              </dd>
              <dt>Directeur de la publication</dt>
              <dd>Dorian MAZAURIC</dd>
              <dt>Hébergeur</dt>
              <dd>
                Clever Cloud SAS
                <br />
                4&nbsp;rue Voltaire, 44000&nbsp;Nantes
                <br />
                +33&nbsp;2&nbsp;85&nbsp;52&nbsp;07&nbsp;69
              </dd>
              <dt>Mailing</dt>
              <dd>Brevo</dd>
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}

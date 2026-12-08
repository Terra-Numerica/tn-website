import Link from "next/link";
import { Mail, MapPin } from "@/components/icons";
import { Logo } from "./Logo";
import { nav, site } from "@/content/site";
import { cx } from "@/lib/cx";
import layout from "@/styles/layout.module.css";
import styles from "./Footer.module.css";

// Colonnes dérivées du menu principal, pour garder une seule source de vérité.
const cols = nav
  .filter((item) => "items" in item)
  .map((item) => ({ title: item.label, links: item.items.map(({ label, href }) => ({ label, href })) }));

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bar} aria-hidden />
      <div className={cx(layout.container, styles.main)}>
        <div>
          <Logo variant="dark" className={styles.logo} />
          <p className={styles.about}>
            Le numérique, ça s’apprend en jouant. Un consortium porté par le CNRS, Inria et Université Côte d’Azur,
            avec l’Éducation nationale et une cinquantaine de partenaires.
          </p>
          <p className={styles.agenda}>
            <Link href="/calendar" className={styles.agendaLink}>Agenda 2026-2027 →</Link>
          </p>
          <div className={styles.contact}>
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={cx(styles.contactLink, styles.contactLinkTop)}>
              <MapPin className={cx(styles.contactIcon, styles.pinIcon)} aria-hidden />
              {site.address.place}, {site.address.street}, {site.address.city}
            </a>
            <a href={`mailto:${site.email}`} className={cx(styles.contactLink, styles.contactLinkCenter)}>
              <Mail className={styles.contactIcon} aria-hidden />
              {site.email}
            </a>
          </div>
        </div>
        <div className={styles.columns}>
          {cols.map((c) => (
            <div key={c.title}>
              <p className={styles.columnTitle}>{c.title}</p>
              <ul className={styles.links}>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.legalBar}>
        <div className={cx(layout.container, styles.legal)}>
          <ul className={styles.inline}>
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.inline}>
            <Link href="/contact#legal-notice">Mentions légales</Link>
            <span>Ressources sous licence CC BY-NC-SA 4.0</span>
            <span>© Terra Numerica</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

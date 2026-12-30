import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "@/components/icons";
import { FooterPopover } from "./FooterPopover";
import { Logo } from "./Logo";
import { nav, site } from "@/content/site";
import { cx } from "@/lib/cx";
import layout from "@/styles/layout.module.css";
import styles from "./Footer.module.css";

// Columns derived from the main menu, to keep a single source of truth.
const cols = nav
  .filter((item) => "items" in item)
  .map((item) => ({
    title: item.label,
    // Pages to come are left out.
    links: item.items.flatMap(({ label, href }) => (href ? [{ label, href }] : [])),
  }))
  // A column of a single link is not worth it.
  .filter((column) => column.links.length > 1);

// Display size of the founders' logos, in rem per source pixel: one common
// scale keeps their relative proportions, whatever their cropped dimensions.
const LOGO_SCALE = 0.0138;

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bar} aria-hidden />
      <div className={cx(layout.container, styles.main)}>
        <div>
          <Logo variant="dark" className={styles.logo} />
          <p className={styles.about}>
            Une fondation qui émane du CNRS, d’Inria et d’Université Côte d’Azur,
            avec l’Éducation nationale et une cinquantaine de partenaires.
            La fondation Terra Numerica, sous l’égide de la Fondation Université Côte d’Azur, a été créée le 29 novembre 2026.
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
          <FooterPopover label="Réseaux sociaux">
            <ul className={styles.socials}>
              {site.socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </FooterPopover>
          <ul className={styles.founders} aria-label="Partenaires fondateurs">
            {site.founders.map((f) => (
              <li key={f.name}>
                <a href={f.url} target="_blank" rel="noopener noreferrer" className={styles.founderLink}>
                  <Image
                    src={f.logo}
                    alt={f.name}
                    width={f.width}
                    height={f.height}
                    unoptimized
                    className={styles.founderLogo}
                    style={{ height: `${f.height * LOGO_SCALE}rem` }}
                  />
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.inline}>
            <Link href="/contact#legal-notice">Mentions légales</Link>
            <FooterPopover label="Licence" align="end">
              <p>© Terra Numerica</p>
              <p>Ressources sous licence CC BY-NC-SA 4.0</p>
            </FooterPopover>
          </div>
        </div>
      </div>
    </footer>
  );
}

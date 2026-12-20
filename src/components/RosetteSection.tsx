import { CatalogSearchLink } from "./CatalogSearchLink";
import { Rosette } from "./Rosette";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";
import styles from "./RosetteSection.module.css";

export function RosetteSection({ id = "ateliers" }: { id?: string }) {
  return (
    <section id={id} className={styles.section}>
      <div className={cx(styles.backdrop, effects.gridLines)} aria-hidden />
      <div className={layout.container}>
        <SectionHeading
          center
          eyebrow="La rosace Terra Numerica"
          title={<>Tout ce que l’on peut <span className={effects.textGradient}>explorer ensemble</span></>}
          intro="Découvrir · Explorer · Expérimenter. Des fondements aux applications et aux grands enjeux : choisissez un domaine, on vous montre les ateliers."
        />
        <Reveal className={styles.rosette}>
          <Rosette />
        </Reveal>
        <CatalogSearchLink className={styles.search} />
      </div>
    </section>
  );
}

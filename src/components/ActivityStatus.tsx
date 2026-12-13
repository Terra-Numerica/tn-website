import { site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./Activities.module.css";

/** What is shown instead of the data while it is not there. */
export function ActivityStatus({ status }: { status: "loading" | "unavailable" | "error" }) {
  if (status === "loading")
    return (
      <p className={styles.status} role="status">
        Chargement…
      </p>
    );
  return (
    <p className={styles.status} role="status">
      {status === "error" ? "Le portail des activités ne répond pas pour le moment." : "Le catalogue des activités n’est pas encore disponible."}{" "}
      <a className={effects.accentLink} href={`mailto:${site.email}?subject=Activit%C3%A9s`}>
        Écrivez-nous
      </a>
      .
    </p>
  );
}

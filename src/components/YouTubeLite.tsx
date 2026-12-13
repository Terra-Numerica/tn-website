"use client";

import { useState } from "react";
import { Mail, MapPinned, Play } from "@/components/icons";
import { cx } from "@/lib/cx";
import styles from "./YouTubeLite.module.css";

function PlayBadge() {
  return (
    <span className={cx(styles.badge, styles.playBadge)}>
      <Play className={styles.playIcon} aria-hidden />
    </span>
  );
}

/**
 * Lecteur YouTube léger : rien n’est chargé chez YouTube avant le clic.
 * `id` pour une vidéo, `playlist` pour une liste de lecture.
 */
export function YouTubeLite({ id, playlist, title }: { id?: string; playlist?: string; title: string }) {
  const [play, setPlay] = useState(false);
  const src = playlist
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlist)}&autoplay=1&rel=0`
    : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  return (
    <div className={styles.shell}>
      {play ? (
        <iframe
          className={styles.iframe}
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className={styles.trigger}
          aria-label={`Lire la vidéo : ${title}`}
        >
          {id ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className={styles.thumbnail}
            />
          ) : (
            <span className={styles.glow} aria-hidden />
          )}
          <span className={styles.shade} />
          <PlayBadge />
          <span className={styles.title}>{title}</span>
        </button>
      )}
    </div>
  );
}

/**
 * Intégration externe (France TV, TV Monaco, carte Google, formulaire Brevo…) chargée uniquement au clic,
 * pour ne déposer aucun cookie tiers sans action du visiteur.
 */
export function EmbedLite({
  src,
  title,
  source,
  kind = "video",
  onShow,
}: {
  src: string;
  title: string;
  source: string;
  kind?: "video" | "map" | "form";
  /** Called when the visitor asks for the content. */
  onShow?: () => void;
}) {
  const [show, setShow] = useState(false);
  const action = { video: "Lire la vidéo", map: "Afficher la carte", form: "Afficher le formulaire" }[kind];
  return (
    <div className={cx(styles.shell, kind === "form" && styles.formShell, kind === "form" && show && styles.formLoaded)}>
      {show ? (
        <iframe
          className={styles.iframe}
          src={src}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setShow(true);
            onShow?.();
          }}
          className={styles.trigger}
          aria-label={`${action} : ${title}`}
        >
          <span className={styles.glow} aria-hidden />
          {kind === "video" ? (
            <PlayBadge />
          ) : (
            <span className={cx(styles.badge, styles.mapBadge)}>
              {kind === "map" ? <MapPinned className={styles.mapIcon} aria-hidden /> : <Mail className={styles.mapIcon} aria-hidden />}
            </span>
          )}
          <span className={styles.caption}>
            <span className={styles.captionTitle}>{title}</span>
            <span className={styles.captionSource}>Contenu hébergé par {source}, chargé au clic</span>
          </span>
        </button>
      )}
    </div>
  );
}

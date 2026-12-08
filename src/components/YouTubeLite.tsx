"use client";

import { useState } from "react";
import { MapPinned, Play } from "@/components/icons";

const shell = "relative aspect-video overflow-hidden rounded-[1.75rem] bg-tn-navy-2 ring-1 ring-white/10";

function PlayBadge() {
  return (
    <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-tn-yellow shadow-[0_0_0_12px_rgba(249,187,18,0.2)] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_0_18px_rgba(249,187,18,0.15)]">
      <Play className="ml-1 size-8 fill-tn-navy text-tn-navy" aria-hidden />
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
    <div className={shell}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`Lire la vidéo : ${title}`}
        >
          {id ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-85"
            />
          ) : (
            <span className="absolute -right-16 -top-16 size-72 rounded-full bg-tn-gradient opacity-30 blur-3xl" aria-hidden />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-tn-navy via-tn-navy/30 to-transparent" />
          <PlayBadge />
          <span className="absolute bottom-5 left-6 right-6 text-left text-sm font-semibold text-white sm:text-base">{title}</span>
        </button>
      )}
    </div>
  );
}

/**
 * Intégration externe (France TV, TV Monaco, carte Google…) chargée uniquement au clic,
 * pour ne déposer aucun cookie tiers sans action du visiteur.
 */
export function EmbedLite({
  src,
  title,
  source,
  kind = "video",
}: {
  src: string;
  title: string;
  source: string;
  kind?: "video" | "map";
}) {
  const [show, setShow] = useState(false);
  return (
    <div className={shell}>
      {show ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={src}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setShow(true)}
          className="group absolute inset-0 h-full w-full text-left"
          aria-label={`${kind === "map" ? "Afficher la carte" : "Lire la vidéo"} : ${title}`}
        >
          <span className="absolute -right-16 -top-16 size-72 rounded-full bg-tn-gradient opacity-30 blur-3xl transition group-hover:opacity-45" aria-hidden />
          {kind === "map" ? (
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-tn-yellow text-tn-navy transition group-hover:scale-110">
              <MapPinned className="size-8" aria-hidden />
            </span>
          ) : (
            <PlayBadge />
          )}
          <span className="absolute bottom-5 left-6 right-6 text-white">
            <span className="block text-sm font-semibold sm:text-base">{title}</span>
            <span className="text-xs text-white/60">Contenu hébergé par {source}, chargé au clic</span>
          </span>
        </button>
      )}
    </div>
  );
}

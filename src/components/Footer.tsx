import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/content/site";

// Colonnes dérivées du menu principal, pour garder une seule source de vérité.
const cols = nav
  .filter((item) => "items" in item)
  .map((item) => ({ title: item.label, links: item.items.map(({ label, href }) => ({ label, href })) }));

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-tn-navy text-white">
      <div className="h-1 w-full bg-tn-gradient" aria-hidden />
      <div className="container-tn grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo variant="dark" className="h-11 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            Le numérique, ça s’apprend en jouant. Un consortium porté par le CNRS, Inria et Université Côte d’Azur,
            avec l’Éducation nationale et une cinquantaine de partenaires.
          </p>
          <p className="mt-5 text-sm">
            <Link href="/agenda" className="font-semibold text-tn-yellow hover:underline">Agenda 2026-2027 →</Link>
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-white/80 hover:text-white">
              <MapPin className="mt-0.5 size-4 shrink-0 text-tn-yellow" aria-hidden />
              {site.address.place}, {site.address.street}, {site.address.city}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-white/80 hover:text-white">
              <Mail className="size-4 shrink-0 text-tn-yellow" aria-hidden />
              {site.email}
            </a>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-semibold text-tn-yellow">{c.title}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/70 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-tn flex flex-col gap-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/contact#mentions" className="hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-white">Confidentialité</Link>
            <span>Ressources sous licence CC BY-NC-SA 4.0</span>
            <span>© Terra Numerica</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

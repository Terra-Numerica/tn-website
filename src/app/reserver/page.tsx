import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Cards";
import { listUpcomingSlots } from "@/server/queries";

export const metadata: Metadata = {
  title: "Réserver une session",
  description: "Réservez votre session « Vivez l’expérience du numérique » à Terra Numerica Sophia, chaque premier samedi du mois, dès 7 ans.",
};

const day = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
const hour = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

async function Slots() {
  // Données lues à chaque requête (places restantes en temps réel).
  await connection();
  const slots = await listUpcomingSlots();
  if (slots.length === 0) {
    return (
      <p className="rounded-[1.75rem] bg-white p-8 text-tn-muted ring-1 ring-tn-navy/10">
        Aucune séance n’est ouverte à la réservation pour le moment. Consultez l’
        <Link href="/agenda" className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">agenda</Link> ou
        abonnez-vous à la lettre pour être prévenu.
      </p>
    );
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {slots.map((s) => {
        const full = s.remaining === 0;
        return (
          <li key={s.id} className="flex flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-tn-navy/10">
            <p className="flex items-center gap-2 text-sm font-semibold capitalize text-tn-green">
              <CalendarDays className="size-4" aria-hidden /> {day.format(s.startsAt)}
            </p>
            <h2 className="mt-2 text-xl font-bold text-tn-navy">{s.title}</h2>
            {s.description && <p className="mt-2 text-sm leading-relaxed text-tn-muted">{s.description}</p>}
            <ul className="mt-4 grid gap-1.5 text-sm text-tn-muted">
              <li className="flex items-center gap-2"><Clock className="size-4" aria-hidden /> {hour.format(s.startsAt)} – {hour.format(s.endsAt)}</li>
              <li className="flex items-center gap-2"><MapPin className="size-4" aria-hidden /> {s.location}</li>
              <li className="flex items-center gap-2">
                <Users className="size-4" aria-hidden />
                {full ? "Complet" : `${s.remaining} place${s.remaining > 1 ? "s" : ""} restante${s.remaining > 1 ? "s" : ""}`}
                {s.minAge !== null && ` · dès ${s.minAge} ans`}
              </li>
            </ul>
            <div className="mt-6 pt-1">
              {full ? (
                <span className="inline-block rounded-full bg-tn-paper px-5 py-2.5 text-sm font-semibold text-tn-muted">Complet</span>
              ) : (
                <Link href={`/reserver/${s.id}`} className="inline-block rounded-full bg-tn-yellow px-5 py-2.5 text-sm font-semibold text-tn-navy transition hover:bg-[#ffc933]">
                  Réserver
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Reserver() {
  return (
    <>
      <PageHero
        eyebrow="Réservation"
        title={<>Réservez votre <span className="text-gradient">session</span></>}
        intro="Vivez l’expérience du numérique à Terra Numerica Sophia. Gratuit, sur réservation, conseillé dès 7 ans. Un compte suffit pour réserver pour toute la famille."
      />
      <Section>
        <Suspense fallback={<p className="text-tn-muted">Chargement des séances…</p>}>
          <Slots />
        </Suspense>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { book } from "@/actions/booking";
import { Panel, SimpleHero } from "@/components/forms/Field";
import { ParticipantsForm } from "@/components/forms/ParticipantsForm";
import { MAX_SEATS } from "@/lib/booking";
import { requireVerifiedUser } from "@/server/auth";
import { getUpcomingSlot } from "@/server/queries";
import { uuidSchema } from "@/server/validation";

export const metadata: Metadata = { title: "Réserver", robots: { index: false } };

const fmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" });

async function Booking({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();
  const user = await requireVerifiedUser(`/reserver/${id}`);
  const slot = await getUpcomingSlot(id);
  if (!slot) notFound();
  return (
    <div className="container-tn grid gap-6 py-14 lg:grid-cols-[1fr_1.6fr]">
      <Panel>
        <p className="text-sm font-semibold capitalize text-tn-green">{fmt.format(slot.startsAt)}</p>
        <h2 className="mt-2 text-2xl font-bold text-tn-navy">{slot.title}</h2>
        {slot.description && <p className="mt-3 text-tn-muted">{slot.description}</p>}
        <p className="mt-4 text-sm text-tn-muted">{slot.location}</p>
        <p className="mt-2 text-sm font-semibold text-tn-navy">{slot.remaining} place(s) restante(s)</p>
        <Link href="/reserver" className="mt-6 inline-block text-sm font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
          ← Toutes les séances
        </Link>
      </Panel>
      <Panel title="Participants">
        {slot.remaining === 0 ? (
          <p className="text-tn-muted">Cette séance est complète.</p>
        ) : (
          <ParticipantsForm
            action={book}
            slotId={slot.id}
            maxSeats={Math.min(MAX_SEATS, slot.remaining)}
            defaults={{ firstName: user.firstName, lastName: user.lastName }}
            minAge={slot.minAge}
          />
        )}
      </Panel>
    </div>
  );
}

export default function ReserverSeance({ params }: PageProps<"/reserver/[id]">) {
  return (
    <>
      <SimpleHero eyebrow="Réservation" title="Réserver une séance" />
      <Suspense fallback={<div className="container-tn py-14 text-tn-muted">Chargement…</div>}>
        <Booking params={params} />
      </Suspense>
    </>
  );
}

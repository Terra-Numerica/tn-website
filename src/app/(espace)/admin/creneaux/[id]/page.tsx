import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { deleteBookingAsAdmin, deleteSlot } from "@/actions/admin";
import { Panel, SimpleHero } from "@/components/forms/Field";
import { requireAdmin } from "@/server/auth";
import { adminSlotDetail } from "@/server/queries";
import { uuidSchema } from "@/server/validation";
import { AdminNav } from "../../AdminNav";

export const metadata: Metadata = { title: "Inscrits" };

const fmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" });
const short = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" });

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();
  const data = await adminSlotDetail(id);
  if (!data) notFound();
  const { slot, bookings } = data;
  const taken = bookings.reduce((n, b) => n + b.seats, 0);
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="container-tn grid gap-6 py-10">
        <Panel>
          <Link href="/admin" className="text-sm font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">← Séances</Link>
          <h2 className="mt-4 text-2xl font-bold text-tn-navy">{slot.title}</h2>
          <p className="mt-1 capitalize text-tn-muted">{fmt.format(slot.starts_at)}</p>
          <p className="mt-3 font-semibold text-tn-navy">
            {taken} / {slot.capacity} places réservées · {bookings.length} réservation(s)
            {slot.min_age !== null && <span className="font-normal text-tn-muted"> · dès {slot.min_age} ans</span>}
          </p>
        </Panel>

        <Panel title="Personnes inscrites">
          {bookings.length === 0 ? (
            <p className="text-tn-muted">Aucune inscription pour l’instant.</p>
          ) : (
            <ul className="grid gap-3">
              {bookings.map((b) => (
                <li key={b.id} className="rounded-2xl bg-tn-paper p-5 ring-1 ring-tn-navy/5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link href={`/admin/utilisateurs/${b.user_id}`} className="font-semibold text-tn-navy hover:underline">
                        {b.first_name} {b.last_name}
                      </Link>
                      <p className="break-all text-sm text-tn-muted">
                        {b.email}
                        {b.phone && ` · ${b.phone}`}
                      </p>
                      <p className="mt-1 text-xs text-tn-muted">Réservé le {short.format(b.created_at)}</p>
                      <ol className="mt-3 list-decimal pl-5 text-sm text-tn-navy">
                        {b.participants.map((p, i) => (
                          <li key={i}>
                            {p.firstName} {p.lastName}
                            {p.age !== null && <span className="text-tn-muted"> · {p.age} ans</span>}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <form action={deleteBookingAsAdmin} className="grid gap-2 text-sm">
                      <input type="hidden" name="bookingId" value={b.id} />
                      <label className="flex items-center gap-2 text-tn-muted">
                        <input type="checkbox" name="notify" defaultChecked className="accent-tn-navy" /> Prévenir par e-mail
                      </label>
                      <button type="submit" className="rounded-full px-4 py-2 font-semibold text-[#b42318] ring-1 ring-[#fecdca] hover:bg-[#fef3f2]">
                        Supprimer la réservation
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Supprimer la séance">
          <form action={deleteSlot} className="grid gap-3 text-sm">
            <input type="hidden" name="slotId" value={slot.id} />
            <p className="text-tn-muted">
              Les {bookings.length} réservation(s) seront supprimées et, si la séance est à venir, les personnes inscrites prévenues par e-mail.
            </p>
            <label className="flex items-center gap-2 text-tn-navy">
              <input type="checkbox" name="confirm" required className="accent-[#b42318]" /> Je confirme la suppression définitive
            </label>
            <button type="submit" className="justify-self-start rounded-full bg-[#b42318] px-5 py-2.5 font-semibold text-white hover:bg-[#912018]">
              Supprimer la séance
            </button>
          </form>
        </Panel>
      </div>
    </>
  );
}

export default function CreneauAdmin({ params }: PageProps<"/admin/creneaux/[id]">) {
  return (
    <>
      <SimpleHero eyebrow="Administration" title="Inscrits à la séance" />
      <Suspense fallback={<div className="container-tn py-10 text-tn-muted">Chargement…</div>}>
        <Detail params={params} />
      </Suspense>
    </>
  );
}

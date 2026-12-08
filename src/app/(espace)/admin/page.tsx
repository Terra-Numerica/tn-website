import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { createSlot } from "@/actions/admin";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero, inputClass } from "@/components/forms/Field";
import { requireAdmin } from "@/server/auth";
import { adminSlots } from "@/server/queries";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = { title: "Administration" };

const fmt = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const scope = sp.vue === "passees" ? "past" : "upcoming";
  const slots = await adminSlots(scope);
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="container-tn grid gap-6 py-10 xl:grid-cols-[1.6fr_1fr]">
        <Panel title={scope === "upcoming" ? "Séances à venir" : "Séances passées"}>
          {sp.seance === "supprimee" && <p role="status" className="mb-4 text-sm font-medium text-[#067647]">Séance supprimée.</p>}
          <div className="mb-4 flex gap-2 text-sm">
            <Link href="/admin" className={`rounded-full px-3 py-1 ${scope === "upcoming" ? "bg-tn-navy text-white" : "ring-1 ring-tn-navy/15"}`}>À venir</Link>
            <Link href="/admin?vue=passees" className={`rounded-full px-3 py-1 ${scope === "past" ? "bg-tn-navy text-white" : "ring-1 ring-tn-navy/15"}`}>Passées</Link>
          </div>
          {slots.length === 0 ? (
            <p className="text-tn-muted">Aucune séance.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-tn-muted">
                  <tr>
                    <th className="py-2 pr-3">Date</th>
                    <th className="py-2 pr-3">Séance</th>
                    <th className="py-2 pr-3">Places</th>
                    <th className="py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-tn-navy/10">
                  {slots.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3 pr-3 whitespace-nowrap text-tn-muted">{fmt.format(s.starts_at)}</td>
                      <td className="py-3 pr-3 font-semibold text-tn-navy">{s.title}</td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span className={s.taken >= s.capacity ? "font-semibold text-[#b42318]" : "text-tn-navy"}>{s.taken} / {s.capacity}</span>
                        <span className="text-tn-muted"> · {s.bookings} rés.</span>
                      </td>
                      <td className="py-3 text-right">
                        <Link href={`/admin/creneaux/${s.id}`} className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
                          Inscrits
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="Ajouter une disponibilité">
          <ActionForm action={createSlot} submit="Ajouter la séance">
            <Field label="Titre" name="title" defaultValue="Vivez l’expérience du numérique" maxLength={160} required />
            <label className="grid gap-1.5 text-sm">
              <span className="font-semibold text-tn-navy">Description (facultatif)</span>
              <textarea name="description" maxLength={1000} rows={3} className={inputClass} placeholder="Thème du mois, public conseillé…" />
            </label>
            <Field label="Date" name="date" type="date" required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Début" name="start" type="time" defaultValue="14:00" required />
              <Field label="Fin" name="end" type="time" defaultValue="16:00" required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Places" name="capacity" type="number" min={1} max={500} defaultValue={40} required />
              <Field label="Âge minimal" name="minAge" type="number" min={0} max={99} defaultValue={7} />
            </div>
            <p className="text-xs text-tn-muted">Heures de Paris. Lieu : Terra Numerica Sophia.</p>
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}

export default function Admin({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <SimpleHero eyebrow="Administration" title="Séances et réservations" />
      <Suspense fallback={<div className="container-tn py-10 text-tn-muted">Chargement…</div>}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </>
  );
}

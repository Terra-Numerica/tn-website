import type { Metadata } from "next";
import { Suspense } from "react";
import { Panel, SimpleHero } from "@/components/forms/Field";
import { requireAdmin } from "@/server/auth";
import { adminAuditLog } from "@/server/queries";
import { AdminNav } from "../AdminNav";

export const metadata: Metadata = { title: "Journal" };

const fmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "medium", timeZone: "Europe/Paris" });

const labels: Record<string, string> = {
  "slot.create": "Séance créée",
  "slot.delete": "Séance supprimée",
  "booking.delete_by_admin": "Réservation supprimée",
  "user.delete_by_admin": "Compte supprimé par un admin",
  "user.view_by_admin": "Fiche d’un compte consultée",
  "user.self_delete": "Compte supprimé par son titulaire",
  "admin.mfa_enabled": "Double authentification activée",
  "admin.mfa_failed": "Code de double authentification erroné",
  "slot.view_by_admin": "Liste des inscrits consultée",
  "users.search_by_admin": "Recherche dans les comptes",
  "admin.grant": "Droits admin accordés (script)",
  "admin.revoke": "Droits admin retirés (script)",
  "admin.mfa_reset": "Double authentification réinitialisée (script)",
};

async function Journal() {
  const admin = await requireAdmin();
  const entries = await adminAuditLog();
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="container-tn py-10">
        <Panel title="Journal des actions d’administration">
          <p className="mb-4 text-sm text-tn-muted">300 dernières entrées. Conservées un an, puis supprimées automatiquement.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-tn-muted">
                <tr>
                  <th className="py-2 pr-3">Date</th>
                  <th className="py-2 pr-3">Action</th>
                  <th className="py-2 pr-3">Par</th>
                  <th className="py-2">Cible</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tn-navy/10">
                {entries.map((e) => (
                  <tr key={e.id}>
                    <td className="py-2 pr-3 whitespace-nowrap text-tn-muted">{fmt.format(e.created_at)}</td>
                    <td className="py-2 pr-3 text-tn-navy">{labels[e.action] ?? e.action}</td>
                    <td className="break-all py-2 pr-3 text-tn-muted">{e.actor_email ?? "Système"}</td>
                    <td className="py-2 font-mono text-xs text-tn-muted">{e.target_id ? `${e.target_type} ${e.target_id.slice(0, 8)}…` : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </>
  );
}

export default function JournalAdmin() {
  return (
    <>
      <SimpleHero eyebrow="Administration" title="Journal" />
      <Suspense fallback={<div className="container-tn py-10 text-tn-muted">Chargement…</div>}>
        <Journal />
      </Suspense>
    </>
  );
}

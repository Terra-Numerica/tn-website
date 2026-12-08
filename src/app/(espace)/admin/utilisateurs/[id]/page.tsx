import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { deleteUserAsAdmin } from "@/actions/admin";
import { Panel, SimpleHero } from "@/components/forms/Field";
import { auditView } from "@/server/audit";
import { requireAdmin } from "@/server/auth";
import { adminUserDetail } from "@/server/queries";
import { uuidSchema } from "@/server/validation";
import { AdminNav } from "../../AdminNav";

export const metadata: Metadata = { title: "Compte" };

const fmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Paris" });

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();
  const data = await adminUserDetail(id);
  if (!data) notFound();
  // Consultation de données personnelles par un administrateur : tracée dans le journal.
  await auditView(admin.id, id);
  const { user, bookings } = data;
  const rows: [string, string][] = [
    ["Prénom", user.first_name],
    ["Nom", user.last_name],
    ["E-mail", user.email],
    ["Téléphone", user.phone ?? "Non renseigné"],
    ["Rôle", user.role === "admin" ? "Administrateur" : "Particulier"],
    ["Adresse vérifiée", user.email_verified_at ? fmt.format(user.email_verified_at) : "Non"],
    ["Politique de confidentialité acceptée", fmt.format(user.privacy_accepted_at)],
    ["Compte créé", fmt.format(user.created_at)],
    ["Dernière modification", fmt.format(user.updated_at)],
  ];
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="container-tn grid gap-6 py-10 lg:grid-cols-[1fr_1.2fr]">
        <Panel title="Données du compte">
          <Link href="/admin/utilisateurs" className="text-sm font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">← Comptes</Link>
          <dl className="mt-5 grid gap-3 text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[11rem_1fr] gap-3">
                <dt className="text-tn-muted">{k}</dt>
                <dd className="break-all font-medium text-tn-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>

        <div className="grid content-start gap-6">
          <Panel title={`Réservations (${bookings.length})`}>
            {bookings.length === 0 ? (
              <p className="text-tn-muted">Aucune réservation.</p>
            ) : (
              <ul className="grid gap-3 text-sm">
                {bookings.map((b) => (
                  <li key={b.id} className="rounded-2xl bg-tn-paper p-4">
                    <Link href={`/admin/creneaux/${b.slot_id}`} className="font-semibold text-tn-navy hover:underline">{b.title}</Link>
                    <p className="text-tn-muted">{fmt.format(b.starts_at)} · {b.seats} place(s)</p>
                    <p className="mt-1 text-tn-navy">
                      {b.participants.map((p) => `${p.firstName} ${p.lastName}${p.age !== null ? ` (${p.age} ans)` : ""}`).join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="Effacement (RGPD)">
            {user.role === "admin" ? (
              <p className="text-sm text-tn-muted">Un compte administrateur ne peut pas être supprimé depuis le site. Retirez d’abord ses droits (script d’administration).</p>
            ) : (
              <form action={deleteUserAsAdmin} className="grid gap-3 text-sm">
                <input type="hidden" name="userId" value={user.id} />
                <p className="text-tn-muted">Supprime définitivement le compte, ses réservations et ses sessions. À utiliser pour répondre à une demande d’effacement.</p>
                <label className="flex items-center gap-2 text-tn-navy">
                  <input type="checkbox" name="confirm" required className="accent-[#b42318]" /> Je confirme la suppression définitive
                </label>
                <button type="submit" className="justify-self-start rounded-full bg-[#b42318] px-5 py-2.5 font-semibold text-white hover:bg-[#912018]">
                  Supprimer le compte et ses données
                </button>
              </form>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}

export default function UtilisateurAdmin({ params }: PageProps<"/admin/utilisateurs/[id]">) {
  return (
    <>
      <SimpleHero eyebrow="Administration" title="Détail du compte" />
      <Suspense fallback={<div className="container-tn py-10 text-tn-muted">Chargement…</div>}>
        <Detail params={params} />
      </Suspense>
    </>
  );
}

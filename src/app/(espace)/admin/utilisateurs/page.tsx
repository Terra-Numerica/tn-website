import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Panel, SimpleHero, inputClass } from "@/components/forms/Field";
import { requireAdmin } from "@/server/auth";
import { adminUsers } from "@/server/queries";
import { AdminNav } from "../AdminNav";

export const metadata: Metadata = { title: "Comptes" };

const short = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeZone: "Europe/Paris" });

async function Users({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const users = await adminUsers(q);
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="container-tn py-10">
        <Panel title="Comptes">
          {sp.compte === "supprime" && <p role="status" className="mb-4 text-sm font-medium text-[#067647]">Compte et données associées supprimés.</p>}
          <form className="mb-6 flex max-w-xl gap-2" role="search">
            <input name="q" defaultValue={q} maxLength={100} placeholder="Nom ou adresse e-mail" className={inputClass} aria-label="Rechercher un compte" />
            <button type="submit" className="rounded-full bg-tn-navy px-5 text-sm font-semibold text-white">Chercher</button>
          </form>
          {users.length === 0 ? (
            <p className="text-tn-muted">Aucun compte.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-tn-muted">
                  <tr>
                    <th className="py-2 pr-3">Nom</th>
                    <th className="py-2 pr-3">E-mail</th>
                    <th className="py-2 pr-3">Créé le</th>
                    <th className="py-2 pr-3">Rés.</th>
                    <th className="py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-tn-navy/10">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-3 font-semibold text-tn-navy">
                        {u.first_name} {u.last_name}
                        {u.role === "admin" && <span className="ml-2 rounded-full bg-tn-navy px-2 py-0.5 text-[10px] text-white">admin</span>}
                      </td>
                      <td className="break-all py-3 pr-3 text-tn-muted">
                        {u.email}
                        {!u.email_verified_at && <span className="ml-1 text-xs text-[#8a6400]">(non vérifiée)</span>}
                      </td>
                      <td className="py-3 pr-3 text-tn-muted">{short.format(u.created_at)}</td>
                      <td className="py-3 pr-3">{u.bookings}</td>
                      <td className="py-3 text-right">
                        <Link href={`/admin/utilisateurs/${u.id}`} className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">Détail</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-4 text-xs text-tn-muted">100 résultats au plus : affinez la recherche si besoin.</p>
        </Panel>
      </div>
    </>
  );
}

export default function UtilisateursAdmin({ searchParams }: PageProps<"/admin/utilisateurs">) {
  return (
    <>
      <SimpleHero eyebrow="Administration" title="Comptes" />
      <Suspense fallback={<div className="container-tn py-10 text-tn-muted">Chargement…</div>}>
        <Users searchParams={searchParams} />
      </Suspense>
    </>
  );
}

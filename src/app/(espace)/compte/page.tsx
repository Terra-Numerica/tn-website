import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CalendarCheck, Download, LogOut, ShieldCheck } from "lucide-react";
import { changePassword, deleteAccount, updateProfile } from "@/actions/account";
import { logout, resendVerification } from "@/actions/auth";
import { cancelBooking } from "@/actions/booking";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero } from "@/components/forms/Field";
import { requireUser } from "@/server/auth";
import { myBookings } from "@/server/queries";

export const metadata: Metadata = { title: "Mon compte" };

const dateFmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" });

async function Account({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const user = await requireUser("/compte");
  const bookings = await myBookings();
  const upcoming = bookings.filter((b) => b.upcoming);
  const past = bookings.filter((b) => !b.upcoming);

  return (
    <div className="container-tn grid gap-6 py-14">
      {sp.reservation === "confirmee" && (
        <p role="status" className="rounded-2xl bg-[#ecfdf3] px-5 py-4 font-medium text-[#067647] ring-1 ring-[#abefc6]">
          Réservation confirmée. Un e-mail récapitulatif vous a été envoyé.
        </p>
      )}
      {!user.emailVerified && (
        <Panel className="ring-tn-yellow">
          <p className="font-semibold text-tn-navy">Confirmez votre adresse e-mail pour pouvoir réserver.</p>
          <p className="mt-1 text-sm text-tn-muted">Un lien vous a été envoyé à {user.email} lors de l’inscription.</p>
          <div className="mt-4">
            <ActionForm action={resendVerification} submit="Renvoyer le lien" variant="dark" />
          </div>
        </Panel>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Mes réservations">
          {upcoming.length === 0 ? (
            <p className="text-tn-muted">
              Aucune réservation à venir.{" "}
              <Link href="/reserver" className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
                Voir les prochaines sessions
              </Link>
            </p>
          ) : (
            <ul className="grid gap-3">
              {upcoming.map((b) => (
                <li key={b.id} className="rounded-2xl bg-tn-paper p-5 ring-1 ring-tn-navy/5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-2 font-semibold text-tn-navy">
                        <CalendarCheck className="size-4 text-tn-green" aria-hidden /> {b.title}
                      </p>
                      <p className="text-sm text-tn-muted">{dateFmt.format(b.starts_at)}</p>
                      <p className="mt-2 text-sm text-tn-navy">
                        {b.seats} place{b.seats > 1 ? "s" : ""} : {b.participants.map((p) => `${p.firstName} ${p.lastName}`).join(", ")}
                      </p>
                    </div>
                    <form action={cancelBooking}>
                      <input type="hidden" name="bookingId" value={b.id} />
                      <button type="submit" className="rounded-full px-4 py-2 text-sm font-semibold text-[#b42318] ring-1 ring-[#fecdca] transition hover:bg-[#fef3f2]">
                        Annuler
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {past.length > 0 && <p className="mt-5 text-sm text-tn-muted">{past.length} séance(s) passée(s).</p>}
        </Panel>

        <Panel title="Mes informations">
          <ActionForm action={updateProfile} submit="Enregistrer" variant="dark">
            <Field label="Prénom" name="firstName" defaultValue={user.firstName} maxLength={80} required />
            <Field label="Nom" name="lastName" defaultValue={user.lastName} maxLength={80} required />
            <Field label="Téléphone (facultatif)" name="phone" type="tel" defaultValue={user.phone ?? ""} maxLength={20} />
            <p className="text-sm text-tn-muted">Adresse e-mail : {user.email}</p>
          </ActionForm>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Changer de mot de passe">
          <ActionForm action={changePassword} submit="Modifier le mot de passe" variant="dark">
            <Field label="Mot de passe actuel" name="current" type="password" autoComplete="current-password" required />
            <Field label="Nouveau mot de passe" name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required />
            <Field label="Confirmez le nouveau mot de passe" name="confirm" type="password" autoComplete="new-password" required />
          </ActionForm>
        </Panel>

        <Panel title="Mes données personnelles">
          <p className="text-sm text-tn-muted">
            Vous pouvez télécharger toutes les données associées à votre compte, ou supprimer définitivement votre compte et vos réservations.{" "}
            <Link href="/confidentialite" className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
              Politique de confidentialité
            </Link>
          </p>
          <a
            href="/compte/export"
            className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-tn-navy ring-1 ring-tn-navy/20 transition hover:bg-tn-paper"
          >
            <Download className="size-4" aria-hidden /> Télécharger mes données (JSON)
          </a>
          <details className="mt-6 rounded-2xl bg-[#fef3f2] p-5 ring-1 ring-[#fecdca]">
            <summary className="cursor-pointer font-semibold text-[#b42318]">Supprimer mon compte</summary>
            <p className="mt-3 text-sm text-tn-muted">Action définitive : vos réservations à venir seront annulées et toutes vos données effacées.</p>
            <div className="mt-4">
              <ActionForm action={deleteAccount} submit="Supprimer définitivement" variant="danger">
                <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" required />
                <Field label="Tapez SUPPRIMER pour confirmer" name="confirm" autoComplete="off" required />
              </ActionForm>
            </div>
          </details>
        </Panel>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {user.role === "admin" && (
          <Link href="/admin" className="inline-flex items-center gap-2 rounded-full bg-tn-navy px-5 py-2.5 text-sm font-semibold text-white">
            <ShieldCheck className="size-4" aria-hidden /> Espace administrateur
          </Link>
        )}
        <form action={logout}>
          <button type="submit" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-tn-navy ring-1 ring-tn-navy/20 transition hover:bg-white">
            <LogOut className="size-4" aria-hidden /> Se déconnecter
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Compte({ searchParams }: PageProps<"/compte">) {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Mon espace Terra Numerica" />
      <Suspense fallback={<div className="container-tn py-14 text-tn-muted">Chargement…</div>}>
        <Account searchParams={searchParams} />
      </Suspense>
    </>
  );
}

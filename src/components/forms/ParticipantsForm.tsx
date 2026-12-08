"use client";

import { useActionState, useState } from "react";
import { LoaderCircle } from "lucide-react";
import type { FormState } from "@/actions/types";
import { inputClass } from "./Field";

/** Formulaire de réservation : le nombre de lignes suit le nombre de participants choisi. */
export function ParticipantsForm({
  action,
  slotId,
  maxSeats,
  defaults,
  minAge,
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  slotId: string;
  maxSeats: number;
  defaults: { firstName: string; lastName: string };
  minAge: number | null;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [seats, setSeats] = useState(1);
  return (
    <form action={formAction} className="grid gap-5">
      <input type="hidden" name="slotId" value={slotId} />
      <label className="grid max-w-xs gap-1.5 text-sm">
        <span className="font-semibold text-tn-navy">Nombre de participants</span>
        <select name="seats" value={seats} onChange={(e) => setSeats(Number(e.target.value))} className={inputClass}>
          {Array.from({ length: maxSeats }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <p className="text-sm text-tn-muted">
        Indiquez le prénom et le nom de chaque participant, et l’âge des enfants{minAge !== null ? ` (séance conseillée à partir de ${minAge} ans)` : ""}.
      </p>
      <ol className="grid gap-3">
        {Array.from({ length: seats }, (_, i) => (
          <li key={i} className="grid gap-3 rounded-2xl bg-tn-paper p-4 ring-1 ring-tn-navy/5 sm:grid-cols-[1fr_1fr_7rem]">
            <label className="grid gap-1 text-sm">
              <span className="font-semibold text-tn-navy">Prénom {i + 1}</span>
              <input name={`p${i}_firstName`} defaultValue={i === 0 ? defaults.firstName : ""} maxLength={80} required className={inputClass} />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-semibold text-tn-navy">Nom</span>
              <input name={`p${i}_lastName`} defaultValue={i === 0 ? defaults.lastName : ""} maxLength={80} required className={inputClass} />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-semibold text-tn-navy">Âge</span>
              <input name={`p${i}_age`} inputMode="numeric" pattern="[0-9]*" maxLength={3} placeholder="Adulte" className={inputClass} />
            </label>
          </li>
        ))}
      </ol>
      {state?.error && (
        <p role="alert" className="rounded-2xl bg-[#fef3f2] px-4 py-3 text-sm font-medium text-[#b42318] ring-1 ring-[#fecdca]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 justify-self-start rounded-full bg-tn-yellow px-6 py-3 text-sm font-semibold text-tn-navy transition hover:bg-[#ffc933] disabled:opacity-60"
      >
        {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
        Confirmer la réservation
      </button>
    </form>
  );
}

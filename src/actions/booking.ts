"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser, requireVerifiedUser } from "@/server/auth";
import { db } from "@/server/db";
import { formatParis, link, sendMailSafe } from "@/server/email";
import { rateLimit } from "@/server/rate-limit";
import { participantSchema, uuidSchema } from "@/server/validation";
import { MAX_SEATS } from "@/lib/booking";
import type { FormState } from "./types";

export async function book(_: FormState, form: FormData): Promise<FormState> {
  const slotId = uuidSchema.safeParse(form.get("slotId"));
  if (!slotId.success) return { error: "Séance introuvable." };
  const user = await requireVerifiedUser(`/reserver/${slotId.data}`);
  if (!(await rateLimit(`book:${user.id}`, 20, 3600))) return { error: "Trop de tentatives. Réessayez plus tard." };

  const seats = Number(form.get("seats"));
  if (!Number.isInteger(seats) || seats < 1 || seats > MAX_SEATS) return { error: `Choisissez entre 1 et ${MAX_SEATS} participants.` };

  const participants: { firstName: string; lastName: string; age: number | null }[] = [];
  for (let i = 0; i < seats; i++) {
    const p = participantSchema.safeParse({
      firstName: form.get(`p${i}_firstName`),
      lastName: form.get(`p${i}_lastName`),
      age: form.get(`p${i}_age`) ?? "",
    });
    if (!p.success) return { error: `Participant ${i + 1} : ${p.error.issues[0]?.message ?? "informations invalides."}` };
    participants.push(p.data);
  }

  type Outcome = { ok: true; title: string; startsAt: Date } | { ok: false; error: string };
  let outcome: Outcome;
  try {
    outcome = await db().begin(async (tx): Promise<Outcome> => {
      // Verrou sur la séance : deux réservations simultanées ne peuvent pas dépasser la capacité.
      const [slot] = await tx<{ title: string; starts_at: Date; capacity: number; min_age: number | null }[]>`
        select title, starts_at, capacity, min_age from slots where id = ${slotId.data} for update`;
      if (!slot) return { ok: false, error: "Séance introuvable." };
      if (slot.starts_at.getTime() <= Date.now()) return { ok: false, error: "Cette séance a déjà commencé." };
      if (slot.min_age !== null && participants.some((p) => p.age !== null && p.age < slot.min_age!)) {
        return { ok: false, error: `Cette séance est conseillée à partir de ${slot.min_age} ans.` };
      }
      const [{ taken }] = await tx<{ taken: number }[]>`
        select coalesce(sum(seats), 0)::int as taken from bookings where slot_id = ${slotId.data}`;
      if (taken + seats > slot.capacity) {
        const left = Math.max(0, slot.capacity - taken);
        return { ok: false, error: left === 0 ? "Cette séance est complète." : `Il ne reste que ${left} place(s).` };
      }
      await tx`
        insert into bookings (slot_id, user_id, seats, participants)
        values (${slotId.data}, ${user.id}, ${seats}, ${tx.json(participants)})`;
      return { ok: true, title: slot.title, startsAt: slot.starts_at };
    });
  } catch (e) {
    if ((e as { code?: string }).code === "23505") {
      return { error: "Vous avez déjà une réservation pour cette séance. Annulez-la depuis votre compte pour la modifier." };
    }
    throw e;
  }
  if (!outcome.ok) return { error: outcome.error };

  await sendMailSafe({
    to: user.email,
    subject: `Réservation confirmée : ${outcome.title}`,
    text: `Bonjour ${user.firstName},\n\nVotre réservation est confirmée.\n\n${outcome.title}\n${formatParis(outcome.startsAt)}\nTerra Numerica Sophia, 18 rue Frédéric Mistral, 06560 Valbonne\nParticipants : ${participants.map((p) => `${p.firstName} ${p.lastName}`).join(", ")}\n\nPour annuler ou consulter vos réservations : ${link("/compte")}`,
  });
  revalidatePath("/reserver");
  redirect("/compte?reservation=confirmee");
}

export async function cancelBooking(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = uuidSchema.safeParse(form.get("bookingId"));
  if (!id.success) return;
  // Le filtre sur user_id garantit qu'on ne peut annuler que ses propres réservations.
  await db()`
    delete from bookings b using slots s
    where b.id = ${id.data} and b.user_id = ${user.id} and s.id = b.slot_id and s.starts_at > now()`;
  revalidatePath("/compte");
  revalidatePath("/reserver");
}

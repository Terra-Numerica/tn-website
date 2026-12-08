"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { audit } from "@/server/audit";
import { requireAdmin } from "@/server/auth";
import { db } from "@/server/db";
import { formatParis, link, sendMailSafe } from "@/server/email";
import { firstError, slotSchema, uuidSchema } from "@/server/validation";
import type { FormState } from "./types";

// Chaque action recommence par requireAdmin() : rôle administrateur ET double authentification validée.

export async function createSlot(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const parsed = slotSchema.safeParse({
    title: form.get("title"),
    description: form.get("description") ?? "",
    date: form.get("date"),
    start: form.get("start"),
    end: form.get("end"),
    capacity: form.get("capacity"),
    minAge: form.get("minAge") ?? "",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const s = parsed.data;
  // Les heures saisies sont celles de Paris ; Postgres les convertit en instant absolu (heure d'été comprise).
  const [row] = await db()<{ id: string; future: boolean }[]>`
    insert into slots (title, description, starts_at, ends_at, capacity, min_age, created_by)
    select ${s.title}, ${s.description},
           (${s.date} || ' ' || ${s.start})::timestamp at time zone 'Europe/Paris',
           (${s.date} || ' ' || ${s.end})::timestamp at time zone 'Europe/Paris',
           ${s.capacity}, ${s.minAge}, ${admin.id}
    where (${s.date} || ' ' || ${s.start})::timestamp at time zone 'Europe/Paris' > now()
    returning id, true as future`;
  if (!row) return { error: "La séance doit commencer dans le futur." };
  await audit(admin.id, "slot.create", "slot", row.id);
  revalidatePath("/admin");
  revalidatePath("/reserver");
  return { message: "Séance ajoutée." };
}

export async function deleteSlot(form: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = uuidSchema.safeParse(form.get("slotId"));
  if (!id.success || form.get("confirm") !== "on") return;
  const [slot] = await db()<{ title: string; starts_at: Date }[]>`select title, starts_at from slots where id = ${id.data}`;
  if (!slot) return;
  const people = await db()<{ email: string; first_name: string }[]>`
    select u.email, u.first_name from bookings b join users u on u.id = b.user_id where b.slot_id = ${id.data}`;
  await db()`delete from slots where id = ${id.data}`;
  await audit(admin.id, "slot.delete", "slot", id.data);
  if (slot.starts_at.getTime() > Date.now() && people.length > 0) {
    // Envoi après la réponse, par lots parallèles : la suppression ne dépend pas de la vitesse de l'envoi.
    after(async () => {
      for (let i = 0; i < people.length; i += 10) {
        await Promise.all(
          people.slice(i, i + 10).map((p) =>
            sendMailSafe({
              to: p.email,
              subject: `Séance annulée : ${slot.title}`,
              text: `Bonjour ${p.first_name},\n\nNous sommes désolés : la séance « ${slot.title} » du ${formatParis(slot.starts_at)} est annulée, et votre réservation avec.\n\nLes prochaines dates : ${link("/reserver")}`,
            }),
          ),
        );
      }
    });
  }
  revalidatePath("/admin");
  revalidatePath("/reserver");
  redirect("/admin?seance=supprimee");
}

export async function deleteBookingAsAdmin(form: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = uuidSchema.safeParse(form.get("bookingId"));
  if (!id.success) return;
  const [b] = await db()<{ slot_id: string; email: string; first_name: string; title: string; starts_at: Date }[]>`
    select b.slot_id, u.email, u.first_name, s.title, s.starts_at
    from bookings b join users u on u.id = b.user_id join slots s on s.id = b.slot_id
    where b.id = ${id.data}`;
  if (!b) return;
  await db()`delete from bookings where id = ${id.data}`;
  await audit(admin.id, "booking.delete_by_admin", "booking", id.data);
  if (form.get("notify") === "on" && b.starts_at.getTime() > Date.now()) {
    await sendMailSafe({
      to: b.email,
      subject: `Réservation annulée : ${b.title}`,
      text: `Bonjour ${b.first_name},\n\nVotre réservation pour « ${b.title} » du ${formatParis(b.starts_at)} a été annulée par l’équipe Terra Numerica.\n\nPour toute question : contact@terra-numerica.org`,
    });
  }
  revalidatePath(`/admin/creneaux/${b.slot_id}`);
  revalidatePath("/reserver");
}

/** Effacement RGPD d'un compte par un administrateur (réservations, sessions et jetons supprimés en cascade). */
export async function deleteUserAsAdmin(form: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = uuidSchema.safeParse(form.get("userId"));
  if (!id.success || form.get("confirm") !== "on") return;
  // Un administrateur ne peut pas supprimer un autre administrateur (ni lui-même) depuis le site.
  const deleted = await db()`delete from users where id = ${id.data} and role = 'user' returning id`;
  if (deleted.length === 0) return;
  await audit(admin.id, "user.delete_by_admin", "user", id.data);
  revalidatePath("/admin/utilisateurs");
  redirect("/admin/utilisateurs?compte=supprime");
}

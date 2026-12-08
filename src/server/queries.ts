import "server-only";
import { db } from "./db";
import { auditView, audit } from "./audit";
import { requireAdmin, requireUser } from "./auth";

export type PublicSlot = {
  id: string;
  title: string;
  description: string | null;
  location: string;
  startsAt: Date;
  endsAt: Date;
  capacity: number;
  minAge: number | null;
  remaining: number;
};

/** Séances à venir, avec le nombre de places restantes. Aucune donnée personnelle. */
export async function listUpcomingSlots(): Promise<PublicSlot[]> {
  const rows = await db()<
    { id: string; title: string; description: string | null; location: string; starts_at: Date; ends_at: Date; capacity: number; min_age: number | null; taken: number }[]
  >`
    select s.id, s.title, s.description, s.location, s.starts_at, s.ends_at, s.capacity, s.min_age,
           coalesce(sum(b.seats), 0)::int as taken
    from slots s left join bookings b on b.slot_id = s.id
    where s.starts_at > now()
    group by s.id
    order by s.starts_at
    limit 200`;
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    location: r.location,
    startsAt: r.starts_at,
    endsAt: r.ends_at,
    capacity: r.capacity,
    minAge: r.min_age,
    remaining: Math.max(0, r.capacity - r.taken),
  }));
}

export async function getUpcomingSlot(id: string): Promise<PublicSlot | null> {
  return (await listUpcomingSlots()).find((s) => s.id === id) ?? null;
}

export type Participant = { firstName: string; lastName: string; age: number | null };

/** Réservations du compte connecté uniquement (l'identifiant vient de la session, jamais du client). */
export async function myBookings() {
  const user = await requireUser();
  return db()<{ id: string; seats: number; participants: Participant[]; title: string; starts_at: Date; created_at: Date; upcoming: boolean }[]>`
    select b.id, b.seats, b.participants, s.title, s.starts_at, b.created_at, s.starts_at > now() as upcoming
    from bookings b join slots s on s.id = b.slot_id
    where b.user_id = ${user.id}
    order by s.starts_at desc`;
}

/** Export RGPD (droit d'accès et à la portabilité) : toutes les données du compte connecté. */
export async function myDataExport() {
  const user = await requireUser();
  const [account] = await db()`
    select email, first_name, last_name, phone, role, email_verified_at, privacy_accepted_at, created_at, updated_at,
           (totp_enabled_at is not null) as double_authentification
    from users where id = ${user.id}`;
  const bookings = await db()`
    select s.title as seance, s.starts_at as debut, s.ends_at as fin, b.seats as places, b.participants, b.created_at as reservee_le
    from bookings b join slots s on s.id = b.slot_id where b.user_id = ${user.id} order by s.starts_at`;
  const sessions = await db()`select created_at, last_seen_at, expires_at from sessions where user_id = ${user.id} order by created_at desc`;
  return { exporte_le: new Date().toISOString(), compte: account, reservations: bookings, sessions_ouvertes: sessions };
}

/* ───────────── Administration (chaque fonction revérifie les droits) ───────────── */

export async function adminSlots(scope: "upcoming" | "past") {
  await requireAdmin();
  const rows = await db()<{ id: string; title: string; starts_at: Date; ends_at: Date; capacity: number; taken: number; bookings: number }[]>`
    select s.id, s.title, s.starts_at, s.ends_at, s.capacity,
           coalesce(sum(b.seats), 0)::int as taken, count(b.id)::int as bookings
    from slots s left join bookings b on b.slot_id = s.id
    where case when ${scope} = 'upcoming' then s.ends_at > now() else s.ends_at <= now() end
    group by s.id
    order by case when ${scope} = 'upcoming' then s.starts_at end asc, s.starts_at desc
    limit 300`;
  return rows;
}

export async function adminSlotDetail(id: string) {
  const admin = await requireAdmin();
  const [slot] = await db()<{ id: string; title: string; description: string | null; starts_at: Date; ends_at: Date; capacity: number; min_age: number | null }[]>`
    select id, title, description, starts_at, ends_at, capacity, min_age from slots where id = ${id}`;
  if (!slot) return null;
  const bookings = await db()<
    { id: string; seats: number; participants: Participant[]; created_at: Date; user_id: string; email: string; first_name: string; last_name: string; phone: string | null }[]
  >`
    select b.id, b.seats, b.participants, b.created_at, u.id as user_id, u.email, u.first_name, u.last_name, u.phone
    from bookings b join users u on u.id = b.user_id
    where b.slot_id = ${id}
    order by b.created_at`;
  // La liste des inscrits contient des données personnelles : sa consultation est tracée.
  await auditView(admin.id, id, "slot");
  return { slot, bookings };
}

export async function adminUsers(search: string) {
  const admin = await requireAdmin();
  const q = search.trim().slice(0, 100);
  // Une recherche est tracée (sans le texte recherché, qui peut être une donnée personnelle).
  if (q !== "") await audit(admin.id, "users.search_by_admin");
  // Échappe les jokers de LIKE pour que la recherche porte sur le texte saisi tel quel.
  const pattern = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  return db()<{ id: string; email: string; first_name: string; last_name: string; role: string; email_verified_at: Date | null; created_at: Date; bookings: number }[]>`
    select u.id, u.email, u.first_name, u.last_name, u.role, u.email_verified_at, u.created_at, count(b.id)::int as bookings
    from users u left join bookings b on b.user_id = u.id
    where ${q} = '' or u.email ilike ${pattern} or (u.first_name || ' ' || u.last_name) ilike ${pattern}
    group by u.id
    order by u.created_at desc
    limit 100`;
}

export async function adminUserDetail(id: string) {
  await requireAdmin();
  const [user] = await db()<
    { id: string; email: string; first_name: string; last_name: string; phone: string | null; role: string; email_verified_at: Date | null; privacy_accepted_at: Date; created_at: Date; updated_at: Date }[]
  >`
    select id, email, first_name, last_name, phone, role, email_verified_at, privacy_accepted_at, created_at, updated_at
    from users where id = ${id}`;
  if (!user) return null;
  const bookings = await db()<{ id: string; seats: number; participants: Participant[]; created_at: Date; slot_id: string; title: string; starts_at: Date }[]>`
    select b.id, b.seats, b.participants, b.created_at, s.id as slot_id, s.title, s.starts_at
    from bookings b join slots s on s.id = b.slot_id
    where b.user_id = ${id} order by s.starts_at desc`;
  return { user, bookings };
}

export async function adminAuditLog() {
  await requireAdmin();
  return db()<{ id: string; action: string; target_type: string | null; target_id: string | null; created_at: Date; actor_email: string | null }[]>`
    select l.id, l.action, l.target_type, l.target_id, l.created_at, u.email as actor_email
    from audit_log l left join users u on u.id = l.actor_id
    order by l.created_at desc limit 300`;
}

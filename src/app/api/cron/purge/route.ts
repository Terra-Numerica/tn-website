import { safeEqual } from "@/server/crypto";
import { db } from "@/server/db";

/**
 * Purge quotidienne (durées de conservation RGPD), appelée par Vercel Cron.
 * Vercel envoie « Authorization: Bearer <CRON_SECRET> » ; toute autre requête est refusée.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization") ?? "";
  if (!secret || secret.length < 32 || !safeEqual(auth, `Bearer ${secret}`)) {
    return new Response("Non autorisé.", { status: 401 });
  }
  const sql = db();
  const result = await sql.begin(async (tx) => {
    // Séances terminées depuis plus de 12 mois : supprimées avec leurs réservations (cascade).
    const slots = await tx`delete from slots where ends_at < now() - interval '12 months' returning id`;
    // Comptes jamais activés après 7 jours.
    const unverified = await tx`delete from users where email_verified_at is null and role = 'user' and created_at < now() - interval '7 days' returning id`;
    // Comptes sans connexion ni réservation depuis 3 ans (hors administrateurs).
    const inactive = await tx`
      delete from users u
      where u.role = 'user'
        and greatest(u.created_at, u.updated_at, coalesce(u.last_login_at, u.created_at)) < now() - interval '3 years'
        and not exists (select 1 from sessions s where s.user_id = u.id and s.last_seen_at > now() - interval '3 years')
        and not exists (select 1 from bookings b where b.user_id = u.id and b.created_at > now() - interval '3 years')
      returning id`;
    await tx`delete from sessions where expires_at < now()`;
    await tx`delete from email_tokens where expires_at < now() or used_at is not null`;
    await tx`delete from rate_limits where reset_at < now()`;
    await tx`delete from audit_log where created_at < now() - interval '1 year'`;
    return { slots: slots.length, unverified: unverified.length, inactive: inactive.length };
  });
  return Response.json({ ok: true, ...result }, { headers: { "Cache-Control": "no-store" } });
}

import "server-only";
import { db } from "./db";

export type AuditAction =
  | "slot.create"
  | "slot.delete"
  | "booking.delete_by_admin"
  | "user.delete_by_admin"
  | "user.view_by_admin"
  | "user.self_delete"
  | "slot.view_by_admin"
  | "users.search_by_admin"
  | "admin.mfa_enabled"
  | "admin.mfa_failed";

/** Trace une action sensible. Ne journalise que des identifiants, jamais de données personnelles en clair. */
export async function audit(actorId: string | null, action: AuditAction, targetType?: string, targetId?: string): Promise<void> {
  await db()`
    insert into audit_log (actor_id, action, target_type, target_id)
    values (${actorId}, ${action}, ${targetType ?? null}, ${targetId ?? null})`;
}

/**
 * Trace la consultation d'une fiche par un administrateur, au plus une fois toutes les 10 minutes
 * pour un même couple (admin, fiche) : le rendu d'une page peut être déclenché plusieurs fois
 * (préchargement des liens, rafraîchissement après une action) sans nouvelle consultation réelle.
 */
export async function auditView(actorId: string, targetId: string, kind: "user" | "slot" = "user"): Promise<void> {
  const action = kind === "user" ? "user.view_by_admin" : "slot.view_by_admin";
  await db().begin(async (tx) => {
    // Verrou transactionnel sur le couple (admin, fiche) : deux rendus simultanés ne créent qu'une entrée.
    await tx`select pg_advisory_xact_lock(hashtextextended(${`view:${action}:${actorId}:${targetId}`}, 0))`;
    await tx`
      insert into audit_log (actor_id, action, target_type, target_id)
      select ${actorId}, ${action}, ${kind}, ${targetId}
      where not exists (
        select 1 from audit_log
        where actor_id = ${actorId} and action = ${action} and target_id = ${targetId}
          and created_at > now() - interval '10 minutes'
      )`;
  });
}

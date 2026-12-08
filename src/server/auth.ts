import "server-only";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { readSession, type SessionUser } from "./session";

/**
 * Couche d'accès (Data Access Layer). Chaque page ET chaque Server Action appelle l'une de ces
 * fonctions : masquer un bouton dans l'interface n'est jamais une protection.
 * `cache` évite de relire la session plusieurs fois au cours d'une même requête.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => readSession());

/** Exige un compte connecté. */
export async function requireUser(next?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(next ? `/connexion?suite=${encodeURIComponent(next)}` : "/connexion");
  // Un administrateur qui n'a fourni que son mot de passe n'a accès à rien d'autre qu'à la page
  // de double authentification : sinon, un mot de passe volé suffirait à changer le mot de passe
  // du compte, exporter ses données ou fermer les sessions de l'administrateur légitime.
  if (user.role === "admin" && !user.mfaVerified) redirect("/admin/double-authentification");
  return user;
}

/** Variante sans redirection, pour les Route Handlers : même règle que requireUser. */
export async function getFullyAuthenticatedUser(): Promise<SessionUser | null> {
  const user = await getCurrentUser();
  if (!user || (user.role === "admin" && !user.mfaVerified)) return null;
  return user;
}

/** Exige un compte connecté dont l'adresse e-mail est vérifiée (nécessaire pour réserver). */
export async function requireVerifiedUser(next?: string): Promise<SessionUser> {
  const user = await requireUser(next);
  if (!user.emailVerified) redirect("/compte?verification=requise");
  return user;
}

/**
 * Exige un administrateur ayant validé sa double authentification dans cette session.
 * Un compte non administrateur reçoit une 404 : on ne confirme pas l'existence de l'espace admin.
 */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?suite=%2Fadmin");
  if (user.role !== "admin") notFound();
  if (!user.mfaVerified) redirect("/admin/double-authentification");
  return user;
}

/** Valide un chemin de redirection après connexion : chemin interne uniquement (pas de redirection ouverte). */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || value.length > 200) return "/compte";
  // Un seul « / » en tête, puis ni barre oblique inverse, ni espace, ni caractère de contrôle.
  return /^\/(?![/\\])[^\s\\\u0000-\u001f]*$/.test(value) ? value : "/compte";
}

import "server-only";
import { cookies } from "next/headers";
import { randomToken, sha256 } from "./crypto";
import { db } from "./db";
import { isProd } from "./env";

// Préfixe __Host- : le navigateur refuse le cookie s'il n'est pas Secure, sans Domain et sur Path=/.
// Impossible alors pour un sous-domaine de l'écraser (fixation de session).
export const SESSION_COOKIE = isProd ? "__Host-tn_session" : "tn_session";

const DAY = 24 * 3600;
// Durées : un compte public reste connecté 30 jours au plus (14 jours sans activité) ;
// un administrateur 12 heures au plus (2 heures sans activité).
export const LIMITS = {
  user: { absolute: 30 * DAY, idle: 14 * DAY },
  admin: { absolute: 12 * 3600, idle: 2 * 3600 },
} as const;

export type Role = "user" | "admin";

export type SessionUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: Role;
  emailVerified: boolean;
  totpEnabled: boolean;
  mfaVerified: boolean;
};

/** Crée une session neuve (toujours un nouveau jeton : pas de fixation possible) et pose le cookie. */
export async function createSession(userId: string, role: Role, mfaVerified = false): Promise<void> {
  const token = randomToken();
  const limits = LIMITS[role];
  await db()`
    insert into sessions (token_hash, user_id, expires_at, mfa_verified)
    values (${sha256(token)}, ${userId}, now() + make_interval(secs => ${limits.absolute}), ${mfaVerified})`;
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: limits.absolute,
  });
}

async function currentToken(): Promise<string | undefined> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  // Un jeton légitime fait exactement 43 caractères base64url : on rejette le reste sans requête.
  return value && /^[A-Za-z0-9_-]{43}$/.test(value) ? value : undefined;
}

/** Lit la session courante en base. Toute session expirée ou inactive trop longtemps est supprimée. */
export async function readSession(): Promise<SessionUser | null> {
  const token = await currentToken();
  if (!token) return null;
  const hash = sha256(token);
  const [row] = await db()<
    {
      id: string;
      email: string;
      first_name: string;
      last_name: string;
      phone: string | null;
      role: Role;
      email_verified_at: Date | null;
      totp_enabled_at: Date | null;
      mfa_verified: boolean;
      expired: boolean;
      idle_seconds: number;
    }[]
  >`
    select u.id, u.email, u.first_name, u.last_name, u.phone, u.role, u.email_verified_at, u.totp_enabled_at,
           s.mfa_verified,
           s.expires_at <= now() as expired,
           extract(epoch from (now() - s.last_seen_at))::int as idle_seconds
    from sessions s join users u on u.id = s.user_id
    where s.token_hash = ${hash}`;
  if (!row) return null;
  const limits = LIMITS[row.role];
  if (row.expired || row.idle_seconds > limits.idle) {
    await db()`delete from sessions where token_hash = ${hash}`;
    return null;
  }
  if (row.idle_seconds > 60) {
    await db()`update sessions set last_seen_at = now() where token_hash = ${hash}`;
  }
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    phone: row.phone,
    role: row.role,
    emailVerified: row.email_verified_at !== null,
    totpEnabled: row.totp_enabled_at !== null,
    mfaVerified: row.mfa_verified,
  };
}

/** Hachage du jeton de la session courante (pour lier une opération à cette seule session). */
export async function currentSessionHash(): Promise<Buffer | null> {
  const token = await currentToken();
  return token ? sha256(token) : null;
}

/** Déconnexion : supprime la session en base (le cookie seul ne suffit pas) et efface le cookie. */
export async function destroySession(): Promise<void> {
  const token = await currentToken();
  if (token) await db()`delete from sessions where token_hash = ${sha256(token)}`;
  (await cookies()).delete(SESSION_COOKIE);
}

/** Ferme toutes les sessions d'un compte, sauf éventuellement la session courante. */
export async function destroyOtherSessions(userId: string, keepCurrent: boolean): Promise<void> {
  const token = keepCurrent ? await currentToken() : undefined;
  if (token) {
    await db()`delete from sessions where user_id = ${userId} and token_hash <> ${sha256(token)}`;
  } else {
    await db()`delete from sessions where user_id = ${userId}`;
  }
}

import "server-only";
import QRCode from "qrcode";
import { getCurrentUser } from "./auth";
import { decrypt } from "./crypto";
import { db } from "./db";
import { currentSessionHash } from "./session";
import { totpUri } from "./totp";

/**
 * QR code d'enrôlement, affiché uniquement à la session qui a saisi le code d'enrôlement
 * remis hors ligne (voir startMfaEnrollment). Sans ce code, un mot de passe volé ne permet
 * ni de voir le secret, ni d'activer la double authentification à la place de l'administrateur.
 */
export async function pendingEnrollment(): Promise<{ qr: string; secret: string } | null> {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin" || user.totpEnabled) return null;
  const session = await currentSessionHash();
  if (!session) return null;
  const [row] = await db()<{ totp_secret_enc: string | null }[]>`
    select totp_secret_enc from users
    where id = ${user.id} and totp_enabled_at is null and totp_pending_session = ${session}`;
  if (!row?.totp_secret_enc) return null;
  const secret = decrypt(row.totp_secret_enc, user.id);
  const qr = await QRCode.toDataURL(totpUri(secret, user.email), { margin: 1, width: 220 });
  return { qr, secret };
}

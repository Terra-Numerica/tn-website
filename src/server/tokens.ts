import "server-only";
import type postgres from "postgres";
import { randomToken, sha256 } from "./crypto";
import { db } from "./db";

export type TokenPurpose = "verify_email" | "reset_password";

const TTL: Record<TokenPurpose, number> = {
  verify_email: 48 * 3600,
  reset_password: 3600,
};

/** Crée un jeton à usage unique ; les jetons précédents de même usage sont invalidés. */
export async function issueToken(userId: string, purpose: TokenPurpose): Promise<string> {
  const token = randomToken();
  await db().begin(async (tx) => {
    await tx`delete from email_tokens where user_id = ${userId} and purpose = ${purpose}`;
    await tx`
      insert into email_tokens (token_hash, user_id, purpose, expires_at)
      values (${sha256(token)}, ${userId}, ${purpose}, now() + make_interval(secs => ${TTL[purpose]}))`;
  });
  return token;
}

/**
 * Consomme un jeton de façon atomique : un même lien ne peut servir qu'une fois,
 * même si deux requêtes arrivent en même temps. Renvoie l'identifiant du compte, ou null.
 */
export async function consumeToken(token: string, purpose: TokenPurpose, tx?: postgres.TransactionSql): Promise<string | null> {
  const q = tx ?? db();
  const [row] = await q<{ user_id: string }[]>`
    update email_tokens set used_at = now()
    where token_hash = ${sha256(token)} and purpose = ${purpose} and used_at is null and expires_at > now()
    returning user_id`;
  return row?.user_id ?? null;
}

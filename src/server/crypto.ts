import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { encryptionKey } from "./env";
import { createHmac } from "node:crypto";

/** HMAC-SHA256 avec une clé dérivée de APP_ENCRYPTION_KEY (pseudonymisation non réversible sans la clé). */
export function keyedHash(value: string, purpose: string): string {
  const key = createHmac("sha256", encryptionKey()).update(`tn:${purpose}`).digest();
  return createHmac("sha256", key).update(value).digest("base64url");
}

/** Jeton aléatoire de 256 bits, encodé en base64url (cookie de session, liens e-mail). */
export function randomToken(): string {
  return randomBytes(32).toString("base64url");
}

/** Hachage SHA-256 : c'est lui, et jamais le jeton, qui est stocké en base. */
export function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

/** Chiffrement authentifié AES-256-GCM. Format : v1.iv.tag.données (base64url). */
// `aad` (données associées) lie le chiffré à sa ligne : copié sur un autre compte, il devient indéchiffrable.
export function encrypt(plain: string, aad: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  cipher.setAAD(Buffer.from(aad));
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), data.toString("base64url")].join(".");
}

export function decrypt(payload: string, aad: string): string {
  const [v, iv, tag, data] = payload.split(".");
  if (v !== "v1" || !iv || !tag || !data) throw new Error("Format chiffré invalide");
  const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), Buffer.from(iv, "base64url"));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  decipher.setAAD(Buffer.from(aad));
  return Buffer.concat([decipher.update(Buffer.from(data, "base64url")), decipher.final()]).toString("utf8");
}

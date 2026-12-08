import "server-only";
import { createHmac, randomBytes } from "node:crypto";

// TOTP (RFC 6238) : HMAC-SHA1, 6 chiffres, pas de 30 secondes, compatible avec toutes les applis
// d'authentification (Google Authenticator, Aegis, 1Password, Microsoft Authenticator…).
const STEP = 30;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32Encode(buf: Buffer): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  return out;
}

function base32Decode(s: string): Buffer {
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const c of s.replace(/=+$/, "").toUpperCase()) {
    const i = ALPHABET.indexOf(c);
    if (i < 0) throw new Error("Base32 invalide");
    value = (value << 5) | i;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

export function generateTotpSecret(): string {
  return base32Encode(randomBytes(20));
}

function codeAt(secret: Buffer, step: number): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(step));
  const mac = createHmac("sha1", secret).update(counter).digest();
  const offset = mac[mac.length - 1] & 0xf;
  const bin = (mac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000;
  return bin.toString().padStart(6, "0");
}

/**
 * Vérifie un code en tolérant ±1 pas (décalage d'horloge).
 * Renvoie le pas accepté, que l'appelant enregistre pour refuser tout rejeu ultérieur.
 */
export function verifyTotp(secretB32: string, code: string, lastUsedStep: number | null, now = Date.now()): number | null {
  if (!/^\d{6}$/.test(code)) return null;
  const secret = base32Decode(secretB32);
  const current = Math.floor(now / 1000 / STEP);
  for (const step of [current - 1, current, current + 1]) {
    if (lastUsedStep !== null && step <= lastUsedStep) continue;
    // Comparaison de chaînes de même longueur fixe (6) : pas de fuite exploitable par chronométrage ici.
    if (codeAt(secret, step) === code) return step;
  }
  return null;
}

export function totpUri(secretB32: string, account: string): string {
  const label = encodeURIComponent(`Terra Numerica:${account}`);
  return `otpauth://totp/${label}?secret=${secretB32}&issuer=${encodeURIComponent("Terra Numerica")}&algorithm=SHA1&digits=6&period=30`;
}

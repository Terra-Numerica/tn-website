import "server-only";
import { headers } from "next/headers";
import { keyedHash } from "./crypto";
import { db } from "./db";

/**
 * Compteur à fenêtre fixe stocké en base (fonctionne entre instances serverless).
 * Les clés sont passées dans un HMAC à clé secrète : ni adresse IP ni e-mail ne sont stockés,
 * et une copie de la base ne permet pas de les retrouver par force brute.
 * Renvoie true si l'action est autorisée.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const k = keyedHash(key, "rate-limit");
  const [row] = await db()<{ count: number }[]>`
    insert into rate_limits (key, count, reset_at)
    values (${k}, 1, now() + make_interval(secs => ${windowSeconds}))
    on conflict (key) do update set
      count = case when rate_limits.reset_at <= now() then 1 else rate_limits.count + 1 end,
      reset_at = case when rate_limits.reset_at <= now() then excluded.reset_at else rate_limits.reset_at end
    returning count`;
  return row.count <= limit;
}

/**
 * Adresse IP du client. Sur Vercel, x-real-ip et x-forwarded-for sont posés par la plateforme
 * et ne peuvent pas être forgés par le client. Ailleurs, ce n'est qu'une indication :
 * les limites par compte restent la protection principale.
 */
export async function clientIp(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  // IPv6 : un abonné dispose en général d'un /64 entier ; on regroupe pour qu'il ne puisse pas
  // contourner les limites en changeant d'adresse dans son propre bloc.
  if (ip.includes(":")) return ipv6Prefix64(ip);
  return ip;
}

function ipv6Prefix64(ip: string): string {
  const [head, tail = ""] = ip.split("::");
  const h = head ? head.split(":") : [];
  const t = tail ? tail.split(":") : [];
  const full = [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t];
  return full.slice(0, 4).map((x) => x.toLowerCase().replace(/^0+(?=.)/, "")).join(":") + "::/64";
}

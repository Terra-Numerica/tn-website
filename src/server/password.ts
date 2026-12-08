import "server-only";
import { hash, verify } from "@node-rs/argon2";

// argon2id, paramètres minimaux recommandés par l'OWASP (19 Mio, 2 itérations, 1 fil).
const OPTIONS = { memoryCost: 19456, timeCost: 2, parallelism: 1 } as const;

export function hashPassword(password: string): Promise<string> {
  return hash(password, OPTIONS);
}

// Empreinte factice, calculée une fois : vérifier un mot de passe pour un compte inexistant
// prend alors le même temps que pour un compte réel (pas de découverte d'adresses par chronométrage).
let dummy: Promise<string> | undefined;

export async function verifyPassword(storedHash: string | null | undefined, password: string): Promise<boolean> {
  if (!storedHash) {
    dummy ??= hashPassword("terra-numerica-dummy-password");
    await verify(await dummy, password).catch(() => false);
    return false;
  }
  try {
    return await verify(storedHash, password);
  } catch {
    return false;
  }
}

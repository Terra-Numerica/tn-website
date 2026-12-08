import "server-only";

/**
 * Variables d'environnement du portail de réservation.
 * Lues à la demande (pas au chargement du module) pour que le reste du site se construise
 * même sans base de données configurée.
 */
function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Variable d'environnement manquante : ${name}`);
  return v;
}

export const isProd = process.env.NODE_ENV === "production";

export function databaseUrl() {
  return required("DATABASE_URL");
}

/**
 * URL publique du site, utilisée pour construire les liens envoyés par e-mail.
 * On ne se fie jamais à l'en-tête Host de la requête : un attaquant pourrait sinon
 * faire pointer un lien de réinitialisation vers son propre domaine.
 */
export function appUrl() {
  const raw = required("APP_URL");
  const url = new URL(raw);
  if (isProd && url.protocol !== "https:" && url.hostname !== "localhost") throw new Error("APP_URL doit être en https en production.");
  return url.origin;
}

/** Clé de 32 octets (base64) pour chiffrer les secrets de double authentification. */
export function encryptionKey(): Buffer {
  const key = Buffer.from(required("APP_ENCRYPTION_KEY"), "base64");
  if (key.length !== 32) throw new Error("APP_ENCRYPTION_KEY doit faire 32 octets encodés en base64.");
  return key;
}

export function emailConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.EMAIL_FROM || "Terra Numerica <no-reply@terra-numerica.org>",
  };
}

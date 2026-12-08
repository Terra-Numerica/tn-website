import "server-only";
import postgres from "postgres";
import { databaseUrl, isProd } from "./env";

declare global {
  var __tnSql: postgres.Sql | undefined;
}

/**
 * Client Postgres partagé. Toutes les requêtes passent par des gabarits `sql\`...\``,
 * dont les valeurs sont envoyées comme paramètres : pas de concaténation, donc pas d'injection SQL.
 */
export function db(): postgres.Sql {
  if (!globalThis.__tnSql) {
    // TLS : en production, certificat du serveur vérifié (« verify-full »). Attention : avec postgres.js,
    // « require » chiffre sans vérifier le certificat. DATABASE_SSL=require n'est à utiliser que si le
    // fournisseur impose une autorité de certification privée ; DATABASE_SSL=disable uniquement en local.
    const mode = process.env.DATABASE_SSL;
    const ssl = mode === "disable" ? false : mode === "require" ? "require" : isProd ? "verify-full" : undefined;
    globalThis.__tnSql = postgres(databaseUrl(), {
      ...(ssl === undefined ? {} : { ssl }),
      max: isProd ? 5 : 3,
      idle_timeout: 20,
      connect_timeout: 10,
      onnotice: () => {},
      // Désactive les requêtes préparées nommées, incompatibles avec les poolers en mode transaction.
      prepare: false,
    });
  }
  return globalThis.__tnSql;
}

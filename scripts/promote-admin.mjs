// Donne (ou retire) le rôle administrateur à un compte existant.
// Volontairement hors de l'interface web : aucune requête HTTP ne peut créer d'administrateur.
// Usage : DATABASE_URL=postgres://... node scripts/promote-admin.mjs personne@exemple.fr [--revoke]
import { createHash, randomInt } from "node:crypto";
import postgres from "postgres";

// Même règle TLS que l'application : certificat vérifié sauf DATABASE_SSL=require|disable explicite.
function sslOption() {
  const mode = process.env.DATABASE_SSL;
  if (mode === "disable") return { ssl: false };
  if (mode === "require") return { ssl: "require" };
  return /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URL || "") ? {} : { ssl: "verify-full" };
}

// Code d'enrôlement à usage unique (≈ 60 bits), remis à la personne par un canal sûr :
// sans lui, un mot de passe volé ne suffit pas à configurer la double authentification.
function enrollCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let c = "";
  for (let i = 0; i < 12; i++) c += A[randomInt(A.length)];
  return c.match(/.{4}/g).join("-");
}

const url = process.env.DATABASE_URL;
const email = (process.argv[2] || "").trim().toLowerCase();
const revoke = process.argv.includes("--revoke");
if (!url || !email) {
  console.error("Usage : DATABASE_URL=... node scripts/promote-admin.mjs <email> [--revoke]");
  process.exit(1);
}

const sql = postgres(url, { max: 1, ...sslOption() });
try {
  const role = revoke ? "user" : "admin";
  const code = revoke ? null : enrollCode();
  const codeHash = code ? createHash("sha256").update(code.replace(/-/g, "")).digest() : null;
  // Les droits ne sont accordés qu'à une adresse vérifiée ; la double authentification repart de zéro.
  const rows = await sql`
    update users set role = ${role}, updated_at = now(),
      totp_secret_enc = null, totp_enabled_at = null, totp_last_step = null, totp_pending_session = null,
      mfa_enroll_code_hash = ${codeHash}, mfa_enroll_expires_at = ${code ? sql`now() + interval '24 hours'` : null}
    where email = ${email} and email_verified_at is not null
    returning id`;
  if (rows.length === 0) {
    console.error("Aucun compte vérifié avec cette adresse. La personne doit d'abord créer son compte et confirmer son e-mail.");
    process.exitCode = 1;
  } else {
    // Toutes les sessions sont fermées : le nouveau rôle (et l'obligation de double authentification) s'applique dès la reconnexion.
    await sql`delete from sessions where user_id = ${rows[0].id}`;
    await sql`insert into audit_log (actor_id, action, target_type, target_id) values (null, ${revoke ? "admin.revoke" : "admin.grant"}, 'user', ${rows[0].id})`;
    if (revoke) {
      console.log("Rôle administrateur retiré.");
    } else {
      console.log("Rôle administrateur accordé.");
      console.log(`Code d'enrôlement (valable 24 h, usage unique) : ${code}`);
      console.log("Transmettez-le à la personne par un autre canal que l'e-mail (téléphone, en main propre).");
    }
  }
} finally {
  await sql.end();
}

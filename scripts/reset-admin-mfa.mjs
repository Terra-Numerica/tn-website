// Réinitialise la double authentification d'un administrateur (téléphone perdu, par exemple).
// L'administrateur devra la reconfigurer à sa prochaine connexion. Toutes ses sessions sont fermées.
// Usage : DATABASE_URL=postgres://... node scripts/reset-admin-mfa.mjs personne@exemple.fr
import { createHash, randomInt } from "node:crypto";
import postgres from "postgres";

// Même règle TLS que l'application : certificat vérifié sauf DATABASE_SSL=require|disable explicite.
function sslOption() {
  const mode = process.env.DATABASE_SSL;
  if (mode === "disable") return { ssl: false };
  if (mode === "require") return { ssl: "require" };
  return /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URL || "") ? {} : { ssl: "verify-full" };
}

function enrollCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let c = "";
  for (let i = 0; i < 12; i++) c += A[randomInt(A.length)];
  return c.match(/.{4}/g).join("-");
}

const url = process.env.DATABASE_URL;
const email = (process.argv[2] || "").trim().toLowerCase();
if (!url || !email) {
  console.error("Usage : DATABASE_URL=... node scripts/reset-admin-mfa.mjs <email>");
  process.exit(1);
}
const sql = postgres(url, { max: 1, ...sslOption() });
try {
  const code = enrollCode();
  const codeHash = createHash("sha256").update(code.replace(/-/g, "")).digest();
  const rows = await sql`
    update users set totp_secret_enc = null, totp_enabled_at = null, totp_last_step = null, totp_pending_session = null,
      mfa_enroll_code_hash = ${codeHash}, mfa_enroll_expires_at = now() + interval '24 hours', updated_at = now()
    where email = ${email} and role = 'admin' returning id`;
  if (rows.length === 0) {
    console.error("Aucun administrateur avec cette adresse.");
    process.exitCode = 1;
  } else {
    await sql`delete from sessions where user_id = ${rows[0].id}`;
    await sql`insert into audit_log (actor_id, action, target_type, target_id) values (null, 'admin.mfa_reset', 'user', ${rows[0].id})`;
    console.log("Double authentification réinitialisée.");
    console.log(`Code d'enrôlement (valable 24 h, usage unique) : ${code}`);
    console.log("Transmettez-le à la personne par un autre canal que l'e-mail (téléphone, en main propre).");
  }
} finally {
  await sql.end();
}

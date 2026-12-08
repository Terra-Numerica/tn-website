// Applique les migrations SQL de db/migrations dans l'ordre, une seule fois chacune.
// Usage : DATABASE_URL=postgres://... node scripts/db-migrate.mjs
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

// Même règle TLS que l'application : certificat vérifié sauf DATABASE_SSL=require|disable explicite.
function sslOption() {
  const mode = process.env.DATABASE_SSL;
  if (mode === "disable") return { ssl: false };
  if (mode === "require") return { ssl: "require" };
  return /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URL || "") ? {} : { ssl: "verify-full" };
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquant.");
  process.exit(1);
}

const sql = postgres(url, { max: 1, onnotice: () => {}, ...sslOption() });
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "db", "migrations");

try {
  await sql`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`;
  const done = new Set((await sql`select name from schema_migrations`).map((r) => r.name));
  const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
  for (const file of files) {
    if (done.has(file)) continue;
    const body = await readFile(path.join(dir, file), "utf8");
    await sql.begin(async (tx) => {
      await tx.unsafe(body);
      await tx`insert into schema_migrations (name) values (${file})`;
    });
    console.log(`Migration appliquée : ${file}`);
  }
  console.log("Base à jour.");
} finally {
  await sql.end();
}

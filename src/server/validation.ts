import "server-only";
import { z } from "zod";

// Refuse les caractères de contrôle (retours chariot, tabulations…) dans les champs texte courts :
// ils n'ont rien à y faire et servent souvent à des injections (en-têtes d'e-mail, CSV, journaux).
const noControl = (s: string) => !/[\u0000-\u001f\u007f]/.test(s);

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .email("Adresse e-mail invalide.");

export const passwordSchema = z
  .string()
  .min(12, "Le mot de passe doit faire au moins 12 caractères.")
  // Borne haute : évite qu'un mot de passe géant serve à saturer le serveur (argon2 est volontairement coûteux).
  .max(128, "Le mot de passe doit faire au plus 128 caractères.");

// Lettres (tous alphabets), espaces, apostrophes, tirets et points : de quoi écrire tous les noms,
// mais pas d'URL ni de texte piégé recopié ensuite dans un e-mail ou une liste d'inscrits.
const name = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} obligatoire.`)
    .max(80, `${label} trop long.`)
    .refine((v) => /^[\p{L}\p{M}][\p{L}\p{M} '’.-]*$/u.test(v), `${label} : lettres, espaces, apostrophes et tirets uniquement.`);

export const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: name("Prénom"),
  lastName: name("Nom"),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((v) => v === "" || /^[0-9+().\s-]{6,20}$/.test(v), "Numéro de téléphone invalide.")
    .transform((v) => (v === "" ? null : v)),
  privacy: z.literal("on", { errorMap: () => ({ message: "Vous devez accepter la politique de confidentialité." }) }),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

export const tokenSchema = z.string().regex(/^[A-Za-z0-9_-]{43}$/);
export const uuidSchema = z.string().uuid();

export const participantSchema = z.object({
  firstName: name("Prénom du participant"),
  lastName: name("Nom du participant"),
  age: z
    .string()
    .trim()
    .refine((v) => v === "" || (/^\d{1,3}$/.test(v) && Number(v) <= 120), "Âge invalide.")
    .transform((v) => (v === "" ? null : Number(v))),
});

function isRealDate(v: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return y >= 2020 && y <= 2100 && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function isRealTime(v: string) {
  const m = /^(\d{2}):(\d{2})$/.exec(v);
  return !!m && Number(m[1]) <= 23 && Number(m[2]) <= 59;
}

export const slotSchema = z
  .object({
    title: z.string().trim().min(1, "Titre obligatoire.").max(160).refine(noControl, "Titre invalide."),
    description: z
      .string()
      .trim()
      .max(1000)
      .transform((v) => (v === "" ? null : v)),
    date: z.string().refine(isRealDate, "Date invalide."),
    start: z.string().refine(isRealTime, "Heure de début invalide."),
    end: z.string().refine(isRealTime, "Heure de fin invalide."),
    capacity: z.coerce.number().int().min(1, "Capacité minimale : 1.").max(500, "Capacité maximale : 500."),
    minAge: z
      .string()
      .trim()
      .refine((v) => v === "" || (/^\d{1,2}$/.test(v) && Number(v) <= 99), "Âge minimal invalide.")
      .transform((v) => (v === "" ? null : Number(v))),
  })
  .refine((v) => v.end > v.start, { message: "L’heure de fin doit être après l’heure de début.", path: ["end"] });

/** Premier message d'erreur lisible, pour l'afficher dans le formulaire. */
export function firstError(e: z.ZodError): string {
  return e.issues[0]?.message ?? "Formulaire invalide.";
}

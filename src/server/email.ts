import "server-only";
import { appUrl, emailConfig, isProd } from "./env";

type Mail = { to: string; subject: string; text: string };

/** Échappe le texte pour l'insérer dans le gabarit HTML. */
function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function html(text: string) {
  const body = esc(text)
    .split("\n\n")
    .map((p) => `<p style="margin:0 0 16px">${p.replace(/\n/g, "<br>").replace(/(https?:\/\/[^\s<]+)/g, (u) => (u.startsWith(`${appUrl()}/`) ? `<a href="${u}">${u}</a>` : u))}</p>`)
    .join("");
  return `<!doctype html><html lang="fr"><body style="font-family:Arial,sans-serif;color:#1a182d;line-height:1.5;max-width:560px;margin:0 auto;padding:24px">${body}<p style="color:#5d5a73;font-size:13px">Terra Numerica · 18 rue Frédéric Mistral, 06560 Valbonne</p></body></html>`;
}

/**
 * Envoie un e-mail via l'API Resend. En développement sans clé, l'e-mail est affiché dans le terminal.
 * En production sans clé, l'envoi échoue bruyamment (on ne fait jamais semblant d'avoir envoyé).
 */
export async function sendMail(mail: Mail): Promise<void> {
  const { apiKey, from } = emailConfig();
  if (!apiKey) {
    // EMAIL_DEV_LOG ne sert qu'à tester un build de production en local : il est ignoré
    // dès que le site n'est pas servi depuis localhost, pour qu'aucun lien secret ne finisse dans des journaux.
    const localOnly = new URL(appUrl()).hostname === "localhost";
    if (isProd && !(process.env.EMAIL_DEV_LOG === "1" && localOnly)) {
      throw new Error("RESEND_API_KEY manquant : impossible d'envoyer l'e-mail.");
    }
    console.info(`\n[e-mail de développement] À : ${mail.to}\nObjet : ${mail.subject}\n${mail.text}\n`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text, html: html(mail.text) }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    // Ne journalise ni le contenu ni le destinataire (le corps peut contenir un lien secret).
    throw new Error(`Échec de l'envoi d'e-mail (HTTP ${res.status})`);
  }
}

/** Envoi non bloquant pour les notifications secondaires : un échec ne casse pas l'action principale. */
export async function sendMailSafe(mail: Mail): Promise<void> {
  try {
    await sendMail(mail);
  } catch (e) {
    console.error((e as Error).message);
  }
}

export const link = (path: string) => `${appUrl()}${path}`;

const paris = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" });
export const formatParis = (d: Date) => paris.format(d);

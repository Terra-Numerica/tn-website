import { getFullyAuthenticatedUser } from "@/server/auth";
import { myDataExport } from "@/server/queries";

/** Téléchargement de toutes les données du compte connecté (RGPD : droits d'accès et de portabilité). */
export async function GET() {
  if (!(await getFullyAuthenticatedUser())) {
    return new Response("Non connecté.", { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const data = await myDataExport();
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mes-donnees-terra-numerica.json"',
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

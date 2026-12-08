import Link from "next/link";
import { logout } from "@/actions/auth";

const items = [
  { href: "/admin", label: "Séances" },
  { href: "/admin/utilisateurs", label: "Comptes" },
  { href: "/admin/journal", label: "Journal" },
];

export function AdminNav({ email }: { email: string }) {
  return (
    <div className="border-b border-tn-navy/10 bg-white">
      <div className="container-tn flex flex-wrap items-center gap-2 py-3">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="rounded-full px-4 py-2 text-sm font-semibold text-tn-navy transition hover:bg-tn-paper">
            {i.label}
          </Link>
        ))}
        <span className="ml-auto text-xs text-tn-muted">{email}</span>
        <form action={logout}>
          <button type="submit" className="rounded-full px-4 py-2 text-sm font-semibold text-tn-navy ring-1 ring-tn-navy/15 hover:bg-tn-paper">
            Déconnexion
          </button>
        </form>
      </div>
    </div>
  );
}

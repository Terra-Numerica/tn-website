import { Plus } from "@/components/icons";
import { faqs } from "@/content/site";

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-tn-navy/10 rounded-[1.75rem] bg-white ring-1 ring-tn-navy/10">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 sm:px-8 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold text-tn-navy sm:text-lg">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tn-paper ring-1 ring-tn-navy/10 transition group-open:rotate-45 group-open:bg-tn-yellow">
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-tn-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

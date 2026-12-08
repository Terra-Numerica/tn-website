import { Rosette } from "./Rosette";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { sdgs } from "@/content/rosette";
import { values } from "@/content/site";

export function RosetteSection({ withCommitments = true, id = "ateliers" }: { withCommitments?: boolean; id?: string }) {
  return (
    <section id={id} className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 grid-lines [mask-image:radial-gradient(ellipse_at_center,#000_15%,transparent_65%)]" aria-hidden />
      <div className="container-tn">
        <SectionHeading
          center
          eyebrow="La rosace Terra Numerica"
          title={<>Tout ce que l’on peut <span className="text-gradient">explorer ensemble</span></>}
          intro="Découvrir · Explorer · Expérimenter. Des fondements aux applications et aux grands enjeux : choisissez un domaine, on vous montre les ateliers."
        />
        <Reveal className="mt-14">
          <Rosette />
        </Reveal>

        {withCommitments && (
          <div className="mt-24 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-tn-navy/10 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tn-green">Nos valeurs</p>
                <ul className="mt-5 grid grid-cols-2 gap-3">
                  {values.map((v, i) => (
                    <li
                      key={v.title}
                      className="rounded-2xl p-4 ring-2"
                      style={{ ["--tw-ring-color" as string]: ["#F9BB12", "#00A19A", "#24A1EB", "#1A182D"][i] }}
                    >
                      <p className="font-bold text-tn-navy">{v.title}</p>
                      <p className="mt-1 text-sm leading-snug text-tn-muted">{v.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-[2rem] bg-tn-navy p-7 text-white sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tn-yellow">Le numérique engagé · Objectifs de développement durable</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {sdgs.map((s) => (
                    <li key={s.n} className="group flex gap-3 rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
                      <span className="grid size-14 shrink-0 place-items-center rounded-xl text-2xl font-bold" style={{ background: s.color }}>
                        {s.n}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{s.label}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-white/60">{s.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

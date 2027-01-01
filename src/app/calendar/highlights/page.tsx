import type { Metadata } from "next";
import agenda from "@/components/Agenda.module.css";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { highlights, site, type Highlight } from "@/content/site";
import effects from "@/styles/effects.module.css";

const { year, events } = highlights;

export const metadata: Metadata = {
  title: "Les temps forts de l’année",
  description: `Les grands rendez-vous Terra Numerica en ${year} : samedis thématiques, stages, formations, semaines du numérique, Fête de la science.`,
};

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("fr-FR", { ...options, timeZone: "UTC" }).format(new Date(date));

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const day = (date: string) => {
  const number = Number(date.slice(8));
  return number === 1 ? "1er" : String(number);
};

const month = (date: string) => format(date, { month: "short" });

/** Dates written as in the tn-events agenda (docs/agenda-fragment.md, 4.4). */
function when({ start, end }: Highlight) {
  if (!end) return `${capitalize(format(start, { weekday: "short" }))} ${day(start)} ${month(start)}`;
  const sameMonth = month(start) === month(end);
  const from = sameMonth ? day(start) : `${day(start)} ${month(start)}`;
  const twoDays = Date.parse(end) - Date.parse(start) === 24 * 60 * 60 * 1000;
  return twoDays ? `${from} et ${day(end)} ${month(end)}` : `Du ${from} au ${day(end)} ${month(end)}`;
}

// Events by month of their first day, in the order of the file.
const months = Map.groupBy(events, (event) => capitalize(format(event.start, { month: "long", year: "numeric" })));

export default function Highlights() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title={<>Les temps forts <span className={effects.textGradient}>{year}</span></>}
        intro="Les grands rendez-vous de l’année, pour le grand public, les scolaires et les enseignants. Les dates et les inscriptions ouvertes à tous sont dans l’agenda."
      >
        <Button href="/calendar">Voir l’agenda grand public</Button>
      </PageHero>

      <Section>
        {/* Same markup and styles as the agenda fragment of tn-events. */}
        <div className={agenda.agenda}>
          {[...months].map(([title, list]) => (
            <Reveal key={title} className="tne-month">
              <h2 className="tne-month__title">{title}</h2>
              <ul className="tne-month__events">
                {list.map((event) => (
                  <li key={`${event.start}-${event.type}`} className="tne-event tne-event--open">
                    <h3 className="tne-event__title">{event.theme ? `${event.type}\u00a0: ${event.theme}` : event.type}</h3>
                    <p className="tne-event__when">
                      <time dateTime={event.start}>{when(event)}</time>
                    </p>
                    <p className="tne-event__where">{event.place}</p>
                    <p className="tne-event__registration">
                      <span className="tne-event__status">{event.audience}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand title={<>Un événement à <span className={effects.textGradient}>co-organiser</span>&nbsp;?</>} text="Collectivités, médiathèques, établissements : Terra Numerica se déplace dans toute la Région Sud.">
        <Button href={`mailto:${site.email}`}>Nous proposer une date</Button>
      </CtaBand>
    </>
  );
}

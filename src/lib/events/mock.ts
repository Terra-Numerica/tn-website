/**
 * Offline stand-in for tn-events: builds the fragments from static data, with
 * the exact markup of the contracts (`tne-*` classes, `data-status`).
 *
 * Test the other states by adding to the page URL:
 * `?mock-events=error` (request failure) or `?mock-events=empty` (nothing scheduled).
 */
import { fragments, type EventsClient } from "./client";

type Status = "open" | "closed" | "full";

type MockEvent = {
  /** First day in the month (YYYY-MM-DD). */
  date: string;
  when: string;
  title: string;
  where: string;
  description?: string;
  seeAlso?: string;
  status?: Status;
};

type MockMonth = { title: string; events: MockEvent[] };

const SOPHIA = "Terra Numerica Sophia";

const months: MockMonth[] = [
  {
    title: "Septembre 2026",
    events: [
      { date: "2026-09-05", when: "Sam. 5 sept. · 14h–18h", title: "Samedi spécial « Il était une fois le numérique »", where: SOPHIA },
      { date: "2026-09-18", when: "Ven. 18 sept. · 18h–21h", title: "Soirée spéciale Journées européennes du patrimoine", where: SOPHIA },
    ],
  },
  {
    title: "Octobre 2026",
    events: [
      { date: "2026-10-02", when: "2 et 3 oct.", title: "Village des sciences du numérique « Saveurs savantes »", where: SOPHIA },
      { date: "2026-10-02", when: "Du 2 au 12 oct.", title: "Fête de la science en Région Sud", where: "Région Sud" },
    ],
  },
  {
    title: "Novembre 2026",
    events: [
      { date: "2026-11-07", when: "Sam. 7 nov. · 14h–18h", title: "Samedi spécial Numérique & Industrie", where: SOPHIA },
    ],
  },
  {
    title: "Décembre 2026",
    events: [
      { date: "2026-12-04", when: "Ven. 4 déc. · 18h30–20h", title: "Conférence « Vers l’infini et au-delà ! »", where: "Médiathèque de Saint-Cézaire-sur-Siagne" },
      { date: "2026-12-05", when: "Sam. 5 déc. · 14h–18h", title: "Vivez l’expérience du numérique : spéciale Magie", where: SOPHIA, description: "Dès 7 ans." },
      { date: "2026-12-14", when: "Du 14 au 18 déc.", title: "Stage de 3e", where: "Terra Numerica Sophia & centre Inria", status: "full" },
      { date: "2026-12-18", when: "Ven. 18 déc. · 18h–19h30", title: "Spectacle « Abracadabra, le numérique en scène ! »", where: SOPHIA, description: "Dès 8 ans.\nUn spectacle mêlant magie et informatique." },
    ],
  },
  {
    title: "Janvier 2027",
    events: [
      { date: "2027-01-09", when: "Sam. 9 janv. · 14h–18h", title: "Spéciale Orientation & Numérique", where: SOPHIA },
      { date: "2027-01-11", when: "Du 11 au 15 janv.", title: "Semaine du numérique et des sciences informatiques", where: "Marseille", status: "closed" },
    ],
  },
  {
    title: "Février 2027",
    events: [
      { date: "2027-02-06", when: "Sam. 6 févr. · 14h–18h", title: "Spéciale Citoyenneté & Numérique", where: SOPHIA },
      { date: "2027-02-15", when: "Du 15 au 19 févr.", title: "Stage de 3e", where: SOPHIA },
    ],
  },
  {
    title: "Mars 2027",
    events: [
      { date: "2027-03-06", when: "Sam. 6 mars · 14h–18h", title: "Spéciale « Le numérique au féminin »", where: SOPHIA },
    ],
  },
  {
    title: "Avril 2027",
    events: [
      { date: "2027-04-03", when: "Sam. 3 avr. · 14h–18h", title: "Spéciale Art & Numérique", where: SOPHIA },
      { date: "2027-04-12", when: "Du 12 au 17 avr.", title: "Semaine du numérique Valbonne Sophia Antipolis", where: SOPHIA, seeAlso: "https://terra-numerica.org/" },
      { date: "2027-04-29", when: "29 et 30 avr.", title: "Événement scientifique à Corte", where: "Corte" },
    ],
  },
  {
    title: "Mai 2027",
    events: [{ date: "2027-05-08", when: "Sam. 8 mai · 14h–18h", title: "Spéciale Robotique", where: SOPHIA }],
  },
  {
    title: "Juin 2027",
    events: [
      { date: "2027-06-05", when: "Sam. 5 juin · 14h–18h", title: "Spéciale Numérique & Éducation", where: SOPHIA },
      { date: "2027-06-21", when: "Du 21 au 25 juin", title: "Stage de 2nde", where: SOPHIA },
    ],
  },
  {
    title: "Juillet 2027",
    events: [{ date: "2027-07-03", when: "Sam. 3 juil. · 14h–18h", title: "Spéciale Biodiversité & Numérique", where: SOPHIA }],
  },
  {
    title: "Août 2027",
    events: [{ date: "2027-08-07", when: "Sam. 7 août · 14h–18h", title: "Spéciale « Vive les vacances »", where: SOPHIA }],
  },
];

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const STATUS_LABEL: Record<Exclude<Status, "open">, string> = { full: "Complet", closed: "Inscriptions closes" };

function renderEvent(e: MockEvent, appUrl: string): string {
  const status = e.status ?? "open";
  const details =
    e.description || e.seeAlso
      ? `<details class="tne-event__details"><summary>En savoir plus</summary>` +
        (e.description ? `<p class="tne-event__description">${escape(e.description).replace(/\n/g, "<br>")}</p>` : "") +
        (e.seeAlso ? `<p class="tne-event__see-also"><a href="${escape(e.seeAlso)}" target="_blank" rel="noopener">Plus d'information</a></p>` : "") +
        `</details>`
      : "";
  const registration =
    status === "open"
      ? `<a class="tne-event__register" href="${escape(appUrl)}" target="_blank" rel="noopener">S'inscrire</a>`
      : `<span class="tne-event__status">${STATUS_LABEL[status]}</span>`;
  return (
    `<li class="tne-event tne-event--${status}" data-status="${status}">` +
    `<h3 class="tne-event__title">${escape(e.title)}</h3>` +
    `<p class="tne-event__when"><time datetime="${e.date}">${escape(e.when)}</time></p>` +
    `<p class="tne-event__where">${escape(e.where)}</p>` +
    details +
    `<p class="tne-event__registration">${registration}</p>` +
    `</li>`
  );
}

export function renderAgenda(today: string, appUrl: string): string {
  const visible = months
    .map((m) => ({ ...m, events: m.events.filter((e) => e.date >= today) }))
    .filter((m) => m.events.length);
  if (!visible.length) {
    return `<div class="tne-agenda"><p class="tne-agenda__empty">Aucun événement n'est programmé actuellement.</p></div>`;
  }
  return (
    `<div class="tne-agenda">` +
    visible
      .map(
        (m) =>
          `<section class="tne-month"><h2 class="tne-month__title">${escape(m.title)}</h2>` +
          `<ul class="tne-month__events">${m.events.map((e) => renderEvent(e, appUrl)).join("")}</ul></section>`,
      )
      .join("") +
    `</div>`
  );
}

type MockSession = { date: string; when: string; status?: Status };

/** Sessions by event slug (docs/sessions-fragment.md). */
const sessions: Record<string, MockSession[]> = {
  "stage-3e": [
    { date: "2026-12-14", when: "Du 14 au 18 déc. 2026", status: "full" },
    { date: "2027-02-15", when: "Du 15 au 19 févr. 2027" },
  ],
  "stage-2nde": [],
};

export function renderSessions(list: MockSession[], today: string, appUrl: string): string {
  const visible = list.filter((s) => s.date >= today);
  if (!visible.length) {
    return `<div class="tne-sessions"><p class="tne-sessions__empty">Aucune session n'est programmée actuellement.</p></div>`;
  }
  const items = visible.map((s) => {
    const status = s.status ?? "open";
    const registration =
      status === "open"
        ? `<a class="tne-session__register" href="${escape(appUrl)}" target="_blank" rel="noopener">S'inscrire</a>`
        : `<span class="tne-session__status">${STATUS_LABEL[status]}</span>`;
    return (
      `<li class="tne-session tne-session--${status}" data-status="${status}">` +
      `<p class="tne-session__when"><time datetime="${s.date}">${escape(s.when)}</time></p>` +
      `<p class="tne-session__registration">${registration}</p>` +
      `</li>`
    );
  });
  return `<div class="tne-sessions"><ul class="tne-sessions__list">${items.join("")}</ul></div>`;
}

type MockSlot = {
  /** Day (YYYY-MM-DD). */
  date: string;
  when: string;
  /** Groups left; 0 = full. */
  groups: number;
  /** Registration deadline (YYYY-MM-DD). */
  deadline: string;
  deadlineLabel: string;
  info?: string;
};

type MockSchoolEvent = { title: string; where: string; when: string; description?: string; slots: MockSlot[] };

type MockSchoolMonth = { title: string; events: MockSchoolEvent[] };

const schoolMonths: MockSchoolMonth[] = [
  {
    title: "Janvier 2027",
    events: [
      {
        title: "Visite de Terra Numerica",
        where: SOPHIA,
        when: "12 et 14 janv.",
        description: "Visite interactive, dès le CM1. Une classe est accueillie en deux groupes.",
        slots: [
          { date: "2027-01-12", when: "Mar. 12 janv. · 9h–12h", groups: 2, deadline: "2027-01-08", deadlineLabel: "8 janvier" },
          { date: "2027-01-14", when: "Jeu. 14 janv. · 9h–12h", groups: 0, deadline: "2027-01-08", deadlineLabel: "8 janvier" },
        ],
      },
    ],
  },
  {
    title: "Mars 2027",
    events: [
      {
        title: "Atelier de robotique",
        where: "Terra Numerica Sophia",
        when: "9 mars",
        slots: [
          { date: "2027-03-09", when: "Mar. 9 mars · 14h–16h", groups: 1, deadline: "2027-03-05", deadlineLabel: "5 mars", info: "Pour les classes de collège." },
        ],
      },
    ],
  },
];

function renderSlot(s: MockSlot, today: string, appUrl: string): string {
  const status: Status = s.groups === 0 ? "full" : s.deadline < today ? "closed" : "open";
  const places =
    status === "open"
      ? `${s.groups} groupe${s.groups > 1 ? "s" : ""} restant${s.groups > 1 ? "s" : ""}`
      : status === "full"
        ? "Complet"
        : "Inscriptions closes";
  return (
    `<li class="tne-slot tne-slot--${status}" data-status="${status}">` +
    `<p class="tne-slot__when"><time datetime="${s.date}">${escape(s.when)}</time></p>` +
    `<p class="tne-slot__places">${places}</p>` +
    (status === "open"
      ? `<p class="tne-slot__deadline">Inscriptions jusqu'au <time datetime="${s.deadline}">${escape(s.deadlineLabel)}</time></p>`
      : "") +
    (s.info ? `<p class="tne-slot__info">${escape(s.info)}</p>` : "") +
    (status === "open"
      ? `<p class="tne-slot__registration"><a class="tne-slot__register" href="${escape(appUrl)}" target="_blank" rel="noopener">S'inscrire</a></p>`
      : "") +
    `</li>`
  );
}

export function renderSchools(today: string, appUrl: string): string {
  const visible = schoolMonths
    .map((m) => ({
      ...m,
      events: m.events
        .map((e) => ({ ...e, slots: e.slots.filter((s) => s.date >= today) }))
        .filter((e) => e.slots.length),
    }))
    .filter((m) => m.events.length);
  if (!visible.length) {
    return `<div class="tne-schools"><p class="tne-schools__empty">Aucun créneau n'est programmé actuellement.</p></div>`;
  }
  const render = (e: MockSchoolEvent & { slots: MockSlot[] }) => {
    const slots = e.slots.map((s) => renderSlot(s, today, appUrl));
    const status = slots.some((s) => s.includes("--open")) ? "open" : slots.some((s) => s.includes("--closed")) ? "closed" : "full";
    return (
      `<li class="tne-event tne-event--${status}" data-status="${status}">` +
      `<h3 class="tne-event__title">${escape(e.title)}</h3>` +
      `<p class="tne-event__when"><time datetime="${e.slots[0].date}">${escape(e.when)}</time></p>` +
      `<p class="tne-event__where">${escape(e.where)}</p>` +
      (e.description
        ? `<details class="tne-event__details"><summary>En savoir plus</summary><p class="tne-event__description">${escape(e.description)}</p></details>`
        : "") +
      `<ul class="tne-event__slots">${slots.join("")}</ul>` +
      `</li>`
    );
  };
  return (
    `<div class="tne-schools">` +
    visible
      .map(
        (m) =>
          `<section class="tne-month"><h2 class="tne-month__title">${escape(m.title)}</h2>` +
          `<ul class="tne-month__events">${m.events.map(render).join("")}</ul></section>`,
      )
      .join("") +
    `</div>`
  );
}

const localIsoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function mockClient(appUrl: string): EventsClient {
  return {
    async fetchFragment(path) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const mode = new URLSearchParams(window.location.search).get("mock-events");
      if (mode === "error") throw new Error("tn-events mock: simulated failure");
      const today = mode === "empty" ? "9999-12-31" : localIsoDate(new Date());
      if (path === fragments.agenda) return renderAgenda(today, appUrl);
      if (path === fragments.schools) return renderSchools(today, appUrl);
      const slug = Object.keys(sessions).find((key) => fragments.sessions(key) === path);
      if (slug) return renderSessions(sessions[slug], today, appUrl);
      throw new Error(`tn-events mock: HTTP 404 for ${path}`);
    },
  };
}

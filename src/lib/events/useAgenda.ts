"use client";

import { useEffect, useState } from "react";
import { DEFAULT_EVENTS_APP_URL, getEventsSetup, loadAgenda } from "./client";

export type AgendaState =
  | { status: "loading"; appUrl: string }
  | { status: "ready"; appUrl: string; html: string }
  | { status: "error"; appUrl: string };

/** Loads the tn-events agenda fragment in the browser. */
export function useAgenda(): AgendaState {
  const [state, setState] = useState<AgendaState>({ status: "loading", appUrl: DEFAULT_EVENTS_APP_URL });

  useEffect(() => {
    let active = true;
    getEventsSetup()
      .then(({ appUrl }) =>
        loadAgenda().then(
          (html) => active && setState({ status: "ready", appUrl, html }),
          () => active && setState({ status: "error", appUrl }),
        ),
      )
      .catch(() => active && setState({ status: "error", appUrl: DEFAULT_EVENTS_APP_URL }));
    return () => {
      active = false;
    };
  }, []);

  return state;
}

/** One event as read from the fragment, through the contract's classes only. */
export type AgendaEvent = {
  title: string;
  /** First day in the month (YYYY-MM-DD), from `time[datetime]`. */
  date: string;
  when: string;
  where: string;
  status: string;
  /** "Complet", "Inscriptions closes"… when registration is not open. */
  statusLabel: string;
  registerUrl?: string;
};

/** Extracts the first `count` distinct events of the fragment (an event spanning months appears once per month). */
export function readUpcoming(html: string, count: number): AgendaEvent[] {
  const template = document.createElement("template");
  template.innerHTML = html;
  const seen = new Set<string>();
  const events: AgendaEvent[] = [];
  for (const li of template.content.querySelectorAll<HTMLElement>(".tne-event")) {
    const text = (selector: string) => li.querySelector(selector)?.textContent?.trim() ?? "";
    const event: AgendaEvent = {
      title: text(".tne-event__title"),
      date: li.querySelector(".tne-event__when time")?.getAttribute("datetime") ?? "",
      when: text(".tne-event__when"),
      where: text(".tne-event__where"),
      status: li.dataset.status ?? "",
      statusLabel: text(".tne-event__status"),
      registerUrl: li.querySelector<HTMLAnchorElement>("a.tne-event__register")?.href,
    };
    const key = `${event.title}\n${event.where}`;
    if (seen.has(key)) continue;
    seen.add(key);
    events.push(event);
    if (events.length === count) break;
  }
  return events;
}

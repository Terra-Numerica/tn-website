/**
 * Access to the HTML fragments of tn-events (contracts in `docs/`).
 *
 * The client is chosen at runtime from `/config.json`:
 * - `eventsBaseUrl` set   → HTTP client calling tn-events;
 * - `eventsBaseUrl` empty → offline mock producing the same markup.
 */

/** Fragment paths, relative to the tn-events base URL. */
export const fragments = {
  /** Agenda of the events open to all (docs/agenda-fragment.md). */
  agenda: "/events/fragments/agenda",
  /** Upcoming sessions of one event (docs/sessions-fragment.md). */
  sessions: (slug: string) => `/events/fragments/sessions/${encodeURIComponent(slug)}`,
};

export interface EventsClient {
  /** Returns the fragment at `path`, as trusted HTML. */
  fetchFragment(path: string): Promise<string>;
}

/** Public tn-events page, used as fallback link when a fragment cannot be shown. */
export const DEFAULT_EVENTS_APP_URL = "https://events.terra-numerica.org/events/";

type SiteConfig = { eventsBaseUrl?: string };

export type EventsSetup = { client: EventsClient; appUrl: string };

function httpClient(baseUrl: string): EventsClient {
  return {
    async fetchFragment(path) {
      // Plain GET without custom header: no CORS preflight, no credentials.
      const res = await fetch(baseUrl + path, { credentials: "omit" });
      if (!res.ok) throw new Error(`tn-events ${path}: HTTP ${res.status}`);
      return res.text();
    },
  };
}

async function setup(): Promise<EventsSetup> {
  const res = await fetch("/config.json", { cache: "no-cache" });
  if (!res.ok) throw new Error(`config.json: HTTP ${res.status}`);
  const config = (await res.json()) as SiteConfig;
  const baseUrl = config.eventsBaseUrl?.trim().replace(/\/+$/, "");
  if (baseUrl) return { client: httpClient(baseUrl), appUrl: `${baseUrl}/events/` };
  const { mockClient } = await import("./mock");
  return { client: mockClient(DEFAULT_EVENTS_APP_URL), appUrl: DEFAULT_EVENTS_APP_URL };
}

let setupPromise: Promise<EventsSetup> | null = null;

export function getEventsSetup(): Promise<EventsSetup> {
  setupPromise ??= setup().catch((err) => {
    setupPromise = null;
    throw err;
  });
  return setupPromise;
}

/** tn-events caches its fragments for 5 minutes: no point fetching them more often. */
const MAX_AGE_MS = 5 * 60 * 1000;
const cache = new Map<string, { at: number; promise: Promise<string> }>();

/** Loads a fragment once for every component of the page that needs it. */
export function loadFragment(path: string): Promise<string> {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at <= MAX_AGE_MS) return hit.promise;
  const promise = getEventsSetup()
    .then(({ client }) => client.fetchFragment(path))
    .catch((err) => {
      cache.delete(path);
      throw err;
    });
  cache.set(path, { at: Date.now(), promise });
  return promise;
}

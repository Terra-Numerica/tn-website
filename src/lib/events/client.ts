/**
 * Access to the tn-events agenda fragment (see `docs/agenda-fragment.md`).
 *
 * The client is chosen at runtime from `/config.json` (no rebuild needed):
 * - `eventsBaseUrl` set   → HTTP client calling tn-events;
 * - `eventsBaseUrl` empty → offline mock producing the same markup.
 */

export interface EventsClient {
  /** Returns the agenda fragment (`div.tne-agenda`), as trusted HTML. */
  fetchAgenda(): Promise<string>;
}

/** Public tn-events page, used as fallback link when the agenda cannot be shown. */
export const DEFAULT_EVENTS_APP_URL = "https://events.terra-numerica.org/events/";

type SiteConfig = { eventsBaseUrl?: string };

export type EventsSetup = { client: EventsClient; appUrl: string };

function httpClient(baseUrl: string): EventsClient {
  return {
    async fetchAgenda() {
      // Plain GET without custom header: no CORS preflight, no credentials.
      const res = await fetch(`${baseUrl}/events/fragments/agenda`, { credentials: "omit" });
      if (!res.ok) throw new Error(`tn-events agenda: HTTP ${res.status}`);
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

/** tn-events caches the fragment for 5 minutes: no point fetching it more often. */
const MAX_AGE_MS = 5 * 60 * 1000;
let cached: { at: number; promise: Promise<string> } | null = null;
let setupPromise: Promise<EventsSetup> | null = null;

export function getEventsSetup(): Promise<EventsSetup> {
  setupPromise ??= setup().catch((err) => {
    setupPromise = null;
    throw err;
  });
  return setupPromise;
}

/** Loads the agenda fragment, shared by every component of the page. */
export function loadAgenda(): Promise<string> {
  if (!cached || Date.now() - cached.at > MAX_AGE_MS) {
    const promise = getEventsSetup()
      .then(({ client }) => client.fetchAgenda())
      .catch((err) => {
        cached = null;
        throw err;
      });
    cached = { at: Date.now(), promise };
  }
  return cached.promise;
}

"use client";

import { useEffect, useState } from "react";
import { getActivitiesClient, type ActivitiesClient } from "./client";

export type Loaded<T> =
  | { status: "loading" }
  | { status: "unavailable" }
  | { status: "error" }
  | { status: "ready"; data: T; client: ActivitiesClient };

/** Loads data from the portal in the browser; `key` identifies the request. */
export function useActivities<T>(key: string, load: (client: ActivitiesClient) => Promise<T>): Loaded<T> {
  const [result, setResult] = useState<{ key: string; state: Loaded<T> } | null>(null);

  useEffect(() => {
    let active = true;
    const done = (state: Loaded<T>) => active && setResult({ key, state });
    getActivitiesClient()
      .then(async (client) => done(client ? { status: "ready", data: await load(client), client } : { status: "unavailable" }))
      .catch(() => done({ status: "error" }));
    return () => {
      active = false;
    };
    // `load` is a new function at every render; `key` says when the request changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return result?.key === key ? result.state : { status: "loading" };
}

/** Whether the site is connected to the portal (false until known). */
export function useCatalogAvailable(): boolean {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    getActivitiesClient().then(
      (client) => setAvailable(client !== null),
      () => {},
    );
  }, []);
  return available;
}

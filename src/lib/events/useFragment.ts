"use client";

import { useEffect, useState } from "react";
import { DEFAULT_EVENTS_APP_URL, getEventsSetup, loadFragment } from "./client";

export type FragmentState =
  | { status: "loading"; appUrl: string }
  | { status: "ready"; appUrl: string; html: string }
  | { status: "error"; appUrl: string };

/** Loads a tn-events fragment in the browser (`appUrl`: tn-events public page, for fallback links). */
export function useFragment(path: string): FragmentState {
  const [state, setState] = useState<FragmentState>({ status: "loading", appUrl: DEFAULT_EVENTS_APP_URL });

  useEffect(() => {
    let active = true;
    getEventsSetup()
      .then(({ appUrl }) =>
        loadFragment(path).then(
          (html) => active && setState({ status: "ready", appUrl, html }),
          () => active && setState({ status: "error", appUrl }),
        ),
      )
      .catch(() => active && setState({ status: "error", appUrl: DEFAULT_EVENTS_APP_URL }));
    return () => {
      active = false;
    };
  }, [path]);

  return state;
}

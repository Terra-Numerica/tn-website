"use client";

import { useEffect, useState } from "react";
import { DEFAULT_EVENTS_APP_URL, getEventsSetup } from "@/lib/events/client";
import { Button } from "./ui/Button";

/** Leads to the public page of tn-events, whose address comes from config.json. */
export function BookingButton() {
  const [appUrl, setAppUrl] = useState(DEFAULT_EVENTS_APP_URL);

  useEffect(() => {
    let active = true;
    getEventsSetup().then(
      (setup) => active && setAppUrl(setup.appUrl),
      () => {}, // The official address stays.
    );
    return () => {
      active = false;
    };
  }, []);

  return <Button href={appUrl}>Réserver en ligne</Button>;
}

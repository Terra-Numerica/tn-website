"use client";

import { SEARCH_PATH } from "@/lib/activities/criteria";
import { useCatalogAvailable } from "@/lib/activities/useActivities";
import { Button } from "./ui/Button";

/** Leads to the search of the activities; shown only when the site is connected to the portal. */
export function CatalogSearchLink({ className }: { className?: string }) {
  const available = useCatalogAvailable();
  if (!available) return null;
  return (
    <div className={className}>
      <Button href={SEARCH_PATH} variant="outline">
        Rechercher dans le catalogue
      </Button>
    </div>
  );
}

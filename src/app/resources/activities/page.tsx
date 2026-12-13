import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivityList } from "@/components/ActivityList";

export const metadata: Metadata = {
  title: "Activités",
  description: "Les activités Terra Numerica par thématique.",
};

export default function Activities() {
  return (
    <Suspense>
      <ActivityList />
    </Suspense>
  );
}

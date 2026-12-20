import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivitySearch } from "@/components/ActivitySearch";

export const metadata: Metadata = {
  title: "Rechercher une activité",
  description: "Rechercher parmi les activités Terra Numerica par mot-clé, type d’activité ou niveau de la classe.",
};

export default function Search() {
  return (
    <Suspense>
      <ActivitySearch />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivitySheet } from "@/components/ActivitySheet";

export const metadata: Metadata = {
  title: "Fiche d’activité",
};

export default function Sheet() {
  return (
    <Suspense>
      <ActivitySheet />
    </Suspense>
  );
}

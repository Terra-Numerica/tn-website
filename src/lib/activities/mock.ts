/**
 * Offline stand-in for the portal, with invented activities, for development
 * (`NEXT_PUBLIC_ACTIVITIES_API_URL=mock`). Whatever the theme, the same list is
 * returned. Test the other states with `&mock=error` or `&mock=empty` in the URL.
 */
import { PAGE_SIZE, type ActivitiesClient } from "./client";
import { OPERATIONAL } from "./types";
import type { ActivityDetail } from "./types";

const names = [
  "Le trésor des pirates",
  "Messages secrets",
  "La machine à trier",
  "Le robot facteur",
  "Pavages à manipuler",
  "Le jeu de la bête",
  "Cerveau et neurones",
  "Voyage d’un paquet",
  "Le mur de César",
  "Grille de Polybe",
  "Tours de Hanoï",
  "Qui est-ce ?",
];

const activities: ActivityDetail[] = names.map((name, i) => ({
  id: `00000000-0000-0000-0000-${String(i + 1).padStart(12, "0")}`,
  name,
  // The fourth one is still being prepared.
  is_variant: i === 5,
  status: i === 3 ? { code: 3, label: "à valider" } : { code: OPERATIONAL, label: "opérationnel" },
  short_description: "Activité fictive : une description courte, telle que la saisit la personne qui propose l’atelier.",
  type: i % 3 === 2 ? { name: "demonstrator", label: "Démonstrateur" } : { name: "workshop", label: "Atelier" },
  levels: [{ label: "Cycle 3" }, { label: "Collège" }],
  long_description:
    "Texte **fictif** servant à la mise au point de la fiche.\n\n# Objectifs\n\n- Observer\n- Formuler une hypothèse\n- La mettre à l’épreuve\n\n## Déroulement\n\n1. Présenter le défi\n2. Laisser les participants chercher\n3. Mettre en commun",
  provider: { name: "Terra Numerica Sophia" },
  related_subjects: ["Mathématiques", "Technologie"],
  variant_of: i === 5 ? { uuid: "00000000-0000-0000-0000-000000000001", name: names[0] } : null,
  addit_info: {
    duration: "PT1H30M",
    deployment_duration: "PT15M",
    group_size_max: 16,
    minimal_free_space: 20,
    dependencies: ["Tables", "Écran"],
    no_screen: i % 2 === 0,
    comments: "**Matériel mis à disposition**\n\n- Une table par groupe\n\nPrévoir deux animateurs au-delà de douze participants.",
  },
  illustrations: [
    { legend: "Le matériel", url: "/brand/logo.svg" },
    { legend: "En séance", url: "/brand/logo.svg" },
  ],
  attachments: [{ title: "Fiche d’animation (PDF)", url: "/brand/logo.svg", restricted: false }],
  see_also_links: [{ title: "Terra Numerica", url: "https://terra-numerica.org/" }],
}));

function state() {
  const value = new URLSearchParams(window.location.search).get("mock");
  if (value === "error") throw new Error("mock failure");
  return value;
}

export const mockClient: ActivitiesClient = {
  async search(_keywords, page) {
    const all = state() === "empty" ? [] : activities;
    return { activities: all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total_count: all.length };
  },
  async find(criteria, page) {
    const text = criteria.text.toLowerCase();
    const all =
      state() === "empty"
        ? []
        : activities.filter(
            (a) =>
              (a.status.code === OPERATIONAL || criteria.preparing) &&
              (!text || a.name.toLowerCase().includes(text)) &&
              (criteria.types.length === 0 || criteria.types.includes(a.type.name)),
          );
    return { activities: all.slice((page - 1) * criteria.pageSize, page * criteria.pageSize), total_count: all.length };
  },
  async filters() {
    return {
      types: [
        { query_arg: "workshop", label: "Atelier" },
        { query_arg: "demonstrator", label: "Démonstrateur" },
        { query_arg: "conference", label: "Conférence" },
      ],
      levels: ["mat", "cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "2de", "1re", "tle", "sup", "any"].map((query_arg) => ({
        query_arg,
        label: query_arg === "any" ? "tout niveau" : query_arg.toUpperCase(),
      })),
    };
  },
  async get(id) {
    state();
    const found = activities.find((a) => a.id === id);
    if (!found) throw new Error("unknown activity");
    return found;
  },
  mediaUrl: (path) => path,
};

/** Simple pages, read from content/pages.yml and validated at build time. */
import pagesData from "@content/pages.yml";
import { link, list, load, object, optional, text, youtubeId } from "@/lib/schema";

const page = object({
  eyebrow: text,
  title: text,
  intro: text,
  actions: optional(list(object({ label: text, href: link }))),
  video: optional(object({ id: youtubeId, title: text })),
  sections: list(
    object({
      title: optional(text),
      paragraphs: optional(list(text)),
      items: optional(list(text)),
      images: optional(list(object({ src: link, alt: text }))),
      videos: optional(list(object({ id: youtubeId, title: text }))),
    }),
    { min: 1 },
  ),
});

export const { pages } = load(
  "pages.yml",
  pagesData,
  object({
    pages: object({
      galejadeManual: page,
      scienceTourBooklet: page,
      makersTrophy: page,
      nsiWeekMarseille: page,
      elementaryProgramme: page,
      elementaryProgrammeVsa: page,
      scienceTour: page,
      year10Internships: page,
      year9Internships: page,
    }),
  }),
);

export type ContentPageData = ReturnType<typeof page>;

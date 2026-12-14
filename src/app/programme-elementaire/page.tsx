import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

// Address of the former site, already given out: keep it.
export const metadata = contentMetadata(pages.elementaryProgramme);

export default function ElementaryProgramme() {
  return <ContentPage {...pages.elementaryProgramme} />;
}

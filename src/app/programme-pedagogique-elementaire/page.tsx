import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

// Address of the former site, already given out: keep it.
export const metadata = contentMetadata(pages.elementaryProgrammeVsa);

export default function ElementaryProgrammeVsa() {
  return <ContentPage {...pages.elementaryProgrammeVsa} />;
}

import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

// Address of the former site, already given out: keep it.
export const metadata = contentMetadata(pages.scienceTour);

export default function ScienceTour() {
  return <ContentPage {...pages.scienceTour} />;
}

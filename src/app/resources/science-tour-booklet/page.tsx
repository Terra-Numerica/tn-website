import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

export const metadata = contentMetadata(pages.scienceTourBooklet);

export default function ScienceTourBooklet() {
  return <ContentPage {...pages.scienceTourBooklet} />;
}

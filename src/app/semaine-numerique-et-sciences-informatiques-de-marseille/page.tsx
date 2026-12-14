// Same address as on the former website, where it was widely shared.
import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

export const metadata = contentMetadata(pages.nsiWeekMarseille);

export default function NsiWeekMarseille() {
  return <ContentPage {...pages.nsiWeekMarseille} />;
}

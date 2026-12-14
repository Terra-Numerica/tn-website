import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

export const metadata = contentMetadata(pages.makersTrophy);

export default function MakersTrophy() {
  return <ContentPage {...pages.makersTrophy} />;
}

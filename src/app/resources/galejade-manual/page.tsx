import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

export const metadata = contentMetadata(pages.galejadeManual);

export default function GalejadeManual() {
  return <ContentPage {...pages.galejadeManual} />;
}

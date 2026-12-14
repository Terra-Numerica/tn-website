import { ContentPage, contentMetadata } from "@/components/ContentPage";
import { pages } from "@/content/pages";

// Address of the former site, already given out: keep it.
export const metadata = contentMetadata(pages.year9Internships);

export default function Year9Internships() {
  return <ContentPage {...pages.year9Internships} />;
}

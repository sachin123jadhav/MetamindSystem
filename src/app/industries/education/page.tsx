import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("education");

export default function Page() {
  return <IndustryPage slug="education" />;
}

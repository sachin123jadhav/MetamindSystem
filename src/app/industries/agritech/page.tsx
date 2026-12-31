import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("agritech");

export default function Page() {
  return <IndustryPage slug="agritech" />;
}

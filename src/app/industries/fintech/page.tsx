import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("fintech");

export default function Page() {
  return <IndustryPage slug="fintech" />;
}

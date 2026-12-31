import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("government");

export default function Page() {
  return <IndustryPage slug="government" />;
}

import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("healthcare");

export default function Page() {
  return <IndustryPage slug="healthcare" />;
}

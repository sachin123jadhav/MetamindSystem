import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("manufacturing");

export default function Page() {
  return <IndustryPage slug="manufacturing" />;
}

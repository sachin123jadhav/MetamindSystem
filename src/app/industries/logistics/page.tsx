import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("logistics");

export default function Page() {
  return <IndustryPage slug="logistics" />;
}

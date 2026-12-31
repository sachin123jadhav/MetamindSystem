import { IndustryPage, industryMetadata } from "@/components/industry-page";

export const metadata = industryMetadata("cybersecurity");

export default function Page() {
  return <IndustryPage slug="cybersecurity" />;
}

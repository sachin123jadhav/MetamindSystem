import { ServicePage } from "@/components/inner-pages";
import { servicePages, pageMetadata } from "@/content/pages";

const page = servicePages.aiMachineLearning;

export const metadata = pageMetadata(page);

export default function Page() {
  return <ServicePage page={page} />;
}

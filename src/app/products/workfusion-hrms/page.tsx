import { ProductPage } from "@/components/inner-pages";
import { productPages, pageMetadata } from "@/content/pages";

const page = productPages.hrms;

export const metadata = pageMetadata(page);

export default function Page() {
  return <ProductPage page={page} />;
}

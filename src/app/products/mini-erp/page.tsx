import { ProductPage } from "@/components/inner-pages";
import { productPages, pageMetadata } from "@/content/pages";

const page = productPages.miniErp;

export const metadata = pageMetadata(page);

export default function Page() {
  return <ProductPage page={page} />;
}

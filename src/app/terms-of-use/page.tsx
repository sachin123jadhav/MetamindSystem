import type { Metadata } from "next";
import { LegalPage } from "@/components/inner-pages";

// Placeholder body: keep it out of search results until the legal text is in.
export const metadata: Metadata = { title: "Terms of Use | Metamind Systems", robots: { index: false } };

export default function Page() {
  return <LegalPage title="Terms of Use" />;
}

import type { Metadata, Viewport } from "next";
import { MotionToggle } from "@/components/ai-motion";
import { AskAiLauncher } from "@/components/ask-ai-launcher";
import { BackToTop } from "@/components/back-to-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { showDraftContent } from "@/lib/flags";
import { inter, montserrat, nunito, playfair, rajdhani } from "./fonts";
import "./globals.css";

/** Fallback title; every page sets its own title and description. */
export const metadata: Metadata = {
  title: "Metamind Systems",
  robots: showDraftContent ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#060a22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${rajdhani.variable} ${montserrat.variable} ${nunito.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only z-[60] rounded-full bg-white px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
        <MotionToggle />
        <BackToTop raised={showDraftContent} />
        {showDraftContent && <AskAiLauncher />}
      </body>
    </html>
  );
}

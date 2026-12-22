import type { Metadata, Viewport } from "next";
import { inter, montserrat, nunito, playfair, rajdhani } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Metamind Systems | AI-Powered Products & Custom Solutions",
  description:
    "Metamind Systems Pvt. Ltd. is an IT company building AI-powered products and custom solutions that help businesses work smarter.",
  robots: process.env.NEXT_PUBLIC_SHOW_DRAFT_CONTENT === "1" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#060a22",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${montserrat.variable} ${nunito.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

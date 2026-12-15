import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

// Open-source geometric sans, self-hosted by next/font.
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Storefront",
  description: "An online store.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jost.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

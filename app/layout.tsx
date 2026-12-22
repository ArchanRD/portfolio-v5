import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { initializeTheme } from "@/content/theme";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://archan.dev"),
  title: "Archan Dhrangadharia",
  description:
    "Software engineer in Vadodara, India, building full-stack platforms, product search, and AI assistants.",
  openGraph: { title: "Archan Dhrangadharia", description: "Software engineer. Projects, experience and contact.", url: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
        <script async src="https://c.thumpboard.com/p.js" data-key="pk_a6be18721e2dd73d4484a16be1" />
      </head>
      <body>{children}</body>
    </html>
  );
}

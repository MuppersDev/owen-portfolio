import type { Metadata } from "next";
import { Newsreader, Sora } from "next/font/google";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import SiteLayout from "@/components/layout/SiteLayout";
import PageTransition from "@/components/layout/PageTransition";

const display = Newsreader({
  variable: "--font-disp",
  subsets: ["latin"],
});

const body = Sora({
  variable: "--font-body",
  subsets: ["latin"],
});

const description =
  "Portfolio of Owen Battis: marketing, data analysis, business operations and AI-assisted projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://owenbattis.vercel.app"),
  title: {
    default: "Owen Battis | Marketing, data and AI projects",
    template: "%s | Owen Battis",
  },
  description,
  openGraph: {
    title: "Owen Battis | Marketing, data and AI projects",
    description,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <SiteLayout>
          <PageTransition>{children}</PageTransition>
        </SiteLayout>
        <Analytics />
      </body>
    </html>
  );
}

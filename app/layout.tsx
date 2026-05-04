import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { businessInfo, seoDescription, seoKeywords, seoTitle } from "@/data/business";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: seoTitle,
    template: `%s | ${businessInfo.name}`,
  },
  description: seoDescription,
  keywords: [...seoKeywords],
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col pb-28 antialiased md:pb-0">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}

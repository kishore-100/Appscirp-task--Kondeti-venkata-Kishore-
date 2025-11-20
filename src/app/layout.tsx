import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://design-task-plp-demo.com"),
  title: "Motta Muse | Discover Our Products",
  description:
    "Browse the Motta Muse curated collection of artisan bags, footwear and playful gifts crafted with natural materials.",
  keywords: [
    "product listing",
    "artisan bags",
    "handmade accessories",
    "design task",
  ],
  openGraph: {
    title: "Motta Muse | Discover Our Products",
    description:
      "Thoughtfully designed product listing experience with filters, badges and editorial storytelling.",
    url: "https://design-task-plp-demo.com",
    siteName: "Motta Muse",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Motta Muse | Discover Our Products",
    description:
      "Premium SSR powered product listing page built with Next.js.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} site-body`}>
        {children}
      </body>
    </html>
  );
}

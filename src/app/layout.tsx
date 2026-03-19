import type { Metadata, Viewport } from "next";
import { Raleway, Inter } from "next/font/google";
import "./globals.css";
import { photographer } from "@/data/photographer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const raleway = Raleway({
  subsets: ["latin", "latin-ext"],
  variable: "--font-raleway",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: photographer.seo.title,
  description: photographer.seo.description,
  keywords: photographer.seo.keywords,
  authors: [{ name: photographer.name }],
  openGraph: {
    title: photographer.seo.title,
    description: photographer.seo.description,
    url: photographer.siteUrl,
    siteName: photographer.name,
    locale: "cs_CZ",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${raleway.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-bg text-text-primary min-h-[100dvh] overscroll-none">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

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
  title: {
    default: "Šablona webu pro fotografa – Jana Nováková | Veltio",
    template: "%s | Šablona webu pro fotografa od Veltia",
  },
  description: photographer.seo.description,
  keywords: photographer.seo.keywords,
  authors: [{ name: photographer.name }],
  openGraph: {
    title: "Šablona webu pro fotografa – Jana Nováková | Veltio",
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
      <body className="pt-14 sm:pt-10 font-body antialiased bg-bg text-text-primary min-h-[100dvh] overscroll-none">
        <aside aria-label="Webová šablona Veltio" className="fixed inset-x-0 top-0 z-30 flex h-14 shrink-0 items-center justify-center gap-3 bg-zinc-950 px-3 font-sans text-xs leading-tight text-white sm:h-10 sm:gap-5 sm:text-sm">
          <span>Ukázka webu pro fotografa od Veltia</span>
          <a href="https://www.veltio.cz/kontakt?sablona=fotograf" className="shrink-0 font-semibold text-white underline underline-offset-4">
            Chci podobný web
          </a>
        </aside>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

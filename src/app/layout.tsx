import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { BookingModal } from "@/components/BookingModal";
import { FloatingBook } from "@/components/FloatingBook";
import { ScrollEffects } from "@/components/ScrollEffects";
import { InfoModal } from "@/components/InfoModal";
import { CookieBanner } from "@/components/Consent";
import { site } from "@/data/site";
import { siteGraph } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nina Beautyclub | Beauty en Wellness salon in Wijchen",
    template: "%s | Nina Beautyclub Wijchen",
  },
  description:
    "Beauty en wellness salon in Wijchen: Japanese head spa, wenkbrauwen, wimpers, nagels, waxen en kriebelmassage. Boek online. Gratis parkeren.",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: site.name,
    url: site.url,
    title: "Nina Beautyclub | Beauty en Wellness salon in Wijchen",
    description: "Laat je verwennen bij Nina Beautyclub in Wijchen waar jouw behoefte voorop staat. Boost jouw natuurlijke schoonheid!",
    images: [{ url: "/images/hero.jpg", width: 1800, height: 1200, alt: "De salon van Nina Beautyclub in Wijchen" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = {
  themeColor: "#a09785",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl">
      <head>
        {/* Melodrama (kopjes) van Fontshare, zoals op de huidige site */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=melodrama@300,400,500,700&display=swap" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBar />
        <BookingModal />
        <ScrollEffects />
        <FloatingBook />
        <InfoModal />
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph()) }}
        />
      </body>
    </html>
  );
}

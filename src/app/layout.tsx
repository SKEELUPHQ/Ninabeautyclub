import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { BookingModal } from "@/components/BookingModal";
import { ScrollEffects } from "@/components/ScrollEffects";
import { InfoModal } from "@/components/InfoModal";
import { CookieBanner } from "@/components/Consent";
import { hours, site } from "@/data/site";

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
  },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = {
  themeColor: "#a09785",
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: site.name,
  url: site.url,
  telephone: "+31680227536",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressCountry: "NL",
  },
  openingHoursSpecification: hours.flatMap((h, i) =>
    h.open ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: dayNames[i], opens: h.open[0], closes: h.open[1] }] : [],
  ),
  sameAs: [site.social.instagram, site.social.tiktok],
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
        <InfoModal />
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

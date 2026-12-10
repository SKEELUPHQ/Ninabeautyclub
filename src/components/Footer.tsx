import Link from "next/link";
import { CookieSettingsButton } from "@/components/Consent";
import { HoursTable } from "./HoursTable";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

const diensten = ["Japanese head spa", "Wenkbrauwen", "Lash lift / verven", "Waxen", "Wimperextensions", "Nagels", "Kriebelmassage"];

const icons = {
  facebook: "M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z",
  instagram: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 1.8A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9zM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 1.8a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zm4.9-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z",
  tiktok: "M16.6 3h-3.2v12.3a2.5 2.5 0 1 1-2.5-2.5c.3 0 .5 0 .8.1V9.6a5.7 5.7 0 1 0 4.9 5.7V9.2a6.4 6.4 0 0 0 3.7 1.2V7.2a3.8 3.8 0 0 1-3.7-4.2z",
} as const;

const socials = [
  { name: "Facebook", href: site.social.facebook, d: icons.facebook },
  { name: "Instagram", href: site.social.instagram, d: icons.instagram },
  { name: "TikTok", href: site.social.tiktok, d: icons.tiktok },
];

/** Footer zoals de huidige site: lichtgrijs (#dcdad9) met gebogen bovenrand, tekst #4e4842 en taupe koppen. */
export function Footer() {
  return (
    <footer id="contact" className="relative mt-24 bg-[#dcdad9] pb-28 pt-24 text-[#4e4842] md:pb-12">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 -translate-y-[calc(100%-1px)] overflow-hidden">
        <div className="absolute inset-x-[-10%] top-0 h-[400%] rounded-[50%] bg-[#dcdad9]" />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal delay={0}>
          <div
            role="img"
            aria-label="Nina Beautyclub"
            className="h-[4.2rem] w-44 bg-taupe"
            style={{ WebkitMask: "url(/images/logo-nina.svg) left center / contain no-repeat", mask: "url(/images/logo-nina.svg) left center / contain no-repeat" }}
          />
          <address className="mt-5 not-italic leading-relaxed">
            {site.address.street}
            <br />
            {site.address.postalCode.replace(/ /g, " ")} {site.address.city}
            <br />
            <a className="link-slide" href={site.phone.href}>
              {site.phone.label}
            </a>
            <br />
            <a className="link-slide" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </address>
        </Reveal>
        <Reveal delay={120}>
          <p className="font-display text-3xl font-bold text-taupe">Diensten</p>
          <ul className="mt-2">
            {diensten.map((d) => (
              <li key={d} className="w-fit transition-transform duration-300 hover:translate-x-1.5 hover:text-ink">
                {d}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={240}>
          <p className="font-display text-3xl font-bold text-taupe">Openingstijden</p>
          <HoursTable className="mt-2 max-w-xs" />
          <p className="mt-8 font-display text-2xl text-taupe">Volg ons op</p>
          <ul className="mt-3 flex gap-4">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  rel="noopener"
                  aria-label={s.name}
                  className="grid h-10 w-10 place-items-center rounded-full text-[#4e4842] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-taupe-deep hover:shadow-md"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d={s.d} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-between gap-2 px-5 text-sm">
        <p>
          <a className="link-slide link-gold" href="https://skeelup.com/nl/website-laten-maken/wijchen" rel="noopener">
            Webdesign
          </a>
          ,{" "}
          <a className="link-slide link-gold" href="https://skeelup.com/nl/seo" rel="noopener">
            SEO
          </a>{" "}
          &amp;{" "}
          <a className="link-slide link-gold" href="https://skeelup.com/nl/geo-optimalisatie" rel="noopener">
            GEO
          </a>{" "}
          by{" "}
          <a className="link-slide link-gold" href="https://skeelup.com/nl" rel="noopener">
            SKEELUP
          </a>
          .
        </p>
        <p className="flex gap-4">
          <Link className="link-slide" href="/algemene-voorwaarden/">
            Algemene voorwaarden
          </Link>
          <CookieSettingsButton className="link-slide" />
        </p>
      </div>
    </footer>
  );
}

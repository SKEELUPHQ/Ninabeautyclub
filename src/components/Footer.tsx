import Link from "next/link";
import { CookieSettingsButton } from "@/components/Consent";
import { HoursTable } from "./HoursTable";
import { site } from "@/data/site";

const diensten = ["Japanese head spa", "Wenkbrauwen", "Lash lift / verven", "Waxen", "Wimperextensions", "Nagels", "Kriebelmassage"];

export function Footer() {
  return (
    <footer className="bg-taupe pb-28 pt-14 text-ink md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr_0.8fr]">
        <div>
          <p className="font-display text-2xl font-light text-white">Nina Beautyclub</p>
          <address className="mt-3 not-italic">
            {site.address.street}
            <br />
            {site.address.postalCode}
            <br />
            {site.address.city}
          </address>
          <p className="mt-3">
            <a className="link-slide" href={site.phone.href}>
              {site.phone.label}
            </a>
            <br />
            <a className="link-slide" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-white">Diensten</p>
          <ul className="mt-3">
            {diensten.map((d) => (
              <li key={d} className="w-fit transition-transform duration-300 hover:translate-x-1.5 hover:text-white">{d}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-white">Openingstijden</p>
          <HoursTable className="mt-3" />
        </div>
        <div>
          <p className="font-display text-xl font-light text-white">Volg ons op</p>
          <ul className="mt-3">
            <li>
              <a className="link-slide" href={site.social.instagram} rel="noopener">
                Instagram
              </a>
            </li>
            <li>
              <a className="link-slide" href={site.social.tiktok} rel="noopener">
                TikTok
              </a>
            </li>
            <li>
              <a className="link-slide" href={site.whatsapp.href} rel="noopener">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-ink/20 px-5 pt-6 text-sm">
        <p>
          Webdesign, SEO &amp; GEO by{" "}
          <a className="link-slide" href="https://skeelup.com" rel="noopener">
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

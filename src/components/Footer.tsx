import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-14 text-paper/80 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-paper">{site.name}</p>
          <address className="mt-3 not-italic">
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </address>
        </div>
        <div>
          <p className="font-semibold text-paper">Contact</p>
          <ul className="mt-3 space-y-1">
            <li>
              <a className="hover:text-gold-soft" href={site.phone.href}>
                {site.phone.label}
              </a>
            </li>
            <li>
              <a className="hover:text-gold-soft" href={site.whatsapp.href}>
                WhatsApp {site.whatsapp.label}
              </a>
            </li>
            <li>
              <a className="hover:text-gold-soft" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-paper">Meer</p>
          <ul className="mt-3 space-y-1">
            <li>
              <Link className="hover:text-gold-soft" href="/prijslijst/">
                Prijslijst
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold-soft" href="/algemene-voorwaarden/">
                Algemene voorwaarden
              </Link>
            </li>
            <li>
              <a className="hover:text-gold-soft" href={site.social.instagram} rel="noopener">
                Instagram
              </a>
            </li>
            <li>
              <a className="hover:text-gold-soft" href={site.social.tiktok} rel="noopener">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-paper/10 px-5 pt-6 text-sm text-paper/60">
        <p>
          © {new Date().getFullYear()} {site.name} · KvK {site.kvk}
        </p>
        <p>
          Webdesign, SEO en GEO door{" "}
          <a className="underline hover:text-gold-soft" href="https://skeelup.com" rel="noopener">
            SKEELUP
          </a>
        </p>
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { TRAVEL_STYLE_SLUGS } from "@/lib/travel-styles";

export default function Footer() {
  const tFooter = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "fr" ? "en" : "fr";

  return (
    <footer className="border-t border-line bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.webp"
                alt="Fadimar Tours"
                width={136}
                height={92}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              {tFooter("tagline")}
            </p>
            <div className="mt-5">
              <Link
                href={pathname}
                locale={nextLocale}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-sand/70 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-gold-500 hover:bg-sand"
              >
                <Globe className="h-3.5 w-3.5 text-gold-600" />
                <span>{tNav("switchLang")}</span>
              </Link>
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-caps text-xs font-semibold tracking-[0.18em] text-gold-700 uppercase">
                {tFooter("colExplore")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                <li>
                  <Link href="/egypt-tours-packages" className="hover:text-brand-600">
                    {tNav("packages")}
                  </Link>
                </li>
                <li>
                  <Link href="/luxury-nile-cruises" className="hover:text-brand-600">
                    {tNav("cruises")}
                  </Link>
                </li>
                <li>
                  <Link href="/multi-day-experience" className="hover:text-brand-600">
                    {tNav("multiDay")}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-caps text-xs font-semibold tracking-[0.18em] text-gold-700 uppercase">
                {tFooter("colStyles")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                <li>
                  <Link href={TRAVEL_STYLE_SLUGS.private} className="hover:text-brand-600">
                    {tNav("privateTours")}
                  </Link>
                </li>
                <li>
                  <Link href={TRAVEL_STYLE_SLUGS.senior} className="hover:text-brand-600">
                    {tNav("seniorTours")}
                  </Link>
                </li>
                <li>
                  <Link href={TRAVEL_STYLE_SLUGS.solo} className="hover:text-brand-600">
                    {tNav("soloTours")}
                  </Link>
                </li>
                <li>
                  <Link href={TRAVEL_STYLE_SLUGS.honeymoon} className="hover:text-brand-600">
                    {tNav("honeymoonTours")}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-caps text-xs font-semibold tracking-[0.18em] text-gold-700 uppercase">
                {tFooter("colCompany")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                <li>
                  <Link href="/about-us/our-story" className="hover:text-brand-600">
                    {tNav("ourStory")}
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/why-travel-with-fadimar" className="hover:text-brand-600">
                    {tNav("whyFadimar")}
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/contact-us" className="hover:text-brand-600">
                    {tNav("contactUs")}
                  </Link>
                </li>
                <li>
                  <Link href="/egypt-travel-guide" className="hover:text-brand-600">
                    {tNav("travelGuide")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row">
          <p>© 2026 {tFooter("rights")}</p>
          <p>{tFooter("crafted")}</p>
        </div>
      </div>
    </footer>
  );
}

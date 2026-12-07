"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, ChevronDown, Globe } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { TRAVEL_STYLE_SLUGS } from "@/lib/travel-styles";

export default function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "fr" ? "en" : "fr";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"styles" | "about" | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<"styles" | "about" | null>("styles");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isLightHeader = scrolled || mobileOpen;

  const linkClass = (active: boolean) => {
    if (isLightHeader) {
      return active
        ? "text-brand-600 font-semibold"
        : "text-ink/85 hover:text-brand-600";
    }
    return active
      ? "text-gold-300 font-semibold"
      : "text-cream/90 hover:text-gold-300";
  };

  const rowMotion = (openDelayClass: string) =>
    `transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
      mobileOpen
        ? `translate-y-0 opacity-100 ${openDelayClass}`
        : "-translate-y-3 opacity-0 delay-0"
    }`;

  return (
    <>
      {/* Slow Cinematic Backdrop Dim Behind Open Mobile Drawer */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-[3px] transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLightHeader ? "py-2.5" : "py-4"
        }`}
      >
        {/* Base Dark Gradient Layer (visible when transparent over Hero) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-transparent transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isLightHeader ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Smoothly Cross-Fading Cream Layer (for scroll & open mobile menu) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 border-b border-line bg-cream/98 shadow-[0_14px_40px_rgba(10,34,47,0.1)] backdrop-blur-xl transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isLightHeader ? "opacity-100" : "opacity-0 delay-100"
          }`}
        />

        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Logo with Smooth Light/Dark Cross-Fade */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="relative flex h-11 w-[74px] shrink-0 items-center focus:outline-none sm:h-12 sm:w-[82px]"
            aria-label="Fadimar Tours"
          >
            <Image
              src="/images/logo-light.webp"
              alt="Fadimar Tours"
              width={118}
              height={80}
              priority
              className={`absolute inset-0 h-full w-auto object-contain transition-opacity duration-500 ${
                isLightHeader ? "opacity-0" : "opacity-100"
              }`}
            />
            <Image
              src="/images/logo.webp"
              alt="Fadimar Tours"
              width={118}
              height={80}
              priority
              className={`absolute inset-0 h-full w-auto object-contain transition-opacity duration-500 ${
                isLightHeader ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>

          {/* Desktop Sitemap Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 text-[14px] font-medium lg:flex xl:gap-6"
          >
            <Link
              href="/egypt-tours-packages"
              className={`transition-colors ${linkClass(pathname === "/egypt-tours-packages")}`}
            >
              {t("packages")}
            </Link>

            <Link
              href="/luxury-nile-cruises"
              className={`transition-colors ${linkClass(pathname === "/luxury-nile-cruises")}`}
            >
              {t("cruises")}
            </Link>

            {/* Travel Styles Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("styles")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/travel-styles"
                className={`inline-flex items-center gap-1 transition-colors ${linkClass(
                  pathname.startsWith("/travel-styles")
                )}`}
              >
                <span>{t("travelStyles")}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>

              <div
                className={`absolute top-full start-0 pt-2.5 transition-all duration-200 ${
                  openDropdown === "styles"
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <div className="w-56 rounded-2xl border border-line bg-cream/98 p-2 text-ink shadow-[0_18px_40px_rgba(10,34,47,0.16)] backdrop-blur-md">
                  {(
                    [
                      ["private", t("privateTours")],
                      ["senior", t("seniorTours")],
                      ["solo", t("soloTours")],
                      ["honeymoon", t("honeymoonTours")],
                    ] as const
                  ).map(([key, label]) => (
                    <Link
                      key={key}
                      href={TRAVEL_STYLE_SLUGS[key]}
                      onClick={() => setOpenDropdown(null)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-start text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                        pathname === TRAVEL_STYLE_SLUGS[key]
                          ? "bg-sand text-brand-600"
                          : "text-ink"
                      }`}
                    >
                      <span>{label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500/70" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/multi-day-experience"
              className={`transition-colors ${linkClass(pathname === "/multi-day-experience")}`}
            >
              {t("multiDay")}
            </Link>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("about")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/about-us/our-story"
                className={`inline-flex items-center gap-1 transition-colors ${linkClass(
                  pathname.startsWith("/about-us")
                )}`}
              >
                <span>{t("aboutUs")}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>

              <div
                className={`absolute top-full start-0 pt-2.5 transition-all duration-200 ${
                  openDropdown === "about"
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <div className="w-56 rounded-2xl border border-line bg-cream/98 p-2 text-ink shadow-[0_18px_40px_rgba(10,34,47,0.16)] backdrop-blur-md">
                  <Link
                    href="/about-us/our-story"
                    onClick={() => setOpenDropdown(null)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                      pathname === "/about-us/our-story" ? "bg-sand text-brand-600" : "text-ink"
                    }`}
                  >
                    {t("ourStory")}
                  </Link>
                  <Link
                    href="/about-us/why-travel-with-fadimar"
                    onClick={() => setOpenDropdown(null)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                      pathname === "/about-us/why-travel-with-fadimar"
                        ? "bg-sand text-brand-600"
                        : "text-ink"
                    }`}
                  >
                    {t("whyFadimar")}
                  </Link>
                  <Link
                    href="/about-us/contact-us"
                    onClick={() => setOpenDropdown(null)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                      pathname === "/about-us/contact-us" ? "bg-sand text-brand-600" : "text-ink"
                    }`}
                  >
                    {t("contactUs")}
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/egypt-travel-guide"
              className={`transition-colors ${linkClass(pathname === "/egypt-travel-guide")}`}
            >
              {t("travelGuide")}
            </Link>
          </nav>

          {/* Actions: Language Switcher + Slow Luxury Menu/X Morph Button */}
          <div className="flex items-center gap-2.5">
            <Link
              href={pathname}
              locale={nextLocale}
              onClick={() => setMobileOpen(false)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-500 sm:text-sm ${
                isLightHeader
                  ? "border-line bg-sand/70 text-ink hover:border-gold-500 hover:bg-sand"
                  : "border-cream/30 bg-black/35 text-cream backdrop-blur-sm hover:border-gold-300/70 hover:bg-black/55"
              }`}
            >
              <Globe className="h-3.5 w-3.5 text-gold-500" />
              <span>{t("switchLang")}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={mobileOpen}
              className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-90 lg:hidden ${
                mobileOpen
                  ? "rotate-180 border-gold-500/70 bg-sand text-ink shadow-xs"
                  : isLightHeader
                    ? "rotate-0 border-line bg-sand/70 text-ink hover:border-gold-500"
                    : "rotate-0 border-cream/35 bg-black/40 text-cream backdrop-blur-sm hover:border-gold-300/80"
              }`}
            >
              <span className="relative flex h-3.5 w-4 items-center justify-center">
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
                  }`}
                />
                <span
                  className={`absolute end-0 h-[1.75px] rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen
                      ? "w-0 scale-x-0 bg-current opacity-0"
                      : "w-3 bg-gold-400 opacity-100 group-hover:w-4"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Luxury Slow Curtain Mobile Drawer with Cascading Row Reveal & Smooth Retract */}
        <div
          className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0 delay-100"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mx-auto max-h-[calc(100dvh-72px)] max-w-7xl overflow-y-auto px-4 pb-7 pt-3 sm:px-6">
              {/* Expanding Center-Out Gold Hairline */}
              <div
                className={`rule-gold mb-3 origin-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  mobileOpen ? "scale-x-100 opacity-75 delay-100" : "scale-x-0 opacity-0"
                }`}
              />

              <nav aria-label="Mobile Navigation" className="divide-y divide-line/80">
                {/* 01 Packages */}
                <Link
                  href="/egypt-tours-packages"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 ${rowMotion("delay-[80ms]")} ${
                    pathname === "/egypt-tours-packages" ? "text-brand-600" : "text-ink"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-caps text-[11px] font-semibold text-gold-700">01</span>
                    <span className="font-display text-lg font-medium">{t("packages")}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint" />
                </Link>

                {/* 02 Cruises */}
                <Link
                  href="/luxury-nile-cruises"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 ${rowMotion("delay-[140ms]")} ${
                    pathname === "/luxury-nile-cruises" ? "text-brand-600" : "text-ink"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-caps text-[11px] font-semibold text-gold-700">02</span>
                    <span className="font-display text-lg font-medium">{t("cruises")}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint" />
                </Link>

                {/* 03 Travel Styles Accordion */}
                <div className={`py-2 ${rowMotion("delay-[200ms]")}`}>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === "styles" ? null : "styles")
                    }
                    className="flex w-full items-center justify-between py-2 text-start text-ink"
                    aria-expanded={mobileAccordion === "styles"}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-caps text-[11px] font-semibold text-gold-700">03</span>
                      <span className="font-display text-lg font-medium">{t("travelStyles")}</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-gold-700 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        mobileAccordion === "styles" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mobileAccordion === "styles"
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-1.5 grid grid-cols-2 gap-2 pb-2 ps-7">
                        {(
                          [
                            ["private", t("privateTours")],
                            ["senior", t("seniorTours")],
                            ["solo", t("soloTours")],
                            ["honeymoon", t("honeymoonTours")],
                          ] as const
                        ).map(([key, label]) => (
                          <Link
                            key={key}
                            href={TRAVEL_STYLE_SLUGS[key]}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                              pathname === TRAVEL_STYLE_SLUGS[key]
                                ? "border-gold-500 bg-sand text-brand-600"
                                : "border-line bg-white/85 text-ink hover:border-gold-400 hover:bg-sand/60"
                            }`}
                          >
                            <span>{label}</span>
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 04 Multi-Day */}
                <Link
                  href="/multi-day-experience"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 ${rowMotion("delay-[260ms]")} ${
                    pathname === "/multi-day-experience" ? "text-brand-600" : "text-ink"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-caps text-[11px] font-semibold text-gold-700">04</span>
                    <span className="font-display text-lg font-medium">{t("multiDay")}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint" />
                </Link>

                {/* 05 About Us Accordion */}
                <div className={`py-2 ${rowMotion("delay-[320ms]")}`}>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === "about" ? null : "about")
                    }
                    className="flex w-full items-center justify-between py-2 text-start text-ink"
                    aria-expanded={mobileAccordion === "about"}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-caps text-[11px] font-semibold text-gold-700">05</span>
                      <span className="font-display text-lg font-medium">{t("aboutUs")}</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-gold-700 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        mobileAccordion === "about" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mobileAccordion === "about"
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-1 flex flex-col gap-1.5 pb-2 ps-7">
                        {[
                          ["/about-us/our-story", t("ourStory")],
                          ["/about-us/why-travel-with-fadimar", t("whyFadimar")],
                          ["/about-us/contact-us", t("contactUs")],
                        ].map(([href, label]) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                              pathname === href
                                ? "border-gold-500 bg-sand text-brand-600"
                                : "border-line bg-white/85 text-ink hover:border-gold-400 hover:bg-sand/60"
                            }`}
                          >
                            <span>{label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-gold-600" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 06 Travel Guide */}
                <Link
                  href="/egypt-travel-guide"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 ${rowMotion("delay-[380ms]")} ${
                    pathname === "/egypt-travel-guide" ? "text-brand-600" : "text-ink"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-caps text-[11px] font-semibold text-gold-700">06</span>
                    <span className="font-display text-lg font-medium">{t("travelGuide")}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint" />
                </Link>
              </nav>

              {/* Editorial Footer Strip Inside Mobile Menu */}
              <div
                className={`mt-4 flex items-center justify-between rounded-2xl border border-gold-400/35 bg-sand/65 px-4 py-3 text-xs text-ink-soft ${rowMotion(
                  "delay-[440ms]"
                )}`}
              >
                <span>concierge@fadimartours.com</span>
                <Link
                  href="/about-us/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="font-semibold text-brand-600 hover:text-brand-700"
                >
                  {t("contactUs")} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

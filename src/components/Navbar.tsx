"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";

export type TravelStyleKey = "private" | "senior" | "solo" | "honeymoon";

export const TRAVEL_STYLE_SLUGS: Record<TravelStyleKey, string> = {
  private: "/travel-styles/private-tours",
  senior: "/travel-styles/senior-egypt-tours",
  solo: "/travel-styles/solo-private-tours",
  honeymoon: "/travel-styles/honeymoon-tours",
};

export function selectTravelStyleAndScroll(style: TravelStyleKey) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("fadimar:select-style", { detail: style }));
    const el = document.getElementById("travel-styles");
    el?.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"styles" | "about" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (active: boolean) => {
    if (scrolled) {
      return active
        ? "text-brand-600 font-semibold"
        : "text-ink/85 hover:text-brand-600";
    }
    return active
      ? "text-gold-300 font-semibold"
      : "text-cream/90 hover:text-gold-300";
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-b border-line shadow-[0_6px_24px_rgba(10,34,47,0.06)] py-2.5"
          : "bg-gradient-to-b from-black/70 via-black/35 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="relative flex shrink-0 items-center focus:outline-none"
          aria-label="Fadimar Tours"
        >
          <Image
            src={scrolled ? "/images/logo.webp" : "/images/logo-light.webp"}
            alt="Fadimar Tours"
            width={118}
            height={80}
            priority
            className="h-11 w-auto object-contain transition-opacity duration-300 sm:h-12"
          />
        </Link>

        {/* Desktop Sitemap Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 text-[14px] font-medium lg:flex xl:gap-6"
        >
          <Link
            href="/packages"
            className={`transition-colors ${linkClass(pathname === "/packages")}`}
          >
            {t("packages")}
          </Link>

          <Link
            href="/cruises"
            className={`transition-colors ${linkClass(pathname === "/cruises")}`}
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
            href="/multi-day"
            className={`transition-colors ${linkClass(pathname === "/multi-day")}`}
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
              href="/about/our-story"
              className={`inline-flex items-center gap-1 transition-colors ${linkClass(
                pathname.startsWith("/about")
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
                  href="/about/our-story"
                  onClick={() => setOpenDropdown(null)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                    pathname === "/about/our-story" ? "bg-sand text-brand-600" : "text-ink"
                  }`}
                >
                  {t("ourStory")}
                </Link>
                <Link
                  href="/about/why-travel-with-fadimar"
                  onClick={() => setOpenDropdown(null)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                    pathname === "/about/why-travel-with-fadimar"
                      ? "bg-sand text-brand-600"
                      : "text-ink"
                  }`}
                >
                  {t("whyFadimar")}
                </Link>
                <Link
                  href="/about/contact-us"
                  onClick={() => setOpenDropdown(null)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-sand hover:text-brand-600 ${
                    pathname === "/about/contact-us" ? "bg-sand text-brand-600" : "text-ink"
                  }`}
                >
                  {t("contactUs")}
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/travel-guide"
            className={`transition-colors ${linkClass(pathname === "/travel-guide")}`}
          >
            {t("travelGuide")}
          </Link>
        </nav>

        {/* Actions: Language Switcher */}
        <div className="flex items-center gap-2.5">
          <Link
            href={pathname}
            locale={nextLocale}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              scrolled
                ? "border-line bg-sand/70 text-ink hover:border-gold-500 hover:bg-sand"
                : "border-cream/30 bg-black/35 text-cream backdrop-blur-sm hover:border-gold-300/70 hover:bg-black/55"
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-gold-400" />
            <span>{t("switchLang")}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? "border-line bg-sand/70 text-ink"
                : "border-cream/30 bg-black/40 text-cream"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-line bg-cream/98 px-4 pb-6 pt-3 text-ink shadow-xl backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link
              href="/packages"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 font-medium hover:bg-sand"
            >
              {t("packages")}
            </Link>
            <Link
              href="/cruises"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 font-medium hover:bg-sand"
            >
              {t("cruises")}
            </Link>

            <div className="my-1 rounded-2xl border border-line bg-sand/45 p-3">
              <Link
                href="/travel-styles"
                onClick={() => setMobileOpen(false)}
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft"
              >
                {t("travelStyles")}
              </Link>
              <div className="grid grid-cols-2 gap-1.5">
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
                    className="rounded-lg bg-cream px-3 py-2 text-start text-xs font-medium text-ink shadow-xs hover:text-brand-600"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/multi-day"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 font-medium hover:bg-sand"
            >
              {t("multiDay")}
            </Link>

            <div className="my-1 rounded-2xl border border-line bg-sand/45 p-3">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                {t("aboutUs")}
              </p>
              <div className="flex flex-col gap-1 text-sm">
                <Link
                  href="/about/our-story"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-1.5 hover:bg-cream"
                >
                  {t("ourStory")}
                </Link>
                <Link
                  href="/about/why-travel-with-fadimar"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-1.5 hover:bg-cream"
                >
                  {t("whyFadimar")}
                </Link>
                <Link
                  href="/about/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-1.5 hover:bg-cream"
                >
                  {t("contactUs")}
                </Link>
              </div>
            </div>

            <Link
              href="/travel-guide"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 font-medium hover:bg-sand"
            >
              {t("travelGuide")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

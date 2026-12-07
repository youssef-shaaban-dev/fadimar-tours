import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, Sailboat, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default async function HeroSection() {
  const t = await getTranslations("Hero");

  const stripItems = [
    {
      key: "packages",
      href: "/egypt-tours-packages",
      img: "/images/giza-pyramids.webp",
      label: t("strip.packages"),
    },
    {
      key: "cruises",
      href: "/luxury-nile-cruises",
      img: "/images/nile-cruise.webp",
      label: t("strip.cruises"),
    },
    {
      key: "private",
      href: "/travel-styles/private-tours",
      img: "/images/luxor-temple.webp",
      label: t("strip.private"),
    },
    {
      key: "honeymoon",
      href: "/travel-styles/honeymoon-tours",
      img: "/images/honeymoon-aswan.webp",
      label: t("strip.honeymoon"),
    },
    {
      key: "multiDay",
      href: "/multi-day-experience",
      img: "/images/abu-simbel-facade.webp",
      label: t("strip.multiDay"),
    },
    {
      key: "guide",
      href: "/egypt-travel-guide",
      img: "/images/abu-simbel.webp",
      label: t("strip.guide"),
    },
  ];

  const trustItems = [
    t("trust.experts"),
    t("trust.private"),
    t("trust.concierge"),
    t("trust.transparent"),
  ];

  return (
    <div id="top" className="relative">
      {/* Full-bleed Atmospheric Hero */}
      <section className="hero-pharaoh relative flex min-h-[600px] flex-col justify-between overflow-hidden pt-20 pb-14 sm:min-h-[610px] sm:pt-24 sm:pb-[58px]">
        {/* Background Aerial Nile Photo */}
        <Image
          src="/images/hero-nile.webp"
          alt="Philae Temple and Nile River at golden hour in Aswan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] opacity-95"
        />

        {/* Top & Bottom Vignette Only — Keeps Center Temple Crystal Clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/75"
        />
        <div
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 opacity-35"
        />

        {/* Upper Sky Zone: Eyebrow + Headline Above the Temple */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-black/45 px-3 py-1 text-[10px] font-medium tracking-[0.1em] text-gold-300 uppercase backdrop-blur-md sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.14em]">
            <Sparkles className="h-3 w-3 shrink-0 text-gold-400 sm:h-3.5 sm:w-3.5" />
            <span className="font-caps">{t("eyebrow")}</span>
          </div>

          <h1 className="font-display mt-2 max-w-5xl text-[1.7rem] font-semibold leading-[1.12] tracking-tight text-cream drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:mt-1.5 sm:text-4xl lg:text-[2.75rem]">
            {t("title")}
          </h1>
        </div>

        {/* Open Center Window Leaving Philae Temple Unobstructed */}
        <div className="min-h-[210px] flex-1 sm:min-h-[240px]" aria-hidden="true" />

        {/* Lower Water Zone: Sleek Stacked Pills on Mobile, Unified Glass Dock on Desktop */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6">
          <div className="flex w-full max-w-[270px] flex-col items-stretch gap-2.5 sm:inline-flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-1.5 sm:rounded-full sm:border sm:border-gold-300/35 sm:bg-black/45 sm:p-1.5 sm:shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:backdrop-blur-md">
            <Link
              href="/egypt-tours-packages"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-2.5 text-sm font-semibold text-ink-900 shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-200 hover:bg-gold-300 sm:px-7 sm:py-3 sm:shadow-xs"
            >
              <span>{t("primaryCta")}</span>
              <ArrowRight className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-gold-300/25 sm:block"
            />

            <Link
              href="/luxury-nile-cruises"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-gold-300/40 bg-black/50 px-6 py-2.5 text-sm font-medium text-cream/95 backdrop-blur-md transition-all duration-200 hover:bg-white/10 hover:text-gold-300 sm:border-0 sm:bg-transparent sm:px-7 sm:py-3 sm:backdrop-blur-none"
            >
              <Sailboat className="h-4 w-4 text-gold-300 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>{t("secondaryCta")}</span>
            </Link>
          </div>
        </div>

        {/* Subtle Bottom Fade into Strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent"
        />
      </section>

      {/* Overlapping Editorial Sitemap Photo Strip (Inspired by reference) */}
      <div className="relative z-20 mx-auto -mt-11 max-w-7xl px-4 sm:-mt-11 sm:px-6">
        <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-line/80 bg-cream/95 p-2 shadow-[0_20px_50px_rgba(10,34,47,0.14)] backdrop-blur-md sm:grid-cols-3 sm:p-2.5 lg:grid-cols-6">
          {stripItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="group relative flex h-24 items-end overflow-hidden rounded-xl bg-ink-900 sm:h-24"
            >
              <Image
                src={item.img}
                alt={item.label}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/25 to-transparent" />
              <span className="relative z-10 w-full px-3 py-2 text-xs font-semibold tracking-wide text-cream sm:text-[13px]">
                {item.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Trust Strip on Cream */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-b border-line pb-5 text-xs font-medium text-ink-soft sm:text-sm">
          {trustItems.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              {idx === 0 ? (
                <ShieldCheck className="h-4 w-4 text-gold-600" />
              ) : (
                <Check className="h-3.5 w-3.5 text-gold-600" />
              )}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

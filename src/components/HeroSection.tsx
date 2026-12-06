import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default async function HeroSection() {
  const t = await getTranslations("Hero");

  const stripItems = [
    {
      key: "packages",
      href: "/packages",
      img: "/images/giza-pyramids.webp",
      label: t("strip.packages"),
    },
    {
      key: "cruises",
      href: "/cruises",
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
      href: "/multi-day",
      img: "/images/abu-simbel-facade.webp",
      label: t("strip.multiDay"),
    },
    {
      key: "guide",
      href: "/travel-guide",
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
      <section className="hero-pharaoh relative flex min-h-[600px] flex-col justify-between overflow-hidden pt-28 pb-20 sm:min-h-[650px] sm:pt-36 sm:pb-24">
        {/* Background Aerial Nile Photo */}
        <Image
          src="/images/hero-nile.webp"
          alt="Philae Temple and Nile River at golden hour in Aswan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />

        {/* Warm Charcoal & Gold Atmospheric Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-black/75"
        />
        <div
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 opacity-60"
        />

        {/* Centered Editorial Hero Copy (NO Search Bar) */}
        <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-ink-900/55 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-gold-300 uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            <span className="font-caps">{t("eyebrow")}</span>
          </div>

          <h1 className="font-display max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-cream drop-shadow-[0_4px_24px_rgba(10,34,47,0.45)] sm:text-6xl lg:text-[4.25rem]">
            {t("title")}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/packages"
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(224,83,43,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 sm:text-base"
            >
              <span>{t("primaryCta")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>

            <Link
              href="/cruises"
              className="inline-flex items-center gap-2 rounded-full border border-cream/35 bg-cream/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-300/70 hover:bg-cream/20 sm:text-base"
            >
              <Compass className="h-4 w-4 text-gold-300" />
              <span>{t("secondaryCta")}</span>
            </Link>
          </div>
        </div>

        {/* Subtle Bottom Fade into Strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900/80 to-transparent"
        />
      </section>

      {/* Overlapping Editorial Sitemap Photo Strip (Inspired by reference) */}
      <div className="relative z-20 mx-auto -mt-12 max-w-7xl px-4 sm:-mt-14 sm:px-6">
        <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-line/80 bg-cream/95 p-2.5 shadow-[0_20px_50px_rgba(10,34,47,0.14)] backdrop-blur-md sm:grid-cols-3 lg:grid-cols-6">
          {stripItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="group relative flex h-24 items-end overflow-hidden rounded-xl bg-ink-900 sm:h-28"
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

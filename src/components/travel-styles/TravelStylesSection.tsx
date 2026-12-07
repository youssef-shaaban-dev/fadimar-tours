"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Heart,
  Shield,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TRAVEL_STYLE_SLUGS, type TravelStyleKey } from "@/lib/travel-styles";

const STYLE_KEYS: TravelStyleKey[] = ["private", "senior", "solo", "honeymoon"];

const STYLE_IMAGES: Record<TravelStyleKey, string> = {
  private: "/images/giza-pyramids.webp",
  senior: "/images/luxor-temple.webp",
  solo: "/images/abu-simbel.webp",
  honeymoon: "/images/honeymoon-aswan.webp",
};

const STYLE_ICONS: Record<TravelStyleKey, typeof Compass> = {
  private: Compass,
  senior: Shield,
  solo: UserCheck,
  honeymoon: Heart,
};

export default function TravelStylesSection() {
  const t = useTranslations("TravelStyles");
  const [activeStyle, setActiveStyle] = useState<TravelStyleKey>("private");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<TravelStyleKey>).detail;
      if (detail && STYLE_KEYS.includes(detail)) {
        setActiveStyle(detail);
      }
    };
    window.addEventListener("fadimar:select-style", handler);
    return () => window.removeEventListener("fadimar:select-style", handler);
  }, []);

  const inclusions = t.raw(`styles.${activeStyle}.inclusions`) as string[];

  return (
    <section id="travel-styles" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            {t("subtitle")}
          </p>
        </div>

        {/* 4 Sitemap Travel Style Selector Pills */}
        <div
          role="tablist"
          aria-label={t("title")}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {STYLE_KEYS.map((key) => {
            const Icon = STYLE_ICONS[key];
            const isActive = activeStyle === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStyle(key)}
                className={`group flex items-center justify-center gap-2.5 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-ink-900 bg-ink-900 text-cream shadow-[0_12px_28px_rgba(10,34,47,0.18)]"
                    : "border-line bg-white/80 text-ink hover:border-gold-400 hover:bg-sand/60"
                }`}
              >
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isActive ? "text-gold-300" : "text-brand-500"
                  }`}
                />
                <span>{t(`styles.${key}.label`)}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Travel Style Showcase Card */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white/90 shadow-[0_20px_50px_rgba(14,47,60,0.08)]">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Image Column */}
            <div className="relative min-h-[290px] overflow-hidden bg-ink-900 lg:col-span-5 lg:min-h-[440px]">
              <Image
                key={activeStyle}
                src={STYLE_IMAGES[activeStyle]}
                alt={t(`styles.${activeStyle}.label`)}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/40 bg-ink-900/80 px-3.5 py-1.5 text-xs font-semibold text-gold-300 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t(`styles.${activeStyle}.badge`)}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap gap-3 text-xs font-medium text-ink-soft">
                  <span className="rounded-full bg-sand px-3 py-1 text-ink">
                    {t(`styles.${activeStyle}.pace`)}
                  </span>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">
                    {t(`styles.${activeStyle}.stay`)}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-semibold leading-snug text-ink-900 sm:text-3xl">
                  {t(`styles.${activeStyle}.headline`)}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {t(`styles.${activeStyle}.desc`)}
                </p>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="font-caps text-xs font-semibold tracking-wider text-gold-700 uppercase">
                    {t("includedTitle")}
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <Link
                  href="/about-us/contact-us"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-600"
                >
                  <span>{t("cta")}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </Link>
                <Link
                  href={TRAVEL_STYLE_SLUGS[activeStyle]}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-600"
                >
                  <span>{t(`styles.${activeStyle}.label`)}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

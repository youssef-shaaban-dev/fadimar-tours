"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Anchor, ArrowUpRight, BedDouble, Compass } from "lucide-react";
import { Link } from "@/i18n/navigation";

type FilterType = "all" | "cruiser" | "dahabiya";
const CRUISE_KEYS = ["zahra", "dahabiya", "horizon"] as const;

const CRUISE_IMAGES: Record<(typeof CRUISE_KEYS)[number], string> = {
  zahra: "/images/nile-cruise.webp",
  dahabiya: "/images/hero-nile.webp",
  horizon: "/images/honeymoon-aswan.webp",
};

export default function CruisesSection() {
  const t = useTranslations("Cruises");
  const [filter, setFilter] = useState<FilterType>("all");

  const visibleCruises = CRUISE_KEYS.filter((key) => {
    if (filter === "all") return true;
    return t(`items.${key}.type`) === filter;
  });

  return (
    <section
      id="cruises"
      className="scroll-mt-24 border-y border-line bg-sand/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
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

          {/* Interactive Vessel Filter */}
          <div
            role="tablist"
            aria-label={t("title")}
            className="inline-flex self-start rounded-full border border-line bg-cream p-1 shadow-xs"
          >
            {(["all", "cruiser", "dahabiya"] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-ink-900 text-cream shadow-xs"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {t(`tabs.${tab}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCruises.map((key) => (
            <article
              key={key}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_10px_30px_rgba(14,47,60,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
                <Image
                  src={CRUISE_IMAGES[key]}
                  alt={t(`items.${key}.title`)}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
                <span className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold-300/40 bg-ink-900/80 px-3 py-1 text-xs font-semibold text-gold-300 backdrop-blur-sm">
                  <Anchor className="h-3.5 w-3.5" />
                  {t(`items.${key}.badge`)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-ink-900">
                  {t(`items.${key}.title`)}
                </h3>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-soft">
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                    <Compass className="h-3.5 w-3.5 text-brand-500" />
                    {t(`items.${key}.route`)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                    <BedDouble className="h-3.5 w-3.5 text-gold-600" />
                    {t(`items.${key}.cabins`)}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {t(`items.${key}.desc`)}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="font-display text-lg font-semibold text-ink-900">
                    {t(`items.${key}.price`)}
                  </span>
                  <Link
                    href="/about-us/contact-us"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-4 py-2 text-xs font-semibold text-ink transition-all hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                  >
                    <span>{t("reserve")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

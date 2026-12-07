"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

type PackageCategory = "all" | "classic" | "nile" | "oasis";

interface PackageItem {
  id: string;
  namespace: "base" | "extra";
  category: Exclude<PackageCategory, "all">;
  image: string;
}

const ALL_PACKAGES: PackageItem[] = [
  { id: "imperial", namespace: "base", category: "classic", image: "/images/giza-pyramids.webp" },
  { id: "pharaohs", namespace: "base", category: "classic", image: "/images/luxor-temple.webp" },
  { id: "redsea", namespace: "base", category: "nile", image: "/images/red-sea.webp" },
  { id: "alexandria", namespace: "extra", category: "oasis", image: "/images/hero-nile.webp" },
  { id: "abusimbel", namespace: "extra", category: "classic", image: "/images/abu-simbel-facade.webp" },
  { id: "grandnile", namespace: "extra", category: "nile", image: "/images/nile-cruise.webp" },
];

export default function PackagesCatalog() {
  const tBase = useTranslations("Packages");
  const tPage = useTranslations("Pages.Packages");
  const [filter, setFilter] = useState<PackageCategory>("all");

  const visible = ALL_PACKAGES.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
              {tBase("eyebrow")}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              {tBase("title")}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={tPage("title")}
            className="inline-flex flex-wrap gap-1 self-start rounded-full border border-line bg-sand/60 p-1"
          >
            {(["all", "classic", "nile", "oasis"] as const).map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-ink-900 text-cream shadow-xs"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {tPage(`filters.${cat}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((pkg) => {
            const getStr = (field: string) =>
              pkg.namespace === "base"
                ? tBase(`items.${pkg.id}.${field}`)
                : tPage(`extra.${pkg.id}.${field}`);
            const highlights =
              pkg.namespace === "base"
                ? (tBase.raw(`items.${pkg.id}.highlights`) as string[])
                : (tPage.raw(`extra.${pkg.id}.highlights`) as string[]);

            return (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/90 shadow-[0_10px_30px_rgba(14,47,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-[0_20px_44px_rgba(14,47,60,0.1)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={pkg.image}
                    alt={getStr("title")}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute top-3.5 start-3.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-ink shadow-xs backdrop-blur-sm">
                    {getStr("tag")}
                  </span>
                  <span className="absolute bottom-3.5 start-3.5 inline-flex items-center gap-1.5 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-medium text-gold-300 backdrop-blur-sm">
                    <Clock className="h-3.5 w-3.5" />
                    {getStr("duration")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink-900">
                    {getStr("title")}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {getStr("desc")}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1 rounded-full border border-line bg-sand/60 px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        <Sparkles className="h-3 w-3 text-gold-600" />
                        {hl}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-line pt-4">
                      <div>
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-faint">
                          {tBase("from")}
                        </span>
                        <span className="font-display text-xl font-semibold text-ink-900">
                          {getStr("price")}
                        </span>
                        <span className="ms-1 text-xs text-ink-soft">
                          {tBase("perGuest")}
                        </span>
                      </div>

                      <Link
                        href="/about-us/contact-us"
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-brand-500"
                      >
                        <span>{tBase("inquire")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

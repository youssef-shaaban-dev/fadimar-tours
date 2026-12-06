"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, BookOpen, Clock, X } from "lucide-react";

const GUIDE_KEYS = ["season", "dahabiya", "etiquette"] as const;
type GuideKey = (typeof GUIDE_KEYS)[number];

const GUIDE_IMAGES: Record<GuideKey, string> = {
  season: "/images/luxor-temple.webp",
  dahabiya: "/images/nile-cruise.webp",
  etiquette: "/images/abu-simbel.webp",
};

export default function GuideSection() {
  const t = useTranslations("Guide");
  const tNav = useTranslations("Nav");
  const [activeArticle, setActiveArticle] = useState<GuideKey | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeArticle]);

  return (
    <section
      id="guide"
      className="scroll-mt-24 border-t border-line bg-sand/45 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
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
          <div className="rule-gold hidden w-36 md:block" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {GUIDE_KEYS.map((key) => (
            <article
              key={key}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_8px_24px_rgba(14,47,60,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                <Image
                  src={GUIDE_IMAGES[key]}
                  alt={t(`articles.${key}.title`)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 start-3.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-ink shadow-xs">
                  {t(`articles.${key}.tag`)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-medium text-ink-faint">
                  <Clock className="h-3.5 w-3.5 text-gold-600" />
                  <span>
                    {t(`articles.${key}.readTime`)} {t("minRead")}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold leading-snug text-ink-900">
                  {t(`articles.${key}.title`)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {t(`articles.${key}.excerpt`)}
                </p>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(key)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{t("readMore")}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Quick-Read Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-cream p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label={t("close")}
              className="absolute top-5 end-5 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-sand/70 text-ink transition-colors hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-gold-700">
              {t(`articles.${activeArticle}.tag`)} •{" "}
              {t(`articles.${activeArticle}.readTime`)} {t("minRead")}
            </span>

            <h3
              id="guide-modal-title"
              className="font-display mt-3 text-2xl font-semibold leading-snug text-ink-900 sm:text-3xl"
            >
              {t(`articles.${activeArticle}.title`)}
            </h3>

            <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
              <Image
                src={GUIDE_IMAGES[activeArticle]}
                alt={t(`articles.${activeArticle}.title`)}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink">
              {(t.raw(`articles.${activeArticle}.body`) as string[]).map(
                (paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                )
              )}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-full border border-line bg-sand/70 px-5 py-2 text-xs font-semibold text-ink hover:bg-sand"
              >
                {t("close")}
              </button>
              <a
                href="#contact"
                onClick={() => setActiveArticle(null)}
                className="rounded-full bg-brand-500 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-600"
              >
                {tNav("contactUs")}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

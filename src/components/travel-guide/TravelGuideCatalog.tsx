"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, BookOpen, Clock, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

interface GuideEntry {
  id: string;
  namespace: "base" | "extra";
  image: string;
}

const ALL_GUIDES: GuideEntry[] = [
  { id: "season", namespace: "base", image: "/images/luxor-temple.webp" },
  { id: "dahabiya", namespace: "base", image: "/images/nile-cruise.webp" },
  { id: "etiquette", namespace: "base", image: "/images/abu-simbel.webp" },
  { id: "photography", namespace: "extra", image: "/images/abu-simbel-facade.webp" },
];

export default function TravelGuideCatalog() {
  const tBase = useTranslations("Guide");
  const tPage = useTranslations("Pages.TravelGuide");
  const tNav = useTranslations("Nav");

  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const getField = (entry: GuideEntry, field: string) =>
    entry.namespace === "base"
      ? tBase(`articles.${entry.id}.${field}`)
      : tPage(`extra.${entry.id}.${field}`);

  const getBody = (entry: GuideEntry) =>
    (entry.namespace === "base"
      ? tBase.raw(`articles.${entry.id}.body`)
      : tPage.raw(`extra.${entry.id}.body`)) as string[];

  const uniqueTags = Array.from(
    new Set(ALL_GUIDES.map((g) => getField(g, "tag")))
  );

  const visible = ALL_GUIDES.filter(
    (g) => selectedTag === "all" || getField(g, "tag") === selectedTag
  );

  const activeEntry = ALL_GUIDES.find((g) => g.id === activeId) ?? null;

  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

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

          <div className="inline-flex flex-wrap gap-1 self-start rounded-full border border-line bg-sand/60 p-1">
            <button
              type="button"
              onClick={() => setSelectedTag("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                selectedTag === "all"
                  ? "bg-ink-900 text-cream shadow-xs"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {tPage("filterAll")}
            </button>
            {uniqueTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedTag === tag
                    ? "bg-ink-900 text-cream shadow-xs"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((entry) => (
            <article
              key={entry.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/90 shadow-[0_8px_24px_rgba(14,47,60,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                <Image
                  src={entry.image}
                  alt={getField(entry, "title")}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 start-3.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-ink shadow-xs">
                  {getField(entry, "tag")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-medium text-ink-faint">
                  <Clock className="h-3.5 w-3.5 text-gold-600" />
                  <span>
                    {getField(entry, "readTime")} {tBase("minRead")}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold leading-snug text-ink-900">
                  {getField(entry, "title")}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {getField(entry, "excerpt")}
                </p>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveId(entry.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>{tBase("readMore")}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-guide-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveId(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-cream p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveId(null)}
              aria-label={tBase("close")}
              className="absolute top-5 end-5 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-sand/70 text-ink transition-colors hover:bg-sand"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-gold-700">
              {getField(activeEntry, "tag")} • {getField(activeEntry, "readTime")}{" "}
              {tBase("minRead")}
            </span>

            <h3
              id="catalog-guide-modal-title"
              className="font-display mt-3 text-2xl font-semibold leading-snug text-ink-900 sm:text-3xl"
            >
              {getField(activeEntry, "title")}
            </h3>

            <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
              <Image
                src={activeEntry.image}
                alt={getField(activeEntry, "title")}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink">
              {getBody(activeEntry).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="rounded-full border border-line bg-sand/70 px-5 py-2 text-xs font-semibold text-ink hover:bg-sand"
              >
                {tBase("close")}
              </button>
              <Link
                href="/about-us/contact-us"
                onClick={() => setActiveId(null)}
                className="rounded-full bg-brand-500 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-600"
              >
                {tNav("contactUs")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

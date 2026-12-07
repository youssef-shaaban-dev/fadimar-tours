import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

const PACKAGE_KEYS = ["imperial", "pharaohs", "redsea"] as const;

const PACKAGE_IMAGES: Record<(typeof PACKAGE_KEYS)[number], string> = {
  imperial: "/images/giza-pyramids.webp",
  pharaohs: "/images/luxor-temple.webp",
  redsea: "/images/red-sea.webp",
};

export default async function PackagesSection() {
  const t = await getTranslations("Packages");

  return (
    <section id="packages" className="scroll-mt-24 py-16 sm:py-20">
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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGE_KEYS.map((key) => {
            const highlights = t.raw(`items.${key}.highlights`) as string[];
            return (
              <article
                key={key}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/85 shadow-[0_10px_30px_rgba(14,47,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-[0_20px_44px_rgba(14,47,60,0.1)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={PACKAGE_IMAGES[key]}
                    alt={t(`items.${key}.title`)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-transparent to-transparent" />
                  <span className="absolute top-3.5 start-3.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-ink shadow-xs backdrop-blur-sm">
                    {t(`items.${key}.tag`)}
                  </span>
                  <span className="absolute bottom-3.5 start-3.5 inline-flex items-center gap-1.5 rounded-full bg-ink-900/75 px-3 py-1 text-xs font-medium text-gold-300 backdrop-blur-sm">
                    <Clock className="h-3.5 w-3.5" />
                    {t(`items.${key}.duration`)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink-900">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {t(`items.${key}.desc`)}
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

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-faint">
                        {t("from")}
                      </span>
                      <span className="font-display text-xl font-semibold text-ink-900">
                        {t(`items.${key}.price`)}
                      </span>
                      <span className="ms-1 text-xs text-ink-soft">
                        {t("perGuest")}
                      </span>
                    </div>

                    <Link
                      href="/about-us/contact-us"
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-brand-500"
                    >
                      <span>{t("inquire")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </Link>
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

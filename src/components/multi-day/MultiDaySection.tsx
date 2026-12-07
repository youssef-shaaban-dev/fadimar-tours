import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";

const MULTIDAY_KEYS = ["classic7", "grand10", "odyssey14"] as const;

const MULTIDAY_IMAGES: Record<(typeof MULTIDAY_KEYS)[number], string> = {
  classic7: "/images/giza-pyramids.webp",
  grand10: "/images/abu-simbel-facade.webp",
  odyssey14: "/images/red-sea.webp",
};

export default async function MultiDaySection() {
  const t = await getTranslations("MultiDay");

  return (
    <section
      id="multi-day"
      className="scroll-mt-24 border-y border-line bg-sand/55 py-16 sm:py-20"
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

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {MULTIDAY_KEYS.map((key) => {
            const routeSteps = t.raw(`items.${key}.route`) as string[];
            return (
              <article
                key={key}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_10px_30px_rgba(14,47,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-[0_20px_44px_rgba(14,47,60,0.09)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src={MULTIDAY_IMAGES[key]}
                    alt={t(`items.${key}.title`)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3.5 py-1 text-xs font-bold text-ink-900 shadow-sm">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <span>
                      {t(`items.${key}.days`)} {t("daysLabel")}
                    </span>
                  </div>
                  <span className="absolute bottom-3 start-3.5 text-xs font-medium text-gold-300">
                    {t(`items.${key}.tag`)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink-900">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {t(`items.${key}.desc`)}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-line pt-4">
                    {routeSteps.map((step) => (
                      <div
                        key={step}
                        className="flex items-center gap-2 text-xs font-medium text-ink"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-600" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      href="/about-us/contact-us"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-all hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                    >
                      <span>{t("exploreCta")}</span>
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

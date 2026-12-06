import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { TRAVEL_STYLE_SLUGS, type TravelStyleKey } from "@/lib/travel-styles";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

const SLUG_TO_KEY: Record<string, TravelStyleKey> = {
  "private-tours": "private",
  "senior-egypt-tours": "senior",
  "solo-private-tours": "solo",
  "honeymoon-tours": "honeymoon",
};

const STYLE_IMAGES: Record<TravelStyleKey, string> = {
  private: "/images/giza-pyramids.webp",
  senior: "/images/luxor-temple.webp",
  solo: "/images/abu-simbel.webp",
  honeymoon: "/images/honeymoon-aswan.webp",
};

interface SampleDay {
  day: string;
  title: string;
  desc: string;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    Object.keys(SLUG_TO_KEY).map((style) => ({ locale, style }))
  );
}

export default async function TravelStyleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; style: string }>;
}) {
  const { locale, style } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const styleKey = SLUG_TO_KEY[style];
  if (!styleKey) notFound();

  setRequestLocale(locale);

  const tStyles = await getTranslations("TravelStyles");
  const tPage = await getTranslations("Pages.TravelStyles");
  const tCommon = await getTranslations("Pages.Common");
  const tContact = await getTranslations("Contact");

  const inclusions = tStyles.raw(`styles.${styleKey}.inclusions`) as string[];
  const samples = tPage.raw(`samples.${styleKey}`) as SampleDay[];
  const otherKeys = (Object.values(SLUG_TO_KEY) as TravelStyleKey[]).filter(
    (k) => k !== styleKey
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image={STYLE_IMAGES[styleKey]}
          imageAlt={tStyles(`styles.${styleKey}.label`)}
          eyebrow={tStyles(`styles.${styleKey}.badge`)}
          title={tStyles(`styles.${styleKey}.headline`)}
          subtitle={tStyles(`styles.${styleKey}.desc`)}
          breadcrumbLabel={tStyles(`styles.${styleKey}.label`)}
          parentBreadcrumb={{
            label: tPage("title"),
            href: "/travel-styles",
          }}
        />

        {/* Philosophy & Signature Inclusions (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-stretch gap-8 overflow-hidden rounded-3xl border border-line bg-white/90 shadow-[0_18px_45px_rgba(14,47,60,0.06)] lg:grid-cols-12">
              <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[420px]">
                <Image
                  src={STYLE_IMAGES[styleKey]}
                  alt={tStyles(`styles.${styleKey}.label`)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap gap-2.5 text-xs font-medium">
                    <span className="rounded-full bg-sand px-3.5 py-1.5 text-ink">
                      {tStyles(`styles.${styleKey}.pace`)}
                    </span>
                    <span className="rounded-full bg-brand-50 px-3.5 py-1.5 text-brand-700">
                      {tStyles(`styles.${styleKey}.stay`)}
                    </span>
                  </div>

                  <h2 className="font-display mt-5 text-2xl font-semibold text-ink-900 sm:text-3xl">
                    {tStyles("includedTitle")}
                  </h2>

                  <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    {inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl border border-line bg-cream/70 p-4 text-sm text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <Link
                    href="/about/contact-us"
                    className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
                  >
                    <span>{tCommon("customizeCta")}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Rhythm (Sand) */}
        <section className="scroll-mt-24 border-y border-line bg-sand/55 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("sampleEyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {tPage("sampleTitle")}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {samples.map((step) => (
                <div
                  key={step.day}
                  className="flex flex-col rounded-2xl border border-line bg-cream p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                >
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-400/25 px-3 py-1 text-xs font-bold text-gold-700">
                    <Sparkles className="h-3 w-3" />
                    {step.day}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Travel Styles (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
              {tPage("otherStyles")}
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {otherKeys.map((k) => (
                <Link
                  key={k}
                  href={TRAVEL_STYLE_SLUGS[k]}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/90 shadow-xs transition-all hover:-translate-y-1 hover:border-gold-400"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                    <Image
                      src={STYLE_IMAGES[k]}
                      alt={tStyles(`styles.${k}.label`)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-gold-700">
                      {tStyles(`styles.${k}.badge`)}
                    </span>
                    <h3 className="font-display mt-1 text-xl font-semibold text-ink-900 group-hover:text-brand-600">
                      {tStyles(`styles.${k}.label`)}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          variant="sand"
          eyebrow={tContact("eyebrow")}
          title={tContact("title")}
          subtitle={tContact("subtitle")}
        />
      </main>
      <Footer />
    </div>
  );
}

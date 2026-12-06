import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { TRAVEL_STYLE_SLUGS, type TravelStyleKey } from "@/lib/travel-styles";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import TravelStylesSection from "@/components/TravelStylesSection";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

const STYLE_CARDS: { key: TravelStyleKey; image: string }[] = [
  { key: "private", image: "/images/giza-pyramids.webp" },
  { key: "senior", image: "/images/luxor-temple.webp" },
  { key: "solo", image: "/images/abu-simbel.webp" },
  { key: "honeymoon", image: "/images/honeymoon-aswan.webp" },
];

export default async function TravelStylesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tStyles = await getTranslations("TravelStyles");
  const tPage = await getTranslations("Pages.TravelStyles");
  const tContact = await getTranslations("Contact");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image="/images/luxor-temple.webp"
          imageAlt={tPage("title")}
          eyebrow={tPage("eyebrow")}
          title={tPage("title")}
          subtitle={tPage("subtitle")}
          breadcrumbLabel={tPage("title")}
        />

        {/* All 4 Travel Style Cards (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-6 md:grid-cols-2">
              {STYLE_CARDS.map(({ key, image }) => (
                <article
                  key={key}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white/90 shadow-[0_10px_30px_rgba(14,47,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                    <Image
                      src={image}
                      alt={tStyles(`styles.${key}.label`)}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900/80 px-3.5 py-1 text-xs font-semibold text-gold-300 backdrop-blur-sm">
                      <Sparkles className="h-3.5 w-3.5" />
                      {tStyles(`styles.${key}.badge`)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap gap-2 text-xs font-medium">
                      <span className="rounded-full bg-sand px-3 py-1 text-ink">
                        {tStyles(`styles.${key}.pace`)}
                      </span>
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">
                        {tStyles(`styles.${key}.stay`)}
                      </span>
                    </div>

                    <h2 className="font-display mt-4 text-2xl font-semibold text-ink-900">
                      {tStyles(`styles.${key}.label`)}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                      {tStyles(`styles.${key}.desc`)}
                    </p>

                    <div className="mt-auto pt-6">
                      <Link
                        href={TRAVEL_STYLE_SLUGS[key]}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-600"
                      >
                        <span>{tPage("viewStyle")}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 rtl:rotate-180 rtl:group-hover/btn:-translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Style Explorer (Sand) */}
        <div className="border-y border-line bg-sand/55">
          <TravelStylesSection />
        </div>

        <CtaBanner
          variant="cream"
          eyebrow={tContact("eyebrow")}
          title={tContact("title")}
          subtitle={tContact("subtitle")}
        />
      </main>
      <Footer />
    </div>
  );
}

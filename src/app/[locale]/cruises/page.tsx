import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Anchor, ArrowRight, MapPin } from "lucide-react";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CruisesSection from "@/components/CruisesSection";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

interface RouteStop {
  city: string;
  detail: string;
}

export default async function CruisesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tPage = await getTranslations("Pages.Cruises");
  const tCommon = await getTranslations("Pages.Common");
  const tContact = await getTranslations("Contact");
  const stops = tPage.raw("stops") as RouteStop[];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image="/images/nile-cruise.webp"
          imageAlt={tPage("title")}
          eyebrow={tPage("eyebrow")}
          title={tPage("title")}
          subtitle={tPage("subtitle")}
          breadcrumbLabel={tPage("title")}
        />

        {/* Classic Nile Route Timeline (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("eyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {tPage("routeTitle")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {tPage("routeSubtitle")}
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {stops.map((stop, idx) => (
                <div
                  key={stop.city}
                  className="flex flex-col rounded-2xl border border-line bg-white/90 p-5 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-caps text-xs font-bold text-gold-700">
                      0{idx + 1}
                    </span>
                    <MapPin className="h-4 w-4 text-brand-500" />
                  </div>
                  <h3 className="font-display mt-3 text-lg font-semibold text-ink-900">
                    {stop.city}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {stop.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Vessel Showcase (Sand) */}
        <CruisesSection />

        {/* Private Charter Feature (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-line bg-white/90 shadow-[0_18px_45px_rgba(14,47,60,0.06)] lg:grid-cols-12">
              <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[380px]">
                <Image
                  src="/images/honeymoon-aswan.webp"
                  alt={tPage("charterTitle")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7 sm:p-10 lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-gold-700">
                  <Anchor className="h-3.5 w-3.5" />
                  <span>{tPage("charterEyebrow")}</span>
                </div>
                <h2 className="font-display mt-4 text-2xl font-semibold text-ink-900 sm:text-3xl">
                  {tPage("charterTitle")}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {tPage("charterBody")}
                </p>
                <div className="mt-7">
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

import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Briefcase, Clock, Plane } from "lucide-react";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import MultiDaySection from "@/components/MultiDaySection";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

interface LogisticsItem {
  title: string;
  desc: string;
}

const LOGISTICS_ICONS = [Plane, Briefcase, Clock] as const;

export default async function MultiDayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tPage = await getTranslations("Pages.MultiDay");
  const tContact = await getTranslations("Contact");
  const logisticsItems = tPage.raw("logisticsItems") as LogisticsItem[];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image="/images/abu-simbel-facade.webp"
          imageAlt={tPage("title")}
          eyebrow={tPage("eyebrow")}
          title={tPage("title")}
          subtitle={tPage("subtitle")}
          breadcrumbLabel={tPage("title")}
        />

        {/* Seamless Execution Strip (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("logisticsEyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {tPage("logisticsTitle")}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {logisticsItems.map((item, idx) => {
                const Icon = LOGISTICS_ICONS[idx % LOGISTICS_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-line bg-white/90 p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200/70 bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-ink-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Multi-Day Journeys Grid (Sand) */}
        <MultiDaySection />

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

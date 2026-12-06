import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Banknote, FileCheck2, PlugZap, Sun } from "lucide-react";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import TravelGuideCatalog from "@/components/TravelGuideCatalog";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

interface FactItem {
  label: string;
  value: string;
}

const FACT_ICONS = [Banknote, FileCheck2, Sun, PlugZap] as const;

export default async function TravelGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tPage = await getTranslations("Pages.TravelGuide");
  const tContact = await getTranslations("Contact");
  const facts = tPage.raw("facts") as FactItem[];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image="/images/abu-simbel.webp"
          imageAlt={tPage("title")}
          eyebrow={tPage("eyebrow")}
          title={tPage("title")}
          subtitle={tPage("subtitle")}
          breadcrumbLabel={tPage("title")}
        />

        <TravelGuideCatalog />

        {/* Essential Egypt Practicalities (Sand) */}
        <section className="scroll-mt-24 border-y border-line bg-sand/55 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("factsEyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink-900 sm:text-4xl">
                {tPage("factsTitle")}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact, idx) => {
                const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                return (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-line bg-cream p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-200/70 bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-semibold text-ink-900">
                      {fact.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {fact.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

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

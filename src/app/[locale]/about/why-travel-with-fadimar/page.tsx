import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Award, Car, CheckCircle2, Headphones, Sparkles, XCircle } from "lucide-react";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

const PILLARS = [
  { key: "egyptologists", Icon: Award },
  { key: "logistics", Icon: Car },
  { key: "stays", Icon: Sparkles },
  { key: "concierge", Icon: Headphones },
] as const;

interface CompareRow {
  topic: string;
  fadimar: string;
  group: string;
}

export default async function WhyFadimarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tAbout = await getTranslations("About");
  const tPage = await getTranslations("Pages.WhyFadimar");
  const tContact = await getTranslations("Contact");
  const rows = tPage.raw("rows") as CompareRow[];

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
          parentBreadcrumb={{
            label: tAbout("storyBadge"),
            href: "/about/our-story",
          }}
        />

        {/* 4 Core Pillars (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map(({ key, Icon }) => (
                <div
                  key={key}
                  className="rounded-2xl border border-line bg-white/90 p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200/70 bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display mt-4 text-xl font-semibold text-ink-900">
                    {tAbout(`pillars.${key}.title`)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {tAbout(`pillars.${key}.desc`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Private Standard vs Group Tours (Sand) */}
        <section className="scroll-mt-24 border-y border-line bg-sand/55 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("eyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink-900 sm:text-4xl">
                {tPage("compareTitle")}
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {rows.map((row) => (
                <div
                  key={row.topic}
                  className="rounded-2xl border border-line bg-cream p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                >
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    {row.topic}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex items-start gap-2.5 rounded-xl bg-white/90 p-3.5 text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                          {tPage("compareFadimar")}
                        </span>
                        <span className="mt-0.5 block">{row.fadimar}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 rounded-xl bg-sand/60 p-3.5 text-ink-soft">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                          {tPage("compareGroup")}
                        </span>
                        <span className="mt-0.5 block">{row.group}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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

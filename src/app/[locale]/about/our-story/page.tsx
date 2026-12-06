import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Compass, Heart, Landmark } from "lucide-react";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

interface Milestone {
  year: string;
  title: string;
  desc: string;
}

interface ValueItem {
  title: string;
  desc: string;
}

const VALUE_ICONS = [Landmark, Compass, Heart] as const;

export default async function OurStoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tAbout = await getTranslations("About");
  const tPage = await getTranslations("Pages.OurStory");
  const tContact = await getTranslations("Contact");

  const milestones = tPage.raw("milestones") as Milestone[];
  const values = tPage.raw("values") as ValueItem[];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image="/images/hero-nile.webp"
          imageAlt={tPage("title")}
          eyebrow={tPage("eyebrow")}
          title={tPage("title")}
          subtitle={tPage("subtitle")}
          breadcrumbLabel={tAbout("storyBadge")}
        />

        {/* Founder Story & Brand Crest (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-8 rounded-3xl border border-line bg-white/90 p-7 shadow-[0_14px_38px_rgba(14,47,60,0.05)] sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                  {tAbout("storyBadge")}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-ink-900 sm:text-4xl">
                  {tAbout("title")}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
                  <p>{tAbout("storyP1")}</p>
                  <p>{tAbout("storyP2")}</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-cream p-8 text-center lg:col-span-5">
                <Image
                  src="/images/logo.webp"
                  alt="Fadimar Tours"
                  width={220}
                  height={150}
                  className="h-auto w-44 object-contain"
                />
                <div className="rule-gold my-5 w-28" />
                <p className="font-display text-sm italic text-ink-soft">
                  {tContact("location")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Milestones Timeline (Sand) */}
        <section className="scroll-mt-24 border-y border-line bg-sand/55 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("eyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink-900 sm:text-4xl">
                {tPage("milestonesTitle")}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {milestones.map((m) => (
                <div
                  key={m.year}
                  className="rounded-2xl border border-line bg-cream p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                >
                  <span className="font-display text-2xl font-bold text-brand-600">
                    {m.year}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-semibold text-ink-900">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guiding Values (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
              {tPage("valuesTitle")}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {values.map((val, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-line bg-white/90 p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200/70 bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-ink-900">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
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

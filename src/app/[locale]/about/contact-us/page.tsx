import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

interface DesignStep {
  step: string;
  title: string;
  desc: string;
}

export default async function ContactUsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tPage = await getTranslations("Pages.Contact");
  const tAbout = await getTranslations("About");
  const tNav = await getTranslations("Nav");
  const steps = tPage.raw("steps") as DesignStep[];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          image="/images/honeymoon-aswan.webp"
          imageAlt={tPage("title")}
          eyebrow={tPage("eyebrow")}
          title={tPage("title")}
          subtitle={tPage("subtitle")}
          breadcrumbLabel={tNav("contactUs")}
          parentBreadcrumb={{
            label: tAbout("storyBadge"),
            href: "/about/our-story",
          }}
        />

        {/* Concierge Form & Cairo Studio Intro (Cream) */}
        <section className="scroll-mt-24 bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-line bg-white/90 shadow-[0_12px_32px_rgba(14,47,60,0.05)]">
                  <div className="relative aspect-[16/10] bg-sand">
                    <Image
                      src="/images/hero-nile.webp"
                      alt="Fadimar Tours Egypt Concierge"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                      {tAbout("eyebrow")}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-semibold text-ink-900">
                      {tAbout("title")}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {tAbout("storyP1")}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                      {tAbout("storyP2")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Design Process (Sand) */}
        <section className="scroll-mt-24 border-t border-line bg-sand/55 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {tPage("processEyebrow")}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink-900 sm:text-4xl">
                {tPage("processTitle")}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-line bg-cream p-6 shadow-[0_8px_24px_rgba(14,47,60,0.04)]"
                >
                  <span className="font-display text-3xl font-bold text-gold-600">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

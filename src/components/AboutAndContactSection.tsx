import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Award, Car, Headphones, Sparkles } from "lucide-react";
import ContactForm from "./ContactForm";

const PILLARS = [
  { key: "egyptologists", Icon: Award },
  { key: "logistics", Icon: Car },
  { key: "stays", Icon: Sparkles },
  { key: "concierge", Icon: Headphones },
] as const;

export default async function AboutAndContactSection() {
  const tAbout = await getTranslations("About");

  return (
    <section id="about" className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* About Us: Our Story + Why Travel With Fadimar */}
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border border-line bg-white/90 p-7 shadow-[0_12px_32px_rgba(14,47,60,0.05)] sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                    {tAbout("eyebrow")} • {tAbout("storyBadge")}
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.15rem]">
                    {tAbout("title")}
                  </h2>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-line bg-cream p-2.5 shadow-xs">
                  <Image
                    src="/images/logo-mark.webp"
                    alt="Fadimar Tours Emblem"
                    width={52}
                    height={40}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3.5 text-base leading-relaxed text-ink-soft">
                <p>{tAbout("storyP1")}</p>
                <p>{tAbout("storyP2")}</p>
              </div>
            </div>

            {/* Why Travel With Fadimar */}
            <div id="why-fadimar" className="scroll-mt-24">
              <h3 className="font-display text-2xl font-semibold text-ink-900">
                {tAbout("whyTitle")}
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {PILLARS.map(({ key, Icon }) => (
                  <div
                    key={key}
                    className="rounded-2xl border border-line bg-sand/50 p-5 transition-colors hover:border-gold-400 hover:bg-white/90"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-200/70 bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display mt-3.5 text-lg font-semibold text-ink-900">
                      {tAbout(`pillars.${key}.title`)}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {tAbout(`pillars.${key}.desc`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

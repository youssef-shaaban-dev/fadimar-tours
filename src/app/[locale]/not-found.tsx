import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Compass, Home, Mail, Map, Sailboat, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function LocaleNotFound() {
  const t = useTranslations("Pages.NotFound");
  const tNav = useTranslations("Nav");

  const quickLinks = [
    { href: "/egypt-tours-packages", label: tNav("packages"), Icon: Compass },
    { href: "/luxury-nile-cruises", label: tNav("cruises"), Icon: Sailboat },
    { href: "/travel-styles", label: tNav("travelStyles"), Icon: Map },
    { href: "/about-us/contact-us", label: tNav("contactUs"), Icon: Mail },
  ];

  return (
    <>
      {/* Atmospheric Dark Hero Band Matching PageHero */}
      <section className="hero-pharaoh relative flex min-h-[340px] flex-col justify-end overflow-hidden pt-32 pb-14 sm:min-h-[390px] sm:pt-36 sm:pb-16">
        <Image
          src="/images/nile-cruise.webp"
          alt="Nile River at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/85"
        />
        <div
          aria-hidden="true"
          className="grain pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-black/45 px-4 py-1 text-xs font-medium tracking-[0.16em] text-gold-300 uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            <span className="font-caps">
              {t("code")} • {t("eyebrow")}
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl font-semibold leading-[1.14] tracking-tight text-cream drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] sm:text-5xl">
            {t("title")}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Cream Recovery Section */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-gold-400/45 bg-white/90 p-8 text-center shadow-[0_18px_45px_rgba(14,47,60,0.06)] sm:p-12">
            <div className="rule-gold absolute inset-x-0 top-0" />

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(224,83,43,0.3)] transition-all hover:bg-brand-600"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                <Home className="h-4 w-4" />
                <span>{t("backHome")}</span>
              </Link>

              <Link
                href="/egypt-tours-packages"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-sand/65 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-gold-400 hover:bg-sand"
              >
                <span>{t("explorePackages")}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-10 border-t border-line pt-8">
              <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                {t("helpfulTitle")}
              </p>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {quickLinks.map(({ href, label, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex items-center justify-center gap-2.5 rounded-2xl border border-line bg-cream px-4 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-sand/60 hover:text-brand-600"
                  >
                    <Icon className="h-4 w-4 text-gold-600 transition-colors group-hover:text-brand-600" />
                    <span>{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

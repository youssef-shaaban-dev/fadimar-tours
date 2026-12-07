import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

interface CtaBannerProps {
  variant?: "cream" | "sand";
  eyebrow?: string;
  title: string;
  subtitle: string;
}

export default async function CtaBanner({
  variant = "cream",
  eyebrow,
  title,
  subtitle,
}: CtaBannerProps) {
  const tCommon = await getTranslations("Pages.Common");

  return (
    <section
      className={`scroll-mt-24 py-16 sm:py-20 ${
        variant === "sand" ? "border-y border-line bg-sand/55" : "bg-cream"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-gold-400/45 bg-white/90 p-8 text-center shadow-[0_18px_45px_rgba(14,47,60,0.06)] sm:p-12">
          <div className="rule-gold absolute inset-x-0 top-0" />
          {eyebrow && (
            <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display mx-auto mt-2 max-w-2xl text-2xl font-semibold text-ink-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink-soft">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/about-us/contact-us"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(224,83,43,0.3)] transition-all hover:bg-brand-600"
            >
              <span>{tCommon("talkDesigner")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
            <Link
              href="/egypt-tours-packages"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-sand/60 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-gold-400 hover:bg-sand"
            >
              <span>{tCommon("explorePackages")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

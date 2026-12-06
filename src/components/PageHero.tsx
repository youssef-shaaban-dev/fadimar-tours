import Image from "next/image";
import { ChevronRight, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

interface PageHeroProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; href: string };
}

export default async function PageHero({
  image,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  parentBreadcrumb,
}: PageHeroProps) {
  const tCommon = await getTranslations("Pages.Common");

  return (
    <section className="hero-pharaoh relative flex min-h-[360px] flex-col justify-end overflow-hidden pt-32 pb-14 sm:min-h-[410px] sm:pt-36 sm:pb-16">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/80"
      />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-cream/75"
        >
          <Link href="/" className="transition-colors hover:text-gold-300">
            {tCommon("home")}
          </Link>
          {parentBreadcrumb && (
            <>
              <ChevronRight className="h-3.5 w-3.5 opacity-60 rtl:rotate-180" />
              <Link
                href={parentBreadcrumb.href}
                className="transition-colors hover:text-gold-300"
              >
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 opacity-60 rtl:rotate-180" />
          <span className="text-gold-300">{breadcrumbLabel}</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-black/40 px-3.5 py-1 text-xs font-medium tracking-[0.14em] text-gold-300 uppercase backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-gold-400" />
          <span className="font-caps">{eyebrow}</span>
        </div>

        <h1 className="font-display mt-4 max-w-4xl text-3xl font-semibold leading-[1.14] tracking-tight text-cream drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)] sm:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import HeroSection from "@/components/home/HeroSection";
import PackagesSection from "@/components/packages/PackagesSection";
import CruisesSection from "@/components/cruises/CruisesSection";
import TravelStylesSection from "@/components/travel-styles/TravelStylesSection";
import MultiDaySection from "@/components/multi-day/MultiDaySection";
import AboutAndContactSection from "@/components/about/AboutAndContactSection";
import GuideSection from "@/components/travel-guide/GuideSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <PackagesSection />
      <CruisesSection />
      <TravelStylesSection />
      <MultiDaySection />
      <AboutAndContactSection />
      <GuideSection />
    </>
  );
}

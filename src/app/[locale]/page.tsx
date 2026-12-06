import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PackagesSection from "@/components/PackagesSection";
import CruisesSection from "@/components/CruisesSection";
import TravelStylesSection from "@/components/TravelStylesSection";
import MultiDaySection from "@/components/MultiDaySection";
import AboutAndContactSection from "@/components/AboutAndContactSection";
import GuideSection from "@/components/GuideSection";
import Footer from "@/components/Footer";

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
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PackagesSection />
        <CruisesSection />
        <TravelStylesSection />
        <MultiDaySection />
        <AboutAndContactSection />
        <GuideSection />
      </main>
      <Footer />
    </div>
  );
}

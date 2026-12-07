import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cinzel, Fraunces, Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — Page Not Found | Fadimar Tours",
  description: "The requested page could not be found.",
  icons: {
    icon: "/images/logo-mark.webp",
  },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jost.variable} ${fraunces.variable} ${cinzel.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-16 text-ink">
        <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-gold-400/45 bg-white/90 p-8 text-center shadow-[0_20px_50px_rgba(14,47,60,0.08)] sm:p-12">
          <div className="rule-gold absolute inset-x-0 top-0" />

          <Link href="/" className="inline-block">
            <Image
              src="/images/logo.webp"
              alt="Fadimar Tours"
              width={140}
              height={96}
              className="mx-auto h-14 w-auto object-contain"
            />
          </Link>

          <p className="font-caps mt-6 text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
            404 • Off the Map
          </p>

          <h1 className="font-display mt-2 text-3xl font-semibold text-ink-900 sm:text-4xl">
            This Route Has Drifted Beyond the Nile
          </h1>

          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            The page you requested could not be found. Return to our homepage to
            explore tailored private Egypt journeys and Nile cruises.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
            >
              Return Home
            </Link>
            <Link
              href="/fr"
              className="inline-flex items-center rounded-full border border-line bg-sand/70 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand"
            >
              Version Française
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}

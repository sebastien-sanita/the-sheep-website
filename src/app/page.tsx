import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SchemaOrg } from "@/components/SchemaOrg";
import {
  HeroSection,
  LogoCloudSection,
  FeaturesOverviewSection,
  HowItWorksSection,
  TestimonialsSection,
  PricingPreviewSection,
  FAQSection,
  CTASection,
} from "@/components/home";

export default function Home() {
  return (
    <>
      <SchemaOrg />
      <Header />
      <main>
        <HeroSection />
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="rounded-xl border border-primary-100 bg-primary-50 px-5 py-4 text-center text-sm text-gray-700">
            The Sheep importe vos données publicitaires dans Google Sheets.{" "}
            <Link href="/application/" className="font-medium text-primary-600 hover:underline">
              Découvrir l&apos;application The Sheep
            </Link>
          </p>
        </section>
        <LogoCloudSection />
        <FeaturesOverviewSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingPreviewSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

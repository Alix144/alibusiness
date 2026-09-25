import { getDictionary, type Locale } from '@/lib/dictionary';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WorkSection } from '@/components/WorkSection';
import { PackagesSection } from '@/components/PackagesSection';
import { CTASection } from '@/components/CTASection';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Footer } from '@/components/Footer';

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolved = await params;
  const locale = (resolved?.locale === 'ar' ? 'ar' : 'en') as Locale;
  const dict = await getDictionary(locale);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Sticky Header */}
      <Header locale={locale} dict={dict.nav} />

      {/* Main Content with Structural Vertical Hairline Motif on sm: breakpoints and up */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <main
          id="main-content"
          className="sm:border-s sm:border-white/[0.15] sm:ps-6 md:ps-10 transition-colors"
        >
          {/* Hero Section */}
          <Hero locale={locale} dict={dict.hero} />

          {/* Work Section (Recent Work with Masonry Grid & Orbit Graphic) */}
          <WorkSection locale={locale} dict={dict.work} />

          {/* Packages Section (The 2 Student Website Packages) */}
          <PackagesSection locale={locale} dict={dict.packages} />

          {/* CTA Section */}
          <CTASection locale={locale} dict={dict.cta} />
        </main>
      </div>

      {/* Footer */}
      <Footer
        locale={locale}
        dict={{
          ...dict.footer,
          home: dict.nav.home,
          work: dict.nav.work,
          packages: dict.nav.packages,
          contact: dict.nav.contact,
          brand: dict.nav.brand,
        }}
      />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton locale={locale} dict={dict.whatsapp} />
    </div>
  );
}

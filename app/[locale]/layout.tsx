import type { Metadata } from 'next';
import '../globals.css';
import { fontLatin, fontArabic } from '@/lib/fonts';
import { getDictionary, type Locale } from '@/lib/dictionary';

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const resolved = await params;
  const locale = (resolved?.locale === 'ar' ? 'ar' : 'en') as Locale;
  const dict = await getDictionary(locale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolved = await params;
  const locale = (resolved?.locale === 'ar' ? 'ar' : 'en') as Locale;
  const isArabic = locale === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  return (
    <html
      lang={locale}
      dir={dir}
      className={`scroll-smooth ${isArabic ? fontArabic.variable : fontLatin.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className={`min-h-screen bg-[#05020e] text-white antialiased selection:bg-[#9E468F] selection:text-white ${
          isArabic ? 'font-arabic' : 'font-sans'
        }`}
      >
        {children}
      </body>
    </html>
  );
}

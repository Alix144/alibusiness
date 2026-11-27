'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/lib/dictionary';

interface CTASectionProps {
  locale: Locale;
  dict: {
    headline: string;
    subheadline: string;
    primary: string;
    secondary: string;
  };
  phoneNumber?: string;
}

export function CTASection({
  locale,
  dict,
  phoneNumber = '96569954663',
}: CTASectionProps) {
  const isRtl = locale === 'ar';
  const defaultMsg =
    locale === 'ar'
      ? 'مرحباً! أود الاستفسار عن بناء موقع بورتفوليو مخصص.'
      : 'Hello! I would like to inquire about building a custom student portfolio.';
  const waUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(defaultMsg)}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Glow orb atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div className="w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] rounded-full bg-gradient-to-tr from-[#8E1E69]/25 via-[#5B2188]/30 to-[#FF00D4]/15 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-purple-300 mb-6">
          <span>Ali Youssef</span>
        </div>

        {/* Bold Hook Statement */}
        <h2
          id="cta-headline"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto leading-tight"
        >
          {dict.headline}
        </h2>

        {/* Decorative line */}
        <div className="line-style mx-auto mt-5 mb-5" />

        {/* Subheadline */}
        <p
          id="cta-subheadline"
          className="text-base sm:text-lg text-white/70 max-w-xl mx-auto leading-relaxed"
        >
          {dict.subheadline}
        </p>

        {/* Prominent CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
          <a
            id="cta-whatsapp-btn"
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto px-8 py-4 rounded-full text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2.5 shadow-xl cursor-pointer"
          >
            <div className="relative w-5 h-5 shrink-0">
              <Image
                src="https://ik.imagekit.io/imgy4/Images%20used%20in%20websites/whatsapp%20(4).png?updatedAt=1793486598220"
                alt="WhatsApp"
                fill
                className="object-contain"
                sizes="20px"
                referrerPolicy="no-referrer"
              />
            </div>
            <span>{dict.primary}</span>
          </a>

          <a
            id="cta-packages-btn"
            href="#packages"
            className="btn-secondary w-full sm:w-auto px-8 py-4 rounded-full text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{dict.secondary}</span>
            <ArrowRight
              className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`}
            />
          </a>
        </div>
      </div>
    </section>
  );
}

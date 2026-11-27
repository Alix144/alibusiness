'use client';

import React from 'react';
import { Check, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/lib/dictionary';

interface PackageItem {
  id: string;
  name: string;
  badge: string;
  price: string;
  period: string;
  description: string;
  delivery: string;
  whatsappMessage?: string;
  features: string[];
}

interface PackagesSectionProps {
  locale: Locale;
  dict: {
    title: string;
    subtitle: string;
    currency: string;
    deliveryLabel: string;
    popularBadge: string;
    orderPackage: string;
    items: PackageItem[];
  };
  phoneNumber?: string;
}

export function PackagesSection({
  locale,
  dict,
  phoneNumber = '96569954663',
}: PackagesSectionProps) {
  const isRtl = locale === 'ar';

  const getWhatsAppUrl = (pkg: PackageItem) => {
    const fallbackMsg =
      pkg.id === 'package-b' || pkg.id === 'pro'
        ? "Hi👋 I'd like to order Package B (30 KD), the portfolio with the editing dashboard. What do you need from me to get started?"
        : "Hi👋 I'd like to order Package A (20 KD) for my portfolio website. What do you need from me to get started?";
    const message = pkg.whatsappMessage || fallbackMsg;
    return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="packages" className="relative py-16 sm:py-24">
      {/* Background glow orb behind packages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <div className="w-[500px] h-[500px] rounded-full bg-[#8E1E69]/15 blur-[140px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2
            id="packages-section-title"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            {dict.title}
          </h2>
          <div className="line-style mx-auto mt-3 mb-4" />
          <p className="text-sm sm:text-base text-white/70">{dict.subtitle}</p>

          {/* Payment after project development widget - compact, no text line break */}
          <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-gradient-to-r from-emerald-500/10 via-purple-500/10 to-pink-500/10 border border-emerald-400/25 backdrop-blur-md shadow-md shadow-emerald-950/20 max-w-full">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold text-white whitespace-nowrap">
              {isRtl ? 'الدفع بعد اكتمال ومعاينة المشروع' : 'Payment After Project Development'}
            </span>
          </div>
        </div>

        {/* Two Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {dict.items.map((pkg, index) => {
            const isPro = pkg.id === 'package-b' || pkg.id === 'pro';

            return (
              <div
                key={pkg.id}
                id={`package-card-${pkg.id}`}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                  isPro
                    ? 'bg-gradient-to-b from-[#1c0a33] to-[#0c041c] border-2 border-[#9E468F]/70 shadow-[0_0_40px_rgba(158,70,143,0.25)]'
                    : 'bg-white/[0.03] border border-white/[0.1] hover:border-white/20'
                }`}
              >
                {/* Optional Top Badge */}
                {pkg.badge && (
                  <div
                    className={`absolute -top-3.5 z-20 ${
                      isRtl ? 'left-8' : 'right-8'
                    }`}
                  >
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#5B2188] to-[#9E468F] text-white shadow-md">
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Package Name */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {pkg.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-white/60 mt-2 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Price Block */}
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      {pkg.price}
                    </span>
                    <span className="text-base sm:text-lg text-purple-300 font-bold">
                      {dict.currency}
                    </span>
                    <span className="text-xs text-white/50 font-normal ms-2">
                      / {pkg.period}
                    </span>
                  </div>

                  {/* Delivery time badge if specified */}
                  {pkg.delivery && (
                    <div className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-emerald-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{pkg.delivery}</span>
                    </div>
                  )}

                  {/* Features List */}
                  <div className="mt-8 space-y-3.5 pt-6 border-t border-white/10">
                    {pkg.features.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-white/80"
                      >
                        <div
                          className={`mt-0.5 rounded-full p-0.5 shrink-0 ${
                            isPro
                              ? 'bg-[#9E468F]/30 text-purple-200'
                              : 'bg-white/10 text-white/70'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call to action button */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <a
                    id={`order-${pkg.id}-btn`}
                    href={getWhatsAppUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      isPro ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    <span>{dict.orderPackage}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`}
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

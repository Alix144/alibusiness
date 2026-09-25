'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Locale } from '@/lib/dictionary';

interface HeroProps {
  locale: Locale;
  dict: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
  };
}

export function Hero({ locale, dict }: HeroProps) {
  const isRtl = locale === 'ar';

  return (
    <section
      id="hero"
      className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden"
    >
      {/* Atmosphere glowing color orbs behind hero content with radial gradient mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 68% at 50% 40%, #000 20%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0.2) 68%, transparent 88%)',
          maskImage:
            'radial-gradient(ellipse 80% 68% at 50% 40%, #000 20%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0.2) 68%, transparent 88%)',
        }}
      >
        {/* Orb 1: Magenta / Pink Tone (#8E1E69) - Centered & softened */}
        <div className="absolute top-[26%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] sm:w-[380px] lg:w-[480px] h-[220px] sm:h-[380px] lg:h-[480px] rounded-full bg-[#8E1E69]/30 blur-[60px] sm:blur-[90px] lg:blur-[110px]" />

        {/* Orb 2: Deep Purple Tone (#8351D4) - Inward buffer for mobile viewports */}
        <div className="absolute top-[30%] sm:top-1/3 left-[36%] sm:left-[28%] lg:left-1/4 -translate-x-1/2 w-[190px] sm:w-[320px] lg:w-[400px] h-[190px] sm:h-[320px] lg:h-[400px] rounded-full bg-[#8351D4]/25 blur-[55px] sm:blur-[85px] lg:blur-[115px]" />

        {/* Orb 3: Radiant Fuchsia Tone (#FF00D4) - Raised to prevent desktop bottom cut-off */}
        <div className="absolute top-[38%] sm:top-[40%] lg:top-[44%] right-[34%] sm:right-[26%] lg:right-1/4 translate-x-1/2 sm:translate-x-0 w-[180px] sm:w-[280px] lg:w-[360px] h-[180px] sm:h-[280px] lg:h-[360px] rounded-full bg-[#FF00D4]/20 blur-[50px] sm:blur-[80px] lg:blur-[105px]" />

        {/* Orb 4: Subtle Warm Ruby Accent (#FF2222) - Tucked into upper region */}
        <div className="absolute top-14 sm:top-18 lg:top-20 right-[38%] sm:right-1/3 translate-x-1/2 sm:translate-x-0 w-[150px] sm:w-[220px] lg:w-[280px] h-[150px] sm:h-[220px] lg:h-[280px] rounded-full bg-[#FF2222]/15 blur-[45px] sm:blur-[70px] lg:blur-[90px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Student Badge Pill */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 sm:mb-8 text-xs sm:text-sm font-medium text-purple-300">
          <span>{dict.badge}</span>
        </div>

        {/* Big Hook Headline */}
        <h1
          id="hero-headline"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.18] sm:leading-[1.15]"
        >
          {dict.headline}
        </h1>

        {/* Small horizontal decorative accent line (.line-style) */}
        <div className="line-style mx-auto mt-6 mb-8" />

        {/* CTAs: Side-by-side on sm+, stacked on mobile */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
          {/* Primary CTA */}
          <a
            id="hero-primary-cta"
            href="#packages"
            className="btn-primary w-full sm:w-auto px-8 py-3.5 rounded-full text-base font-semibold inline-flex items-center justify-center gap-2 shadow-lg group cursor-pointer"
          >
            <span>{dict.primaryCta}</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${
                isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''
              }`}
            />
          </a>

          {/* Secondary CTA */}
          <a
            id="hero-secondary-cta"
            href="#work"
            className="btn-secondary w-full sm:w-auto px-8 py-3.5 rounded-full text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{dict.secondaryCta}</span>
          </a>
        </div>

        {/* Student Value Highlights Strip */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {dict.stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05]"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-start">
                <span className="font-bold text-white text-base sm:text-lg">
                  {stat.value}
                </span>{' '}
                <span className="text-xs sm:text-sm text-white/60">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, MessageCircle } from 'lucide-react';
import type { Locale } from '@/lib/dictionary';

interface FooterProps {
  locale: Locale;
  dict: {
    brand: string;
    tagline: string;
    quickLinks: string;
    social?: string;
    rights: string;
    studentNote: string;
    home: string;
    work: string;
    packages: string;
    contact: string;
  };
}

export function Footer({ locale, dict }: FooterProps) {
  const isRtl = locale === 'ar';

  return (
    <footer
      id="main-footer"
      className="border-t border-white/10 bg-[#05020e]/80 backdrop-blur-md pt-14 pb-12 text-white/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10 items-start">
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-2">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2.5 mb-4 group"
            >
              <Image
                src="https://ivory-cat-787618.hostingersite.com/wp-content/uploads/2026/09/logo.png"
                alt={dict.brand}
                width={36}
                height={36}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-transform duration-200"
                referrerPolicy="no-referrer"
              />
              <span className="font-extrabold tracking-wider text-lg text-white group-hover:text-purple-300 transition-colors">
                {dict.brand}
              </span>
            </Link>
            <p className="text-sm text-white/60 max-w-sm leading-relaxed">
              {dict.tagline}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-purple-300/80 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{dict.studentNote}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {dict.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#hero"
                  className="hover:text-white transition-colors"
                >
                  {dict.home}
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  className="hover:text-white transition-colors"
                >
                  {dict.work}
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="hover:text-white transition-colors"
                >
                  {dict.packages}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  {dict.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Instagram & WhatsApp Icons */}
          <div className={`flex items-center gap-3 ${isRtl ? 'md:justify-start' : 'md:justify-end'}`}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#FF00D4] hover:border-[#9E468F]/60 transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(255,0,212,0.3)]"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#25D366] hover:border-[#25D366]/60 transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(37,211,102,0.3)] group"
            >
              <div className="relative w-5 h-5">
                <Image
                  src="https://ivory-cat-787618.hostingersite.com/wp-content/uploads/2026/09/whatsapp-2-e1790340052637.png"
                  alt="WhatsApp"
                  fill
                  className="object-contain"
                  sizes="20px"
                  referrerPolicy="no-referrer"
                />
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Bar: Copyright Only */}
        <div className="mt-8 flex items-center justify-between text-xs text-white/50">
          <p>© {new Date().getFullYear()} {dict.brand}. {dict.rights}</p>
        </div>
      </div>
    </footer>
  );
}

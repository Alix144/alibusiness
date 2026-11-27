'use client';

import React from 'react';
import Image from 'next/image';
import type { Locale } from '@/lib/dictionary';

interface WhatsAppButtonProps {
  locale: Locale;
  dict: {
    tooltip: string;
    online: string;
    defaultMessage: string;
  };
  phoneNumber?: string;
}

export function WhatsAppButton({
  locale,
  dict,
  phoneNumber = '96569954663',
}: WhatsAppButtonProps) {
  const isRtl = locale === 'ar';
  const encodedMsg = encodeURIComponent(dict.defaultMessage);
  const waUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMsg}`;

  return (
    <div
      id="whatsapp-floating-container"
      className={`fixed bottom-6 z-50 transition-transform duration-300 ${
        isRtl ? 'left-6' : 'right-6'
      }`}
    >
      <a
        id="whatsapp-floating-btn"
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.tooltip}
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white animate-wa-pulse transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-hidden focus:ring-4 focus:ring-[#25D366]/40 shadow-xl"
      >
        {/* Custom WhatsApp Image Icon */}
        <div className="relative w-8 h-8 sm:w-9 sm:h-9">
          <Image
            src="https://ik.imagekit.io/imgy4/Images%20used%20in%20websites/whatsapp%20(4).png?updatedAt=1793486598220"
            alt="WhatsApp"
            fill
            className="object-contain"
            sizes="(max-width: 640px) 32px, 36px"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Floating tooltip label */}
        <span
          className={`absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-[#110521] border border-white/20 shadow-xl bottom-full mb-3 ${
            isRtl ? 'left-0' : 'right-0'
          }`}
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#25D366] me-1.5 animate-ping" />
          {dict.tooltip}
        </span>
      </a>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Locale } from '@/lib/dictionary';

interface HeaderProps {
  locale: Locale;
  dict: {
    brand: string;
    home: string;
    work: string;
    packages: string;
    contact: string;
    orderNow: string;
    switchLocale: string;
    localeCode: string;
    currentLocale: string;
  };
}

export function Header({ locale, dict }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isRtl = locale === 'ar';
  const targetLocale = isRtl ? 'en' : 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: dict.home, href: `#hero` },
    { label: dict.work, href: `#work` },
    { label: dict.packages, href: `#packages` },
    { label: dict.contact, href: `#contact` },
  ];

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#05020e]/85 backdrop-blur-md border-b border-[#ffffff1a] py-3.5 shadow-lg shadow-purple-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link
            id="brand-logo"
            href={`/${locale}`}
            className="flex items-center gap-2.5 group focus:outline-hidden"
          >
            <Image
              src="https://ivory-cat-787618.hostingersite.com/wp-content/uploads/2026/09/logo.png"
              alt={dict.brand}
              width={36}
              height={36}
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-transform duration-200"
              priority
              referrerPolicy="no-referrer"
            />
            <span className="font-extrabold tracking-wider text-base sm:text-lg text-white group-hover:text-purple-300 transition-colors">
              {dict.brand}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Language Switcher & Order Button */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Locale Switcher Button */}
            <Link
              id="locale-switcher-btn"
              href={`/${targetLocale}`}
              className="flex items-center justify-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold text-white/80 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200"
              aria-label={`Switch to ${dict.switchLocale}`}
            >
              <Globe className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden sm:inline">{dict.switchLocale}</span>
            </Link>

            {/* Order Button (Desktop) */}
            <a
              id="header-order-btn"
              href="#packages"
              className="hidden sm:inline-flex items-center gap-1.5 btn-primary text-xs sm:text-sm font-medium px-4 py-2 rounded-full"
            >
              <span>{dict.orderNow}</span>
              <ArrowUpRight
                className={`w-3.5 h-3.5 ${isRtl ? 'rotate-[-90deg]' : ''}`}
              />
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-in Drawer & Backdrop with Smooth Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop Fade */}
            <motion.div
              id="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Slide Drawer */}
            <motion.div
              id="mobile-menu-drawer"
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{
                type: 'spring',
                damping: 28,
                stiffness: 260,
                mass: 0.85,
              }}
              className={`fixed top-0 bottom-0 z-50 w-72 max-w-[85vw] bg-[#0c041d] border-[#ffffff1f] p-6 flex flex-col justify-between shadow-2xl ${
                isRtl
                  ? 'left-0 border-r border-hairline'
                  : 'right-0 border-l border-hairline'
              }`}
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="https://ivory-cat-787618.hostingersite.com/wp-content/uploads/2026/09/logo.png"
                      alt={dict.brand}
                      width={28}
                      height={28}
                      className="w-7 h-7 object-contain shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-bold text-sm text-white">
                      {dict.brand}
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Nav Links */}
                <nav className="flex flex-col gap-2 mt-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-medium text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded-lg transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Bottom Actions in Mobile Drawer */}
              <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
                <Link
                  href={`/${targetLocale}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <Globe className="w-4 h-4 text-purple-400" />
                  <span>{dict.switchLocale}</span>
                </Link>
                <a
                  href="#packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary text-center text-sm font-medium py-3 rounded-lg"
                >
                  {dict.orderNow}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}

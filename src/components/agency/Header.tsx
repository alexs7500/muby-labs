'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import { MubyLogo } from '@/components/brand/MubyLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  dict: Dictionary;
}

export const Header: React.FC<HeaderProps> = ({ dict }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const locale = dict.locale;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: dict.nav.home, href: buildLocaleUrl(locale) },
    { label: dict.nav.services, href: buildLocaleUrl(locale, '/services') },
    { label: dict.nav.solutions, href: buildLocaleUrl(locale, '/solutions') },
    { label: dict.nav.portfolio, href: buildLocaleUrl(locale, '/portfolio') },
    { label: dict.nav.about, href: buildLocaleUrl(locale, '/about') },
    { label: dict.nav.blog, href: buildLocaleUrl(locale, '/blog') },
    { label: dict.nav.contact, href: buildLocaleUrl(locale, '/contact') },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-xs'
          : 'bg-white/90 backdrop-blur-sm border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 py-3">
        <Link href={buildLocaleUrl(locale)} aria-label="MUBY LABS">
          <MubyLogo variant="light" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#2563EB] font-semibold'
                    : 'text-slate-600 hover:text-[#101827]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher currentLocale={locale} variant="light" label={dict.nav.languageLabel} />
          </div>

          <Link
            href={buildLocaleUrl(locale, '/contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold shadow-xs transition-all"
          >
            <span>{dict.nav.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#101827] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-5 space-y-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#2563EB] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
            <LanguageSwitcher currentLocale={locale} variant="light" label={dict.nav.languageLabel} />
            <Link
              href={buildLocaleUrl(locale, '/contact')}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold"
            >
              <span>{dict.nav.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

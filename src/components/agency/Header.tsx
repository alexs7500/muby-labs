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

  const isHomeRoute = pathname === `/${locale}` || pathname === `/${locale}/`;
  const transparentOverDarkHero = isHomeRoute && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: dict.nav.home, href: buildLocaleUrl(locale) },
    { label: dict.nav.services, href: buildLocaleUrl(locale, '/services') },
    { label: dict.nav.solutions, href: buildLocaleUrl(locale, '/solutions') },
    { label: dict.nav.exploreDesigns, href: buildLocaleUrl(locale, '/explore-designs') },
    { label: dict.nav.portfolio, href: buildLocaleUrl(locale, '/portfolio') },
    { label: dict.nav.about, href: buildLocaleUrl(locale, '/about') },
    { label: dict.nav.contact, href: buildLocaleUrl(locale, '/contact') },
  ];

  return (
    <header
      className={`${
        isHomeRoute ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        transparentOverDarkHero
          ? 'bg-transparent border-transparent text-white'
          : 'bg-white/95 backdrop-blur-md border-slate-200/90 text-[#101827] shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 py-3">
        <Link href={buildLocaleUrl(locale)} aria-label="MUBY LABS">
          <MubyLogo variant={transparentOverDarkHero ? 'dark' : 'light'} />
        </Link>

        {/* Desktop Nav with Animated Underline */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#2563EB] after:origin-left after:transition-transform after:duration-300 ${
                  isActive
                    ? transparentOverDarkHero
                      ? 'text-white font-semibold after:scale-x-100'
                      : 'text-[#2563EB] font-semibold after:scale-x-100'
                    : transparentOverDarkHero
                    ? 'text-slate-200 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                    : 'text-slate-600 hover:text-[#101827] after:scale-x-0 hover:after:scale-x-100'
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
            <LanguageSwitcher
              currentLocale={locale}
              variant={transparentOverDarkHero ? 'dark' : 'light'}
              label={dict.nav.languageLabel}
            />
          </div>

          <Link
            href={buildLocaleUrl(locale, '/contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-sm font-semibold shadow-sm hover:shadow-[0_0_24px_rgba(37,99,235,0.45)] transition-all"
          >
            <span>{dict.nav.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 rounded-lg border transition-colors cursor-pointer ${
              transparentOverDarkHero
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-slate-200 text-[#101827] hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white text-[#101827] ${
          mobileOpen ? 'max-h-[460px] border-t border-slate-200 shadow-xl' : 'max-h-0'
        }`}
      >
        <div className="px-4 py-5 space-y-3">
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
      </div>
    </header>
  );
};

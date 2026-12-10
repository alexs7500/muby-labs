'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, MessageCircle, ArrowUpRight, Lock } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';
import { buildLocaleUrl } from '@/lib/i18n';
import { MubyLogo } from '@/components/brand/MubyLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FooterProps {
  dict: Dictionary;
  contactEmail: string;
  whatsappNumber: string;
  linkedinUrl: string;
}

export const Footer: React.FC<FooterProps> = ({
  dict,
  contactEmail,
  whatsappNumber,
  linkedinUrl,
}) => {
  const locale = dict.locale;
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setCurrentYear(new Date().getFullYear());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(dict.whatsapp.defaultMessage)}`
    : buildLocaleUrl(locale, '/contact');

  return (
    <footer className="bg-[#101827] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <MubyLogo variant="dark" showTagline tagline={dict.brand.positioning} />
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              {dict.brand.slogan}
            </p>
            <div className="pt-2">
              <LanguageSwitcher currentLocale={locale} variant="dark" label={dict.nav.languageLabel} />
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {dict.footer.companyHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={buildLocaleUrl(locale, '/about')} className="hover:text-white transition-colors">
                  {dict.footer.links.about}
                </Link>
              </li>
              <li>
                <Link href={`${buildLocaleUrl(locale)}#process`} className="hover:text-white transition-colors">
                  {dict.footer.links.process}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/portfolio')} className="hover:text-white transition-colors">
                  {dict.footer.links.portfolio}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/explore-designs')} className="hover:text-white transition-colors">
                  {dict.nav.exploreDesigns}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/project-configurator')} className="hover:text-white transition-colors">
                  {locale === 'es' ? 'Configurador de Proyectos' : 'Project Configurator'}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/blog')} className="hover:text-white transition-colors">
                  {dict.footer.links.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {dict.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={buildLocaleUrl(locale, '/services')} className="hover:text-white transition-colors">
                  {dict.footer.links.webDev}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/services')} className="hover:text-white transition-colors">
                  {dict.footer.links.customSoftware}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/services')} className="hover:text-white transition-colors">
                  {dict.footer.links.automation}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {dict.footer.contactHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target={whatsappNumber ? '_blank' : undefined}
                  rel={whatsappNumber ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    {dict.footer.links.whatsapp}
                    {whatsappNumber ? ' (+51 921 751 075)' : ''}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>{dict.footer.links.linkedin}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/contact')} className="hover:text-white transition-colors">
                  {dict.footer.links.contactForm}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {dict.footer.legalHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={buildLocaleUrl(locale, '/privacy')} className="hover:text-white transition-colors">
                  {dict.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/terms')} className="hover:text-white transition-colors">
                  {dict.footer.links.terms}
                </Link>
              </li>
              <li>
                <Link href={buildLocaleUrl(locale, '/cookies')} className="hover:text-white transition-colors">
                  {dict.footer.links.cookies}
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>Admin</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {dict.brand.name}. {dict.footer.rightsReserved}
          </p>
          <p className="text-slate-500">{dict.brand.slogan}</p>
        </div>
      </div>
    </footer>
  );
};

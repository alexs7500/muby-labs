'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Dictionary } from '@/lib/i18n/types';

interface WhatsAppButtonProps {
  dict: Dictionary;
  whatsappNumber: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  dict,
  whatsappNumber,
}) => {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  if (!cleanNumber) {
    return null;
  }

  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    dict.whatsapp.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.whatsapp.ariaLabel}
      title={dict.whatsapp.tooltip}
      className="fixed bottom-6 right-6 z-40 group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#101827] hover:bg-[#2563EB] text-white shadow-lg border border-slate-700/60 transition-all duration-200 hover:-translate-y-0.5"
    >
      <span className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
        <MessageCircle className="w-4 h-4 fill-current" />
      </span>
      <span className="hidden sm:inline text-xs font-semibold pr-1">
        {dict.whatsapp.tooltip}
      </span>
    </a>
  );
};

import React from 'react';

interface MubyLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  tagline?: string;
}

/**
 * Original typographic logo and geometric 'M' emblem for MUBY LABS.
 */
export const MubyLogo: React.FC<MubyLogoProps> = ({
  variant = 'light',
  showTagline = false,
  tagline,
}) => {
  const isDarkSurface = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
          isDarkSurface
            ? 'bg-white/10 border border-white/15'
            : 'bg-[#101827] border border-slate-800'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path
            d="M8 30V11L20 22L32 11V30"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 22L32 11"
            stroke="#2563EB"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="11" r="2.4" fill="#2563EB" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            isDarkSurface ? 'text-white' : 'text-[#101827]'
          }`}
        >
          MUBY <span className="text-[#2563EB]">LABS</span>
        </span>
        {showTagline && tagline && (
          <span
            className={`text-[10px] font-medium tracking-wide mt-1 ${
              isDarkSurface ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {tagline}
          </span>
        )}
      </div>
    </div>
  );
};

import React, { useId } from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
}) => {
  const uid = useId().replace(/:/g, '');
  const shieldId = `od-shield-${uid}`;
  const orangeId = `od-orange-${uid}`;
  const iconSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const wordSize = size === 'sm' ? 'text-xl' : 'text-[1.45rem]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={shieldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D68E2" />
            <stop offset="100%" stopColor="#0B3B8C" />
          </linearGradient>
          <linearGradient id={orangeId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#FB923C" />
          </linearGradient>
        </defs>
        <path
          d="M32 5 11 13.5v16.8c0 14.3 9 25.1 21 29.2 12-4.1 21-14.9 21-29.2V13.5L32 5Z"
          fill={`url(#${shieldId})`}
        />
        <path
          d="M32 10.5 16 17v13.2c0 11 6.7 19.6 16 23.2 9.3-3.6 16-12.2 16-23.2V17L32 10.5Z"
          fill="#FFFFFF"
          fillOpacity="0.1"
        />
        <path
          d="M21 33.5 28.5 41 47 21"
          fill="none"
          stroke={`url(#${orangeId})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M41 20.5h7.2v7.2"
          fill="none"
          stroke={`url(#${orangeId})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`font-display ${wordSize} font-extrabold tracking-tight`}>
          <span className={variant === 'light' ? 'text-white' : 'text-[#0B1F44]'}>
            Own
          </span>
          <span className="text-[#F97316]">Duty</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.09em] ${
              variant === 'light' ? 'text-blue-200/80' : 'text-slate-500'
            }`}
          >
            Personal Task Assistant
          </span>
        )}
      </span>
    </span>
  );
};

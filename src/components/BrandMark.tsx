import { useState } from 'react';
import { OFFICIAL_LOGO_URL } from '../data/defaultConfig';

interface BrandMarkProps {
  showWordmark?: boolean;
  wordmark?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
}

export function BrandMark({
  showWordmark = true,
  wordmark = 'Família Pet',
  className = '',
  size = 'sm',
  tone = 'dark',
}: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  const imgSizeClass =
    size === 'lg'
      ? 'h-20 w-20 rounded-full'
      : size === 'md'
        ? 'h-12 w-12 rounded-full'
        : 'h-10 w-10 rounded-full';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {!imgError ? (
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Logo Família Pet – Creche e Pousada"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${imgSizeClass} object-cover bg-white p-0.5 ring-2 ring-[#FF2E93]/80 shadow-sm shrink-0`}
        />
      ) : (
        <svg
          viewBox="0 0 100 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-auto shrink-0"
          aria-hidden="true"
        >
          <path
            d="M15 44L50 14L85 44V74H15V44Z"
            stroke="#00A6CE"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="48" r="10" fill="#FF1E8E" />
        </svg>
      )}
      {showWordmark && (
        <span
          className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
            tone === 'light' ? 'text-white' : 'text-[#082F49]'
          }`}
        >
          {wordmark}
        </span>
      )}
    </span>
  );
}

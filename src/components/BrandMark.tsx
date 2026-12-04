import { useState } from 'react';
import { OFFICIAL_LOGO_URL } from '../data/defaultConfig';

interface BrandMarkProps {
  showWordmark?: boolean;
  wordmark?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({
  showWordmark = true,
  wordmark = 'Família Pet',
  className = '',
  size = 'sm',
}: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  const imgSizeClass =
    size === 'lg'
      ? 'h-16 w-16 rounded-2xl'
      : size === 'md'
        ? 'h-12 w-12 rounded-xl'
        : 'h-10 w-10 rounded-xl';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {!imgError ? (
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Logo Família Pet – Creche e Pousada"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${imgSizeClass} object-contain bg-white p-0.5 border border-[#008E97]/15 shrink-0`}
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
            stroke="#075B62"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="48" r="10" fill="#E84E9A" />
        </svg>
      )}
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-[#075B62]">
          {wordmark}
        </span>
      )}
    </span>
  );
}

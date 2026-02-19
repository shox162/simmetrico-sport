'use client';

import type { Lang } from '@/lib/i18n';

const FLAG_SIZE = 40;

/** SVG zastave zemalja – uvek se prikazuju (bez emoji) */
export default function FlagIcon({ lang, size = FLAG_SIZE }: { lang: Lang; size?: number }) {
  const w = size;
  const h = Math.round(size * (2 / 3));

  if (lang === 'sr') {
    return (
      <svg width={w} height={h} viewBox="0 0 36 24" fill="none" className="flag-icon" aria-hidden>
        <rect width="36" height="8" fill="#C6363C" />
        <rect y="8" width="36" height="8" fill="#0C4076" />
        <rect y="16" width="36" height="8" fill="#fff" />
      </svg>
    );
  }

  if (lang === 'en') {
    return (
      <svg width={w} height={h} viewBox="0 0 60 30" fill="none" className="flag-icon" aria-hidden>
        <rect width="60" height="30" fill="#012169" />
        <path
          d="M0 0l60 30M60 0L0 30"
          stroke="#fff"
          strokeWidth="6"
        />
        <path
          d="M0 0l60 30M60 0L0 30"
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  }

  if (lang === 'it') {
    return (
      <svg width={w} height={h} viewBox="0 0 30 20" fill="none" className="flag-icon" aria-hidden>
        <rect width="10" height="20" fill="#009246" />
        <rect x="10" width="10" height="20" fill="#fff" />
        <rect x="20" width="10" height="20" fill="#CE2B37" />
      </svg>
    );
  }

  return null;
}

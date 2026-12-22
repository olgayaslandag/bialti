'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { useState } from 'react';
import { MEDIA } from '@/lib/data';

type BialtiLogoProps = {
  tone?: 'light' | 'dark';
  className?: string;
};

export function BialtiLogo({ tone = 'light', className = '' }: BialtiLogoProps) {
  const isDark = tone === 'dark';
  const src = isDark ? MEDIA.logoDark : MEDIA.logoLight;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgFailed = failedSrc === src;

  return (
    <Link
      href="/"
      className={`inline-flex flex-col items-stretch w-36 shrink-0 gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-burgundy rounded-sm ${className}`}
      aria-label="BIALTI Outdoor Solutions Home"
    >
      {!imgFailed ? (
        <img
          src={src}
          alt="BIALTI"
          width={478}
          height={98}
          onError={() => setFailedSrc(src)}
          className="w-full h-auto object-contain block"
        />
      ) : (
        <div className="flex items-center justify-center leading-none">
          <span
            className={`font-display text-[26px] font-extrabold tracking-[0.06em] leading-none ${
              isDark ? 'text-white' : 'text-charcoal'
            }`}
          >
            BIALTI
          </span>
        </div>
      )}
      <span
        className={`w-full text-center font-label text-[9px] font-semibold uppercase leading-none whitespace-nowrap ${
          isDark ? 'text-white/80' : 'text-ink-muted'
        }`}
        style={{ letterSpacing: '0.23em' }}
      >
        OUTDOOR SOLUTIONS
      </span>
    </Link>
  );
}

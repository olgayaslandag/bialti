'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { FALLBACK_MEDIA } from '@/lib/data';

type ArchImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function ArchImage({
  src,
  alt,
  className = '',
  priority = false,
}: ArchImageProps) {
  const [errorState, setErrorState] = useState<{
    src: string;
    stage: 0 | 1 | 2;
  }>({ src, stage: 0 });

  const stage = errorState.src === src ? errorState.stage : 0;
  const fallback = FALLBACK_MEDIA[src];

  if (stage === 2) {
    return (
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-charcoal to-dark-surface text-charcoal-muted p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-7 h-7 text-brand-burgundy" aria-hidden="true" />
        <span className="font-label text-[11px] uppercase tracking-wider text-on-charcoal/80">
          {alt}
        </span>
      </div>
    );
  }

  const currentSrc = stage === 1 && fallback ? fallback : src;

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy={currentSrc.startsWith('http') ? 'no-referrer' : undefined}
      onError={() => {
        if (stage === 0 && fallback && fallback !== src) {
          setErrorState({ src, stage: 1 });
        } else {
          setErrorState({ src, stage: 2 });
        }
      }}
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
    />
  );
}

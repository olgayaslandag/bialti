'use client';

import { RotateCcw } from 'lucide-react';
import { resetCookieConsent } from './CookieConsent';

export function CookieResetButton() {
  return (
    <button
      type="button"
      onClick={resetCookieConsent}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[22px] bg-brand-burgundy text-white font-label text-[12px] font-bold uppercase tracking-[0.04em] hover:bg-brand-burgundy-dark transition-colors cursor-pointer"
    >
      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Çerez Tercihlerimi Güncelle</span>
    </button>
  );
}

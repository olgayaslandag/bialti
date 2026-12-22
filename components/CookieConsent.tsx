'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie } from 'lucide-react';
import { useLanguage } from './LanguageContext';

const STORAGE_KEY = 'bialti_cookie_consent';
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot(): 'accepted' | 'rejected' | 'unset' {
  const val = window.localStorage.getItem(STORAGE_KEY);
  if (val === 'accepted' || val === 'rejected') return val;
  return 'unset';
}

function getServerSnapshot(): 'accepted' | 'rejected' | 'unset' {
  return 'accepted';
}

export function resetCookieConsent() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
  emitChange();
}

export function CookieConsent() {
  const { t } = useLanguage();
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    window.localStorage.setItem(STORAGE_KEY, choice);
    emitChange();
  };

  return (
    <AnimatePresence>
      {status === 'unset' && (
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label={t.cookieAriaLabel}
          className="fixed right-4 bottom-4 left-4 sm:right-6 sm:bottom-6 sm:left-6 z-[1100] pointer-events-none"
        >
          <div className="w-full max-w-[980px] mx-auto px-5 py-4 sm:px-[22px] sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-7 bg-white border border-border-subtle rounded-[16px] shadow-[0_18px_50px_rgba(28,30,33,0.18)] pointer-events-auto">
            <div className="flex items-start gap-3.5">
              <div
                className="w-[34px] h-[34px] shrink-0 grid place-items-center text-brand-burgundy bg-warm-stone border border-brand-burgundy/25 rounded-full"
                aria-hidden="true"
              >
                <Cookie className="w-[18px] h-[18px]" strokeWidth={1.7} />
              </div>
              <div>
                <strong className="block mb-1 font-title text-[14px] font-bold text-charcoal leading-tight">
                  {t.cookieTitle}
                </strong>
                <p className="max-w-[650px] m-0 font-body text-[12px] leading-[1.6] text-ink-muted">
                  {t.cookieBodyStart}{' '}
                  <Link
                    href="/gizlilik-politikasi"
                    className="font-label font-bold text-brand-burgundy hover:text-brand-burgundy-dark underline-offset-2 hover:underline transition-colors"
                  >
                    {t.cookiePolicyLink}
                  </Link>
                  {t.cookieBodyEnd}
                </p>
              </div>
            </div>

            <div className="flex flex-none items-center gap-2.5 sm:justify-end">
              <button
                type="button"
                onClick={() => handleChoice('rejected')}
                className="min-h-[42px] px-[17px] rounded-[22px] font-label text-[11px] font-extrabold text-ink-muted bg-white border border-border-subtle hover:text-charcoal hover:border-outline-soft transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.cookieReject}
              </button>
              <button
                type="button"
                onClick={() => handleChoice('accepted')}
                className="min-h-[42px] px-[17px] rounded-[22px] font-label text-[11px] font-extrabold text-white bg-brand-burgundy border border-brand-burgundy hover:bg-brand-burgundy-dark hover:border-brand-burgundy-dark transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.cookieAccept}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

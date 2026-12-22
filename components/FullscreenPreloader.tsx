'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';

// Set to false once review is complete so the preloader dismisses normally.
const PRELOADER_PREVIEW_LOOP = false;

type LetterConfig = {
  char: string;
  initial: {
    x: number;
    y: number;
    rotate?: number;
    scale?: number;
    opacity: number;
  };
  delay: number;
};

const LETTERS: LetterConfig[] = [
  {
    char: 'B',
    initial: { x: -160, y: 0, rotate: -8, opacity: 0 },
    delay: 0.05,
  },
  {
    char: 'I',
    initial: { x: 0, y: -130, rotate: 0, opacity: 0 },
    delay: 0.14,
  },
  {
    char: 'A',
    initial: { x: 0, y: 140, scale: 0.72, opacity: 0 },
    delay: 0.22,
  },
  {
    char: 'L',
    initial: { x: 150, y: 0, rotate: 8, opacity: 0 },
    delay: 0.3,
  },
  {
    char: 'T',
    initial: { x: -30, y: -130, rotate: -5, opacity: 0 },
    delay: 0.38,
  },
  {
    char: 'I',
    initial: { x: 110, y: 120, rotate: 5, opacity: 0 },
    delay: 0.46,
  },
];

export function FullscreenPreloader() {
  const pathname = usePathname();
  const [prevPath, setPrevPath] = useState(pathname);
  const [visible, setVisible] = useState(true);
  const [cycle, setCycle] = useState(0);

  // Trigger preloader again whenever the route path changes
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setVisible(true);
    setCycle((c) => c + 1);
  }

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (PRELOADER_PREVIEW_LOOP) {
      const interval = window.setInterval(() => {
        setCycle((c) => c + 1);
      }, 2800);

      return () => {
        window.clearInterval(interval);
        document.body.style.overflow = prevOverflow;
      };
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duration = cycle === 0 ? 1950 : 1650;

    const timer = window.setTimeout(
      () => {
        setVisible(false);
        document.body.style.overflow = prevOverflow;
      },
      prefersReduced ? 320 : duration
    );

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, cycle]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="bialti-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-5%' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => {
            if (!PRELOADER_PREVIEW_LOOP) setVisible(false);
          }}
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-warm-stone overflow-hidden select-none"
          role="status"
          aria-live="polite"
          aria-label="BIALTI yükleniyor"
        >
          {/* Subtle architectural grid lines in corporate burgundy */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(to right, #8b1e2b 1px, transparent 1px), linear-gradient(to bottom, #8b1e2b 1px, transparent 1px)',
              backgroundSize: '88px 88px',
            }}
          />

          <div
            key={cycle}
            className="relative inline-flex flex-col items-stretch gap-3.5 sm:gap-4 px-6"
          >
            {/* Animated BIALTI Wordmark — uniform corporate burgundy, no trailing bar */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 leading-none">
              {LETTERS.map((item, idx) => (
                <motion.span
                  key={`${item.char}-${idx}`}
                  initial={item.initial}
                  animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: item.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block font-display text-[54px] sm:text-[80px] md:text-[98px] font-extrabold leading-none text-brand-burgundy will-change-transform"
                >
                  {item.char}
                </motion.span>
              ))}
            </div>

            {/* Thin burgundy architectural progress rule — exact logo width */}
            <div className="w-full h-[2px] bg-brand-burgundy/15 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: cycle === 0 ? 1.55 : 1.3,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full h-full bg-brand-burgundy origin-left"
              />
            </div>

            {/* Subtitle — distributed edge-to-edge to match exact logo width */}
            <motion.div
              aria-label="OUTDOOR SOLUTIONS"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.68,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex w-full items-center justify-between font-label text-[13px] sm:text-[17px] md:text-[20px] font-semibold uppercase leading-none text-brand-burgundy select-none"
            >
              {'OUTDOOR SOLUTIONS'.split('').map((ch, idx) =>
                ch === ' ' ? (
                  <span
                    key={`space-${idx}`}
                    aria-hidden="true"
                    className="w-2.5 sm:w-4 md:w-5 shrink-0"
                  />
                ) : (
                  <span key={`${ch}-${idx}`} aria-hidden="true">
                    {ch}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

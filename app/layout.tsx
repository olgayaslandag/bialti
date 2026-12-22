import type { Metadata } from 'next';
import { Montserrat, Carrois_Gothic, Reddit_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CookieConsent } from '@/components/CookieConsent';
import { FullscreenPreloader } from '@/components/FullscreenPreloader';

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

const carroisGothic = Carrois_Gothic({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-carrois-gothic',
  display: 'swap',
});

const redditMono = Reddit_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-reddit-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BIALTI Outdoor Solutions — Architectural Pergola & Glazing Systems',
  description:
    'Architectural bioclimatic pergola, winter garden, and motorized glazing systems crafted in Istanbul with European engineering standards.',
  openGraph: {
    title: 'BIALTI Outdoor Solutions — Architectural Pergola & Glazing Systems',
    description:
      'Architectural bioclimatic pergola, winter garden, and motorized glazing systems crafted in Istanbul with European engineering standards.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIALTI Outdoor Solutions — Architectural Pergola & Glazing Systems',
    description:
      'Architectural bioclimatic pergola, winter garden, and motorized glazing systems crafted in Istanbul with European engineering standards.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${carroisGothic.variable} ${redditMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink font-body antialiased">
        <LanguageProvider>
          <FullscreenPreloader />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}

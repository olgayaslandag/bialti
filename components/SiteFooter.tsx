import Link from 'next/link';
import { Camera, Briefcase, PlayCircle } from 'lucide-react';
import { BialtiLogo } from './BialtiLogo';

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-footer-bg text-on-footer pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-dark-outline-variant">
          <div className="flex flex-col gap-4">
            <BialtiLogo tone="dark" />
            <p className="font-body text-[13px] leading-relaxed text-charcoal-muted max-w-xs">
              Bringing lasting comfort and value to your living spaces with modern architectural outdoor solutions.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#contact"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-dark-outline-variant flex items-center justify-center text-charcoal-muted hover:text-white hover:border-white transition-colors"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-dark-outline-variant flex items-center justify-center text-charcoal-muted hover:text-white hover:border-white transition-colors"
              >
                <Briefcase className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-dark-outline-variant flex items-center justify-center text-charcoal-muted hover:text-white hover:border-white transition-colors"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-[12px] font-bold text-white uppercase tracking-[0.06em]">
              PRODUCTS
            </h3>
            <ul className="flex flex-col gap-2 font-body text-[13px] text-charcoal-muted">
              <li>
                <Link href="/products/bioclimatic" className="hover:text-white transition-colors">
                  Bioclimatic Pergola
                </Link>
              </li>
              <li>
                <Link href="/products/fabric-pergola" className="hover:text-white transition-colors">
                  Fabric Pergola
                </Link>
              </li>
              <li>
                <Link href="/products/winter-garden" className="hover:text-white transition-colors">
                  Winter Garden
                </Link>
              </li>
              <li>
                <Link href="/products/guillotine-glass" className="hover:text-white transition-colors">
                  Guillotine Glass
                </Link>
              </li>
              <li>
                <Link href="/products/sliding-system" className="hover:text-white transition-colors">
                  Sliding Systems
                </Link>
              </li>
              <li>
                <Link href="/products/zip-screen" className="hover:text-white transition-colors">
                  Zip Screen
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-[12px] font-bold text-white uppercase tracking-[0.06em]">
              CORPORATE
            </h3>
            <ul className="flex flex-col gap-2 font-body text-[13px] text-charcoal-muted">
              <li>
                <Link href="/corporate" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  News &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/products/bioclimatic/bialti-360#specs" className="hover:text-white transition-colors">
                  Catalog
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  References
                </Link>
              </li>
              <li>
                <a href="#quote" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-[12px] font-bold text-white uppercase tracking-[0.06em]">
              CONTACT
            </h3>
            <div className="flex flex-col gap-2 font-body text-[13px] text-charcoal-muted">
              <p>
                Akçaburgaz Mah. 3022. Sok. No:12
                <br />
                Esenyurt / Istanbul, Turkey
              </p>
              <p className="tabular-nums">Phone: +90 (212) 674 15 12</p>
              <p>
                <a href="mailto:info@bialti.com" className="hover:text-white transition-colors">
                  info@bialti.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[12px] text-charcoal-muted">
          <p>© 2026 BIALTI Outdoor Solutions. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/gizlilik-politikasi" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/cerez-politikasi" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

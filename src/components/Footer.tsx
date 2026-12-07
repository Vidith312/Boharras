import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export function Footer() {
  return (
    <footer className="bg-[#050709] border-t border-white/[0.10] text-white">
      <div
        className="max-w-[1680px] mx-auto py-14 md:py-16"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-block text-[18px] font-medium tracking-[0.26em] uppercase text-white"
            >
              BOHARRAS
            </a>
            <p className="text-[13.5px] leading-[1.65] text-white/60 max-w-[40ch]">
              {BUSINESS_INFO.companyName} ({BUSINESS_INFO.brandName}) — Manufacturer &
              institutional supplier of certified surgical disposables in Chennai for over
              five decades.
            </p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/45">
              {BUSINESS_INFO.addressLine1} · {BUSINESS_INFO.addressLine2}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e27b47]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-white/70">
              <li>
                <a href="#surgical-line" className="hover:text-white transition-colors">
                  Surgical Essentials
                </a>
              </li>
              <li>
                <a href="#ot-kit" className="hover:text-white transition-colors">
                  OT Kit Configurator
                </a>
              </li>
              <li>
                <a href="#compare" className="hover:text-white transition-colors">
                  Barrier Spec Comparison
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-white transition-colors">
                  50-Year Chennai Heritage
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-white transition-colors">
                  Institutional Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Channels Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e27b47]">
              Official Channels
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-white/75">
              <li>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>WhatsApp Trade Desk ({BUSINESS_INFO.whatsappDisplay})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>www.hygynkart.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Instagram @boharrasinc</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Facebook @dr.bohrras</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/45" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
          <span>© {new Date().getFullYear()} Boharras Inc. · Hygynkart Surgical Division</span>
          <span>Mint Street, Sowcarpet, Chennai · Tamil Nadu, India</span>
        </div>
      </div>
    </footer>
  );
}

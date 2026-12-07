import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

interface HomeWholesaleCtaProps {
  onNavigateContact: () => void;
  onNavigateHeritage: () => void;
}

export function HomeWholesaleCta({
  onNavigateContact,
  onNavigateHeritage,
}: HomeWholesaleCtaProps) {
  const wholesaleWaUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Dr.Bohrras / Boharras Inc. (Hygynkart)! I would like wholesale rates for surgical disposables.'
  )}`;

  return (
    <section className="bg-[#13417C] text-white border-t border-[#0B2A54]">
      <div className="brand-container py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-[56ch]">
          <p className="text-[12px] font-semibold text-[#A4DB5D] mb-1.5">
            50+ Years on Mint Street, Chennai · Direct Manufacturer Pricing
          </p>
          <h2 className="font-display text-[26px] md:text-[32px] font-bold text-white leading-tight">
            Need institutional pricing or clinic sample kits?
          </h2>
          <p className="mt-2 text-[14px] text-[#DCE8F5]">
            24-hour dispatch across Chennai clinics and hospitals, with full GST invoicing
            and Tamil Nadu bulk delivery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href={wholesaleWaUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[45px] inline-flex items-center gap-2 px-5 bg-[#74B42F] hover:bg-[#82C637] text-[#082144] rounded-lg text-[13px] font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>WhatsApp Trade Desk</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
          </a>
          <button
            type="button"
            onClick={onNavigateContact}
            className="min-h-[45px] px-5 border border-white/35 hover:border-white text-white rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Request Formal Quote
          </button>
          <button
            type="button"
            onClick={onNavigateHeritage}
            className="text-[13px] font-semibold text-[#A4DB5D] hover:text-white underline-offset-4 hover:underline px-1 whitespace-nowrap shrink-0"
          >
            Our 50-Year Story →
          </button>
        </div>
      </div>
    </section>
  );
}

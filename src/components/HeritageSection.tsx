import { ArrowUpRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  CLINICAL_TESTIMONIALS,
  HERITAGE_METRICS,
} from '../data/products';
import { EDITORIAL_ASSETS } from '../data/assets';
import { BRAND_LOGO_SRC } from './Header';

interface HeritageSectionProps {
  onNavigateContact: () => void;
}

export function HeritageSection({ onNavigateContact }: HeritageSectionProps) {
  return (
    <section id="heritage" className="bg-white">
      {/* 50/50 Brand Heritage Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#EDF3F8] border-y border-[#D8E3EE] min-h-[520px]">
        <div className="relative min-h-[340px] lg:min-h-[520px] overflow-hidden bg-[#0B2A54]">
          <img
            src={EDITORIAL_ASSETS.heritageChennaiFacility}
            alt="Sterile surgical packaging and quality inspection at Boharras Inc., Chennai"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 brand-story-scrim" aria-hidden="true" />
          <span className="absolute z-10 left-7 bottom-6 text-[11px] font-semibold tracking-[0.06em] text-[#E6EFF8]">
            50+ Years Serving Chennai Surgeons · Mint Street, Sowcarpet
          </span>
        </div>

        <div className="self-center max-w-[620px] px-7 sm:px-12 lg:px-16 py-14 lg:py-16">
          <p className="text-[12px] font-semibold text-[#457A16] mb-2">
            Our 50-Year Chennai Legacy
          </p>
          <h2 className="font-display text-[32px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.13] text-[#0B2A54] mb-5">
            Where heritage meets{' '}
            <span className="text-[#13417C]">surgical reliability.</span>
          </h2>
          <p className="text-[14.5px] leading-[1.78] text-[#3F5670] mb-4">
            Operating from Manmohan Plaza on Mint Street, Sowcarpet,{' '}
            <strong className="text-[#0B2A54] font-semibold">
              Boharras Inc. (Dr.Bohrras)
            </strong>{' '}
            has supplied certified surgical disposables and clinical consumables to
            generations of Chennai doctors, nursing homes, and multi-specialty hospitals.
          </p>
          <p className="text-[14.5px] leading-[1.78] text-[#3F5670] mb-6">
            Through <strong className="text-[#0B2A54] font-semibold">Hygynkart</strong>, we
            launch with 24-hour local dispatch across Chennai for our first 30 days, scaling
            into scheduled institutional supply across all Tamil Nadu districts.
          </p>

          <button
            type="button"
            onClick={onNavigateContact}
            className="inline-flex items-center gap-1.5 pb-1 border-b-2 border-[#74B42F] text-[13px] font-semibold text-[#13417C] hover:text-[#0B2A54] transition-colors"
          >
            <span>Request a clinic sample drop in Chennai</span>
            <ArrowUpRight className="w-4 h-4 text-[#457A16]" />
          </button>

          {/* Brand Shield Identity Anchor */}
          <div className="mt-8 pt-5 border-t border-[#D8E3EE] flex items-center gap-4">
            <span className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#D8E3EE] shrink-0">
              <img
                src={BRAND_LOGO_SRC}
                alt="Dr.Bohrras official shield emblem"
                className="w-full h-full object-cover scale-[2.35]"
              />
            </span>
            <div>
              <strong className="font-display text-[15px] font-bold text-[#13417C] block">
                Dr.Bohrras · {BUSINESS_INFO.companyName}
              </strong>
              <span className="text-[12px] text-[#536882]">
                {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Quantitative Proof Strip */}
      <div className="brand-container py-14 border-b border-[#D8E3EE]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERITAGE_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-display text-[36px] md:text-[44px] font-bold text-[#13417C] tabular-nums leading-none">
                {metric.value}
              </p>
              <p className="text-[12px] font-bold text-[#457A16] pt-1">
                {metric.label}
              </p>
              <p className="text-[13px] leading-[1.6] text-[#4B607A]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clinical Testimonials */}
      <div className="brand-container py-16">
        <div className="mb-8">
          <p className="text-[12px] font-semibold text-[#457A16] mb-1.5">
            Trusted by Surgeons & Hospital Directors
          </p>
          <h3 className="font-display text-[28px] md:text-[34px] font-bold tracking-[-0.02em] text-[#0B2A54]">
            Feedback from <span className="text-[#13417C]">Chennai practices</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CLINICAL_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="p-6 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl flex flex-col justify-between gap-6"
            >
              <p className="text-[14px] leading-[1.72] text-[#2B4360]">“{item.quote}”</p>
              <footer className="pt-4 border-t border-[#D8E3EE]">
                <p className="font-display text-[15.5px] font-bold text-[#0B2A54]">
                  {item.author}
                </p>
                <p className="text-[12px] font-semibold text-[#457A16] mt-0.5">
                  {item.role}
                </p>
                <p className="text-[12px] text-[#536882] mt-0.5">{item.org}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

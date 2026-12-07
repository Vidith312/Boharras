import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  CLINICAL_TESTIMONIALS,
  HERITAGE_METRICS,
} from '../data/products';
import { EDITORIAL_ASSETS } from '../data/assets';

const EASE_POV: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="relative bg-[#0A0D11] border-t border-white/[0.08]"
      style={{ paddingBlock: 'var(--hm-sec-y)' }}
    >
      <div
        className="max-w-[1680px] mx-auto"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        {/* Top 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] mb-3">
                04. Heritage & Regional Supply · Est. 50+ Years
              </p>
              <h2
                className="font-light tracking-[-0.02em] text-white leading-[1.08]"
                style={{ fontSize: 'var(--h-title)' }}
              >
                Half a Century of Clinical Trust on Mint Street.
              </h2>
              <p className="mt-6 text-[15px] leading-[1.7] text-white/75 max-w-[54ch]">
                Operating from Manmohan Plaza on Mint Street in Sowcarpet, Chennai,{' '}
                <strong className="font-medium text-white">Boharras Inc.</strong> has
                supplied generations of Tamil Nadu surgeons, nursing homes, and diagnostic
                laboratories with batch-inspected surgical disposables.
              </p>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-white/62 max-w-[54ch]">
                Our digital wholesale platform,{' '}
                <span className="text-white/90">Hygynkart</span>, brings fifty years of
                direct manufacturer reliability online — launching with dedicated 24-hour
                fulfillment across Chennai before scaling institutional supply to every
                district in Tamil Nadu.
              </p>
            </div>

            {/* Phased Rollout Architecture */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/[0.10] pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e27b47]">
                  Phase 01 · Days 1–30
                </p>
                <p className="mt-1.5 text-[14px] text-white font-medium">
                  Chennai Metro Priority Desk
                </p>
                <p className="mt-1 text-[13px] text-white/60 leading-relaxed">
                  Same-day Mint Street dispatch and direct clinical sample drops for
                  doctors aged 25–55 across Chennai surgical clinics.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                  Phase 02 · State Expansion
                </p>
                <p className="mt-1.5 text-[14px] text-white font-medium">
                  Tamil Nadu Institutional Network
                </p>
                <p className="mt-1 text-[13px] text-white/60 leading-relaxed">
                  Scheduled bulk replenishment for Coimbatore, Madurai, Trichy, Salem, and
                  Vellore hospital chains.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_POV }}
            className="lg:col-span-6 relative min-h-[340px] lg:min-h-full overflow-hidden border border-white/[0.12] bg-[#0F1218]"
          >
            <img
              src={EDITORIAL_ASSETS.heritageChennaiFacility}
              alt="Cleanroom inspection and sterile surgical gown packaging table at Boharras Inc."
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 pov-scrim-card" aria-hidden="true" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e27b47]">
                  Registered Flagship Desk
                </p>
                <p className="text-[14px] text-white mt-1">
                  {BUSINESS_INFO.addressLine1}
                </p>
                <p className="text-[12.5px] text-white/65">
                  {BUSINESS_INFO.addressLine2}
                </p>
              </div>
              <span className="font-mono text-[10.5px] text-white/75 tabular-nums tracking-[0.14em]">
                {BUSINESS_INFO.coordinates}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.10] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.10]">
          {HERITAGE_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 px-4 first:pl-0 lg:px-7">
              <p className="text-[36px] md:text-[44px] font-light tracking-[-0.03em] text-white tabular-nums leading-none">
                {metric.value}
              </p>
              <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#e27b47]">
                {metric.label}
              </p>
              <p className="mt-1.5 text-[13px] text-white/58 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Claim-Adjacent Clinical Testimonials */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLINICAL_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="p-6 bg-[#0E1217] border border-white/[0.09] flex flex-col justify-between gap-6"
            >
              <p className="text-[14px] leading-[1.68] text-white/82 font-light">
                “{item.quote}”
              </p>
              <footer className="pt-4 border-t border-white/[0.08]">
                <p className="text-[13.5px] font-medium text-white">{item.author}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mt-1">
                  {item.role}
                </p>
                <p className="text-[12px] text-[#e27b47]/90 mt-0.5">{item.org}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

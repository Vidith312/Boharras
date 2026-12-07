import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { EDITORIAL_ASSETS } from '../data/assets';
import { BUSINESS_INFO } from '../data/products';

const EASE_POV: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[100dvh] flex flex-col justify-end overflow-hidden bg-[#07090C]"
    >
      {/* Full-bleed atmospheric backdrop with SEASE Ken Burns slow drift */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={EDITORIAL_ASSETS.heroSurgicalTheatre}
          alt="Sterile operating room surgical drapes and stainless instruments prepared for surgery"
          className="w-full h-full object-cover object-center hero-kb opacity-75"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 pov-scrim-home" aria-hidden="true" />
      </div>

      {/* Foreground editorial composition */}
      <div
        className="relative z-10 w-full max-w-[1680px] mx-auto pt-36 pb-10 md:pb-14"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Primary focal editorial statement */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_POV }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] mb-5"
            >
              <span>Hygynkart by {BUSINESS_INFO.companyName}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-white/70">Est. Over 50 Years</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-white/70">Mint Street, Chennai</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_POV }}
              className="font-light tracking-[-0.02em] text-white leading-[1.06] max-w-[16ch]"
              style={{ fontSize: 'var(--hm-h1)' }}
            >
              Precision Disposables for the Operating Room.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE_POV }}
              className="mt-6 text-[15px] md:text-[16px] leading-[1.65] text-white/78 max-w-[54ch] font-normal"
            >
              ISO, CE, and WHO-GMP certified surgical gowns, nitrile gloves, meltblown masks,
              and sterile barrier systems manufactured and supplied directly to surgeons and
              multi-specialty hospitals across Chennai and Tamil Nadu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE_POV }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <a
                href="#surgical-line"
                className="pov-chamfer-sm inline-flex items-center gap-3 px-7 py-3.5 bg-[#d2551e] text-white font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 hover:bg-[#e27b47] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Surgical Line</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={1.6} />
              </a>

              <a
                href="#ot-kit"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 pb-1 border-b border-white/30 transition-colors duration-150 hover:text-white hover:border-white whitespace-nowrap shrink-0"
              >
                Configure an OT Kit
              </a>
            </motion.div>
          </div>

          {/* Right editorial clinical metadata anchor (mirrors SEASE alpine coordinates block) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE_POV }}
            className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-5 border-t border-white/[0.12] pt-6 lg:border-t-0 lg:pt-0"
          >
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full lg:w-auto lg:text-right">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Dispatch Hub
                </p>
                <p className="mt-1 text-[13px] text-white/90 font-normal">
                  Sowcarpet, Chennai
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Coordinates
                </p>
                <p className="mt-1 font-mono text-[12px] text-white/85 tabular-nums">
                  {BUSINESS_INFO.coordinates}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Phase 1 Rollout
                </p>
                <p className="mt-1 text-[13px] text-white/90 font-normal">
                  Chennai 24-Hr Delivery
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Phase 2 Expansion
                </p>
                <p className="mt-1 text-[13px] text-white/90 font-normal">
                  All Tamil Nadu Districts
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom hairline & architectural scroll indicator */}
        <div className="mt-10 md:mt-14 pt-5 border-t border-white/[0.12] flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            Direct B2B Surgical Catalogue · Wholesale INR Pricing
          </span>
          <a
            href="#surgical-line"
            aria-label="Scroll to surgical essentials"
            className="hidden sm:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 hover:text-white transition-colors"
          >
            <span>Scroll to explore</span>
            <span className="w-[1px] h-6 bg-[#e27b47] scroll-cue-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, ShieldCheck, Truck } from 'lucide-react';
import { EDITORIAL_ASSETS } from '../data/assets';
import { ProductCategory } from '../data/products';

interface HeroSectionProps {
  onExploreCategory: (category: ProductCategory) => void;
  onOpenOtKit: () => void;
}

interface HeroSlide {
  eyebrow: string;
  headlineTop: string;
  headlineHighlight: string;
  description: string;
  ctaLabel: string;
  targetCategory: ProductCategory;
  caption: string;
  image: string;
  imageAlt: string;
}

const SLIDES: HeroSlide[] = [
  {
    eyebrow: 'Dr.Bohrras · Hygynkart · Est. Over 50 Years in Chennai',
    headlineTop: 'Precision surgical disposables',
    headlineHighlight: 'engineered for clinical trust.',
    description:
      'ISO, CE, and WHO-GMP certified OT gowns, nitrile gloves, meltblown masks, and sterile barrier wraps supplied directly from Mint Street, Sowcarpet.',
    ctaLabel: 'Explore Surgical Line',
    targetCategory: 'All',
    caption: 'Boharras Inc. · Mint Street, Sowcarpet, Chennai',
    image: EDITORIAL_ASSETS.heroSurgicalTheatre,
    imageAlt: 'Operating theatre sterile surgical drapes and stainless instruments',
  },
  {
    eyebrow: 'Operating Room Apparel & Barrier Systems',
    headlineTop: 'Reliable sterile protection',
    headlineHighlight: 'for every surgical shift.',
    description:
      'Choose 40 GSM fluid-repellent nonwoven surgeon gowns or breathable 100% pure cotton autoclavable OT sets at direct manufacturer pricing.',
    ctaLabel: 'Browse OT Apparel',
    targetCategory: 'OT Apparel',
    caption: 'Wholesale Direct Pricing · +5% GST',
    image: EDITORIAL_ASSETS.editorialSurgeonGown,
    imageAlt: 'Tailored surgical gown with ribbed knit cuffs',
  },
  {
    eyebrow: 'Chennai Priority Launch · Tamil Nadu Institutional Network',
    headlineTop: 'Dependable hospital stock,',
    headlineHighlight: 'dispatched within 24 hours.',
    description:
      'Serving surgeons aged 25–55 across Chennai with same-day local fulfillment, scaling into scheduled bulk supply across all 38 districts of Tamil Nadu.',
    ctaLabel: 'View Gloves & N95',
    targetCategory: 'Gloves',
    caption: 'AQL 1.5 · BFE 95% · WHO-GMP Certified',
    image: EDITORIAL_ASSETS.productNitrileGloves,
    imageAlt: 'Medical-grade blue and black nitrile examination gloves',
  },
];

export function HeroSection({
  onExploreCategory,
  onOpenOtKit,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div id="top" className="bg-white">
      {/* Crisp Architectural Brand Hero Carousel */}
      <section
        aria-label="Featured surgical collections"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="brand-container pt-6 md:pt-8"
      >
        <div className="relative w-full h-[440px] sm:h-[470px] lg:h-[510px] rounded-2xl overflow-hidden bg-[#0B2A54] border border-[#D8E3EE] shadow-[0_14px_40px_rgba(11,42,84,0.12)]">
          {/* Thin top Dr.Bohrras dual-color brand bar (Navy + Green) */}
          <div className="absolute top-0 inset-x-0 z-30 h-1 flex" aria-hidden="true">
            <span className="w-1/2 bg-[#13417C]" />
            <span className="w-1/2 bg-[#74B42F]" />
          </div>

          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={slide.headlineTop}
                aria-hidden={!isActive}
                className={`absolute inset-0 flex items-center transition-opacity duration-500 ease-out ${
                  isActive
                    ? 'opacity-100 z-10 pointer-events-auto'
                    : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 brand-hero-scrim" aria-hidden="true" />

                <div className="relative z-10 w-full max-w-[660px] px-7 sm:px-14 md:pl-20 md:pr-8 pb-10 sm:pb-6 text-white">
                  <p className="text-[12px] font-semibold tracking-[0.04em] text-[#A4DB5D] mb-4">
                    {slide.eyebrow}
                  </p>

                  {idx === 0 ? (
                    <h1 className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                      {slide.headlineTop}{' '}
                      <span className="text-[#A4DB5D] block sm:inline">
                        {slide.headlineHighlight}
                      </span>
                    </h1>
                  ) : (
                    <h2 className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                      {slide.headlineTop}{' '}
                      <span className="text-[#A4DB5D] block sm:inline">
                        {slide.headlineHighlight}
                      </span>
                    </h2>
                  )}

                  <p className="mt-4 text-[15px] leading-[1.68] text-[#E6EFF8] max-w-[48ch]">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onExploreCategory(slide.targetCategory)}
                      className="min-h-[45px] inline-flex items-center gap-3 px-6 bg-[#74B42F] hover:bg-[#82C637] text-[#082144] rounded-lg text-[13px] font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenOtKit}
                      className="text-[13px] font-semibold text-white/90 border-b border-white/40 pb-1 hover:border-[#A4DB5D] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Configure an OT Kit
                    </button>
                  </div>
                </div>

                <span className="hidden md:block absolute z-10 right-12 bottom-7 text-[11px] font-medium tracking-[0.04em] text-[#D7E6F5]">
                  {slide.caption}
                </span>
              </article>
            );
          })}

          {/* Carousel Prev / Next Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous featured slide"
            className="absolute z-20 left-4 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full border border-white/45 bg-[#0B2A54]/55 text-white flex items-center justify-center hover:bg-[#13417C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next featured slide"
            className="absolute z-20 right-4 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full border border-white/45 bg-[#0B2A54]/55 text-white flex items-center justify-center hover:bg-[#13417C] transition-colors"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>

          {/* Indicator Dots */}
          <div
            role="group"
            aria-label="Choose featured slide"
            className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5"
          >
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.eyebrow}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                aria-current={idx === activeIndex ? 'true' : 'false'}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-7 bg-[#74B42F]'
                    : 'w-2 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Assurance Strip */}
      <section
        aria-label="Dr.Bohrras clinical guarantees"
        className="mt-5 border-y border-[#D8E3EE] bg-[#F6F9FC]"
      >
        <div className="brand-container py-4 md:py-5 flex flex-wrap items-center justify-center gap-x-8 lg:gap-x-14 gap-y-3">
          <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[#13417C]">
            <Award className="w-4 h-4 text-[#74B42F] shrink-0" strokeWidth={2} />
            <span>50+ Years on Mint Street, Chennai</span>
          </div>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-4 w-px bg-[#C7D7E8]"
          />
          <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[#13417C]">
            <ShieldCheck className="w-4 h-4 text-[#74B42F] shrink-0" strokeWidth={2} />
            <span>ISO · CE · WHO-GMP Certified Disposables</span>
          </div>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-4 w-px bg-[#C7D7E8]"
          />
          <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[#13417C]">
            <Truck className="w-4 h-4 text-[#74B42F] shrink-0" strokeWidth={2} />
            <span>24-Hr Chennai & Tamil Nadu Supply</span>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Plus, Search, SlidersHorizontal } from 'lucide-react';
import {
  ProductCategory,
  SURGICAL_PRODUCTS,
  SurgicalProduct,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface SurgicalLineSectionProps {
  onSelectProduct: (product: SurgicalProduct) => void;
  onQuickAdd: (product: SurgicalProduct) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'OT Apparel',
  'Gloves',
  'Masks & N95',
  'Sterile Barrier',
  'Bed & OT Protection',
];

const EASE_POV: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SurgicalLineSection({
  onSelectProduct,
  onQuickAdd,
}: SurgicalLineSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'rail' | 'grid'>('grid');
  const [showCatalogPhotos, setShowCatalogPhotos] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    return SURGICAL_PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const offset = direction === 'left' ? -380 : 380;
    railRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="surgical-line"
      className="relative bg-[#07090C] border-t border-white/[0.08]"
      style={{ paddingBlock: 'var(--hm-sec-y)' }}
    >
      <div
        className="max-w-[1680px] mx-auto"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/[0.10]">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] mb-3">
              01. Surgical Essentials Catalogue
            </p>
            <h2
              className="font-light tracking-[-0.02em] text-white leading-[1.08]"
              style={{ fontSize: 'var(--h-title)' }}
            >
              Engineered Barrier Systems for Clinical Practice.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <p className="text-[14.5px] leading-[1.6] text-white/65 max-w-[44ch] lg:text-right">
              Direct manufacturer pricing from our Sowcarpet distribution desk. Inspect full
              GSM, AQL, and sterilization specifications on every item.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowCatalogPhotos((v) => !v)}
                className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/75 border-b border-white/25 pb-0.5 hover:text-white hover:border-[#e27b47] transition-colors whitespace-nowrap shrink-0"
              >
                {showCatalogPhotos ? 'Switch to Studio View' : 'View Hygynkart Stock Photos'}
              </button>
              <span aria-hidden="true" className="h-3 w-px bg-white/20" />
              <div className="inline-flex items-center border border-white/[0.14] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#07090C]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('rail')}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'rail'
                      ? 'bg-white text-[#07090C]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Editorial Rail
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Filter & Search Controls */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Filter surgical disposables by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#d2551e] bg-[#d2551e]/15 text-white'
                      : 'border-white/[0.12] bg-transparent text-white/65 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search
                className="w-3.5 h-3.5 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU, nitrile, gown, N95..."
                aria-label="Search surgical products"
                className="w-full pl-9 pr-3 py-2 bg-[#0F1114] border border-white/[0.14] text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#e27b47] transition-colors"
              />
            </div>

            {viewMode === 'rail' && (
              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollRail('left')}
                  aria-label="Scroll product rail left"
                  className="w-10 h-10 flex items-center justify-center border border-white/[0.14] text-white/75 hover:border-white hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail('right')}
                  aria-label="Scroll product rail right"
                  className="w-10 h-10 flex items-center justify-center border border-white/[0.14] text-white/75 hover:border-white hover:text-white transition-colors"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Product Display (Grid or SEASE Horizontal Editorial Rail) */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-white/[0.08] mt-8 bg-[#0A0D11]">
            <SlidersHorizontal
              className="w-6 h-6 text-[#e27b47] mx-auto mb-3"
              strokeWidth={1.4}
            />
            <p className="text-[16px] text-white font-normal">
              No surgical disposables match "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#e27b47] border-b border-[#e27b47] pb-0.5 hover:text-white hover:border-white transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            ref={railRef}
            className={
              viewMode === 'rail'
                ? 'mt-8 flex gap-5 overflow-x-auto pb-6 sease-rail snap-x snap-mandatory'
                : 'mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
            }
          >
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: EASE_POV,
                }}
                className={`group flex flex-col bg-[#0C0F14] border border-white/[0.10] hover:border-white/[0.26] transition-colors duration-200 ${
                  viewMode === 'rail'
                    ? 'w-[290px] sm:w-[320px] lg:w-[340px] shrink-0 snap-start'
                    : ''
                }`}
              >
                {/* Visual Frame (4:3 Uniform Aspect) */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="relative block w-full aspect-[4/3] overflow-hidden bg-[#12161C] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e27b47]"
                >
                  <ResilientImage
                    src={showCatalogPhotos ? product.catalogPhotoUrl : product.editorialImage}
                    fallbackSrc={product.editorialImage}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#07090C]/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                      {product.sku}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#e27b47]">
                      Inspect Specs
                    </span>
                  </div>
                </button>

                {/* Card Copy & Tabular Pricing */}
                <div className="flex-1 p-5 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-2">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>MOQ {product.moq}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left block w-full"
                    >
                      <h3 className="text-[15px] font-medium text-white leading-[1.35] group-hover:text-[#e27b47] transition-colors">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-2 text-[13px] leading-[1.55] text-white/62 line-clamp-2">
                      {product.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[15px] text-white tabular-nums font-medium">
                        ₹{product.priceInr.toFixed(product.priceInr % 1 === 0 ? 0 : 2)}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45 mt-0.5">
                        {product.unit} · +{product.gstPercent}% GST
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/[0.18] text-white font-mono text-[10.5px] uppercase tracking-[0.15em] hover:border-[#d2551e] hover:bg-[#d2551e] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

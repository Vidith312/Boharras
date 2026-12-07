import { useMemo, useState } from 'react';
import { Check, Search, SlidersHorizontal } from 'lucide-react';
import {
  ProductCategory,
  SURGICAL_PRODUCTS,
  SurgicalProduct,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface SurgicalLineSectionProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  onSelectProduct: (product: SurgicalProduct) => void;
  onQuickAdd: (product: SurgicalProduct, variant: string, unitPrice: number) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'OT Apparel',
  'Gloves',
  'Masks & N95',
  'Sterile Barrier',
  'Bed & OT Protection',
];

export function SurgicalLineSection({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onQuickAdd,
}: SurgicalLineSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCatalogPhotos, setShowCatalogPhotos] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<Record<number, string>>({});
  const [justAddedId, setJustAddedId] = useState<number | null>(null);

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

  const handleCardQuickAdd = (product: SurgicalProduct) => {
    const variant = selectedVariants[product.id] || product.variants[0] || 'Standard';
    const price =
      (product.variantPrices && product.variantPrices[variant]) ?? product.priceInr;
    onQuickAdd(product, variant, price);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  return (
    <section id="surgical-line" className="brand-container pt-14 md:pt-18 pb-20">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
        <div>
          <p className="text-[12px] font-semibold text-[#457A16] mb-1.5">
            Hygynkart Direct Wholesale Catalogue
          </p>
          <h2 className="font-display text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B2A54]">
            Essential <span className="text-[#13417C]">surgical disposables</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setShowCatalogPhotos((v) => !v)}
            className="pb-1 border-b border-[#13417C]/35 text-[12.5px] font-semibold text-[#13417C] hover:border-[#74B42F] transition-colors whitespace-nowrap shrink-0"
          >
            {showCatalogPhotos ? 'Show Studio Photos' : 'Show Hygynkart Stock Photos'}
          </button>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-[#536882] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.8}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search nitrile, gown, N95..."
              aria-label="Search surgical disposables"
              className="w-full pl-9 pr-3 py-2 bg-[#F6F9FC] border border-[#D8E3EE] rounded-lg text-[13px] text-[#0B2A54] placeholder:text-[#6B7E96] focus:outline-none focus:border-[#13417C] focus:bg-white transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Category Segmented Controls */}
      <div
        role="tablist"
        aria-label="Filter by surgical category"
        className="flex flex-wrap items-center gap-2 mb-8"
      >
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(category)}
              className={`min-h-[38px] px-4 rounded-lg border text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#13417C] bg-[#13417C] text-white'
                  : 'border-[#D8E3EE] bg-[#F6F9FC] text-[#354E6E] hover:border-[#13417C] hover:text-[#13417C]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 4-Column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 px-6 text-center bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl">
          <SlidersHorizontal className="w-6 h-6 text-[#74B42F] mx-auto mb-3" />
          <p className="font-display text-[19px] font-semibold text-[#0B2A54]">
            No surgical supplies found for "{searchQuery}"
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              setSearchQuery('');
            }}
            className="mt-4 px-5 py-2.5 bg-[#13417C] text-white text-[12.5px] font-semibold rounded-lg"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {filteredProducts.map((product) => {
            const currentVariant =
              selectedVariants[product.id] || product.variants[0] || 'Standard';
            const currentPrice =
              (product.variantPrices && product.variantPrices[currentVariant]) ??
              product.priceInr;
            const isAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col min-w-0 bg-white border border-[#D8E3EE] rounded-xl overflow-hidden hover:border-[#13417C]/50 transition-colors"
              >
                {/* 4:3 Uniform Clinical Product Frame with Hover Quick Add */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDF3F8]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13417C]"
                    aria-label={`Inspect specifications for ${product.name}`}
                  >
                    <ResilientImage
                      src={showCatalogPhotos ? product.catalogPhotoUrl : product.editorialImage}
                      fallbackSrc={product.editorialImage}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCardQuickAdd(product)}
                    className={`absolute left-3 right-3 bottom-3 min-h-[40px] px-3 rounded-lg text-[12px] font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md ${
                      isAdded
                        ? 'translate-y-0 bg-[#457A16] text-white animate-added-pop'
                        : 'translate-y-0 sm:translate-y-14 sm:group-hover:translate-y-0 focus:translate-y-0 bg-white/95 text-[#13417C] hover:bg-[#13417C] hover:text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        <span>Added to Quote Bag</span>
                      </>
                    ) : (
                      <span>Quick Add (10 units) +</span>
                    )}
                  </button>
                </div>

                {/* Card Copy */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#457A16] mb-1">
                      {product.category} · {product.sku}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left block w-full"
                    >
                      <h3 className="font-display text-[16px] font-bold leading-[1.35] text-[#0B2A54] group-hover:text-[#13417C] transition-colors">
                        {product.name}
                      </h3>
                    </button>

                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <span className="text-[16px] font-bold text-[#13417C] tabular-nums">
                        ₹{currentPrice.toFixed(currentPrice % 1 === 0 ? 0 : 2)}
                      </span>
                      <span className="text-[11.5px] text-[#536882] truncate">
                        {product.unit} · MOQ {product.moq}
                      </span>
                    </div>
                  </div>

                  {/* Inline Specification Picker */}
                  <div className="pt-3 border-t border-[#E6EEF5]">
                    <label className="block text-[11px] font-medium text-[#536882] mb-1">
                      Size / Specification
                    </label>
                    <select
                      value={currentVariant}
                      onChange={(e) =>
                        setSelectedVariants((prev) => ({
                          ...prev,
                          [product.id]: e.target.value,
                        }))
                      }
                      aria-label={`Select specification for ${product.name}`}
                      className="w-full min-h-[36px] px-2.5 rounded-md border border-[#D8E3EE] bg-[#F6F9FC] text-[12.5px] text-[#0B2A54] font-medium focus:outline-none focus:border-[#13417C] focus:bg-white"
                    >
                      {product.variants.map((variant) => (
                        <option key={variant} value={variant}>
                          {variant}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

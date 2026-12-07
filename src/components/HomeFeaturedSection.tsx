import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SURGICAL_PRODUCTS, SurgicalProduct } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HomeFeaturedSectionProps {
  onSelectProduct: (product: SurgicalProduct) => void;
  onQuickAdd: (product: SurgicalProduct, variant: string, unitPrice: number) => void;
  onViewAllCatalogue: () => void;
}

export function HomeFeaturedSection({
  onSelectProduct,
  onQuickAdd,
  onViewAllCatalogue,
}: HomeFeaturedSectionProps) {
  const [justAddedId, setJustAddedId] = useState<number | null>(null);
  const featured = SURGICAL_PRODUCTS.filter((p) => p.featured).slice(0, 4);

  const handleQuickAdd = (product: SurgicalProduct) => {
    const variant = product.variants[0] || 'Standard';
    const price =
      (product.variantPrices && product.variantPrices[variant]) ?? product.priceInr;
    onQuickAdd(product, variant, price);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section className="brand-container pt-10 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-[12px] font-semibold text-[#457A16] mb-1">
            Most Ordered in Chennai
          </p>
          <h2 className="font-display text-[28px] md:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B2A54]">
            Featured <span className="text-[#13417C]">surgical essentials</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAllCatalogue}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EDF3F8] hover:bg-[#13417C] text-[#13417C] hover:text-white rounded-lg text-[13px] font-semibold transition-colors self-start sm:self-end whitespace-nowrap shrink-0"
        >
          <span>View Full Catalogue ({SURGICAL_PRODUCTS.length})</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((product) => {
          const isAdded = justAddedId === product.id;
          return (
            <article
              key={product.id}
              className="group flex flex-col min-w-0 bg-white border border-[#D8E3EE] rounded-xl overflow-hidden hover:border-[#13417C]/50 transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDF3F8]">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13417C]"
                  aria-label={`Inspect ${product.name}`}
                >
                  <ResilientImage
                    src={product.editorialImage}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickAdd(product)}
                  className={`absolute left-3 right-3 bottom-3 min-h-[38px] px-3 rounded-lg text-[12px] font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md ${
                    isAdded
                      ? 'translate-y-0 bg-[#457A16] text-white animate-added-pop'
                      : 'translate-y-0 sm:translate-y-14 sm:group-hover:translate-y-0 focus:translate-y-0 bg-white/95 text-[#13417C] hover:bg-[#13417C] hover:text-white'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Quick Add (10) +</span>
                  )}
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <p className="text-[11px] font-semibold text-[#457A16] mb-1">
                    {product.category} · {product.sku}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left block w-full"
                  >
                    <h3 className="font-display text-[15.5px] font-bold leading-[1.35] text-[#0B2A54] group-hover:text-[#13417C] transition-colors">
                      {product.name}
                    </h3>
                  </button>
                </div>

                <div className="pt-2 border-t border-[#E6EEF5] flex items-baseline justify-between gap-2">
                  <span className="text-[15.5px] font-bold text-[#13417C] tabular-nums">
                    ₹{product.priceInr.toFixed(product.priceInr % 1 === 0 ? 0 : 2)}
                  </span>
                  <span className="text-[11.5px] text-[#536882] truncate">
                    {product.unit}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

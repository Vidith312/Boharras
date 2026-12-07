import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { BUSINESS_INFO, SurgicalProduct } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: SurgicalProduct | null;
  onClose: () => void;
  onAddToCart: (
    product: SurgicalProduct,
    variant: string,
    quantity: number,
    unitPrice: number
  ) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(10);
  const [photoSource, setPhotoSource] = useState<'studio' | 'catalog'>('studio');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants[0] || 'Standard');
    setQuantity(10);
    setPhotoSource('studio');
    setAdded(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const unitPrice =
    (product.variantPrices && product.variantPrices[selectedVariant]) ?? product.priceInr;
  const lineTotal = unitPrice * quantity;

  const whatsappText = encodeURIComponent(
    `Hello Dr.Bohrras / Boharras Inc. (Hygynkart), I would like a surgical wholesale quote for:\n` +
      `• Product: ${product.name} (${product.sku})\n` +
      `• Variant: ${selectedVariant}\n` +
      `• Quantity: ${quantity} (${product.unit})\n` +
      `• Listed Rate: ₹${unitPrice} / ${product.unit}`
  );
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappText}`;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity, unitPrice);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-0 md:p-6 bg-[#0B2A54]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[1040px] max-h-[100dvh] md:max-h-[90dvh] overflow-y-auto bg-white text-[#0B2A54] md:rounded-2xl border border-[#D8E3EE] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product specification sheet"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg flex items-center justify-center border border-[#D8E3EE] bg-white text-[#13417C] hover:bg-[#13417C] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={2} />
        </button>

        {/* Left Image & Specs Column */}
        <div className="lg:col-span-6 bg-[#F6F9FC] p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#D8E3EE] flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4 pr-10 lg:pr-0">
              <span className="text-[11.5px] font-semibold text-[#457A16]">
                {product.sku} · {product.category}
              </span>
              <div className="inline-flex rounded-lg overflow-hidden border border-[#D8E3EE] bg-white">
                <button
                  type="button"
                  onClick={() => setPhotoSource('studio')}
                  className={`px-3 py-1 text-[11px] font-semibold transition-colors ${
                    photoSource === 'studio'
                      ? 'bg-[#13417C] text-white'
                      : 'text-[#536882] hover:text-[#13417C]'
                  }`}
                >
                  Studio
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoSource('catalog')}
                  className={`px-3 py-1 text-[11px] font-semibold transition-colors ${
                    photoSource === 'catalog'
                      ? 'bg-[#13417C] text-white'
                      : 'text-[#536882] hover:text-[#13417C]'
                  }`}
                >
                  Stock Photo
                </button>
              </div>
            </div>

            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EDF3F8] border border-[#D8E3EE]">
              <ResilientImage
                src={photoSource === 'catalog' ? product.catalogPhotoUrl : product.editorialImage}
                fallbackSrc={product.editorialImage}
                alt={product.name}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#D8E3EE]">
            <p className="text-[11.5px] font-semibold text-[#457A16] mb-3">
              Technical Specifications
            </p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              {product.specs.map((spec) => (
                <div key={spec.label} className="border-t border-[#D8E3EE] pt-2">
                  <dt className="text-[10.5px] font-semibold text-[#536882]">
                    {spec.label}
                  </dt>
                  <dd className="text-[12.5px] font-semibold text-[#0B2A54] mt-0.5">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-[11.5px] font-semibold text-[#457A16] mb-2">
              {product.certifications.join(' · ')}
            </p>

            <h3
              id="pdp-modal-title"
              className="font-display text-[24px] md:text-[28px] font-bold tracking-[-0.02em] leading-[1.18] text-[#0B2A54] pr-8"
            >
              {product.name}
            </h3>

            <p className="mt-3 text-[14px] leading-[1.7] text-[#354E6E]">
              {product.summary}
            </p>
            <p className="mt-2 text-[13px] leading-[1.65] text-[#536882]">
              {product.clinicalUse}
            </p>

            <div className="mt-6 py-4 border-y border-[#E6EEF5] flex items-baseline justify-between gap-4">
              <div>
                <span className="font-display text-[28px] font-bold text-[#13417C] tabular-nums">
                  ₹{unitPrice.toFixed(unitPrice % 1 === 0 ? 0 : 2)}
                </span>
                <span className="ml-2 text-[12.5px] text-[#536882]">{product.unit}</span>
              </div>
              <span className="text-[11.5px] font-semibold text-[#457A16]">
                +{product.gstPercent}% GST · MOQ {product.moq}
              </span>
            </div>

            <div className="mt-5">
              <p className="text-[12px] font-semibold text-[#354E6E] mb-2">
                Select Size / Specification
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 rounded-lg border text-[12px] font-semibold transition-colors ${
                        active
                          ? 'bg-[#13417C] text-white border-[#13417C]'
                          : 'bg-[#F6F9FC] text-[#0B2A54] border-[#D8E3EE] hover:border-[#13417C]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold text-[#354E6E]">Order Quantity</p>
                <p className="text-[12.5px] text-[#536882] mt-0.5">
                  Est. Subtotal:{' '}
                  <strong className="text-[#13417C] tabular-nums">
                    ₹{lineTotal.toLocaleString('en-IN')}
                  </strong>
                </p>
              </div>

              <div className="inline-flex items-center rounded-lg overflow-hidden border border-[#D8E3EE] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#13417C] hover:bg-[#EDF3F8]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  aria-label="Quantity"
                  className="w-14 text-center text-[13.5px] font-bold text-[#0B2A54] tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 5)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#13417C] hover:bg-[#EDF3F8]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6EEF5] flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full min-h-[46px] px-6 bg-[#13417C] hover:bg-[#1A5299] text-white rounded-lg text-[13px] font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 text-[#A4DB5D]" strokeWidth={2.4} />
                  <span>Added to Quote Bag</span>
                </>
              ) : (
                <span>Add to Quote Bag — ₹{lineTotal.toLocaleString('en-IN')}</span>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full min-h-[44px] px-6 border border-[#13417C] text-[#13417C] hover:bg-[#EDF3F8] rounded-lg text-[13px] font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#457A16]" strokeWidth={2} />
              <span>Enquire on WhatsApp ({BUSINESS_INFO.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

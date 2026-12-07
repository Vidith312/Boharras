import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { BUSINESS_INFO, SurgicalProduct } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: SurgicalProduct | null;
  onClose: () => void;
  onAddToCart: (product: SurgicalProduct, variant: string, quantity: number, unitPrice: number) => void;
}

const EASE_POV: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
    `Hello Boharras Inc. (Hygynkart), I would like a surgical wholesale quote for:\n` +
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
      className="fixed inset-0 z-[70] flex items-center justify-center p-0 md:p-6 bg-[#07090C]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      {/* Signature SEASE Light Paper PDP Surface (#F6F5F0) contrasting with Dark Obsidian */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EASE_POV }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[1080px] max-h-[100dvh] md:max-h-[90dvh] overflow-y-auto bg-[#F6F5F0] text-[#14161A] border border-black/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product specification sheet"
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#14161A] text-white hover:bg-[#d2551e] transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={1.8} />
        </button>

        {/* Left Media Column */}
        <div className="lg:col-span-6 bg-[#ECEBE7] flex flex-col justify-between p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#14161A]/10">
          <div>
            <div className="flex items-center justify-between gap-4 mb-5 pr-10 lg:pr-0">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#73706F]">
                {product.sku} · {product.category}
              </span>
              <div className="inline-flex border border-[#14161A]/15 bg-white/70">
                <button
                  type="button"
                  onClick={() => setPhotoSource('studio')}
                  className={`px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                    photoSource === 'studio'
                      ? 'bg-[#14161A] text-white'
                      : 'text-[#3A3936] hover:text-[#14161A]'
                  }`}
                >
                  Studio
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoSource('catalog')}
                  className={`px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                    photoSource === 'catalog'
                      ? 'bg-[#14161A] text-white'
                      : 'text-[#3A3936] hover:text-[#14161A]'
                  }`}
                >
                  Stock Photo
                </button>
              </div>
            </div>

            <div className="aspect-[4/3] w-full overflow-hidden bg-[#14161A] border border-[#14161A]/10">
              <ResilientImage
                src={photoSource === 'catalog' ? product.catalogPhotoUrl : product.editorialImage}
                fallbackSrc={product.editorialImage}
                alt={product.name}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>

          {/* Technical Specification Ledger */}
          <div className="mt-6 pt-5 border-t border-[#14161A]/12">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73706F] mb-3">
              Technical Specifications
            </p>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-3">
              {product.specs.map((spec) => (
                <div key={spec.label} className="border-t border-[#14161A]/10 pt-2">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#73706F]">
                    {spec.label}
                  </dt>
                  <dd className="text-[12.5px] text-[#14161A] font-medium mt-0.5">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right Contiguous Purchase & Inquiry Module */}
        <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d2551e] mb-2">
              {product.certifications.map((cert, i) => (
                <span key={cert} className="inline-flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="text-[#14161A]/30">·</span>}
                  <span>{cert}</span>
                </span>
              ))}
            </div>

            <h3
              id="pdp-modal-title"
              className="text-[24px] md:text-[28px] font-normal tracking-[-0.02em] text-[#14161A] leading-[1.15] pr-8"
            >
              {product.name}
            </h3>

            <p className="mt-3 text-[14px] leading-[1.6] text-[#3A3936]">
              {product.summary}
            </p>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#73706F]">
              {product.clinicalUse}
            </p>

            {/* Pricing Baseline */}
            <div className="mt-6 py-4 border-y border-[#14161A]/12 flex items-baseline justify-between gap-4">
              <div>
                <span className="font-mono text-[26px] font-medium text-[#14161A] tabular-nums">
                  ₹{unitPrice.toFixed(unitPrice % 1 === 0 ? 0 : 2)}
                </span>
                <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#73706F]">
                  {product.unit}
                </span>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#73706F]">
                +{product.gstPercent}% GST · MOQ {product.moq}
              </span>
            </div>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73706F] mb-2.5">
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
                      className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors ${
                        active
                          ? 'bg-[#14161A] text-white border-[#14161A]'
                          : 'bg-white text-[#14161A] border-[#14161A]/20 hover:border-[#14161A]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73706F]">
                  Order Quantity
                </p>
                <p className="text-[12px] text-[#73706F] mt-0.5">
                  Est. Subtotal: <strong className="font-mono text-[#14161A] tabular-nums">₹{lineTotal.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <div className="inline-flex items-center border border-[#14161A]/20 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#14161A] hover:bg-[#ECEBE7] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  aria-label="Quantity"
                  className="w-16 text-center font-mono text-[13px] text-[#14161A] tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 5)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#14161A] hover:bg-[#ECEBE7] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="pt-4 border-t border-[#14161A]/12 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-3.5 px-6 bg-[#d2551e] hover:bg-[#b84616] text-white font-mono text-[11px] uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Added to Quote List</span>
                </>
              ) : (
                <span>Add to Quote List — ₹{lineTotal.toLocaleString('en-IN')}</span>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-6 border border-[#14161A]/25 text-[#14161A] hover:bg-[#14161A] hover:text-white font-mono text-[11px] uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Enquire Directly on WhatsApp ({BUSINESS_INFO.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

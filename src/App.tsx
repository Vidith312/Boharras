import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SurgicalLineSection } from './components/SurgicalLineSection';
import {
  ConfiguredKitPayload,
  OtKitBuilderSection,
} from './components/OtKitBuilderSection';
import { DragCompareSection } from './components/DragCompareSection';
import { HeritageSection } from './components/HeritageSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteCartItem, QuoteDrawer } from './components/QuoteDrawer';
import { SurgicalProduct } from './data/products';

const STORAGE_KEY = 'boharras_hygynkart_quote_cart_v1';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<SurgicalProduct | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [attachedQuoteSummary, setAttachedQuoteSummary] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<QuoteCartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as QuoteCartItem[];
    } catch {
      // Ignore storage read issues in restricted contexts
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write issues
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleAddProduct = (
    product: SurgicalProduct,
    variant: string,
    quantity: number,
    unitPrice: number
  ) => {
    const key = `sku-${product.id}-${variant}`;
    setCartItems((prev) => {
      const existing = prev.find((it) => it.key === key);
      if (existing) {
        return prev.map((it) =>
          it.key === key ? { ...it, quantity: it.quantity + quantity } : it
        );
      }
      return [
        ...prev,
        {
          key,
          title: product.name,
          subtitle: `${product.sku} · ${variant}`,
          unitPrice,
          unitLabel: product.unit,
          quantity,
        },
      ];
    });
    showToast(`Added ${product.name} (${variant}) to Quote List`);
  };

  const handleQuickAdd = (product: SurgicalProduct) => {
    const defaultVariant = product.variants[0] || 'Standard';
    const unitPrice =
      (product.variantPrices && product.variantPrices[defaultVariant]) ??
      product.priceInr;
    handleAddProduct(product, defaultVariant, 10, unitPrice);
  };

  const handleAddKit = (kit: ConfiguredKitPayload) => {
    const key = `kit-${kit.procedureCount}-${kit.itemsSummary.slice(0, 32)}`;
    setCartItems((prev) => {
      const existing = prev.find((it) => it.key === key);
      if (existing) {
        return prev.map((it) =>
          it.key === key ? { ...it, quantity: it.quantity + 1 } : it
        );
      }
      return [
        ...prev,
        {
          key,
          title: kit.kitTitle,
          subtitle: kit.itemsSummary,
          unitPrice: kit.totalEstimatedCost,
          unitLabel: `bundle of ${kit.procedureCount}`,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${kit.kitTitle} to Quote List`);
  };

  const handleUpdateQty = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((it) => it.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((it) => (it.key === key ? { ...it, quantity: nextQty } : it))
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((it) => it.key !== key));
  };

  const totalLineCount = cartItems.length;

  return (
    <div className="min-h-screen bg-[#07090C] text-white">
      <Header
        cartCount={totalLineCount}
        onOpenCart={() => setDrawerOpen(true)}
      />

      <main>
        <HeroSection />

        <SurgicalLineSection
          onSelectProduct={(p) => setSelectedProduct(p)}
          onQuickAdd={handleQuickAdd}
        />

        <OtKitBuilderSection onAddKitToQuote={handleAddKit} />

        <DragCompareSection />

        <HeritageSection />

        <InquirySection
          attachedQuoteSummary={attachedQuoteSummary}
          onClearAttachedQuote={() => setAttachedQuoteSummary('')}
        />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddProduct}
      />

      <QuoteDrawer
        open={drawerOpen}
        items={cartItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onAttachToForm={(summary) => setAttachedQuoteSummary(summary)}
      />

      {/* Subtle transient feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] max-w-sm bg-[#141A1F] border border-[#d2551e]/60 px-5 py-3.5 shadow-2xl flex items-center justify-between gap-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#e27b47] hover:text-white whitespace-nowrap shrink-0"
          >
            View
          </button>
        </div>
      )}
    </div>
  );
}

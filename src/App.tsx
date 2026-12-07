import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CollectionTilesSection } from './components/CollectionTilesSection';
import { HomeFeaturedSection } from './components/HomeFeaturedSection';
import { HomeWholesaleCta } from './components/HomeWholesaleCta';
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
import { ProductCategory, SurgicalProduct } from './data/products';
import { PageRoute, parseHashRoute, ROUTE_PATHS } from './types/navigation';

const STORAGE_KEY = 'boharras_hygynkart_quote_cart_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [otKitTab, setOtKitTab] = useState<'builder' | 'compare'>('builder');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [selectedProduct, setSelectedProduct] = useState<SurgicalProduct | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [attachedQuoteSummary, setAttachedQuoteSummary] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<QuoteCartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as QuoteCartItem[];
    } catch {
      // Ignore storage read issues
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

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageRoute) => {
    const targetHash = ROUTE_PATHS[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openCatalogueWithCategory = useCallback(
    (category: ProductCategory) => {
      setActiveCategory(category);
      navigateTo('catalogue');
    },
    [navigateTo]
  );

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
    showToast(`Added ${product.name} (${variant}) to Quote Bag`);
  };

  const handleQuickAdd = (
    product: SurgicalProduct,
    variant: string,
    unitPrice: number
  ) => {
    handleAddProduct(product, variant, 10, unitPrice);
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
    showToast(`Added ${kit.kitTitle} to Quote Bag`);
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2A54]">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        cartCount={cartItems.length}
        onOpenCart={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onExploreCategory={openCatalogueWithCategory}
              onOpenOtKit={() => {
                setOtKitTab('builder');
                navigateTo('ot-kit');
              }}
            />

            <CollectionTilesSection onSelectCategory={openCatalogueWithCategory} />

            <HomeFeaturedSection
              onSelectProduct={(p) => setSelectedProduct(p)}
              onQuickAdd={handleQuickAdd}
              onViewAllCatalogue={() => openCatalogueWithCategory('All')}
            />

            <HomeWholesaleCta
              onNavigateContact={() => navigateTo('contact')}
              onNavigateHeritage={() => navigateTo('heritage')}
            />
          </>
        )}

        {currentPage === 'catalogue' && (
          <SurgicalLineSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentPage === 'ot-kit' && (
          <div>
            {/* Compact Tab Bar Switching Between OT Kit Builder & Barrier Comparison */}
            <div className="bg-[#F6F9FC] border-b border-[#D8E3EE]">
              <div className="brand-container py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11.5px] font-semibold text-[#457A16]">
                    Clinical Planning Tools
                  </p>
                  <h1 className="font-display text-[24px] font-bold text-[#0B2A54]">
                    OT Kit Builder & Barrier Comparison
                  </h1>
                </div>

                <div
                  role="tablist"
                  aria-label="Clinical tool view"
                  className="inline-flex p-1 bg-white border border-[#D8E3EE] rounded-lg self-start sm:self-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={otKitTab === 'builder'}
                    onClick={() => setOtKitTab('builder')}
                    className={`px-4 py-2 rounded-md text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      otKitTab === 'builder'
                        ? 'bg-[#13417C] text-white'
                        : 'text-[#4B607A] hover:text-[#13417C]'
                    }`}
                  >
                    4-Layer OT Kit Builder
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={otKitTab === 'compare'}
                    onClick={() => setOtKitTab('compare')}
                    className={`px-4 py-2 rounded-md text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      otKitTab === 'compare'
                        ? 'bg-[#13417C] text-white'
                        : 'text-[#4B607A] hover:text-[#13417C]'
                    }`}
                  >
                    Compare Barrier Specs
                  </button>
                </div>
              </div>
            </div>

            {otKitTab === 'builder' ? (
              <OtKitBuilderSection onAddKitToQuote={handleAddKit} />
            ) : (
              <DragCompareSection />
            )}
          </div>
        )}

        {currentPage === 'heritage' && (
          <HeritageSection onNavigateContact={() => navigateTo('contact')} />
        )}

        {currentPage === 'contact' && (
          <InquirySection
            attachedQuoteSummary={attachedQuoteSummary}
            onClearAttachedQuote={() => setAttachedQuoteSummary('')}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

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
        onAttachToForm={(summary) => {
          setAttachedQuoteSummary(summary);
          navigateTo('contact');
        }}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] max-w-sm bg-[#0B2A54] text-white border border-[#74B42F]/60 rounded-xl px-5 py-3.5 shadow-xl flex items-center justify-between gap-4"
        >
          <span className="text-[12.5px] font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="text-[12px] font-bold text-[#A4DB5D] hover:text-white whitespace-nowrap shrink-0"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PageRoute, ROUTE_PATHS } from '../types/navigation';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Catalogue', page: 'catalogue' },
  { label: 'OT Kit', page: 'ot-kit' },
  { label: 'Heritage', page: 'heritage' },
  { label: 'Contact', page: 'contact' },
];

export const BRAND_LOGO_SRC = './assets/aistudio/Logo_a5026425.png';

export function Header({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D8E3EE] text-[#0B2A54]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-[74px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Shield Logo + Single-line Dr.Bohrras Wordmark */}
          <a
            href={ROUTE_PATHS.home}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13417C] rounded-md"
          >
            <span className="w-11 h-11 rounded-lg overflow-hidden bg-[#F3F6FA] border border-[#D8E3EE] flex items-center justify-center shrink-0">
              <img
                src={BRAND_LOGO_SRC}
                alt="Dr.Bohrras brand shield logo"
                className="w-full h-full object-cover scale-[2.35]"
              />
            </span>
            <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#13417C]">
              Dr.Bohrras
            </span>
          </a>

          {/* Zone 2: 5 concise single-line page links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={ROUTE_PATHS[item.page]}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.page);
                  }}
                  className={`brand-nav-link text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none ${
                    active
                      ? 'text-[#13417C] after:!scale-x-100'
                      : 'text-[#4B607A] hover:text-[#13417C]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Quote Bag CTA (+ mobile menu button) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open quote bag"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#13417C] hover:bg-[#1A5299] text-white rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#74B42F]"
            >
              <ShoppingBag className="w-4 h-4 text-[#A4DB5D] shrink-0" strokeWidth={1.9} />
              <span>Quote Bag</span>
              <span className="tabular-nums font-bold text-[#A4DB5D]">({cartCount})</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden w-11 h-11 rounded-lg flex items-center justify-center border border-[#D8E3EE] text-[#13417C] hover:bg-[#EDF3F8] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Clinical Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-white text-[#0B2A54] flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between pb-5 border-b border-[#D8E3EE]">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg overflow-hidden bg-[#F3F6FA] border border-[#D8E3EE] shrink-0">
                <img
                  src={BRAND_LOGO_SRC}
                  alt="Dr.Bohrras brand logo"
                  className="w-full h-full object-cover scale-[2.35]"
                />
              </span>
              <span className="font-display text-[19px] font-bold text-[#13417C]">
                Dr.Bohrras
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center border border-[#D8E3EE] rounded-lg text-[#13417C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[#D8E3EE] my-auto">
            {NAV_ITEMS.map((item, idx) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={ROUTE_PATHS[item.page]}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.page);
                  }}
                  className={`flex items-baseline justify-between py-4 font-display text-[22px] font-semibold transition-colors ${
                    active ? 'text-[#13417C]' : 'text-[#0B2A54] hover:text-[#13417C]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[12px] font-semibold tabular-nums ${
                      active ? 'text-[#74B42F]' : 'text-[#536882]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="pt-5 border-t border-[#D8E3EE] space-y-3">
            <p className="text-[12px] text-[#536882]">
              Boharras Inc. · Mint Street, Sowcarpet, Chennai 600003
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full py-3.5 bg-[#13417C] text-white text-[13px] font-semibold rounded-lg"
            >
              Open Quote Bag ({cartCount})
            </button>
          </div>
        </div>
      )}
    </>
  );
}

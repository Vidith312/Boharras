import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Surgical Line', href: '#surgical-line' },
  { label: 'OT Kit Builder', href: '#ot-kit' },
  { label: 'Compare Specs', href: '#compare' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Inquiry', href: '#inquiry' },
] as const;

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? 'pov-frost border-b border-white/[0.10]'
            : 'bg-gradient-to-b from-[#07090C]/90 via-[#07090C]/45 to-transparent border-b border-transparent'
        }`}
        style={{ height: 'var(--hdr-nav-h)' }}
      >
        <div
          className="h-full max-w-[1680px] mx-auto flex items-center justify-between gap-8"
          style={{ paddingInline: 'var(--hm-gutter)' }}
        >
          {/* Zone 1: Single clean wordmark */}
          <a
            href="#top"
            className="text-[17px] md:text-[19px] font-medium tracking-[0.26em] uppercase text-white whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e27b47]"
          >
            BOHARRAS
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75 pb-1 border-b border-transparent transition-colors duration-150 hover:text-white hover:border-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-white focus-visible:border-[#e27b47]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu trigger on <lg) */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="pov-chamfer-sm inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#d2551e] text-white font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-[#e27b47] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              <span>Quote List</span>
              {cartCount > 0 && (
                <span className="tabular-nums font-medium border-l border-white/30 pl-2">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex flex-col justify-between w-6 h-[15px] text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e27b47]"
            >
              <span
                className={`block h-[1.5px] bg-white transition-transform duration-200 ${
                  mobileMenuOpen ? 'translate-y-[6.5px] rotate-45 w-6' : 'w-4 ml-auto'
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-white transition-opacity duration-200 ${
                  mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-white transition-transform duration-200 ${
                  mobileMenuOpen ? '-translate-y-[7px] -rotate-45 w-6' : 'w-4 ml-auto'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height frosted architectural drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#07090C]/95 backdrop-blur-xl flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-[17px] font-medium tracking-[0.26em] uppercase text-white">
              BOHARRAS
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center border border-white/15 text-white/80 hover:text-white"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-2 my-auto py-8">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between py-4 border-b border-white/[0.08] text-2xl font-light text-white hover:text-[#e27b47] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-mono text-[11px] tracking-[0.16em] text-white/40 tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              Mint Street, Sowcarpet · Chennai 600003
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full py-3.5 bg-[#d2551e] text-white font-mono text-[11px] uppercase tracking-[0.18em] text-center"
            >
              Open Quote List {cartCount > 0 ? `(${cartCount})` : ''}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

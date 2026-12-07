import { BUSINESS_INFO } from '../data/products';
import { PageRoute, ROUTE_PATHS } from '../types/navigation';
import { BRAND_LOGO_SRC } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (page: PageRoute) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#0B2A54] text-white border-t-4 border-[#74B42F]">
      <div className="brand-container py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column with Dr.Bohrras Logo */}
        <div className="lg:col-span-4 space-y-4">
          <a
            href={ROUTE_PATHS.home}
            onClick={go('home')}
            className="inline-flex items-center gap-3"
          >
            <span className="w-11 h-11 rounded-lg overflow-hidden bg-white border border-white/20 shrink-0">
              <img
                src={BRAND_LOGO_SRC}
                alt="Dr.Bohrras official logo"
                className="w-full h-full object-cover scale-[2.35]"
              />
            </span>
            <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-white">
              Dr.Bohrras
            </span>
          </a>
          <p className="text-[13px] leading-[1.75] text-[#C8D9EB] max-w-[36ch]">
            {BUSINESS_INFO.companyName} ({BUSINESS_INFO.brandName}). Surgical disposables
            and clinical barrier supplies backed by over 50 years of heritage in Sowcarpet,
            Chennai.
          </p>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-[13px] font-semibold text-[#A4DB5D] hover:underline"
          >
            WhatsApp Trade Desk ({BUSINESS_INFO.whatsappDisplay}) ↗
          </a>
        </div>

        {/* Explore Pages */}
        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <h3 className="font-display text-[15px] font-bold text-white mb-1">Pages</h3>
          <a
            href={ROUTE_PATHS.home}
            onClick={go('home')}
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            Home
          </a>
          <a
            href={ROUTE_PATHS.catalogue}
            onClick={go('catalogue')}
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            Surgical Catalogue
          </a>
          <a
            href={ROUTE_PATHS['ot-kit']}
            onClick={go('ot-kit')}
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            OT Kit & Spec Compare
          </a>
          <a
            href={ROUTE_PATHS.heritage}
            onClick={go('heritage')}
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            50-Year Heritage
          </a>
          <a
            href={ROUTE_PATHS.contact}
            onClick={go('contact')}
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            Contact & Quote
          </a>
        </div>

        {/* Company Links */}
        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-display text-[15px] font-bold text-white mb-1">
            Official Channels
          </h3>
          <a
            href={BUSINESS_INFO.website}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            www.hygynkart.com ↗
          </a>
          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            Instagram @boharrasinc ↗
          </a>
          <a
            href={BUSINESS_INFO.facebook}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] text-[#C8D9EB] hover:text-[#A4DB5D] transition-colors"
          >
            Facebook @dr.bohrras ↗
          </a>
        </div>

        {/* Registered Chennai Address Column */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-display text-[15px] font-bold text-white mb-2">
              Registered Dispatch Desk
            </h3>
            <p className="text-[13px] leading-[1.7] text-[#C8D9EB]">
              {BUSINESS_INFO.addressLine1}
              <br />
              {BUSINESS_INFO.addressLine2}
            </p>
          </div>
          <p className="text-[12px] text-[#A4DB5D] font-medium">
            Chennai Priority Dispatch · Tamil Nadu Supply
          </p>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="brand-container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#9BB4CF]">
          <span>
            © {new Date().getFullYear()} Dr.Bohrras · {BUSINESS_INFO.companyName} (
            {BUSINESS_INFO.brandName}). All rights reserved.
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-semibold text-white hover:text-[#A4DB5D] transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

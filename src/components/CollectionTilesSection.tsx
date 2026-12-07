import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_ASSETS } from '../data/assets';
import { ProductCategory } from '../data/products';

interface CollectionTilesSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
}

const TILES: {
  index: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  image: string;
  alt: string;
}[] = [
  {
    index: '01',
    title: 'OT Apparel & Gowns',
    subtitle: '40 GSM nonwoven & autoclavable cotton',
    category: 'OT Apparel',
    image: EDITORIAL_ASSETS.editorialSurgeonGown,
    alt: 'Surgical OT gown and sterile theatre apparel',
  },
  {
    index: '02',
    title: 'Gloves & N95 Masks',
    subtitle: 'Blue/Black nitrile, latex AQL 1.5 & Dweej N95',
    category: 'Gloves',
    image: EDITORIAL_ASSETS.productNitrileGloves,
    alt: 'Medical nitrile examination gloves and surgical respirators',
  },
  {
    index: '03',
    title: 'Sterile Barrier & OT Care',
    subtitle: 'CSSD sterilization wraps, couch rolls & PPE kits',
    category: 'Sterile Barrier',
    image: EDITORIAL_ASSETS.compareSterileBarrier,
    alt: 'Sterile nonwoven barrier fabric and medical wraps',
  },
];

export function CollectionTilesSection({
  onSelectCategory,
}: CollectionTilesSectionProps) {
  const handlePick = (category: ProductCategory) => {
    onSelectCategory(category);
  };

  return (
    <section id="collections" className="brand-container pt-14 md:pt-18 pb-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-[12px] font-semibold text-[#457A16] mb-1.5">
            Clinical Departments
          </p>
          <h2 className="font-display text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B2A54]">
            Browse by <span className="text-[#13417C]">surgical category</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => handlePick('All')}
          className="inline-flex items-center gap-1.5 pb-1 border-b-2 border-[#74B42F] text-[13px] font-semibold text-[#13417C] hover:text-[#0B2A54] transition-colors self-start sm:self-end whitespace-nowrap shrink-0"
        >
          <span>View all surgical items</span>
          <ArrowUpRight className="w-4 h-4 text-[#457A16]" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TILES.map((tile) => (
          <button
            key={tile.index}
            type="button"
            onClick={() => handlePick(tile.category)}
            className="group relative h-[220px] md:h-[252px] w-full rounded-xl flex flex-col justify-end p-6 text-left overflow-hidden bg-[#0B2A54] border border-[#D8E3EE] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13417C]"
          >
            <img
              src={tile.image}
              alt={tile.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 brand-tile-scrim" aria-hidden="true" />
            <span className="relative z-10 text-[11px] font-bold tracking-[0.12em] text-[#A4DB5D] mb-1 tabular-nums">
              {tile.index}
            </span>
            <strong className="relative z-10 font-display text-[22px] font-bold leading-tight text-white">
              {tile.title}
            </strong>
            <small className="relative z-10 mt-1.5 text-[12px] text-[#DCE8F5]">
              {tile.subtitle}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}

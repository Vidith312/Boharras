import { useMemo, useState } from 'react';
import { Check, Layers, Plus } from 'lucide-react';
import { OT_KIT_LAYERS } from '../data/products';
import { EDITORIAL_ASSETS } from '../data/assets';

export interface ConfiguredKitPayload {
  kitTitle: string;
  itemsSummary: string;
  procedureCount: number;
  perProcedureCost: number;
  totalEstimatedCost: number;
}

interface OtKitBuilderSectionProps {
  onAddKitToQuote: (kit: ConfiguredKitPayload) => void;
}

const VOLUME_TIERS = [
  { count: 25, label: '25 Procedures', context: 'Clinic Trial Pack', discount: 0 },
  { count: 100, label: '100 Procedures', context: 'Chennai 30-Day Pack', discount: 0.05 },
  { count: 500, label: '500 Procedures', context: 'Hospital Bulk Rate', discount: 0.12 },
] as const;

export function OtKitBuilderSection({ onAddKitToQuote }: OtKitBuilderSectionProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({
    '01': OT_KIT_LAYERS[0].options[0].id,
    '02': OT_KIT_LAYERS[1].options[0].id,
    '03': OT_KIT_LAYERS[2].options[0].id,
    '04': OT_KIT_LAYERS[3].options[0].id,
  });

  const [tierIndex, setTierIndex] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedTier = VOLUME_TIERS[tierIndex];

  const kitSummary = useMemo(() => {
    const chosen = OT_KIT_LAYERS.map((layer) => {
      const opt =
        layer.options.find((o) => o.id === selectedOptions[layer.step]) ||
        layer.options[0];
      return { step: layer.step, layerName: layer.layerName, option: opt };
    });

    const rawPerProcedure = chosen.reduce((sum, entry) => sum + entry.option.unitPrice, 0);
    const discountedPerProcedure = rawPerProcedure * (1 - selectedTier.discount);
    const total = discountedPerProcedure * selectedTier.count;

    return {
      chosen,
      discountedPerProcedure,
      total,
    };
  }, [selectedOptions, selectedTier]);

  const handleAddKit = () => {
    const summaryText = kitSummary.chosen
      .map((c) => `${c.step} ${c.option.title}`)
      .join(' + ');

    onAddKitToQuote({
      kitTitle: `Custom OT Kit (${selectedTier.label})`,
      itemsSummary: summaryText,
      procedureCount: selectedTier.count,
      perProcedureCost: Number(kitSummary.discountedPerProcedure.toFixed(2)),
      totalEstimatedCost: Math.round(kitSummary.total),
    });

    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <section
      id="ot-kit"
      className="bg-[#EDF3F8] border-y border-[#D8E3EE] py-16 md:py-20"
    >
      <div className="brand-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8E3EE]">
          <div>
            <p className="text-[12px] font-semibold text-[#457A16] mb-1.5">
              Custom Procedure Assembly
            </p>
            <h2 className="font-display text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B2A54]">
              Configure a <span className="text-[#13417C]">surgical OT kit</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[#4B607A] max-w-[46ch]">
            Assemble all four sterile protection layers for your operating room. Wholesale
            procedure pricing calculates automatically by volume tier.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 4-Layer Controls */}
          <div className="lg:col-span-7 space-y-5">
            {OT_KIT_LAYERS.map((layer) => (
              <div
                key={layer.step}
                className="bg-white border border-[#D8E3EE] rounded-xl p-5 md:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[12px] font-bold text-[#457A16] tabular-nums">
                      {layer.step}.
                    </span>
                    <h3 className="font-display text-[18px] font-bold text-[#0B2A54]">
                      {layer.layerName}
                    </h3>
                  </div>
                  <span className="text-[12px] text-[#536882]">{layer.subtitle}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {layer.options.map((opt) => {
                    const isSelected = selectedOptions[layer.step] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [layer.step]: opt.id,
                          }))
                        }
                        className={`text-left p-4 rounded-lg border transition-colors flex flex-col justify-between gap-3 ${
                          isSelected
                            ? 'border-[#13417C] bg-[#EEF6E6]/65'
                            : 'border-[#D8E3EE] bg-[#F6F9FC] hover:border-[#13417C]/50 hover:bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-[14.5px] font-bold text-[#0B2A54] leading-snug">
                              {opt.title}
                            </span>
                            <span
                              className={`w-4 h-4 mt-0.5 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'border-[#74B42F] bg-[#74B42F] text-white'
                                  : 'border-[#B5C6D8] bg-white'
                              }`}
                            >
                              {isSelected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] font-semibold text-[#457A16]">
                            {opt.specBadge}
                          </p>
                          <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#4B607A]">
                            {opt.notes}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#D8E3EE] flex items-baseline justify-between">
                          <span className="text-[14px] font-bold text-[#13417C] tabular-nums">
                            ₹{opt.unitPrice.toFixed(opt.unitPrice % 1 === 0 ? 0 : 2)}
                          </span>
                          <span className="text-[11px] text-[#536882]">
                            {opt.unitLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Sticky Kit Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#D8E3EE] rounded-xl overflow-hidden">
            <div className="relative h-48 overflow-hidden bg-[#0B2A54]">
              <img
                src={EDITORIAL_ASSETS.editorialSurgeonGown}
                alt="Configured surgical theatre protective garment kit"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 brand-tile-scrim" aria-hidden="true" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-[11px] font-semibold text-[#A4DB5D]">
                    Active Kit Manifest
                  </p>
                  <p className="font-display text-[20px] font-bold mt-0.5">
                    4-Layer Clinical Assembly
                  </p>
                </div>
                <Layers className="w-5 h-5 text-[#A4DB5D]" strokeWidth={1.8} />
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <p className="text-[11.5px] font-semibold text-[#457A16] mb-2.5">
                  Procurement Volume Tier
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {VOLUME_TIERS.map((tier, idx) => (
                    <button
                      key={tier.count}
                      type="button"
                      onClick={() => setTierIndex(idx)}
                      className={`p-2.5 rounded-lg border text-left transition-colors ${
                        tierIndex === idx
                          ? 'border-[#13417C] bg-[#13417C] text-white'
                          : 'border-[#D8E3EE] bg-[#F6F9FC] text-[#0B2A54] hover:border-[#13417C]'
                      }`}
                    >
                      <span className="block text-[12.5px] font-bold tabular-nums">
                        {tier.count} Kits
                      </span>
                      <span
                        className={`block text-[10.5px] mt-0.5 truncate ${
                          tierIndex === idx ? 'text-[#A4DB5D]' : 'text-[#536882]'
                        }`}
                      >
                        {tier.discount > 0 ? `Save ${tier.discount * 100}%` : 'Clinic Trial'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-y border-[#E6EEF5] py-4">
                {kitSummary.chosen.map(({ step, layerName, option }) => (
                  <div
                    key={step}
                    className="flex items-start justify-between gap-3 text-[13px]"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold text-[#457A16] block">
                        {step}. {layerName}
                      </span>
                      <span className="text-[#0B2A54] font-medium block truncate">
                        {option.title}
                      </span>
                    </div>
                    <span className="text-[13px] font-bold text-[#13417C] tabular-nums shrink-0 mt-3.5">
                      ₹{option.unitPrice.toFixed(option.unitPrice % 1 === 0 ? 0 : 2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12.5px] text-[#536882]">Per Procedure Rate</span>
                  <span className="text-[15px] font-bold text-[#0B2A54] tabular-nums">
                    ₹{kitSummary.discountedPerProcedure.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] font-semibold text-[#0B2A54]">
                    {selectedTier.label} ({selectedTier.context})
                  </span>
                  <span className="font-display text-[24px] font-bold text-[#13417C] tabular-nums">
                    ₹{Math.round(kitSummary.total).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#536882]">
                  Excl. 5% GST · Direct dispatch from Mint Street, Chennai
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddKit}
                className="w-full min-h-[46px] px-6 bg-[#13417C] hover:bg-[#1A5299] text-white rounded-lg text-[13px] font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#A4DB5D]" strokeWidth={2.4} />
                    <span>Kit Added to Quote Bag</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-[#A4DB5D]" strokeWidth={2.2} />
                    <span>Add Complete Kit to Quote Bag</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

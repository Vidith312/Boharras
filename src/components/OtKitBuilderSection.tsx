import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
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
  { count: 25, label: '25 Procedures', context: 'Private Clinic Pack', discount: 0 },
  { count: 100, label: '100 Procedures', context: 'Chennai 30-Day Supply', discount: 0.05 },
  { count: 500, label: '500 Procedures', context: 'Hospital Institutional', discount: 0.12 },
] as const;

const EASE_POV: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      rawPerProcedure,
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
      className="relative bg-[#0A0D11] border-t border-white/[0.08]"
      style={{ paddingBlock: 'var(--hm-sec-y)' }}
    >
      <div
        className="max-w-[1680px] mx-auto"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/[0.10]">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] mb-3">
              02. Interactive OT Kit Configurator
            </p>
            <h2
              className="font-light tracking-[-0.02em] text-white leading-[1.08]"
              style={{ fontSize: 'var(--h-title)' }}
            >
              Build a Procedure-Ready Surgical Kit.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[14.5px] leading-[1.6] text-white/65 max-w-[44ch] lg:ml-auto">
              Assemble all four sterile protection layers tailored to your specialty. Pricing
              updates live for clinic trials or monthly hospital procurement.
            </p>
          </div>
        </div>

        {/* 2-Column Split: Left 4-Layer Selector, Right Sticky Architectural Summary */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Layer Controls */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-white/[0.10] border-y border-white/[0.10]">
            {OT_KIT_LAYERS.map((layer) => (
              <div key={layer.step} className="py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#e27b47] tracking-[0.16em] tabular-nums">
                      {layer.step}.
                    </span>
                    <h3 className="text-[17px] font-normal text-white">
                      {layer.layerName}
                    </h3>
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
                    {layer.subtitle}
                  </span>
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
                        className={`text-left p-4 border transition-colors duration-150 flex flex-col justify-between gap-3 ${
                          isSelected
                            ? 'border-[#d2551e] bg-[#d2551e]/[0.10]'
                            : 'border-white/[0.10] bg-[#0F1218] hover:border-white/30'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="text-[14px] font-medium text-white leading-snug">
                              {opt.title}
                            </span>
                            <span
                              className={`w-4 h-4 mt-0.5 flex items-center justify-center border shrink-0 ${
                                isSelected
                                  ? 'border-[#e27b47] bg-[#d2551e] text-white'
                                  : 'border-white/25'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                            </span>
                          </div>
                          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#e27b47]">
                            {opt.specBadge}
                          </p>
                          <p className="mt-2 text-[12.5px] leading-[1.5] text-white/60">
                            {opt.notes}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-white/[0.08] flex items-baseline justify-between">
                          <span className="font-mono text-[13px] text-white tabular-nums">
                            ₹{opt.unitPrice.toFixed(opt.unitPrice % 1 === 0 ? 0 : 2)}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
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

          {/* Right Live Architectural Kit Manifest */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE_POV }}
            className="lg:col-span-5 lg:sticky lg:top-28 bg-[#0E1217] border border-white/[0.12]"
          >
            {/* Visual Top Frame */}
            <div className="relative h-52 overflow-hidden border-b border-white/[0.10]">
              <img
                src={EDITORIAL_ASSETS.editorialSurgeonGown}
                alt="Configured surgical theatre protective garment kit"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 pov-scrim-card" aria-hidden="true" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e27b47]">
                    Active Kit Manifest
                  </p>
                  <p className="text-[18px] font-light text-white mt-0.5">
                    4-Layer Clinical Assembly
                  </p>
                </div>
                <Layers className="w-5 h-5 text-white/60" strokeWidth={1.4} />
              </div>
            </div>

            <div className="p-6 flex flex-col gap-6">
              {/* Volume Tier Selector */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mb-2.5">
                  Procurement Volume Tier
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {VOLUME_TIERS.map((tier, idx) => (
                    <button
                      key={tier.count}
                      type="button"
                      onClick={() => setTierIndex(idx)}
                      className={`p-2.5 border text-left transition-colors ${
                        tierIndex === idx
                          ? 'border-[#d2551e] bg-[#d2551e]/15 text-white'
                          : 'border-white/[0.10] text-white/60 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      <span className="block font-mono text-[11px] tabular-nums font-medium">
                        {tier.count} Kits
                      </span>
                      <span className="block text-[10px] text-white/50 mt-0.5 truncate">
                        {tier.discount > 0 ? `-${tier.discount * 100}% Tier` : 'Trial Rate'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Layers Breakdown */}
              <div className="space-y-3 border-y border-white/[0.10] py-4">
                {kitSummary.chosen.map(({ step, layerName, option }) => (
                  <div
                    key={step}
                    className="flex items-start justify-between gap-4 text-[13px]"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 block">
                        {step}. {layerName}
                      </span>
                      <span className="text-white/90 block truncate">{option.title}</span>
                    </div>
                    <span className="font-mono text-[12px] text-white/80 tabular-nums shrink-0 mt-3.5">
                      ₹{option.unitPrice.toFixed(option.unitPrice % 1 === 0 ? 0 : 2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55">
                    Per Procedure Estimate
                  </span>
                  <span className="font-mono text-[16px] text-white tabular-nums">
                    ₹{kitSummary.discountedPerProcedure.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55">
                    {selectedTier.label} ({selectedTier.context})
                  </span>
                  <span className="font-mono text-[22px] text-[#e27b47] tabular-nums font-medium">
                    ₹{Math.round(kitSummary.total).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-white/40 tracking-[0.12em] uppercase">
                  Excl. 5% GST · Same-day dispatch in Chennai
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddKit}
                className="pov-chamfer-sm w-full py-3.5 px-6 bg-[#d2551e] hover:bg-[#e27b47] text-white font-mono text-[11px] uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2.5"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2} />
                    <span>Kit Added to Quote List</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" strokeWidth={1.8} />
                    <span>Add Complete Kit to Quote List</span>
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
